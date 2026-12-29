import React, { useCallback, useEffect, useState } from 'react';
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

function parseRoute(pathname = '/') {
  const clean = String(pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/dashboard') {
    return { view: 'dashboard', attemptId: null, isRoot: clean === '/' };
  }
  if (clean === '/login') {
    return { view: 'login', attemptId: null };
  }
  if (clean === '/latihan') {
    return { view: 'subtopics', attemptId: null };
  }
  if (clean === '/progres' || clean === '/progress') {
    return { view: 'progress', attemptId: null };
  }
  if (clean === '/admin/peserta' || clean === '/peserta') {
    return { view: 'participants', attemptId: null };
  }
  if (clean === '/admin/bank-soal' || clean === '/bank-soal') {
    return { view: 'bank', attemptId: null };
  }
  const examMatch = clean.match(/^\/ujian\/(\d+)$/);
  if (examMatch) {
    return { view: 'exam', attemptId: Number(examMatch[1]) };
  }
  const resultMatch = clean.match(/^\/hasil\/(\d+)$/);
  if (resultMatch) {
    return { view: 'result', attemptId: Number(resultMatch[1]) };
  }
  return { view: 'dashboard', attemptId: null, unknown: true };
}

function buildPath(view, attemptId = null) {
  if (view === 'login') return '/login';
  if (view === 'subtopics') return '/latihan';
  if (view === 'progress') return '/progres';
  if (view === 'participants') return '/admin/peserta';
  if (view === 'bank') return '/admin/bank-soal';
  if (view === 'exam' && attemptId) return `/ujian/${attemptId}`;
  if (view === 'result' && attemptId) return `/hasil/${attemptId}`;
  return '/dashboard';
}

const PAGE_TITLES = {
  login: 'Masuk · CAT CPNS Simulator',
  dashboard: 'Dashboard · CAT CPNS Simulator',
  subtopics: 'Latihan Subtopik · CAT CPNS Simulator',
  progress: 'Progres & Riwayat · CAT CPNS Simulator',
  exam: 'Ruang Ujian CAT · CAT CPNS Simulator',
  result: 'Hasil & Pembahasan · CAT CPNS Simulator',
  participants: 'Monitor Peserta · CAT CPNS Simulator',
  bank: 'Bank Soal Admin · CAT CPNS Simulator',
};

