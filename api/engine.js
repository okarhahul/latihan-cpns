import { SKD_QUESTIONS } from '../server/seed-skd.js';
import { SKD_EXTRA_QUESTIONS } from '../server/seed-skd-extra.js';
import { SKD_FIGURAL_AND_TKP_QUESTIONS } from '../server/seed-skd-figural-tkp.js';
import { TIU_2026_QUESTIONS } from '../server/seed-tiu-2026.js';
import { SKB_QUESTIONS } from '../server/seed-skb.js';
import { SKB_EXTRA_QUESTIONS } from '../server/seed-skb-extra.js';
import { SKB_HUKUM_QUESTIONS } from '../server/seed-skb-hukum.js';
import { SKB_KEUANGAN_QUESTIONS } from '../server/seed-skb-keuangan.js';
import { SKB_KESEHATAN_QUESTIONS } from '../server/seed-skb-kesehatan.js';
import { SKB_PENDIDIKAN_QUESTIONS } from '../server/seed-skb-pendidikan.js';
import { SKB_LAPANGAN_QUESTIONS } from '../server/seed-skb-lapangan.js';
import { SKB_CASE_STUDY_QUESTIONS } from '../server/seed-skb-cases.js';
import {
  CATEGORY_LABELS,
  SKB_CLUSTERS,
  SKD_SUBTOPIC_GROUPS,
  matchSubtopicGroup,
} from '../shared/skbClusters.js';
import {
  fetchSupabaseParticipants,
  isSupabaseConfigured,
  recordParticipantAttempt,
  upsertParticipant,
} from './supabaseStore.js';

const ALL_BANK = [
  ...SKD_QUESTIONS,
  ...SKD_EXTRA_QUESTIONS,
  ...SKD_FIGURAL_AND_TKP_QUESTIONS,
  ...TIU_2026_QUESTIONS,
  ...SKB_QUESTIONS,
  ...SKB_EXTRA_QUESTIONS,
  ...SKB_HUKUM_QUESTIONS,
  ...SKB_KEUANGAN_QUESTIONS,
  ...SKB_KESEHATAN_QUESTIONS,
  ...SKB_PENDIDIKAN_QUESTIONS,
  ...SKB_LAPANGAN_QUESTIONS,
  ...SKB_CASE_STUDY_QUESTIONS,
].map((q, idx) => ({
  ...q,
  id: idx + 1,
  category_label: CATEGORY_LABELS[q.category] || q.category,
}));

const BANK_MAP = new Map(ALL_BANK.map((q) => [q.id, q]));

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function stripAnswers(q) {
  return {
    id: q.id,
    code: q.code,
    exam_type: q.exam_type,
    category: q.category,
    category_label: q.category_label,
    subtopic: q.subtopic,
    difficulty: q.difficulty || 'Menengah',
    question_text: q.question_text,
    visual_svg: q.visual_svg || null,
    options: q.options.map(({ key, text, svg }) => ({
      key,
      text,
      ...(svg ? { svg } : {}),
    })),
  };
}

function pickSmart(allQuestions, category, limit, seenSet) {
  const matching = allQuestions.filter((q) => q.category === category);
  const unseen = shuffle(matching.filter((q) => !seenSet.has(q.id)));
  const seen = shuffle(matching.filter((q) => seenSet.has(q.id)));
  return [...unseen, ...seen].slice(0, limit);
}

