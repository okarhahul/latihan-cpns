import { db } from './db.js';
import { hashPassword } from './auth.js';
import { SKD_QUESTIONS } from './seed-skd.js';
import { SKD_EXTRA_QUESTIONS } from './seed-skd-extra.js';
import { SKD_FIGURAL_AND_TKP_QUESTIONS } from './seed-skd-figural-tkp.js';
import { TIU_2026_QUESTIONS } from './seed-tiu-2026.js';
import { SKB_QUESTIONS } from './seed-skb.js';
import { SKB_EXTRA_QUESTIONS } from './seed-skb-extra.js';
import { SKB_HUKUM_QUESTIONS } from './seed-skb-hukum.js';
import { SKB_KEUANGAN_QUESTIONS } from './seed-skb-keuangan.js';
import { SKB_KESEHATAN_QUESTIONS } from './seed-skb-kesehatan.js';
import { SKB_PENDIDIKAN_QUESTIONS } from './seed-skb-pendidikan.js';
import { SKB_LAPANGAN_QUESTIONS } from './seed-skb-lapangan.js';
import { SKB_CASE_STUDY_QUESTIONS } from './seed-skb-cases.js';

export function seedDatabase() {
  const allQuestions = [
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
  ];
  const insertStmt = db.prepare(`
    INSERT OR IGNORE INTO questions (
      code, exam_type, category, subtopic, question_text, visual_svg,
      options_json, correct_key, explanation, difficulty
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  let inserted = 0;
  for (const q of allQuestions) {
    const res = insertStmt.run(
      q.code,
      q.exam_type,
      q.category,
      q.subtopic,
      q.question_text,
      q.visual_svg || null,
      JSON.stringify(q.options),
      q.correct_key,
      q.explanation,
      q.difficulty || 'Menengah'
    );
    if (res.changes > 0) inserted += 1;
  }

  // Ensure general demo user exists for quick testing (role: user)
  const demoEmail = 'demo@cat-cpns.id';
  const existingDemo = db.prepare('SELECT id FROM users WHERE email = ?').get(demoEmail);
  if (!existingDemo) {
    db.prepare(
      `INSERT INTO users (name, email, password_hash, target_agency, target_formation, role)
       VALUES (?, ?, ?, ?, ?, 'user')`
    ).run(
      'Peserta Demo CPNS',
      demoEmail,
      hashPassword('cpns2026'),
      'Instansi Pusat / Daerah',
      'Formasi Umum CPNS'
    );
  }

  // Ensure admin account exists for managing Bank Soal (role: admin)
  const adminEmail = 'admin@cat-cpns.id';
  const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
  if (!existingAdmin) {
    db.prepare(
      `INSERT INTO users (name, email, password_hash, target_agency, target_formation, role)
       VALUES (?, ?, ?, ?, ?, 'admin')`
    ).run(
      'Admin Bank Soal',
      adminEmail,
      hashPassword('admincpns2026'),
      'Administrator CAT CPNS',
      'Pengelola Bank Soal'
    );
  }

  return { inserted, totalSeed: allQuestions.length };
}
