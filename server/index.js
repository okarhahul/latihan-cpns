import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db } from './db.js';
import {
  clearSessionCookie,
  createSession,
  deleteSession,
  getTokenFromRequest,
  hashPassword,
  requireAdmin,
  requireAuth,
  setSessionCookie,
  verifyPassword,
} from './auth.js';
import { seedDatabase } from './seed.js';
import {
  CATEGORY_LABELS,
  SKB_CLUSTERS,
  SKD_SUBTOPIC_GROUPS,
  detectSkbCluster,
  matchSubtopicGroup,
} from '../shared/skbClusters.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');

seedDatabase();

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '5mb' }));

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function hydrateQuestionsByIds(ids, includeAnswers = false) {
  if (!ids.length) return [];
  const placeholders = ids.map(() => '?').join(',');
  const rows = db
    .prepare(
      `SELECT id, code, exam_type, category, subtopic, question_text, visual_svg, options_json, correct_key, explanation, difficulty
       FROM questions WHERE id IN (${placeholders})`
    )
    .all(...ids);

  const map = new Map(rows.map((r) => [r.id, r]));
  return ids
    .map((id) => map.get(id))
    .filter(Boolean)
    .map((q) => {
      const parsedOptions = JSON.parse(q.options_json);
      return {
        id: q.id,
        code: q.code,
        exam_type: q.exam_type,
        category: q.category,
        category_label: CATEGORY_LABELS[q.category] || q.category,
        subtopic: q.subtopic,
        difficulty: q.difficulty,
        question_text: q.question_text,
        visual_svg: q.visual_svg || null,
        options: includeAnswers
          ? parsedOptions
          : parsedOptions.map(({ key, text, svg }) => ({
              key,
              text,
              ...(svg ? { svg } : {}),
            })),
        ...(includeAnswers
          ? {
              correct_key: q.correct_key,
              explanation: q.explanation,
            }
          : {}),
      };
    });
}

function scoreAttempt(attemptRow) {
  const questionIds = JSON.parse(attemptRow.question_ids_json);
  const answers = JSON.parse(attemptRow.answers_json || '{}');
  const questions = hydrateQuestionsByIds(questionIds, true);

  let scoreTwk = 0;
  let scoreTiu = 0;
  let scoreTkp = 0;
  let scoreSkb = 0;
  let maxTwk = 0;
  let maxTiu = 0;
  let maxTkp = 0;
  let maxSkb = 0;

  const categoryStats = {};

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
    if (chosenKey) {
      stat.answered += 1;
      const opt = q.options.find((o) => o.key === chosenKey);
      const pts = opt ? Number(opt.score) : 0;
      stat.score += pts;
      if (pts === 5) stat.correct_or_max += 1;

      if (q.category === 'TWK') scoreTwk += pts;
      else if (q.category === 'TIU') scoreTiu += pts;
      else if (q.category === 'TKP') scoreTkp += pts;
      else scoreSkb += pts;
    }
  }

  const totalScore = scoreTwk + scoreTiu + scoreTkp + scoreSkb;
  const maxScore = maxTwk + maxTiu + maxTkp + maxSkb;

  // Proyeksi ke skala resmi CAT BKN (SKD: TWK 150 / PG 65, TIU 175 / PG 80, TKP 225 / PG 166 -> Total 550)
  let projectedBkn = null;
  let passedPg = 0;
  let pgDetail = null;

  if (attemptRow.mode === 'CAT_SKD' && maxTwk > 0 && maxTiu > 0 && maxTkp > 0) {
    const projTwk = Math.round((scoreTwk / maxTwk) * 150);
    const projTiu = Math.round((scoreTiu / maxTiu) * 175);
    const projTkp = Math.round((scoreTkp / maxTkp) * 225);
    projectedBkn = projTwk + projTiu + projTkp;

    const passTwk = projTwk >= 65;
    const passTiu = projTiu >= 80;
    const passTkp = projTkp >= 166;
    passedPg = passTwk && passTiu && passTkp ? 1 : 0;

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
    passedPg = pct >= 70 ? 1 : 0;
    pgDetail = {
      type: attemptRow.mode === 'CAT_SKB' ? 'SKB_PRANKOM' : 'DRILLING',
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
    breakdown: {
      categories: Object.values(categoryStats),
      pg_detail: pgDetail,
    },
  };
}