function scoreQuestions(mode, questions, answers) {
  let scoreTwk = 0;
  let scoreTiu = 0;
  let scoreTkp = 0;
  let scoreSkb = 0;
  let maxTwk = 0;
  let maxTiu = 0;
  let maxTkp = 0;
  let maxSkb = 0;

  const categoryStats = {};
  const wrongIds = [];
  const correctIds = [];

  for (const q of questions) {
    if (!categoryStats[q.category]) {
      categoryStats[q.category] = {
        category: q.category,
        label: CATEGORY_LABELS[q.category] || q.category,
        exam_type: q.exam_type,
        total: 0,
        answered: 0,
        correct_or_max: 0,
        score: 0,
        max_score: 0,
      };
    }

    const stat = categoryStats[q.category];
    stat.total += 1;
    stat.max_score += 5;

    if (q.category === 'TWK') maxTwk += 5;
    else if (q.category === 'TIU') maxTiu += 5;
    else if (q.category === 'TKP') maxTkp += 5;
    else maxSkb += 5;

    const chosenKey = answers[String(q.id)];
    let pts = 0;
    if (chosenKey) {
      stat.answered += 1;
      const opt = q.options.find((o) => o.key === chosenKey);
      pts = opt ? Number(opt.score) : 0;
      stat.score += pts;
      if (pts === 5) stat.correct_or_max += 1;

      if (q.category === 'TWK') scoreTwk += pts;
      else if (q.category === 'TIU') scoreTiu += pts;
      else if (q.category === 'TKP') scoreTkp += pts;
      else scoreSkb += pts;
    }

    if (pts === 5) correctIds.push(q.id);
    else wrongIds.push(q.id);
  }

  const totalScore = scoreTwk + scoreTiu + scoreTkp + scoreSkb;
  const maxScore = maxTwk + maxTiu + maxTkp + maxSkb;

  let projectedBkn = null;
  let passedPg = false;
  let pgDetail = null;

  if (mode === 'CAT_SKD' && maxTwk > 0 && maxTiu > 0 && maxTkp > 0) {
    const projTwk = Math.round((scoreTwk / maxTwk) * 150);
    const projTiu = Math.round((scoreTiu / maxTiu) * 175);
    const projTkp = Math.round((scoreTkp / maxTkp) * 225);
    projectedBkn = projTwk + projTiu + projTkp;

    const passTwk = projTwk >= 65;
    const passTiu = projTiu >= 80;
    const passTkp = projTkp >= 166;
    passedPg = passTwk && passTiu && passTkp;

    pgDetail = {
      type: 'SKD_BKN',
      twk: { raw: scoreTwk, max_raw: maxTwk, projected: projTwk, pg: 65, max_bkn: 150, passed: passTwk },
      tiu: { raw: scoreTiu, max_raw: maxTiu, projected: projTiu, pg: 80, max_bkn: 175, passed: passTiu },
      tkp: { raw: scoreTkp, max_raw: maxTkp, projected: projTkp, pg: 166, max_bkn: 225, passed: passTkp },
      total_projected: projectedBkn,
      target_competitive: 400,
    };
  } else {
    const pct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
    projectedBkn = maxScore > 0 ? Math.round((totalScore / maxScore) * 500) : 0;
    passedPg = pct >= 70;
    pgDetail = {
      type: mode === 'CAT_SKB' ? 'SKB_PRANKOM' : 'DRILLING',
      percentage: pct,
      projected_500: projectedBkn,
      target_percentage: 80,
      passed: pct >= 70,
    };
  }

  return {
    score_twk: scoreTwk,
    score_tiu: scoreTiu,
    score_tkp: scoreTkp,
    score_skb: scoreSkb,
    total_score: totalScore,
    max_score: maxScore,
    projected_bkn_score: projectedBkn,
    passed_pg: passedPg,
    wrong_ids: wrongIds,
    correct_ids: correctIds,
    breakdown: {
      categories: Object.values(categoryStats),
      pg_detail: pgDetail,
    },
  };
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      mode: 'vercel',
      questions: ALL_BANK.length,
      cloud_tracking: isSupabaseConfigured(),
    });
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};
  const { action } = body;

  if (action === 'catalog') {
    const counts = {};
    const subCounts = {};
    for (const q of ALL_BANK) {
      if (!counts[q.category]) {
        counts[q.category] = {
          exam_type: q.exam_type,
          category: q.category,
          label: CATEGORY_LABELS[q.category] || q.category,
          count: 0,
        };
      }
      counts[q.category].count += 1;
      const gId = matchSubtopicGroup(q);
      subCounts[gId] = (subCounts[gId] || 0) + 1;
    }
    const subtopicGroups = SKD_SUBTOPIC_GROUPS.map((g) => ({
      id: g.id,
      exam_type: 'SKD',
      category: g.category,
      group: g.group,
      label: g.label,
      count: subCounts[g.id] || 0,
    })).filter((g) => g.count > 0);
    return res.status(200).json({
      total_questions: ALL_BANK.length,
      counts_by_category: Object.values(counts),
      subtopic_groups: subtopicGroups,
    });
  }

  if (action === 'start') {
    const {
      mode = 'CAT_SKD',
      category,
      cluster,
      subtopic_group,
      size = 'standard',
      seenIds = [],
      wrongIds = [],
    } = body;
    const seenSet = new Set(seenIds.map(Number));
    const isFull = size === 'full';
    let selected = [];
    let durationSeconds = 45 * 60;
    let title = 'Simulasi CAT BKN — SKD';
    let resolvedFilter = category || subtopic_group || null;

    if (mode === 'CAT_SKD') {
      // Resmi CAT BKN Full: 30 TWK + 35 TIU + 45 TKP = 110 Soal (100 Menit)
      const twk = pickSmart(ALL_BANK, 'TWK', isFull ? 30 : 15, seenSet);
      const tiu = pickSmart(ALL_BANK, 'TIU', isFull ? 35 : 15, seenSet);
      const tkp = pickSmart(ALL_BANK, 'TKP', isFull ? 45 : 15, seenSet);
      selected = [...twk, ...tiu, ...tkp];
      durationSeconds =
        selected.length >= 100
          ? 100 * 60
          : Math.max(20 * 60, Math.round((selected.length / 110) * 100) * 60);
      title = isFull
        ? `Simulasi CAT BKN Full — SKD (${selected.length} Soal)`
        : `Tryout Acak CAT BKN — SKD (${selected.length} Soal)`;
    } else if (mode === 'DRILLING_SUBTOPIC') {
      const groupMeta = SKD_SUBTOPIC_GROUPS.find((g) => g.id === subtopic_group);
      if (!groupMeta) {
        return res.status(400).json({ error: 'Pilih subtopik latihan yang valid.' });
      }
      resolvedFilter = groupMeta.id;
      const matching = ALL_BANK.filter(
        (q) => q.category === groupMeta.category && matchSubtopicGroup(q) === groupMeta.id
      );
      const unseen = shuffle(matching.filter((q) => !seenSet.has(q.id)));
      const seen = shuffle(matching.filter((q) => seenSet.has(q.id)));
      selected = [...unseen, ...seen].slice(0, 10);
      durationSeconds = Math.max(5 * 60, selected.length * 60);
      title = `Latihan ${groupMeta.label} (${selected.length} Soal)`;
    } else if (mode === 'CAT_SKB') {
      const clusterMeta = SKB_CLUSTERS[cluster] || SKB_CLUSTERS.HUKUM_KEBIJAKAN;
      resolvedFilter = clusterMeta.id;
      const cats = clusterMeta.categories;
      const perCat = isFull ? 50 : cats.length >= 4 ? 9 : 10;
      const picked = [];
      for (const catKey of cats) {
        picked.push(...pickSmart(ALL_BANK, catKey, perCat, seenSet));
      }
      selected = shuffle(picked);
      durationSeconds =
        selected.length >= 90
          ? 90 * 60
          : Math.max(15 * 60, Math.round(selected.length * 1.1) * 60);
      title = isFull
        ? `Simulasi CAT Full — SKB ${clusterMeta.shortName} (${selected.length} Soal)`
        : `Tryout Acak CAT — SKB ${clusterMeta.shortName} (${selected.length} Soal)`;
    } else if (mode === 'DRILLING') {
      if (!category || !CATEGORY_LABELS[category]) {
        return res.status(400).json({ error: 'Pilih kategori latihan yang valid.' });
      }
      selected = pickSmart(ALL_BANK, category, isFull ? 35 : 15, seenSet);
      durationSeconds = Math.max(10 * 60, selected.length * 60);
      title = `Drilling ${CATEGORY_LABELS[category]} (${selected.length} Soal)`;
    } else if (mode === 'ERROR_REVIEW') {
      const ids = shuffle(wrongIds.map(Number)).slice(0, 30);
      selected = ids.map((id) => BANK_MAP.get(id)).filter(Boolean);
      if (!selected.length) {
        return res.status(400).json({ error: 'Belum ada soal salah untuk direview.' });
      }
      durationSeconds = Math.max(10 * 60, selected.length * 60);
      title = `Review Error Log (${selected.length} Soal)`;
    } else {
      return res.status(400).json({ error: 'Mode ujian tidak dikenali.' });
    }

    return res.status(200).json({
      title,
      category_filter: resolvedFilter,
      duration_seconds: durationSeconds,
      question_ids: selected.map((q) => q.id),
      questions: selected.map(stripAnswers),
    });
  }

  if (action === 'hydrate_active') {
    const { questionIds = [] } = body;
    const questions = questionIds
      .map((id) => BANK_MAP.get(Number(id)))
      .filter(Boolean)
      .map(stripAnswers);
    return res.status(200).json({ questions });
  }

  if (action === 'grade') {
    const { mode = 'CAT_SKD', questionIds = [], answers = {} } = body;
    const questions = questionIds.map((id) => BANK_MAP.get(Number(id))).filter(Boolean);
    const scored = scoreQuestions(mode, questions, answers);
    return res.status(200).json({
      scored,
      questions,
    });
  }

  if (action === 'admin_login') {
    const { email, password } = body;
    const expectedPass = process.env.ADMIN_PASSWORD || 'admincpns2026';
    if (String(email || '').trim().toLowerCase() === 'admin@cat-cpns.id' && password === expectedPass) {
      return res.status(200).json({ ok: true });
    }
    return res.status(401).json({ error: 'Email atau password salah.' });
  }

  if (action === 'admin_questions') {
    const { adminEmail, adminPassword, exam_type, category, search } = body;
    const expectedPass = process.env.ADMIN_PASSWORD || 'admincpns2026';
    if (String(adminEmail).toLowerCase() !== 'admin@cat-cpns.id' || adminPassword !== expectedPass) {
      return res.status(403).json({ error: 'Akses ditolak. Hanya Admin yang dapat membuka Bank Soal.' });
    }
    let list = ALL_BANK;
    if (exam_type) list = list.filter((q) => q.exam_type === exam_type);
    if (category) list = list.filter((q) => q.category === category);
    if (search) {
      const s = String(search).toLowerCase();
      list = list.filter(
        (q) =>
          q.question_text.toLowerCase().includes(s) ||
          q.subtopic.toLowerCase().includes(s) ||
          String(q.code || '').toLowerCase().includes(s)
      );
    }
    return res.status(200).json({ questions: list });
  }

  if (action === 'track_user') {
    const { profile } = body;
    if (!profile || String(profile.email || '').toLowerCase() === 'admin@cat-cpns.id') {
      return res.status(200).json({ ok: true, synced: false });
    }
    try {
      const result = await upsertParticipant(profile);
      return res.status(200).json({ ok: true, ...result });
    } catch (err) {
      return res.status(200).json({ ok: true, synced: false, note: err.message });
    }
  }

  if (action === 'track_attempt') {
    const { profile, attempt } = body;
    if (!profile || !attempt || String(profile.email || '').toLowerCase() === 'admin@cat-cpns.id') {
      return res.status(200).json({ ok: true, synced: false });
    }
    try {
      const result = await recordParticipantAttempt(profile, attempt);
      return res.status(200).json({ ok: true, ...result });
    } catch (err) {
      return res.status(200).json({ ok: true, synced: false, note: err.message });
    }
  }

  if (action === 'admin_participants') {
    const { adminEmail, adminPassword } = body;
    const expectedPass = process.env.ADMIN_PASSWORD || 'admincpns2026';
    if (String(adminEmail).toLowerCase() !== 'admin@cat-cpns.id' || adminPassword !== expectedPass) {
      return res.status(403).json({ error: 'Akses ditolak. Hanya Admin yang dapat melihat daftar peserta.' });
    }
    if (!isSupabaseConfigured()) {
      return res.status(200).json({
        source: 'unconfigured',
        configured: false,
        summary: {
          total_participants: 0,
          registered_count: 0,
          demo_count: 0,
          active_attempt_users: 0,
          total_completed_attempts: 0,
          skd_passed_users: 0,
        },
        participants: [],
      });
    }
    try {
      const data = await fetchSupabaseParticipants();
      return res.status(200).json(data);
    } catch (err) {
      return res.status(200).json({
        source: 'supabase_error',
        configured: false,
        setup_error: err.message,
        summary: {
          total_participants: 0,
          registered_count: 0,
          demo_count: 0,
          active_attempt_users: 0,
          total_completed_attempts: 0,
          skd_passed_users: 0,
        },
        participants: [],
      });
    }
  }

  return res.status(400).json({ error: 'Action tidak dikenali.' });
}
