import { detectSkbCluster } from '../shared/skbClusters.js';

const STORAGE_KEYS = {
  users: 'cat_cpns_v1_users',
  session: 'cat_cpns_v1_session',
  attempts: 'cat_cpns_v1_attempts',
  errors: 'cat_cpns_v1_errors',
  deviceId: 'cat_cpns_v1_device_id',
};

function getDeviceId() {
  try {
    let id = localStorage.getItem(STORAGE_KEYS.deviceId);
    if (!id) {
      const rand = Math.random().toString(36).slice(2, 10);
      id = `dev_${Date.now().toString(36)}_${rand}`;
      localStorage.setItem(STORAGE_KEYS.deviceId, id);
    }
    return id;
  } catch {
    return 'dev_unknown';
  }
}

function detectDeviceType() {
  if (typeof navigator === 'undefined') return 'Laptop / Desktop';
  const ua = navigator.userAgent || '';
  if (/iPad|Tablet|PlayBook|Silk/i.test(ua)) return 'Tablet';
  if (/Mobi|Android|iPhone|iPod/i.test(ua)) return 'HP / Mobile';
  return 'Laptop / Desktop';
}

function buildTrackingProfile(user) {
  if (!user || user.role === 'admin' || user.email === 'admin@cat-cpns.id') return null;
  const isDemo = user.email === 'demo@cat-cpns.id';
  const userKey = isDemo ? `demo:${getDeviceId()}` : `email:${String(user.email).toLowerCase()}`;
  return {
    user_key: userKey,
    name: user.name,
    email: user.email,
    is_demo: isDemo,
    target_agency: user.target_agency,
    target_formation: user.target_formation,
    device_type: detectDeviceType(),
  };
}

function syncUserToCloud(user) {
  const profile = buildTrackingProfile(user);
  if (!profile) return;
  callEngine({ action: 'track_user', profile }).catch(() => {});
}

function syncAttemptToCloud(user, attempt) {
  const profile = buildTrackingProfile(user);
  if (!profile || !attempt) return;
  callEngine({
    action: 'track_attempt',
    profile,
    attempt: {
      mode: attempt.mode,
      title: attempt.title,
      total_score: attempt.total_score,
      max_score: attempt.max_score,
      projected_bkn_score: attempt.projected_bkn_score,
      passed_pg: attempt.passed_pg,
      completed_at: attempt.completed_at,
    },
  }).catch(() => {});
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function ensureDefaultUsers() {
  const users = readJson(STORAGE_KEYS.users, []);
  if (!users.some((u) => u.email === 'demo@cat-cpns.id')) {
    users.push({
      id: 1,
      name: 'Peserta Demo CPNS',
      email: 'demo@cat-cpns.id',
      password: 'cpns2026',
      role: 'user',
      target_agency: 'Instansi Pusat / Daerah',
      target_formation: 'Formasi Umum CPNS',
      created_at: new Date().toISOString(),
    });
    writeJson(STORAGE_KEYS.users, users);
  }
  return users;
}

function sanitizeUser(u) {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role || 'user',
    target_agency: u.target_agency,
    target_formation: u.target_formation,
    created_at: u.created_at,
  };
}

function getCurrentUserRecord() {
  const users = ensureDefaultUsers();
  const sess = readJson(STORAGE_KEYS.session, null);
  if (!sess?.userId) return null;
  return users.find((u) => u.id === sess.userId) || null;
}

