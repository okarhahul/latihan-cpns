import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  LayoutDashboard,
  Layers,
  LogOut,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { api } from './api.js';
import AuthView from './components/AuthView.jsx';
import DashboardView from './components/DashboardView.jsx';
import SubtopicView from './components/SubtopicView.jsx';
import ProgressView from './components/ProgressView.jsx';
import ExamView from './components/ExamView.jsx';
import ResultView from './components/ResultView.jsx';
import BankSoalView from './components/BankSoalView.jsx';
import AdminParticipantsView from './components/AdminParticipantsView.jsx';

export default function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [view, setView] = useState('dashboard'); // dashboard | subtopics | progress | exam | result | bank
  const [activeAttemptId, setActiveAttemptId] = useState(null);

  useEffect(() => {
    api
      .me()
      .then((res) => setUser(res.user))
      .catch(() => setUser(null))
      .finally(() => setCheckingAuth(false));
  }, []);

  async function handleLogout() {
    await api.logout().catch(() => {});
    setUser(null);
    setView('dashboard');
    setActiveAttemptId(null);
  }

  async function handleRetake(mode, categoryFilter) {
    try {
      let payload = { mode, category: categoryFilter };
      if (mode === 'CAT_SKB') payload = { mode, cluster: categoryFilter };
      else if (mode === 'DRILLING_SUBTOPIC') payload = { mode, subtopic_group: categoryFilter };
      const res = await api.startExam(payload);
      setActiveAttemptId(res.attempt_id);
      setView('exam');
    } catch {
      setView('dashboard');
    }
  }

  if (checkingAuth) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: 'var(--slate-500)' }}>
        Memeriksa sesi akun...
      </div>
    );
  }

  if (!user) {
    return <AuthView onAuthenticated={(u) => setUser(u)} />;
  }

  const inExamRoom = view === 'exam' && activeAttemptId;

  return (
    <div>
      {!inExamRoom && (
        <nav className="topbar">
          <div className="topbar-inner">
            <div className="brand" onClick={() => setView('dashboard')}>
              <div className="brand-icon">
                <ShieldCheck size={20} />
              </div>
              <div>
                <div className="brand-title">CAT CPNS Simulator</div>
                <div className="brand-sub">Tryout SKD &amp; SKB Berbasis CAT BKN</div>
              </div>
            </div>

            <div className="nav-links">
              <button
                type="button"
                className={`nav-btn ${view === 'dashboard' ? 'active' : ''}`}
                onClick={() => setView('dashboard')}
              >
                <LayoutDashboard size={15} /> <span className="nav-label-short">Dashboard</span>
              </button>
              <button
                type="button"
                className={`nav-btn ${view === 'subtopics' ? 'active' : ''}`}
                onClick={() => setView('subtopics')}
              >
                <Layers size={15} /> <span className="nav-label-short">Latihan</span>
              </button>
              <button
                type="button"
                className={`nav-btn ${view === 'progress' ? 'active' : ''}`}
                onClick={() => setView('progress')}
              >
                <TrendingUp size={15} /> <span className="nav-label-short">Progres</span>
              </button>
              {user.role === 'admin' && (
                <>
                  <button
                    type="button"
                    className={`nav-btn ${view === 'participants' ? 'active' : ''}`}
                    onClick={() => setView('participants')}
                  >
                    <Users size={15} /> <span className="nav-label-short">Peserta</span>
                  </button>
                  <button
                    type="button"
                    className={`nav-btn ${view === 'bank' ? 'active' : ''}`}
                    onClick={() => setView('bank')}
                  >
                    <BookOpen size={15} /> <span className="nav-label-short">Bank Soal</span>
                  </button>
                </>
              )}

              <div className="user-pill">
                <span className="user-name">{user.name}</span>
                <button
                  type="button"
                  className="nav-btn"
                  onClick={handleLogout}
                  title="Keluar"
                >
                  <LogOut size={15} />
                </button>
              </div>
            </div>
          </div>
        </nav>
      )}

      {view === 'dashboard' && (
        <DashboardView
          onProfileUpdated={(updatedUser) => setUser(updatedUser)}
          onNavigateSubtopics={() => setView('subtopics')}
          onNavigateProgress={() => setView('progress')}
          onStartExam={(id) => {
            setActiveAttemptId(id);
            setView('exam');
          }}
          onResumeExam={(id) => {
            setActiveAttemptId(id);
            setView('exam');
          }}
          onOpenResult={(id) => {
            setActiveAttemptId(id);
            setView('result');
          }}
        />
      )}

      {view === 'subtopics' && (
        <SubtopicView
          onStartExam={(id) => {
            setActiveAttemptId(id);
            setView('exam');
          }}
        />
      )}

      {view === 'progress' && (
        <ProgressView
          onStartExam={(id) => {
            setActiveAttemptId(id);
            setView('exam');
          }}
          onResumeExam={(id) => {
            setActiveAttemptId(id);
            setView('exam');
          }}
          onOpenResult={(id) => {
            setActiveAttemptId(id);
            setView('result');
          }}
        />
      )}

      {inExamRoom && (
        <ExamView
          attemptId={activeAttemptId}
          user={user}
          onFinished={(id) => {
            setActiveAttemptId(id);
            setView('result');
          }}
          onBackDashboard={() => setView('dashboard')}
        />
      )}

      {view === 'result' && activeAttemptId && (
        <ResultView
          attemptId={activeAttemptId}
          onBackDashboard={() => setView('dashboard')}
          onRetake={handleRetake}
        />
      )}

      {view === 'participants' && user.role === 'admin' && <AdminParticipantsView />}

      {view === 'bank' && user.role === 'admin' && <BankSoalView />}
    </div>
  );
}
