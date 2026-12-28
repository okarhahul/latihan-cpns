import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  LayoutGrid,
  Send,
  X,
} from 'lucide-react';
import { api } from '../api.js';

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(rem)}` : `${pad(mins)}:${pad(rem)}`;
}

export default function ExamView({ attemptId, user, onFinished, onBackDashboard }) {
  const [attempt, setAttempt] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState([]);
  const [remaining, setRemaining] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');
  const [error, setError] = useState('');

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const submittedRef = useRef(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const res = await api.getExam(attemptId);
        if (!active) return;
        if (res.attempt.status === 'COMPLETED') {
          onFinished(attemptId);
          return;
        }
        setAttempt(res.attempt);
        setQuestions(res.questions);
        setAnswers(res.attempt.answers || {});
        setFlagged(res.attempt.flagged || []);
        setRemaining(res.attempt.remaining_seconds);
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
  }, [attemptId, onFinished]);

  const handleSubmitExam = useCallback(async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    try {
      await api.submitExam(attemptId, { answers: answersRef.current });
      onFinished(attemptId);
    } catch (err) {
      submittedRef.current = false;
      setSubmitting(false);
      setError(err.message);
    }
  }, [attemptId, onFinished]);

  // Countdown timer
  useEffect(() => {
    if (remaining === null || loading) return undefined;
    if (remaining <= 0) {
      handleSubmitExam();
      return undefined;
    }
    const timer = setInterval(() => {
      setRemaining((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [remaining === null, loading, handleSubmitExam]);

  const currentQuestion = questions[currentIndex];

  const selectOption = useCallback(
    async (optionKey) => {
      if (!currentQuestion) return;
      const qId = currentQuestion.id;
      setAnswers((prev) => ({ ...prev, [String(qId)]: optionKey }));
      setSaveNotice('Tersimpan');
      try {
        await api.saveAnswer(attemptId, { question_id: qId, answer_key: optionKey });
      } catch {
        setSaveNotice('Gagal sinkron, coba ulang');
      }
    },
    [attemptId, currentQuestion]
  );

  const toggleFlag = useCallback(async () => {
    if (!currentQuestion) return;
    const qId = currentQuestion.id;
    const isFlagged = flagged.includes(qId);
    const nextFlagged = !isFlagged;
    setFlagged((prev) => (nextFlagged ? [...prev, qId] : prev.filter((id) => id !== qId)));
    try {
      await api.saveAnswer(attemptId, { question_id: qId, flagged: nextFlagged });
    } catch {
      // ignore transient error
    }
  }, [attemptId, currentQuestion, flagged]);

  // Keyboard shortcuts on desktop (A-E to answer, Left/Right arrows to navigate)
  useEffect(() => {
    function onKeyDown(e) {
      if (showConfirm || showMobileNav || !currentQuestion) return;
      const key = e.key.toUpperCase();
      if (['A', 'B', 'C', 'D', 'E'].includes(key)) {
        const exists = currentQuestion.options.some((o) => o.key === key);
        if (exists) selectOption(key);
      } else if (e.key === 'ArrowRight' && currentIndex < questions.length - 1) {
        setCurrentIndex((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((i) => i - 1);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, currentQuestion, questions.length, selectOption, showConfirm, showMobileNav]);

  if (loading) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          Menyiapkan lembar ujian CAT BKN...
        </div>
      </div>
    );
  }

  if (error || !currentQuestion) {
    return (
      <div className="container">
        <div className="alert alert-error">{error || 'Soal tidak tersedia.'}</div>
        <button type="button" className="btn btn-outline" onClick={onBackDashboard}>
          Kembali ke Dashboard
        </button>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;
  const selectedKey = answers[String(currentQuestion.id)] || null;
  const isCurrentFlagged = flagged.includes(currentQuestion.id);

  function jumpToQuestion(idx) {
    setCurrentIndex(idx);
    setShowMobileNav(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const renderNumberGrid = () => (
    <>
      <div className="num-grid">
        {questions.map((q, idx) => {
          const isAns = Boolean(answers[String(q.id)]);
          const isFlg = flagged.includes(q.id);
          let cls = 'num-btn';
          if (isFlg) cls += ' flagged';
          else if (isAns) cls += ' answered';
          if (idx === currentIndex) cls += ' current';
          return (
            <button
              key={q.id}
              type="button"
              className={cls}
              onClick={() => jumpToQuestion(idx)}
              title={`Soal ${idx + 1} (${q.category})`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="legend">
        <span>
          <i className="dot" style={{ background: 'var(--emerald)' }} /> Dijawab ({answeredCount})
        </span>
        <span>
          <i className="dot" style={{ background: 'var(--amber)' }} /> Ragu ({flagged.length})
        </span>
        <span>
          <i className="dot" style={{ background: 'var(--slate-300)' }} /> Kosong ({unansweredCount})
        </span>
      </div>
    </>
  );

  return (
    <div>
      {/* Sticky CAT BKN Top Header */}
      <header className="cat-header">
        <div className="cat-header-inner">
          <div className="cat-title-block">
            <div className="cat-title">{attempt.title}</div>
            <div className="cat-sub">
              Peserta: <strong>{user.name}</strong> · {user.target_agency}
            </div>
          </div>

          <div className="cat-header-controls">
            <div className={`timer-box mono ${remaining <= 300 ? 'danger' : ''}`}>
              <Clock size={16} />
              <span>{formatTime(remaining)}</span>
            </div>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => setShowConfirm(true)}
              disabled={submitting}
            >
              <Send size={14} /> Selesai
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Quick Navigation Strip */}
      <div className="mobile-nav-strip">
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--slate-700)' }}>
          Soal <span className="mono">{currentIndex + 1}/{questions.length}</span> · Dijawab{' '}
          <span className="mono" style={{ color: 'var(--emerald)' }}>{answeredCount}</span>
        </div>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => setShowMobileNav(true)}
        >
          <LayoutGrid size={14} /> Daftar Nomor
        </button>
      </div>

      {/* Main CAT Layout */}
      <div className="cat-layout">
        <main className="question-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <span className="badge badge-blue mono">
                Soal {currentIndex + 1} / {questions.length}
              </span>
              <span className="badge badge-slate">{currentQuestion.category_label}</span>
              <span className="badge badge-amber">{currentQuestion.subtopic}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--emerald)', fontWeight: 600 }}>
              {saveNotice && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <CheckCircle2 size={13} /> {saveNotice}
                </span>
              )}
            </div>
          </div>

          <div className="question-text">{currentQuestion.question_text}</div>

          {currentQuestion.visual_svg && (
            <div
              className="figural-prompt"
              dangerouslySetInnerHTML={{ __html: currentQuestion.visual_svg }}
            />
          )}

          <div
            className={
              currentQuestion.options.some((o) => o.svg)
                ? 'options-grid-figural'
                : 'options-list'
            }
          >
            {currentQuestion.options.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className={`option-item ${opt.svg ? 'figural-option' : ''} ${
                  selectedKey === opt.key ? 'selected' : ''
                }`}
                onClick={() => selectOption(opt.key)}
              >
                <span className="option-key">{opt.key}</span>
                {opt.svg ? (
                  <div className="figural-opt-content">
                    <div
                      className="figural-opt-svg"
                      dangerouslySetInnerHTML={{ __html: opt.svg }}
                    />
                    <span className="figural-opt-caption">{opt.text}</span>
                  </div>
                ) : (
                  <span>{opt.text}</span>
                )}
              </button>
            ))}
          </div>

          <div className="cat-actions">
            <div className="cat-actions-group">
              <button
                type="button"
                className="btn btn-outline"
                disabled={currentIndex === 0}
                onClick={() => jumpToQuestion(Math.max(0, currentIndex - 1))}
              >
                <ChevronLeft size={16} /> Sebelumnya
              </button>
              <button
                type="button"
                className={`btn ${isCurrentFlagged ? 'btn-amber' : 'btn-outline'}`}
                onClick={toggleFlag}
              >
                <Flag size={15} /> {isCurrentFlagged ? 'Batal Ragu' : 'Ragu-ragu'}
              </button>
            </div>

            <div className="cat-actions-primary">
              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => jumpToQuestion(Math.min(questions.length - 1, currentIndex + 1))}
                >
                  Simpan &amp; Lanjutkan <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-emerald"
                  onClick={() => setShowConfirm(true)}
                >
                  <Send size={15} /> Selesai &amp; Lihat Skor
                </button>
              )}
            </div>
          </div>

          <div className="keyboard-hint">
            Tip cepat CAT: Tekan tombol keyboard <strong className="mono">A–E</strong> untuk memilih
            jawaban, dan panah <strong className="mono">← / →</strong> untuk berpindah nomor soal.
          </div>
        </main>

        {/* Desktop Right Sidebar: CAT BKN Number Navigator */}
        <aside className="cat-sidebar desktop-only">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: 14.5 }}>Navigasi Nomor Soal</strong>
            <span className="mono" style={{ fontSize: 12.5, color: 'var(--slate-500)' }}>
              {answeredCount}/{questions.length}
            </span>
          </div>

          {renderNumberGrid()}

          <button
            type="button"
            className="btn btn-navy"
            style={{ width: '100%' }}
            onClick={() => setShowConfirm(true)}
            disabled={submitting}
          >
            <Send size={15} /> Kumpulkan &amp; Nilai Ujian
          </button>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            style={{ width: '100%', marginTop: 8 }}
            onClick={onBackDashboard}
          >
            Jeda &amp; Kembali ke Dashboard
          </button>
        </aside>
      </div>

      {/* Mobile & Tablet Number Navigator Modal */}
      {showMobileNav && (
        <div className="modal-backdrop" onClick={() => setShowMobileNav(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <strong style={{ fontSize: 16 }}>Navigasi Nomor Soal ({answeredCount}/{questions.length})</strong>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setShowMobileNav(false)}
                aria-label="Tutup"
              >
                <X size={16} />
              </button>
            </div>

            {renderNumberGrid()}

            <div style={{ display: 'grid', gap: 8 }}>
              <button
                type="button"
                className="btn btn-navy"
                onClick={() => {
                  setShowMobileNav(false);
                  setShowConfirm(true);
                }}
              >
                <Send size={15} /> Kumpulkan &amp; Nilai Ujian
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={onBackDashboard}
              >
                Jeda &amp; Kembali ke Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <AlertCircle size={22} color="var(--amber)" />
              <h3 style={{ margin: 0, fontSize: 18 }}>Konfirmasi Selesai Ujian</h3>
            </div>
            <p style={{ fontSize: 14, color: 'var(--slate-700)', lineHeight: 1.6, margin: '0 0 14px' }}>
              Apakah kamu yakin ingin mengakhiri sesi ujian dan menghitung skor sekarang?
            </p>
            <div className="card" style={{ padding: 14, background: 'var(--slate-100)', marginBottom: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 6 }}>
                <span>Soal Terjawab</span>
                <strong className="mono">{answeredCount} soal</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 6 }}>
                <span>Soal Belum Dijawab</span>
                <strong className="mono" style={{ color: unansweredCount > 0 ? 'var(--red)' : 'var(--emerald)' }}>
                  {unansweredCount} soal
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                <span>Ditandai Ragu-ragu</span>
                <strong className="mono" style={{ color: flagged.length > 0 ? 'var(--amber)' : 'var(--slate-700)' }}>
                  {flagged.length} soal
                </strong>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setShowConfirm(false)}
                disabled={submitting}
              >
                Cek Kembali
              </button>
              <button
                type="button"
                className="btn btn-emerald"
                onClick={handleSubmitExam}
                disabled={submitting}
              >
                {submitting ? 'Menghitung Skor...' : 'Ya, Selesai & Nilai'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