// ==================== HEALTH ====================
app.get('/api/health', (_req, res) => {
  const qCount = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
  res.json({ ok: true, questions: qCount, timestamp: new Date().toISOString() });
});

// ==================== AUTH ====================
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, target_agency, target_formation } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Nama, email, dan password wajib diisi.' });
  }
  const cleanEmail = String(email).trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Format email tidak valid.' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: 'Password minimal 6 karakter.' });
  }

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(cleanEmail);
  if (existing) {
    return res.status(409).json({ error: 'Email sudah terdaftar. Silakan login.' });
  }

  const result = db
    .prepare(
      `INSERT INTO users (name, email, password_hash, target_agency, target_formation)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(
      String(name).trim(),
      cleanEmail,
      hashPassword(String(password)),
      String(target_agency || 'Instansi Pusat / Daerah').trim(),
      String(target_formation || 'Formasi Umum CPNS').trim()
    );

  const userId = Number(result.lastInsertRowid);
  const { token } = createSession(userId);
  setSessionCookie(res, token);

  const user = db
    .prepare('SELECT id, name, email, role, target_agency, target_formation, created_at FROM users WHERE id = ?')
    .get(userId);

  return res.status(201).json({ user });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email dan password wajib diisi.' });
  }
  const cleanEmail = String(email).trim().toLowerCase();
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);
  if (!user || !verifyPassword(String(password), user.password_hash)) {
    return res.status(401).json({ error: 'Email atau password salah.' });
  }

  const { token } = createSession(user.id);
  setSessionCookie(res, token);

  return res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role || 'user',
      target_agency: user.target_agency,
      target_formation: user.target_formation,
      created_at: user.created_at,
    },
  });
});

app.post('/api/auth/logout', (req, res) => {
  const token = getTokenFromRequest(req);
  deleteSession(token);
  clearSessionCookie(res);
  res.json({ ok: true });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

app.patch('/api/auth/profile', requireAuth, (req, res) => {
  const { name, target_agency, target_formation } = req.body || {};
  const nextName = String(name || req.user.name).trim();
  const nextAgency = String(target_agency || 'Instansi Pusat / Daerah').trim();
  const nextFormation = String(target_formation || 'Formasi Umum CPNS').trim();

  if (!nextName) {
    return res.status(400).json({ error: 'Nama tidak boleh kosong.' });
  }

  db.prepare(
    'UPDATE users SET name = ?, target_agency = ?, target_formation = ? WHERE id = ?'
  ).run(nextName, nextAgency, nextFormation, req.user.id);

  const user = db
    .prepare('SELECT id, name, email, role, target_agency, target_formation, created_at FROM users WHERE id = ?')
    .get(req.user.id);

  return res.json({ user });
});

// ==================== DASHBOARD ====================
app.get('/api/dashboard', requireAuth, (req, res) => {
  const userId = req.user.id;

  const countsByCategory = db
    .prepare(
      `SELECT exam_type, category, COUNT(*) as count
       FROM questions
       GROUP BY exam_type, category
       ORDER BY exam_type, category`
    )
    .all()
    .map((r) => ({
      ...r,
      label: CATEGORY_LABELS[r.category] || r.category,
    }));

  const attempts = db
    .prepare(
      `SELECT id, mode, title, category_filter, status, duration_seconds, started_at, completed_at,
              score_twk, score_tiu, score_tkp, score_skb, total_score, max_score,
              projected_bkn_score, passed_pg, breakdown_json
       FROM exam_attempts
       WHERE user_id = ?
       ORDER BY id DESC
       LIMIT 30`
    )
    .all(userId)
    .map((a) => ({
      ...a,
      passed_pg: Boolean(a.passed_pg),
      breakdown: a.breakdown_json ? JSON.parse(a.breakdown_json) : null,
    }));

  const completed = attempts.filter((a) => a.status === 'COMPLETED');
  const inProgress = attempts.find((a) => a.status === 'IN_PROGRESS') || null;
  const skdCompleted = completed.filter((a) => a.mode === 'CAT_SKD');
  const skbCompleted = completed.filter((a) => a.mode === 'CAT_SKB');

  const bestSkdProjected = skdCompleted.length
    ? Math.max(...skdCompleted.map((a) => a.projected_bkn_score || 0))
    : null;
  const bestSkbPct = skbCompleted.length
    ? Math.max(...skbCompleted.map((a) => (a.max_score ? Math.round((a.total_score / a.max_score) * 100) : 0)))
    : null;

  // Aggregate accuracy per category across completed attempts
  const catAgg = {};
  for (const att of completed) {
    const cats = att.breakdown?.categories || [];
    for (const c of cats) {
      if (!catAgg[c.category]) {
        catAgg[c.category] = {
          category: c.category,
          label: CATEGORY_LABELS[c.category] || c.category,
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

  // Subtopic granular counts for Latihan Subtopik page
  const allMeta = db.prepare('SELECT id, exam_type, category, subtopic FROM questions').all();
  const subCountMap = {};
  for (const row of allMeta) {
    const gId = matchSubtopicGroup(row);
    subCountMap[gId] = (subCountMap[gId] || 0) + 1;
  }
  const subtopicGroups = SKD_SUBTOPIC_GROUPS.map((g) => ({
    id: g.id,
    exam_type: 'SKD',
    category: g.category,
    group: g.group,
    label: g.label,
    count: subCountMap[g.id] || 0,
  })).filter((g) => g.count > 0);

  // Count wrong/sub-optimal question IDs for Error Review
  const wrongIds = getWrongQuestionIdsForUser(userId);

  res.json({
    user: req.user,
    summary: {
      total_attempts: completed.length,
      best_skd_projected: bestSkdProjected,
      best_skb_pct: bestSkbPct,
      skd_passed_count: skdCompleted.filter((a) => a.passed_pg).length,
      error_bank_count: wrongIds.length,
      total_questions: countsByCategory.reduce((acc, c) => acc + c.count, 0),
    },
    counts_by_category: countsByCategory,
    subtopic_groups: subtopicGroups,
    category_mastery: categoryMastery,
    in_progress: inProgress,
    recent_attempts: attempts.slice(0, 30),
  });
});

function getWrongQuestionIdsForUser(userId) {
  const rows = db
    .prepare(
      `SELECT question_ids_json, answers_json
       FROM exam_attempts
       WHERE user_id = ? AND status = 'COMPLETED'
       ORDER BY id DESC
       LIMIT 20`
    )
    .all(userId);

  const latestStatus = new Map();
  for (const row of rows) {
    const qIds = JSON.parse(row.question_ids_json);
    const ans = JSON.parse(row.answers_json || '{}');
    const hydrated = hydrateQuestionsByIds(qIds, true);
    for (const q of hydrated) {
      if (latestStatus.has(q.id)) continue; // keep most recent attempt result
      const chosen = ans[String(q.id)];
      const opt = q.options.find((o) => o.key === chosen);
      const pts = opt ? Number(opt.score) : 0;
      latestStatus.set(q.id, pts === 5);
    }
  }

  const wrong = [];
  for (const [qId, isPerfect] of latestStatus.entries()) {
    if (!isPerfect) wrong.push(qId);
  }
  return wrong;
}

function getRecentSeenQuestionIds(userId) {
  const rows = db
    .prepare(
      `SELECT question_ids_json
       FROM exam_attempts
       WHERE user_id = ?
       ORDER BY id DESC
       LIMIT 6`
    )
    .all(userId);
  const seen = new Set();
  for (const r of rows) {
    for (const id of JSON.parse(r.question_ids_json || '[]')) {
      seen.add(Number(id));
    }
  }
  return seen;
}

function pickSmartQuestions(category, limit, seenSet) {
  const allIds = db
    .prepare('SELECT id FROM questions WHERE category = ?')
    .all(category)
    .map((r) => Number(r.id));

  const unseen = shuffle(allIds.filter((id) => !seenSet.has(id)));
  const seen = shuffle(allIds.filter((id) => seenSet.has(id)));
  return [...unseen, ...seen].slice(0, limit);
}

// ==================== EXAMS ====================
app.post('/api/exams/start', requireAuth, (req, res) => {
  const { mode = 'CAT_SKD', category, cluster, subtopic_group, size = 'standard' } = req.body || {};
  const userId = req.user.id;
  const seenSet = getRecentSeenQuestionIds(userId);
  const isFull = size === 'full';

  let questionIds = [];
  let durationSeconds = 45 * 60;
  let title = 'Simulasi CAT BKN — SKD';
  let categoryFilter = null;

  if (mode === 'CAT_SKD') {
    // Resmi CAT BKN Full: 30 TWK + 35 TIU + 45 TKP = 110 Soal (100 Menit)
    const twkLimit = isFull ? 30 : 15;
    const tiuLimit = isFull ? 35 : 15;
    const tkpLimit = isFull ? 45 : 15;
    const twk = pickSmartQuestions('TWK', twkLimit, seenSet);
    const tiu = pickSmartQuestions('TIU', tiuLimit, seenSet);
    const tkp = pickSmartQuestions('TKP', tkpLimit, seenSet);
    questionIds = [...twk, ...tiu, ...tkp];
    durationSeconds =
      questionIds.length >= 100
        ? 100 * 60
        : Math.max(20 * 60, Math.round((questionIds.length / 110) * 100) * 60);
    title = isFull
      ? `Simulasi CAT BKN Full — SKD (${questionIds.length} Soal)`
      : `Tryout Acak CAT BKN — SKD (${questionIds.length} Soal)`;
  } else if (mode === 'DRILLING_SUBTOPIC') {
    const groupMeta = SKD_SUBTOPIC_GROUPS.find((g) => g.id === subtopic_group);
    if (!groupMeta) {
      return res.status(400).json({ error: 'Pilih subtopik latihan yang valid.' });
    }
    categoryFilter = groupMeta.id;
    const allInCat = db
      .prepare('SELECT id, exam_type, category, subtopic FROM questions WHERE category = ?')
      .all(groupMeta.category);
    const matchedIds = allInCat
      .filter((r) => matchSubtopicGroup(r) === groupMeta.id)
      .map((r) => Number(r.id));
    const unseen = shuffle(matchedIds.filter((id) => !seenSet.has(id)));
    const seen = shuffle(matchedIds.filter((id) => seenSet.has(id)));
    questionIds = [...unseen, ...seen].slice(0, 10);
    durationSeconds = Math.max(5 * 60, questionIds.length * 60);
    title = `Latihan ${groupMeta.label} (${questionIds.length} Soal)`;
  } else if (mode === 'CAT_SKB') {
    const resolvedClusterId =
      cluster && SKB_CLUSTERS[cluster]
        ? cluster
        : detectSkbCluster(req.user.target_formation, req.user.target_agency);
    const clusterMeta = SKB_CLUSTERS[resolvedClusterId] || SKB_CLUSTERS.HUKUM_KEBIJAKAN;
    categoryFilter = clusterMeta.id;

    const cats = clusterMeta.categories;
    const perCat = isFull ? 50 : cats.length >= 4 ? 9 : 10;
    const picked = [];
    for (const catKey of cats) {
      picked.push(...pickSmartQuestions(catKey, perCat, seenSet));
    }
    questionIds = shuffle(picked);
    durationSeconds =
      questionIds.length >= 90
        ? 90 * 60
        : Math.max(15 * 60, Math.round(questionIds.length * 1.1) * 60);
    title = isFull
      ? `Simulasi CAT Full — SKB ${clusterMeta.shortName} (${questionIds.length} Soal)`
      : `Tryout Acak CAT — SKB ${clusterMeta.shortName} (${questionIds.length} Soal)`;
  } else if (mode === 'DRILLING') {
    if (!category || !CATEGORY_LABELS[category]) {
      return res.status(400).json({ error: 'Pilih kategori latihan yang valid.' });
    }
    categoryFilter = category;
    questionIds = pickSmartQuestions(category, isFull ? 35 : 15, seenSet);
    durationSeconds = Math.max(10 * 60, questionIds.length * 60);
    title = `Drilling ${CATEGORY_LABELS[category]} (${questionIds.length} Soal)`;
  } else if (mode === 'ERROR_REVIEW') {
    const wrongIds = getWrongQuestionIdsForUser(userId);
    if (!wrongIds.length) {
      return res.status(400).json({ error: 'Belum ada soal salah untuk direview. Kerjakan tryout terlebih dahulu!' });
    }
    questionIds = shuffle(wrongIds).slice(0, 30);
    durationSeconds = Math.max(10 * 60, questionIds.length * 60);
    title = `Review Error Log (${questionIds.length} Soal)`;
  } else {
    return res.status(400).json({ error: 'Mode ujian tidak dikenali.' });
  }

  if (!questionIds.length) {
    return res.status(400).json({ error: 'Bank soal untuk kategori ini masih kosong.' });
  }

  const startedAt = new Date().toISOString();
  const result = db
    .prepare(
      `INSERT INTO exam_attempts (
        user_id, mode, title, category_filter, status, question_ids_json,
        answers_json, flagged_json, duration_seconds, started_at, max_score
      ) VALUES (?, ?, ?, ?, 'IN_PROGRESS', ?, '{}', '[]', ?, ?, ?)`
    )
    .run(
      userId,
      mode,
      title,
      categoryFilter,
      JSON.stringify(questionIds),
      durationSeconds,
      startedAt,
      questionIds.length * 5
    );

  const attemptId = Number(result.lastInsertRowid);
  return res.status(201).json({ attempt_id: attemptId });
});

app.get('/api/exams/:id', requireAuth, (req, res) => {
  const attemptId = Number(req.params.id);
  const row = db
    .prepare('SELECT * FROM exam_attempts WHERE id = ? AND user_id = ?')
    .get(attemptId, req.user.id);

  if (!row) {
    return res.status(404).json({ error: 'Sesi ujian tidak ditemukan.' });
  }

  const isCompleted = row.status === 'COMPLETED';
  const questionIds = JSON.parse(row.question_ids_json);
  const questions = hydrateQuestionsByIds(questionIds, isCompleted);
  const elapsedSeconds = Math.max(
    0,
    Math.floor((Date.now() - new Date(row.started_at).getTime()) / 1000)
  );
  const remainingSeconds = isCompleted ? 0 : Math.max(0, row.duration_seconds - elapsedSeconds);

  return res.json({
    attempt: {
      id: row.id,
      mode: row.mode,
      title: row.title,
      category_filter: row.category_filter,
      status: row.status,
      duration_seconds: row.duration_seconds,
      remaining_seconds: remainingSeconds,
      started_at: row.started_at,
      completed_at: row.completed_at,
      answers: JSON.parse(row.answers_json || '{}'),
      flagged: JSON.parse(row.flagged_json || '[]'),
      score_twk: row.score_twk,
      score_tiu: row.score_tiu,
      score_tkp: row.score_tkp,
      score_skb: row.score_skb,
      total_score: row.total_score,
      max_score: row.max_score,
      projected_bkn_score: row.projected_bkn_score,
      passed_pg: Boolean(row.passed_pg),
      breakdown: row.breakdown_json ? JSON.parse(row.breakdown_json) : null,
    },
    questions,
  });
});

app.patch('/api/exams/:id/answer', requireAuth, (req, res) => {
  const attemptId = Number(req.params.id);
  const { question_id, answer_key, flagged } = req.body || {};

  const row = db
    .prepare('SELECT * FROM exam_attempts WHERE id = ? AND user_id = ?')
    .get(attemptId, req.user.id);

  if (!row) return res.status(404).json({ error: 'Sesi ujian tidak ditemukan.' });
  if (row.status !== 'IN_PROGRESS') {
    return res.status(400).json({ error: 'Ujian ini sudah selesai.' });
  }

  const answers = JSON.parse(row.answers_json || '{}');
  let flaggedList = JSON.parse(row.flagged_json || '[]');

  if (question_id !== undefined && answer_key !== undefined) {
    if (answer_key === null || answer_key === '') {
      delete answers[String(question_id)];
    } else {
      answers[String(question_id)] = String(answer_key).toUpperCase();
    }
  }

  if (question_id !== undefined && typeof flagged === 'boolean') {
    const qIdNum = Number(question_id);
    if (flagged && !flaggedList.includes(qIdNum)) {
      flaggedList.push(qIdNum);
    } else if (!flagged) {
      flaggedList = flaggedList.filter((id) => id !== qIdNum);
    }
  }

  db.prepare('UPDATE exam_attempts SET answers_json = ?, flagged_json = ? WHERE id = ?').run(
    JSON.stringify(answers),
    JSON.stringify(flaggedList),
    attemptId
  );

  return res.json({ ok: true, answers, flagged: flaggedList });
});

app.post('/api/exams/:id/submit', requireAuth, (req, res) => {
  const attemptId = Number(req.params.id);
  const row = db
    .prepare('SELECT * FROM exam_attempts WHERE id = ? AND user_id = ?')
    .get(attemptId, req.user.id);

  if (!row) return res.status(404).json({ error: 'Sesi ujian tidak ditemukan.' });

  // Merge optional final answers sent on submit
  if (req.body?.answers && typeof req.body.answers === 'object' && row.status === 'IN_PROGRESS') {
    row.answers_json = JSON.stringify(req.body.answers);
  }

  if (row.status === 'IN_PROGRESS') {
    const scored = scoreAttempt(row);
    const completedAt = new Date().toISOString();

    db.prepare(
      `UPDATE exam_attempts
       SET status = 'COMPLETED',
           answers_json = ?,
           completed_at = ?,
           score_twk = ?,
           score_tiu = ?,
           score_tkp = ?,
           score_skb = ?,
           total_score = ?,
           max_score = ?,
           projected_bkn_score = ?,
           passed_pg = ?,
           breakdown_json = ?
       WHERE id = ?`
    ).run(
      row.answers_json,
      completedAt,
      scored.score_twk,
      scored.score_tiu,
      scored.score_tkp,
      scored.score_skb,
      scored.total_score,
      scored.max_score,
      scored.projected_bkn_score,
      scored.passed_pg,
      JSON.stringify(scored.breakdown),
      attemptId
    );
  }

  return res.json({ ok: true, attempt_id: attemptId });
});

// ==================== BANK SOAL & IMPORT (ADMIN ONLY) ====================
app.get('/api/questions', requireAuth, requireAdmin, (req, res) => {
  const { exam_type, category, search } = req.query;
  const clauses = [];
  const params = [];

  if (exam_type) {
    clauses.push('exam_type = ?');
    params.push(String(exam_type));
  }
  if (category) {
    clauses.push('category = ?');
    params.push(String(category));
  }
  if (search) {
    clauses.push('(question_text LIKE ? OR subtopic LIKE ? OR code LIKE ?)');
    const q = `%${String(search).trim()}%`;
    params.push(q, q, q);
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db
    .prepare(
      `SELECT id, code, exam_type, category, subtopic, difficulty, question_text, options_json, correct_key, explanation, created_at
       FROM questions ${where}
       ORDER BY id DESC
       LIMIT 200`
    )
    .all(...params)
    .map((r) => ({
      ...r,
      category_label: CATEGORY_LABELS[r.category] || r.category,
      options: JSON.parse(r.options_json),
    }));

  res.json({ questions: rows });
});

function validateAndInsertQuestion(q, userId) {
  const examType = String(q.exam_type || '').toUpperCase();
  const category = String(q.category || '').toUpperCase();
  if (!['SKD', 'SKB'].includes(examType)) {
    throw new Error('exam_type harus SKD atau SKB.');
  }
  if (!CATEGORY_LABELS[category]) {
    throw new Error(`Kategori "${category}" tidak valid.`);
  }
  if (!q.question_text || !Array.isArray(q.options) || q.options.length < 4) {
    throw new Error('Teks soal dan minimal 4 pilihan jawaban wajib diisi.');
  }
  const normalizedOptions = q.options.map((o) => ({
    key: String(o.key).toUpperCase(),
    text: String(o.text).trim(),
    score:
      category === 'TKP'
        ? Number(o.score) || 1
        : String(o.key).toUpperCase() === String(q.correct_key).toUpperCase()
        ? 5
        : 0,
  }));

  const correctKey =
    category === 'TKP'
      ? normalizedOptions.reduce((best, cur) => (cur.score > best.score ? cur : best), normalizedOptions[0]).key
      : String(q.correct_key || 'A').toUpperCase();

  const code = q.code ? String(q.code).trim() : `USR-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const res = db
    .prepare(
      `INSERT INTO questions (
        code, exam_type, category, subtopic, question_text, options_json,
        correct_key, explanation, difficulty, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      code,
      examType,
      category,
      String(q.subtopic || 'Umum').trim(),
      String(q.question_text).trim(),
      JSON.stringify(normalizedOptions),
      correctKey,
      String(q.explanation || 'Belum ada pembahasan.').trim(),
      String(q.difficulty || 'Menengah').trim(),
      userId
    );
  return Number(res.lastInsertRowid);
}

app.post('/api/questions', requireAuth, requireAdmin, (req, res) => {
  try {
    const id = validateAndInsertQuestion(req.body, req.user.id);
    return res.status(201).json({ id, ok: true });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

app.post('/api/questions/import', requireAuth, requireAdmin, (req, res) => {
  const { questions } = req.body || {};
  if (!Array.isArray(questions) || !questions.length) {
    return res.status(400).json({ error: 'Kirim array JSON di field "questions".' });
  }
  let imported = 0;
  const errors = [];
  for (let i = 0; i < questions.length; i += 1) {
    try {
      validateAndInsertQuestion(questions[i], req.user.id);
      imported += 1;
    } catch (err) {
      errors.push(`Item #${i + 1}: ${err.message}`);
    }
  }
  return res.status(201).json({ imported, errors });
});