async function callEngine(payload) {
  const res = await fetch('/api/engine', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Gagal menghubungi server ujian (${res.status})`);
  return data;
}

function getUserAttempts(userId) {
  const all = readJson(STORAGE_KEYS.attempts, []);
  return all.filter((a) => a.user_id === userId).sort((a, b) => b.id - a.id);
}

function getUserErrorIds(userId) {
  const map = readJson(STORAGE_KEYS.errors, {});
  return Array.isArray(map[String(userId)]) ? map[String(userId)] : [];
}

function updateUserErrorIds(userId, wrongIds = [], correctIds = []) {
  const map = readJson(STORAGE_KEYS.errors, {});
  const cur = new Set(Array.isArray(map[String(userId)]) ? map[String(userId)] : []);
  for (const id of correctIds) cur.delete(Number(id));
  for (const id of wrongIds) cur.add(Number(id));
  map[String(userId)] = Array.from(cur);
  writeJson(STORAGE_KEYS.errors, map);
}

export const vercelApi = {
  async me() {
    const user = getCurrentUserRecord();
    if (!user) throw new Error('Belum login');
    return { user: sanitizeUser(user) };
  },

  async login({ email, password }) {
    const users = ensureDefaultUsers();
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (cleanEmail === 'admin@cat-cpns.id') {
      await callEngine({ action: 'admin_login', email: cleanEmail, password: String(password) });
      let admin = users.find((u) => u.email === cleanEmail);
      if (!admin) {
        admin = {
          id: 2,
          name: 'Admin Bank Soal',
          email: cleanEmail,
          password: String(password),
          role: 'admin',
          target_agency: 'Administrator CAT CPNS',
          target_formation: 'Pengelola Bank Soal',
          created_at: new Date().toISOString(),
        };
        users.push(admin);
      } else {
        admin.password = String(password);
        admin.role = 'admin';
      }
      writeJson(STORAGE_KEYS.users, users);
      writeJson(STORAGE_KEYS.session, { userId: admin.id });
      return { user: sanitizeUser(admin) };
    }

    const found = users.find((u) => u.email === cleanEmail && u.password === String(password));
    if (!found) throw new Error('Email atau password salah.');
    writeJson(STORAGE_KEYS.session, { userId: found.id });
    syncUserToCloud(found);
    return { user: sanitizeUser(found) };
  },

  async register({ name, email, password, target_agency, target_formation }) {
    const users = ensureDefaultUsers();
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!name || !cleanEmail || !password) {
      throw new Error('Nama, email, dan password wajib diisi.');
    }
    if (String(password).length < 6) {
      throw new Error('Password minimal 6 karakter.');
    }
    if (users.some((u) => u.email === cleanEmail)) {
      throw new Error('Email sudah terdaftar di perangkat ini. Silakan login.');
    }
    const nextId = users.reduce((m, u) => Math.max(m, u.id), 2) + 1;
    const created = {
      id: nextId,
      name: String(name).trim(),
      email: cleanEmail,
      password: String(password),
      role: 'user',
      target_agency: String(target_agency || 'Instansi Pusat / Daerah').trim(),
      target_formation: String(target_formation || 'Formasi Umum CPNS').trim(),
      created_at: new Date().toISOString(),
    };
    users.push(created);
    writeJson(STORAGE_KEYS.users, users);
    writeJson(STORAGE_KEYS.session, { userId: created.id });
    syncUserToCloud(created);
    return { user: sanitizeUser(created) };
  },

  async logout() {
    localStorage.removeItem(STORAGE_KEYS.session);
    return { ok: true };
  },

  async updateProfile({ name, target_agency, target_formation }) {
    const users = ensureDefaultUsers();
    const cur = getCurrentUserRecord();
    if (!cur) throw new Error('Silakan login terlebih dahulu.');
    const idx = users.findIndex((u) => u.id === cur.id);
    users[idx] = {
      ...users[idx],
      name: String(name || cur.name).trim(),
      target_agency: String(target_agency || 'Instansi Pusat / Daerah').trim(),
      target_formation: String(target_formation || 'Formasi Umum CPNS').trim(),
    };
    writeJson(STORAGE_KEYS.users, users);
    syncUserToCloud(users[idx]);
    return { user: sanitizeUser(users[idx]) };
  },

  async dashboard() {
    const user = getCurrentUserRecord();
    if (!user) throw new Error('Silakan login terlebih dahulu.');
    syncUserToCloud(user);
    const catalog = await callEngine({ action: 'catalog' });
    const attempts = getUserAttempts(user.id);
    const completed = attempts.filter((a) => a.status === 'COMPLETED');
    const inProgress = attempts.find((a) => a.status === 'IN_PROGRESS') || null;
    const skdCompleted = completed.filter((a) => a.mode === 'CAT_SKD');
    const skbCompleted = completed.filter((a) => a.mode === 'CAT_SKB');

    const bestSkdProjected = skdCompleted.length
      ? Math.max(...skdCompleted.map((a) => a.projected_bkn_score || 0))
      : null;
    const bestSkbPct = skbCompleted.length
      ? Math.max(
          ...skbCompleted.map((a) => (a.max_score ? Math.round((a.total_score / a.max_score) * 100) : 0))
        )
      : null;

    const catAgg = {};
    for (const att of completed) {
      for (const c of att.breakdown?.categories || []) {
        if (!catAgg[c.category]) {
          catAgg[c.category] = {
            category: c.category,
            label: c.label,
            exam_type: c.exam_type,
            score: 0,
            max_score: 0,
          };
        }
        catAgg[c.category].score += c.score;
        catAgg[c.category].max_score += c.max_score;
      }
    }

    const categoryMastery = Object.values(catAgg).map((c) => ({
      ...c,
      accuracy: c.max_score ? Math.round((c.score / c.max_score) * 100) : 0,
    }));

    const wrongIds = getUserErrorIds(user.id);

    return {
      user: sanitizeUser(user),
      summary: {
        total_attempts: completed.length,
        best_skd_projected: bestSkdProjected,
        best_skb_pct: bestSkbPct,
        skd_passed_count: skdCompleted.filter((a) => a.passed_pg).length,
        error_bank_count: wrongIds.length,
        total_questions: catalog.total_questions,
      },
      counts_by_category: catalog.counts_by_category,
      subtopic_groups: catalog.subtopic_groups || [],
      category_mastery: categoryMastery,
      in_progress: inProgress,
      recent_attempts: attempts.slice(0, 30),
    };
  },

  async startExam({
    mode = 'CAT_SKD',
    category = null,
    cluster = null,
    subtopic_group = null,
    size = 'standard',
  }) {
    const user = getCurrentUserRecord();
    if (!user) throw new Error('Silakan login terlebih dahulu.');
    const pastAttempts = getUserAttempts(user.id).slice(0, 6);
    const seenIds = [];
    for (const a of pastAttempts) {
      for (const id of a.question_ids || []) seenIds.push(id);
    }
    const wrongIds = getUserErrorIds(user.id);
    const resolvedCluster =
      mode === 'CAT_SKB'
        ? cluster || detectSkbCluster(user.target_formation, user.target_agency)
        : null;

    const payload = await callEngine({
      action: 'start',
      mode,
      category,
      cluster: resolvedCluster,
      subtopic_group,
      size,
      seenIds,
      wrongIds,
    });

    const all = readJson(STORAGE_KEYS.attempts, []);
    const nextId = all.reduce((m, a) => Math.max(m, a.id), 0) + 1;
    const newAttempt = {
      id: nextId,
      user_id: user.id,
      mode,
      title: payload.title,
      category_filter: payload.category_filter ?? category ?? subtopic_group,
      status: 'IN_PROGRESS',
      question_ids: payload.question_ids,
      answers: {},
      flagged: [],
      duration_seconds: payload.duration_seconds,
      started_at: new Date().toISOString(),
      completed_at: null,
      score_twk: 0,
      score_tiu: 0,
      score_tkp: 0,
      score_skb: 0,
      total_score: 0,
      max_score: payload.question_ids.length * 5,
      projected_bkn_score: null,
      passed_pg: false,
      breakdown: null,
    };
    all.push(newAttempt);
    writeJson(STORAGE_KEYS.attempts, all);
    return { attempt_id: nextId };
  },

  async getExam(id) {
    const user = getCurrentUserRecord();
    if (!user) throw new Error('Silakan login terlebih dahulu.');
    const all = readJson(STORAGE_KEYS.attempts, []);
    const attempt = all.find((a) => a.id === Number(id) && a.user_id === user.id);
    if (!attempt) throw new Error('Sesi ujian tidak ditemukan.');

    if (attempt.status === 'COMPLETED') {
      const graded = await callEngine({
        action: 'grade',
        mode: attempt.mode,
        questionIds: attempt.question_ids,
        answers: attempt.answers || {},
      });
      return {
        attempt: { ...attempt, remaining_seconds: 0 },
        questions: graded.questions,
      };
    }

    const hydrated = await callEngine({
      action: 'hydrate_active',
      questionIds: attempt.question_ids,
    });
    const elapsed = Math.max(
      0,
      Math.floor((Date.now() - new Date(attempt.started_at).getTime()) / 1000)
    );
    return {
      attempt: {
        ...attempt,
        remaining_seconds: Math.max(0, attempt.duration_seconds - elapsed),
      },
      questions: hydrated.questions,
    };
  },

  async saveAnswer(id, { question_id, answer_key, flagged }) {
    const user = getCurrentUserRecord();
    if (!user) throw new Error('Silakan login terlebih dahulu.');
    const all = readJson(STORAGE_KEYS.attempts, []);
    const idx = all.findIndex((a) => a.id === Number(id) && a.user_id === user.id);
    if (idx === -1) throw new Error('Sesi ujian tidak ditemukan.');
    if (all[idx].status !== 'IN_PROGRESS') throw new Error('Ujian sudah selesai.');

    const answers = { ...(all[idx].answers || {}) };
    let flaggedList = [...(all[idx].flagged || [])];

    if (question_id !== undefined && answer_key !== undefined) {
      if (!answer_key) delete answers[String(question_id)];
      else answers[String(question_id)] = String(answer_key).toUpperCase();
    }
    if (question_id !== undefined && typeof flagged === 'boolean') {
      const qNum = Number(question_id);
      if (flagged && !flaggedList.includes(qNum)) flaggedList.push(qNum);
      else if (!flagged) flaggedList = flaggedList.filter((n) => n !== qNum);
    }

    all[idx] = { ...all[idx], answers, flagged: flaggedList };
    writeJson(STORAGE_KEYS.attempts, all);
    return { ok: true, answers, flagged: flaggedList };
  },

  async submitExam(id, body = {}) {
    const user = getCurrentUserRecord();
    if (!user) throw new Error('Silakan login terlebih dahulu.');
    const all = readJson(STORAGE_KEYS.attempts, []);
    const idx = all.findIndex((a) => a.id === Number(id) && a.user_id === user.id);
    if (idx === -1) throw new Error('Sesi ujian tidak ditemukan.');

    if (all[idx].status === 'IN_PROGRESS') {
      const finalAnswers = body.answers || all[idx].answers || {};
      const res = await callEngine({
        action: 'grade',
        mode: all[idx].mode,
        questionIds: all[idx].question_ids,
        answers: finalAnswers,
      });
      const s = res.scored;
      updateUserErrorIds(user.id, s.wrong_ids, s.correct_ids);
      all[idx] = {
        ...all[idx],
        status: 'COMPLETED',
        answers: finalAnswers,
        completed_at: new Date().toISOString(),
        score_twk: s.score_twk,
        score_tiu: s.score_tiu,
        score_tkp: s.score_tkp,
        score_skb: s.score_skb,
        total_score: s.total_score,
        max_score: s.max_score,
        projected_bkn_score: s.projected_bkn_score,
        passed_pg: s.passed_pg,
        breakdown: s.breakdown,
      };
      writeJson(STORAGE_KEYS.attempts, all);
      syncAttemptToCloud(user, all[idx]);
    }
    return { ok: true, attempt_id: Number(id) };
  },

  async listQuestions(params = {}) {
    const user = getCurrentUserRecord();
    if (!user || user.role !== 'admin') {
      throw new Error('Akses ditolak. Bank Soal hanya dapat diakses oleh Admin.');
    }
    return callEngine({
      action: 'admin_questions',
      adminEmail: user.email,
      adminPassword: user.password,
      ...params,
    });
  },

  async createQuestion() {
    throw new Error(
      'Penambahan soal permanen di versi Vercel dilakukan lewat file seed di GitHub (otomatis ter-deploy ke Vercel saat git push).'
    );
  },

  async importQuestions() {
    throw new Error(
      'Import soal permanen di versi Vercel dilakukan lewat file seed di GitHub (otomatis ter-deploy ke Vercel saat git push).'
    );
  },

  async listParticipants() {
    const user = getCurrentUserRecord();
    if (!user || user.role !== 'admin') {
      throw new Error('Akses ditolak. Daftar peserta hanya dapat diakses oleh Admin.');
    }
    const cloud = await callEngine({
      action: 'admin_participants',
      adminEmail: user.email,
      adminPassword: user.password,
    });
    if (cloud.configured) {
      return cloud;
    }

    // Fallback preview: tampilkan user yang tercatat di browser ini saat Supabase belum diset
    const localUsers = ensureDefaultUsers().filter((u) => u.role !== 'admin');
    const localAttempts = readJson(STORAGE_KEYS.attempts, []).filter((a) => a.status === 'COMPLETED');

    let registeredCount = 0;
    let demoCount = 0;
    let activeAttemptUsers = 0;
    let totalCompletedAttempts = 0;
    let skdPassedUsers = 0;

    const participants = localUsers.map((u) => {
      const list = localAttempts
        .filter((a) => a.user_id === u.id)
        .sort((a, b) => new Date(b.completed_at || 0).getTime() - new Date(a.completed_at || 0).getTime());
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
      const isDemo = u.email === 'demo@cat-cpns.id';

      if (isDemo) demoCount += 1;
      else registeredCount += 1;
      if (list.length > 0) activeAttemptUsers += 1;
      totalCompletedAttempts += list.length;
      if (skdPassedCount > 0) skdPassedUsers += 1;

      return {
        user_key: `browser:${u.id}`,
        name: u.name,
        email: u.email,
        is_demo: isDemo,
        target_agency: u.target_agency || 'Instansi Pusat / Daerah',
        target_formation: u.target_formation || 'Formasi Umum CPNS',
        device_type: detectDeviceType(),
        created_at: u.created_at,
        last_seen_at: list[0]?.completed_at || u.created_at,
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
          projected_bkn_score: a.projected_bkn_score,
          passed_pg: Boolean(a.passed_pg),
          completed_at: a.completed_at,
        })),
      };
    });

    return {
      source: cloud.source || 'unconfigured',
      configured: false,
      setup_error: cloud.setup_error || null,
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
  },
};
