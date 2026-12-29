// Lightweight zero-dependency Supabase REST client for Vercel Serverless (/api/engine)

function getConfig() {
  const url = String(process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const key = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  return { url, key };
}

export function isSupabaseConfigured() {
  const { url, key } = getConfig();
  return Boolean(url && key);
}

async function sbRequest(path, { method = 'GET', body, prefer } = {}) {
  const { url, key } = getConfig();
  if (!url || !key) {
    throw new Error('Supabase belum dikonfigurasi.');
  }

  const headers = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    'Content-Type': 'application/json',
  };
  if (prefer) headers.Prefer = prefer;

  const res = await fetch(`${url}/rest/v1/${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Supabase error (${res.status}): ${errText.slice(0, 180)}`);
  }

  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

function cleanStr(val, fallback, maxLen = 160) {
  const s = String(val ?? '').trim();
  return (s || fallback).slice(0, maxLen);
}

export async function upsertParticipant(profile = {}) {
  if (!isSupabaseConfigured()) return { synced: false };
  const userKey = cleanStr(profile.user_key, '', 140);
  if (!userKey) return { synced: false };

  const now = new Date().toISOString();
  const row = {
    user_key: userKey,
    name: cleanStr(profile.name, 'Peserta CPNS', 120),
    email: cleanStr(profile.email, 'demo@cat-cpns.id', 140).toLowerCase(),
    is_demo: Boolean(profile.is_demo),
    target_agency: cleanStr(profile.target_agency, 'Instansi Pusat / Daerah', 160),
    target_formation: cleanStr(profile.target_formation, 'Formasi Umum CPNS', 160),
    device_type: cleanStr(profile.device_type, 'Laptop / Desktop', 40),
    last_seen_at: now,
  };

  await sbRequest('cat_users?on_conflict=user_key', {
    method: 'POST',
    body: [row],
    prefer: 'resolution=merge-duplicates,return=minimal',
  });

  return { synced: true };
}

export async function recordParticipantAttempt(profile = {}, attempt = {}) {
  if (!isSupabaseConfigured()) return { synced: false };
  const userKey = cleanStr(profile.user_key, '', 140);
  if (!userKey) return { synced: false };

  // Ensure participant exists first so FK succeeds even on first attempt
  await upsertParticipant(profile);

  const row = {
    user_key: userKey,
    mode: cleanStr(attempt.mode, 'CAT_SKD', 40),
    title: cleanStr(attempt.title, 'Simulasi CAT CPNS', 180),
    total_score: Number(attempt.total_score) || 0,
    max_score: Number(attempt.max_score) || 0,
    projected_bkn_score:
      attempt.projected_bkn_score !== null && attempt.projected_bkn_score !== undefined
        ? Number(attempt.projected_bkn_score)
        : null,
    passed_pg: Boolean(attempt.passed_pg),
    completed_at: attempt.completed_at || new Date().toISOString(),
  };

  await sbRequest('cat_attempts', {
    method: 'POST',
    body: [row],
    prefer: 'return=minimal',
  });

  return { synced: true };
}

export function buildParticipantsPayload(users, attempts, source) {
  const attemptsByUser = new Map();
  for (const att of attempts) {
    const key = String(att.user_key);
    if (!attemptsByUser.has(key)) attemptsByUser.set(key, []);
    attemptsByUser.get(key).push(att);
  }

  let registeredCount = 0;
  let demoCount = 0;
  let activeAttemptUsers = 0;
  let totalCompletedAttempts = 0;
  let skdPassedUsers = 0;

  const participants = users.map((u) => {
    const key = String(u.user_key);
    const list = (attemptsByUser.get(key) || []).sort(
      (a, b) => new Date(b.completed_at || 0).getTime() - new Date(a.completed_at || 0).getTime()
    );

    const skdList = list.filter((a) => a.mode === 'CAT_SKD');
    const skbList = list.filter((a) => a.mode === 'CAT_SKB');
    const bestSkdProjected = skdList.length
      ? Math.max(...skdList.map((a) => Number(a.projected_bkn_score) || 0))
      : null;
    const bestSkbPct = skbList.length
      ? Math.max(
          ...skbList.map((a) =>
            a.max_score ? Math.round((Number(a.total_score) / Number(a.max_score)) * 100) : 0
          )
        )
      : null;
    const skdPassedCount = skdList.filter((a) => Boolean(a.passed_pg)).length;

    if (u.is_demo) demoCount += 1;
    else registeredCount += 1;
    if (list.length > 0) activeAttemptUsers += 1;
    totalCompletedAttempts += list.length;
    if (skdPassedCount > 0) skdPassedUsers += 1;

    return {
      user_key: key,
      name: u.name,
      email: u.email,
      is_demo: Boolean(u.is_demo),
      target_agency: u.target_agency || 'Instansi Pusat / Daerah',
      target_formation: u.target_formation || 'Formasi Umum CPNS',
      device_type: u.device_type || 'Laptop / Desktop',
      created_at: u.created_at,
      last_seen_at: u.last_seen_at || list[0]?.completed_at || u.created_at,
      total_attempts: list.length,
      skd_attempts: skdList.length,
      skb_attempts: skbList.length,
      skd_passed_count: skdPassedCount,
      best_skd_projected: bestSkdProjected,
      best_skb_pct: bestSkbPct,
      recent_attempts: list.slice(0, 15).map((a) => ({
        id: a.id,
        mode: a.mode,
        title: a.title,
        total_score: Number(a.total_score) || 0,
        max_score: Number(a.max_score) || 0,
        projected_bkn_score:
          a.projected_bkn_score !== null && a.projected_bkn_score !== undefined
            ? Number(a.projected_bkn_score)
            : null,
        passed_pg: Boolean(a.passed_pg),
        completed_at: a.completed_at,
      })),
    };
  });

  participants.sort(
    (a, b) => new Date(b.last_seen_at || 0).getTime() - new Date(a.last_seen_at || 0).getTime()
  );

  return {
    source,
    configured: true,
    summary: {
      total_participants: participants.length,
      registered_count: registeredCount,
      demo_count: demoCount,
      active_attempt_users: activeAttemptUsers,
      total_completed_attempts: totalCompletedAttempts,
      skd_passed_users: skdPassedUsers,
    },
    participants,
  };
}

export async function fetchSupabaseParticipants() {
  const [users, attempts] = await Promise.all([
    sbRequest('cat_users?select=*&order=last_seen_at.desc&limit=500'),
    sbRequest('cat_attempts?select=*&order=completed_at.desc&limit=2500'),
  ]);
  return buildParticipantsPayload(users || [], attempts || [], 'supabase');
}