// ==================== MONITOR PESERTA (ADMIN ONLY) ====================
app.get('/api/admin/participants', requireAuth, requireAdmin, (req, res) => {
  const userRows = db
    .prepare(
      `SELECT id, name, email, role, target_agency, target_formation, created_at
       FROM users
       WHERE role != 'admin'
       ORDER BY id DESC`
    )
    .all();

  const attemptRows = db
    .prepare(
      `SELECT id, user_id, mode, title, total_score, max_score, projected_bkn_score, passed_pg, completed_at
       FROM attempts
       WHERE status = 'COMPLETED'
       ORDER BY completed_at DESC`
    )
    .all();

  const attemptsByUser = new Map();
  for (const att of attemptRows) {
    if (!attemptsByUser.has(att.user_id)) attemptsByUser.set(att.user_id, []);
    attemptsByUser.get(att.user_id).push(att);
  }

  let registeredCount = 0;
  let demoCount = 0;
  let activeAttemptUsers = 0;
  let totalCompletedAttempts = 0;
  let skdPassedUsers = 0;

  const participants = userRows.map((u) => {
    const list = attemptsByUser.get(u.id) || [];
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
      user_key: `local:${u.id}`,
      name: u.name,
      email: u.email,
      is_demo: isDemo,
      target_agency: u.target_agency || 'Instansi Pusat / Daerah',
      target_formation: u.target_formation || 'Formasi Umum CPNS',
      device_type: 'Server Lokal',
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

  return res.json({
    source: 'sqlite',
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
  });
});

// ==================== PRODUCTION STATIC FRONTEND ====================
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

const PORT = Number(process.env.PORT || 3001);
app.listen(PORT, () => {
  console.log(`[CAT CPNS Simulator] Server berjalan di http://localhost:${PORT}`);
});
