import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Filter,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { api } from '../api.js';

export default function ResultView({ attemptId, onBackDashboard, onRetake }) {
  const [data, setData] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const res = await api.getExam(attemptId);
        if (active) setData(res);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [attemptId]);

  if (loading) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          Memuat hasil ujian &amp; pembahasan...
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container">
        <div className="alert alert-error">{error || 'Hasil tidak ditemukan.'}</div>
        <button type="button" className="btn btn-outline" onClick={onBackDashboard}>
          Kembali ke Dashboard
        </button>
      </div>
    );
  }

  const { attempt, questions } = data;
  const pg = attempt.breakdown?.pg_detail;
  const categories = attempt.breakdown?.categories || [];
  const answers = attempt.answers || {};
  const flagged = attempt.flagged || [];

  const filteredQuestions = questions.filter((q) => {
    const chosen = answers[String(q.id)];
    const opt = q.options.find((o) => o.key === chosen);
    const pts = opt ? Number(opt.score) : 0;
    if (filter === 'WRONG') return pts < 5;
    if (filter === 'CORRECT') return pts === 5;
    if (filter === 'FLAGGED') return flagged.includes(q.id);
    return true;
  });

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={onBackDashboard}>
          <ArrowLeft size={15} /> Kembali ke Dashboard
        </button>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onRetake(attempt.mode, attempt.category_filter)}
        >
          <RotateCcw size={14} /> Ulangi Mode Ini (Soal Diacak)
        </button>
      </div>

      {/* Result Banner */}
      <div className={`result-banner ${attempt.passed_pg ? 'pass' : 'fail'}`}>
        <div>
          <span
            className="badge"
            style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', marginBottom: 8 }}
          >
            {attempt.passed_pg ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
            {attempt.mode === 'CAT_SKD'
              ? attempt.passed_pg
                ? 'LULUS PASSING GRADE SKD BKN'
                : 'BELUM MEMENUHI PASSING GRADE SKD'
              : attempt.passed_pg
              ? 'MEMENUHI TARGET KOMPETENSI (≥ 70%)'
              : 'PERLU PENINGKATAN (< 70%)'}
          </span>
          <h2 style={{ margin: '0 0 4px', fontSize: 23 }}>{attempt.title}</h2>
          <div style={{ fontSize: 13.5, opacity: 0.9 }}>
            {attempt.mode === 'CAT_SKD'
              ? attempt.projected_bkn_score >= 400
                ? 'Skor proyeksi sudah sangat kompetitif (400+ / 550) untuk menembus peringkat 3× formasi!'
                : 'Kejar proyeksi 400+ / 550 agar posisi aman di peringkat 3× formasi.'
              : `Akurasi total: ${pg?.percentage ?? 0}% · Target kompetitif SKB: ≥ 80%`}
          </div>
        </div>

        <div className="result-score-box">
          <div style={{ fontSize: 12, opacity: 0.85 }}>
            {attempt.mode === 'CAT_SKD' ? 'Skor Proyeksi Skala BKN' : 'Total Skor'}
          </div>
          <div className="mono" style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.1 }}>
            {attempt.mode === 'CAT_SKD' ? attempt.projected_bkn_score : attempt.total_score}
            <span style={{ fontSize: 16, fontWeight: 600, opacity: 0.85 }}>
              /{attempt.mode === 'CAT_SKD' ? 550 : attempt.max_score}
            </span>
          </div>
          {attempt.mode === 'CAT_SKD' && (
            <div style={{ fontSize: 12, opacity: 0.85 }}>
              Skor mentah: {attempt.total_score}/{attempt.max_score}
            </div>
          )}
        </div>
      </div>

      {/* SKD Passing Grade Cards */}
      {pg?.type === 'SKD_BKN' && (
        <div className="pg-grid">
          {[
            { label: 'TWK (Wawasan Kebangsaan)', item: pg.twk },
            { label: 'TIU (Intelegensia Umum)', item: pg.tiu },
            { label: 'TKP (Karakteristik Pribadi)', item: pg.tkp },
          ].map(({ label, item }) => (
            <div className="card" key={label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: 13.5 }}>{label}</strong>
                <span className={`badge ${item.passed ? 'badge-emerald' : 'badge-red'}`}>
                  {item.passed ? 'Lulus PG' : 'Belum PG'}
                </span>
              </div>
              <div className="mono" style={{ fontSize: 28, fontWeight: 800, margin: '8px 0 4px' }}>
                {item.projected}
                <span style={{ fontSize: 13, color: 'var(--slate-500)', fontWeight: 600 }}>
                  {' '}
                  / {item.max_bkn}
                </span>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--slate-500)', marginBottom: 8 }}>
                Passing Grade: <strong>{item.pg}</strong> · Mentah: {item.raw}/{item.max_raw}
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${Math.min(100, Math.round((item.projected / item.max_bkn) * 100))}%`,
                    background: item.passed ? 'var(--emerald)' : 'var(--red)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Breakdown per Category */}
      <div className="card" style={{ marginBottom: 22 }}>
        <h3 className="section-title">
          <Award size={18} color="var(--blue)" /> Analisis Per Kategori
        </h3>
        {categories.map((c) => {
          const pct = c.max_score ? Math.round((c.score / c.max_score) * 100) : 0;
          return (
            <div className="progress-row" key={c.category}>
              <div className="progress-head">
                <span>
                  {c.label} ({c.correct_or_max}/{c.total} poin penuh)
                </span>
                <span className="mono">
                  {c.score}/{c.max_score} ({pct}%)
                </span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${pct}%`,
                    background: pct >= 80 ? 'var(--emerald)' : pct >= 60 ? 'var(--blue)' : 'var(--amber)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Review Filter Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        <h3 className="section-title" style={{ margin: 0 }}>
          <Filter size={17} /> Pembahasan Lengkap ({filteredQuestions.length} Soal)
        </h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            ['ALL', 'Semua'],
            ['WRONG', 'Salah / Belum Poin 5'],
            ['CORRECT', 'Benar / Poin 5'],
            ['FLAGGED', 'Ragu-ragu'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`btn btn-sm ${filter === key ? 'btn-navy' : 'btn-outline'}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Question-by-Question Review */}
      {filteredQuestions.map((q) => {
        const num = questions.findIndex((item) => item.id === q.id) + 1;
        const chosen = answers[String(q.id)] || null;
        const chosenOpt = q.options.find((o) => o.key === chosen);
        const earned = chosenOpt ? Number(chosenOpt.score) : 0;
        const isPerfect = earned === 5;

        return (
          <div className="review-card" key={q.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="badge badge-blue mono">No. {num}</span>
                <span className="badge badge-slate">{q.category_label}</span>
                <span className="badge badge-amber">{q.subtopic}</span>
              </div>
              <span className={`badge ${isPerfect ? 'badge-emerald' : earned > 0 ? 'badge-amber' : 'badge-red'}`}>
                {isPerfect ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                {chosen ? `Jawabanmu: ${chosen} (+${earned} poin)` : 'Tidak Dijawab (0 poin)'}
              </span>
            </div>

            <div style={{ fontSize: 15, lineHeight: 1.65, marginBottom: 14, whiteSpace: 'pre-line' }}>
              {q.question_text}
            </div>

            {q.visual_svg && (
              <div
                className="figural-prompt"
                dangerouslySetInnerHTML={{ __html: q.visual_svg }}
              />
            )}

            {q.options.map((opt) => {
              const isBest = opt.key === q.correct_key;
              const isChosen = opt.key === chosen;
              let cls = 'review-opt';
              if (isBest) cls += ' correct';
              else if (isChosen) cls += ' wrong-chosen';

              return (
                <div className={cls} key={opt.key}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <strong>{opt.key}.</strong>
                    {opt.svg && (
                      <div
                        className="figural-review-svg"
                        dangerouslySetInnerHTML={{ __html: opt.svg }}
                      />
                    )}
                    <span>{opt.text}</span>
                  </div>
                  <div style={{ flexShrink: 0, display: 'flex', gap: 6, alignItems: 'center' }}>
                    {q.category === 'TKP' ? (
                      <span className={`badge ${opt.score === 5 ? 'badge-emerald' : 'badge-slate'} mono`}>
                        Poin {opt.score}
                      </span>
                    ) : (
                      isBest && <span className="badge badge-emerald">Kunci</span>
                    )}
                    {isChosen && <span className="badge badge-blue">Pilihanmu</span>}
                  </div>
                </div>
              );
            })}

            <div className="explanation-box">
              <strong>Pembahasan:</strong> {q.explanation}
            </div>
          </div>
        );
      })}
    </div>
  );
}