export default function App() {
  const initialRoute = parseRoute(window.location.pathname);
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [view, setView] = useState(
    initialRoute.view === 'login' ? 'dashboard' : initialRoute.view
  );
  const [activeAttemptId, setActiveAttemptId] = useState(initialRoute.attemptId);

  const navigate = useCallback((nextView, nextAttemptId = null, { replace = false } = {}) => {
    setView(nextView);
    setActiveAttemptId(nextAttemptId);
    const targetPath = buildPath(nextView, nextAttemptId);
    if (window.location.pathname !== targetPath) {
      window.history[replace ? 'replaceState' : 'pushState']({}, '', targetPath);
    }
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    api
      .me()
      .then((res) => setUser(res.user))
      .catch(() => setUser(null))
      .finally(() => setCheckingAuth(false));
  }, []);

  // Sync URL after initial auth check and whenever auth state changes
  useEffect(() => {
    if (checkingAuth) return;
    if (!user) {
      if (window.location.pathname !== '/login') {
        window.history.replaceState({}, '', '/login');
      }
      document.title = PAGE_TITLES.login;
      return;
    }

    const parsed = parseRoute(window.location.pathname);
    const isAdminRoute = parsed.view === 'participants' || parsed.view === 'bank';
    if (
      parsed.view === 'login' ||
      parsed.isRoot ||
      parsed.unknown ||
      (isAdminRoute && user.role !== 'admin')
    ) {
      navigate('dashboard', null, { replace: true });
    } else {
      const canonical = buildPath(parsed.view, parsed.attemptId);
      setView(parsed.view);
      setActiveAttemptId(parsed.attemptId);
      if (window.location.pathname !== canonical) {
        window.history.replaceState({}, '', canonical);
      }
    }
  }, [checkingAuth, user, navigate]);

  // Keep browser document title synced with active page
  useEffect(() => {
    if (checkingAuth) return;
    if (!user) {
      document.title = PAGE_TITLES.login;
    } else {
      document.title = PAGE_TITLES[view] || PAGE_TITLES.dashboard;
    }
  }, [checkingAuth, user, view]);

  // Handle browser Back / Forward buttons
  useEffect(() => {
    function handlePopState() {
      if (!user) {
        if (window.location.pathname !== '/login') {
          window.history.replaceState({}, '', '/login');
        }
        return;
      }
      const parsed = parseRoute(window.location.pathname);
      const isAdminRoute = parsed.view === 'participants' || parsed.view === 'bank';
      if (parsed.view === 'login' || parsed.unknown || (isAdminRoute && user.role !== 'admin')) {
        navigate('dashboard', null, { replace: true });
        return;
      }
      setView(parsed.view);
      setActiveAttemptId(parsed.attemptId);
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [user, navigate]);

  async function handleLogout() {
    await api.logout().catch(() => {});
    setUser(null);
    setView('dashboard');
    setActiveAttemptId(null);
    window.history.replaceState({}, '', '/login');
  }

  async function handleRetake(mode, categoryFilter) {
    try {
      let payload = { mode, category: categoryFilter };
      if (mode === 'CAT_SKB') payload = { mode, cluster: categoryFilter };
      else if (mode === 'DRILLING_SUBTOPIC') payload = { mode, subtopic_group: categoryFilter };
      const res = await api.startExam(payload);
      navigate('exam', res.attempt_id);
    } catch {
      navigate('dashboard');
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
    return (
      <AuthView
        onAuthenticated={(u) => {
          setUser(u);
          navigate('dashboard', null, { replace: true });
        }}
      />
    );
  }

  const inExamRoom = view === 'exam' && activeAttemptId;

  return (
    <div>
      {!inExamRoom && (
        <nav className="topbar">
          <div className="topbar-inner">
            <div className="brand" onClick={() => navigate('dashboard')}>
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
                onClick={() => navigate('dashboard')}
              >
                <LayoutDashboard size={15} /> <span className="nav-label-short">Dashboard</span>
              </button>
              <button
                type="button"
                className={`nav-btn ${view === 'subtopics' ? 'active' : ''}`}
                onClick={() => navigate('subtopics')}
              >
                <Layers size={15} /> <span className="nav-label-short">Latihan</span>
              </button>
              <button
                type="button"
                className={`nav-btn ${view === 'progress' ? 'active' : ''}`}
                onClick={() => navigate('progress')}
              >
                <TrendingUp size={15} /> <span className="nav-label-short">Progres</span>
              </button>
              {user.role === 'admin' && (
                <>
                  <button
                    type="button"
                    className={`nav-btn ${view === 'participants' ? 'active' : ''}`}
                    onClick={() => navigate('participants')}
                  >
                    <Users size={15} /> <span className="nav-label-short">Peserta</span>
                  </button>
                  <button
                    type="button"
                    className={`nav-btn ${view === 'bank' ? 'active' : ''}`}
                    onClick={() => navigate('bank')}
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
          onNavigateSubtopics={() => navigate('subtopics')}
          onNavigateProgress={() => navigate('progress')}
          onStartExam={(id) => navigate('exam', id)}
          onResumeExam={(id) => navigate('exam', id)}
          onOpenResult={(id) => navigate('result', id)}
        />
      )}

      {view === 'subtopics' && (
        <SubtopicView
          onStartExam={(id) => navigate('exam', id)}
        />
      )}

      {view === 'progress' && (
        <ProgressView
          onStartExam={(id) => navigate('exam', id)}
          onResumeExam={(id) => navigate('exam', id)}
          onOpenResult={(id) => navigate('result', id)}
        />
      )}

      {inExamRoom && (
        <ExamView
          attemptId={activeAttemptId}
          user={user}
          onFinished={(id) => navigate('result', id, { replace: true })}
          onBackDashboard={() => navigate('dashboard')}
        />
      )}

      {view === 'result' && activeAttemptId && (
        <ResultView
          attemptId={activeAttemptId}
          onBackDashboard={() => navigate('dashboard')}
          onRetake={handleRetake}
        />
      )}

      {view === 'participants' && user.role === 'admin' && <AdminParticipantsView />}

      {view === 'bank' && user.role === 'admin' && <BankSoalView />}
    </div>
  );
}
