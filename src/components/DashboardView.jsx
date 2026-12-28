import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Edit3,
  Layers,
  Play,
  Target,
  TrendingUp,
} from 'lucide-react';
import { api } from '../api.js';
import TargetSelectorFields from './TargetSelectorFields.jsx';
import {
  SKB_CLUSTERS,
  SKB_CLUSTER_LIST,
  detectSkbCluster,
} from '../../shared/skbClusters.js';

export default function DashboardView({
  onStartExam,
  onResumeExam,
  onProfileUpdated,
  onNavigateSubtopics,
  onNavigateProgress,
}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState('');
  const [error, setError] = useState('');
  const [selectedClusterOverride, setSelectedClusterOverride] = useState(null);

  // Edit target profile modal
  const [editingProfile, setEditingProfile] = useState(false);
  const [formName, setFormName] = useState('');
  const [formAgency, setFormAgency] = useState('');
  const [formFormation, setFormFormation] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const res = await api.dashboard();
      setData(res);
      setFormName(res.user.name || '');
      setFormAgency(res.user.target_agency || '');
      setFormFormation(res.user.target_formation || '');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleStart(mode, { category = null, cluster = null, size = 'standard' } = {}) {
    setError('');
    setStarting(`${category || cluster || mode}:${size}`);
    try {
      const res = await api.startExam({ mode, category, cluster, size });
      onStartExam(res.attempt_id);
    } catch (err) {
      setError(err.message);
    } finally {
      setStarting('');
    }
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    setSavingProfile(true);
    setError('');
    try {
      const res = await api.updateProfile({
        name: formName,
        target_agency: formAgency,
        target_formation: formFormation,
      });
      setData((prev) => (prev ? { ...prev, user: res.user } : prev));
      setSelectedClusterOverride(null);
      if (onProfileUpdated) onProfileUpdated(res.user);
      setEditingProfile(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingProfile(false);
    }
  }

  if (loading) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center', padding: 48, color: 'var(--slate-500)' }}>
          Memuat dashboard CPNS...
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container">
        <div className="alert alert-error">{error || 'Gagal memuat data.'}</div>
      </div>
    );
  }

  const { user, summary, counts_by_category, in_progress } = data;
  const skbCats = counts_by_category.filter((c) => c.exam_type === 'SKB');

  const detectedClusterId = detectSkbCluster(user.target_formation, user.target_agency);
  const activeClusterId = selectedClusterOverride || detectedClusterId;
  const activeCluster = SKB_CLUSTERS[activeClusterId] || SKB_CLUSTERS.HUKUM_KEBIJAKAN;

  const activeSkbCats = skbCats.filter((c) => activeCluster.categories.includes(c.category));
  const activeSkbTotal = activeSkbCats.reduce((a, b) => a + b.count, 0);
  const standardSkbCount = Math.min(
    activeSkbTotal,
    activeCluster.categories.length >= 4 ? 36 : 20
  );

  return (
    <div className="container">
      {/* Clean Hero Banner without exposing internal question bank size */}
      <div className="hero-banner">
        <div className="hero-banner-main">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
            <span
              className="badge"
              style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}
            >
              <Target size={13} /> {user.target_agency} · {user.target_formation}
            </span>
            <button
              type="button"
              onClick={() => setEditingProfile(true)}
              style={{
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.22)',
                color: '#fff',
                borderRadius: 999,
                padding: '3px 10px',
                fontSize: 11.5,
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Edit3 size={11} /> Ubah Target
            </button>
          </div>
          <h2>Selamat datang, {user.name}!</h2>
          <p>
            Passing Grade resmi SKD BKN: <strong>TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166</strong>. Modul
            SKB otomatis menyesuaikan ke <strong>{activeCluster.name}</strong>.
          </p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {in_progress && (
        <div
          className="card"
          style={{
            marginBottom: 20,
            borderColor: '#fcd34d',
            background: '#fffbeb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Clock size={22} color="#d97706" />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14.5 }}>
                Ada sesi ujian yang belum diselesaikan: {in_progress.title}
              </div>
              <div style={{ fontSize: 13, color: '#92400e' }}>
                Jawabanmu tersimpan otomatis. Kamu bisa melanjutkannya sekarang.
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => onResumeExam(in_progress.id)}
          >
            <Play size={15} /> Lanjutkan Ujian
          </button>
        </div>
      )}

      {/* 4 KPI Summary Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">Skor SKD Terbaik</div>
          <div className="kpi-value mono">
            {summary.best_skd_projected !== null ? `${summary.best_skd_projected}` : '—'}
            <span style={{ fontSize: 14, color: 'var(--slate-500)', fontWeight: 600 }}> /550</span>
          </div>
          <div className="kpi-sub">
            {summary.best_skd_projected >= 400
              ? 'Sudah masuk zona kompetitif (400+)'
              : 'Target skor kompetitif: 400+'}
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Akurasi SKB Terbaik</div>
          <div className="kpi-value mono">
            {summary.best_skb_pct !== null ? `${summary.best_skb_pct}%` : '—'}
          </div>
          <div className="kpi-sub">Target akurasi SKB: ≥ 80%</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Tryout Selesai</div>
          <div className="kpi-value mono">{summary.total_attempts}</div>
          <div className="kpi-sub">{summary.skd_passed_count}× lulus Passing Grade SKD</div>
        </div>

        <div
          className="kpi-card"
          style={summary.error_bank_count > 0 ? { cursor: 'pointer', borderColor: '#fde68a' } : undefined}
          onClick={() => summary.error_bank_count > 0 && onNavigateSubtopics && onNavigateSubtopics()}
        >
          <div className="kpi-label">Error Log (Perlu Review)</div>
          <div
            className="kpi-value mono"
            style={{ color: summary.error_bank_count ? 'var(--amber)' : 'var(--emerald)' }}
          >
            {summary.error_bank_count}
          </div>
          <div className="kpi-sub">
            {summary.error_bank_count > 0
              ? 'Klik untuk review di tab Latihan →'
              : 'Belum ada soal yang perlu diulang'}
          </div>
        </div>
      </div>

      {/* Main CAT Modes */}
      <h3 className="section-title">
        <Award size={18} color="var(--blue)" /> Simulasi Tryout CAT BKN
      </h3>
      <div className="mode-grid">
        <div className="mode-card featured">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
              <span className="badge badge-blue">Wajib Semua Formasi · SKD</span>
              <span className="badge badge-slate">KepmenPAN-RB 674/2026</span>
            </div>
            <h3>Simulasi CAT BKN — SKD (TWK · TIU · TKP)</h3>
            <p>
              Seragam untuk seluruh pelamar CPNS instansi pusat maupun daerah. Sudah diperbarui
              mengikuti kisi-kisi 2026 (Penalaran Induktif, Figural Matriks 3×3, Kecukupan Data),
              bobot TKP 1–5 asli, serta cek <strong>Passing Grade resmi (65 / 80 / 166)</strong>.
            </p>
          </div>
          <div className="mode-actions">
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => handleStart('CAT_SKD', { size: 'standard' })}
              disabled={Boolean(starting)}
            >
              <Play size={16} />
              {starting === 'CAT_SKD:standard' ? 'Menyiapkan...' : 'Tryout Cepat (45 Soal · 41 Mnt)'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => handleStart('CAT_SKD', { size: 'full' })}
              disabled={Boolean(starting)}
            >
              {starting === 'CAT_SKD:full' ? 'Memuat...' : 'Full 110 Soal (100 Mnt)'}
            </button>
          </div>
        </div>

        <div className="mode-card featured">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
              <span className="badge badge-emerald">
                {selectedClusterOverride ? 'Pilihan Rumpun · SKB' : 'Sesuai Formasimu · SKB'}
              </span>
              <span className="badge badge-slate">Auto-Match</span>
            </div>
            <h3>Simulasi CAT — SKB {activeCluster.shortName}</h3>
            <p>{activeCluster.description}</p>

            <div style={{ marginTop: 12 }}>
              <label
                style={{
                  display: 'block',
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: 'var(--slate-500)',
                  marginBottom: 4,
                  textTransform: 'uppercase',
                }}
              >
                Rumpun SKB Aktif (bisa ganti cepat):
              </label>
              <select
                className="select"
                style={{ minHeight: 38, fontSize: 13.5, padding: '6px 10px' }}
                value={activeClusterId}
                onChange={(e) => setSelectedClusterOverride(e.target.value)}
              >
                {SKB_CLUSTER_LIST.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                    {c.id === detectedClusterId ? ' ★ (Rekomendasi Formasimu)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mode-actions">
            <button
              type="button"
              className="btn btn-emerald"
              style={{ flex: 1 }}
              onClick={() => handleStart('CAT_SKB', { cluster: activeClusterId, size: 'standard' })}
              disabled={Boolean(starting)}
            >
              <Layers size={16} />
              {starting === `${activeClusterId}:standard`
                ? 'Menyiapkan...'
                : `Tryout Acak (${standardSkbCount} Soal)`}
            </button>
            {activeSkbTotal > standardSkbCount && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => handleStart('CAT_SKB', { cluster: activeClusterId, size: 'full' })}
                disabled={Boolean(starting)}
              >
                {starting === `${activeClusterId}:full` ? 'Memuat...' : `Paket Lengkap (${activeSkbTotal} Soal)`}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2 Clean Shortcuts to Latihan & Progres (No Duplicated Grids/Tables!) */}
      <div className="mode-grid" style={{ marginBottom: 0 }}>
        <div
          className="card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
              <BookOpen size={17} color="var(--blue)" /> Latihan Mikro Per Subtopik &amp; Error Log
            </div>
            <div style={{ fontSize: 13, color: 'var(--slate-500)', lineHeight: 1.5 }}>
              Latihan cepat 5–15 menit untuk subtopik spesifik (TIU Figural, Silogisme, Integritas,
              SKB) serta ulangi khusus soal yang salah.
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onNavigateSubtopics}
          >
            Buka Latihan <ArrowRight size={14} />
          </button>
        </div>

        <div
          className="card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
              <TrendingUp size={17} color="var(--emerald)" /> Grafik Progres &amp; Riwayat Tryout
            </div>
            <div style={{ fontSize: 13, color: 'var(--slate-500)', lineHeight: 1.5 }}>
              Pantau tren kenaikan skor SKD pribadimu, temukan materi terlemah, dan buka kembali
              pembahasan seluruh ujian sebelumnya.
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onNavigateProgress}
          >
            Lihat Progres <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Edit Target Modal */}
      {editingProfile && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <h3 style={{ margin: '0 0 14px', fontSize: 18 }}>Ubah Profil &amp; Target CPNS</h3>
            <form onSubmit={handleSaveProfile}>
              <div className="field">
                <label>Nama Peserta</label>
                <input
                  className="input"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                />
              </div>
              <TargetSelectorFields
                agency={formAgency}
                formation={formFormation}
                onChangeAgency={setFormAgency}
                onChangeFormation={setFormFormation}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 18 }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setEditingProfile(false)}
                  disabled={savingProfile}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={savingProfile}>
                  {savingProfile ? 'Menyimpan...' : 'Simpan Target'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
