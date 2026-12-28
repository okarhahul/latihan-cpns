import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Edit3,
  History,
  Layers,
  Play,
  RotateCcw,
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
  onOpenResult,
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
  const [showAllDrilling, setShowAllDrilling] = useState(false);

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
      setSelectedClusterOverride(null); // reset override so it auto-matches new formation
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
          Memuat dashboard persiapan CPNS...
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container">
        <div className="alert alert-error">{error || 'Gagal memuat dashboard.'}</div>
      </div>
    );
  }

  const { user, summary, counts_by_category, category_mastery, in_progress, recent_attempts } = data;
  const skdCats = counts_by_category.filter((c) => c.exam_type === 'SKD');
  const skbCats = counts_by_category.filter((c) => c.exam_type === 'SKB');
  const skdTotal = skdCats.reduce((a, b) => a + b.count, 0);
  const skbAllTotal = skbCats.reduce((a, b) => a + b.count, 0);

  const detectedClusterId = detectSkbCluster(user.target_formation, user.target_agency);
  const activeClusterId = selectedClusterOverride || detectedClusterId;
  const activeCluster = SKB_CLUSTERS[activeClusterId] || SKB_CLUSTERS.HUKUM_KEBIJAKAN;

  const activeSkbCats = skbCats.filter((c) => activeCluster.categories.includes(c.category));
  const activeSkbTotal = activeSkbCats.reduce((a, b) => a + b.count, 0);
  const standardSkbCount = Math.min(
    activeSkbTotal,
    activeCluster.categories.length >= 4 ? 36 : 20
  );

  const visibleDrillingCats = showAllDrilling
    ? counts_by_category
    : [...skdCats, ...activeSkbCats];

  return (
    <div className="container">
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
            SKB kamu otomatis disesuaikan ke <strong>{activeCluster.name}</strong>.
          </p>
        </div>
        <div className="hero-bank-stat">
          <div>
            <div style={{ fontSize: 12, color: '#bfdbfe' }}>Total Bank Soal Aktif</div>
            <div style={{ fontSize: 12, color: '#dbeafe' }}>
              {skdTotal} SKD · {skbAllTotal} SKB (6 Rumpun)
            </div>
          </div>
          <div className="mono" style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.1 }}>
            {summary.total_questions}
          </div>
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

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">Skor SKD Terbaik (Skala BKN)</div>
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

        <div className="kpi-card">
          <div className="kpi-label">Error Log (Perlu Review)</div>
          <div
            className="kpi-value mono"
            style={{ color: summary.error_bank_count ? 'var(--amber)' : 'var(--emerald)' }}
          >
            {summary.error_bank_count}
          </div>
          <div className="kpi-sub">Soal belum poin penuh (skor &lt; 5)</div>
        </div>
      </div>

      {/* Main CAT Modes */}
      <h3 className="section-title">
        <Award size={18} color="var(--blue)" /> Pilih Mode Simulasi CAT BKN
      </h3>
      <div className="mode-grid">
        <div className="mode-card featured">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
              <span className="badge badge-blue">Wajib Semua Formasi · SKD</span>
              <span className="badge badge-slate">{skdTotal} Soal Tersedia</span>
            </div>
            <h3>Simulasi CAT BKN — SKD (TWK · TIU · TKP)</h3>
            <p>
              Seragam untuk seluruh pelamar CPNS instansi pusat maupun daerah. Soal ditarik acak
              dari <strong>{skdTotal} bank soal SKD</strong> (prioritas soal baru), bobot TKP 1–5
              asli, dan evaluasi <strong>Passing Grade resmi (65 / 80 / 166)</strong>.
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
              {starting === 'CAT_SKD:standard' ? 'Mengacak Soal...' : 'Tryout Acak (45 Soal)'}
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
              <span className="badge badge-slate">{activeSkbTotal} Soal Tersedia</span>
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
                ? 'Mengacak Soal...'
                : `Tryout Acak (${standardSkbCount} Soal)`}
            </button>
            {activeSkbTotal > standardSkbCount && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => handleStart('CAT_SKB', { cluster: activeClusterId, size: 'full' })}
                disabled={Boolean(starting)}
              >
                {starting === `${activeClusterId}:full` ? 'Memuat...' : `Full (${activeSkbTotal} Soal)`}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Drilling per Kategori & Error Review */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <h3 className="section-title" style={{ margin: 0 }}>
          <BookOpen size={18} color="var(--navy)" /> Mode Drilling Per Kategori
        </h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {onNavigateSubtopics && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onNavigateSubtopics}
            >
              Buka Katalog Subtopik &amp; TIU Figural →
            </button>
          )}
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setShowAllDrilling((v) => !v)}
          >
            {showAllDrilling
              ? 'Tampilkan Rumpun Saya Saja'
              : `Lihat Semua Rumpun (${counts_by_category.length})`}
          </button>
          {summary.error_bank_count > 0 && (
            <button
              type="button"
              className="btn btn-amber btn-sm"
              onClick={() => handleStart('ERROR_REVIEW')}
              disabled={Boolean(starting)}
            >
              <RotateCcw size={14} /> Latih Ulang {summary.error_bank_count} Error Log
            </button>
          )}
        </div>
      </div>

      <div className="drilling-grid">
        {visibleDrillingCats.map((cat) => (
          <div className="drill-card" key={cat.category}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 6,
                }}
              >
                <span className={`badge ${cat.exam_type === 'SKD' ? 'badge-blue' : 'badge-emerald'}`}>
                  {cat.exam_type === 'SKD' ? 'SKD Umum' : 'SKB'}
                </span>
                <span style={{ fontSize: 12, color: 'var(--slate-500)', fontWeight: 600 }}>
                  {cat.count} soal
                </span>
              </div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{cat.label}</div>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => handleStart('DRILLING', { category: cat.category, size: 'standard' })}
              disabled={Boolean(starting)}
            >
              <Play size={13} />{' '}
              {starting === `${cat.category}:standard`
                ? 'Mengacak...'
                : `Drilling ${Math.min(15, cat.count)} Soal`}
            </button>
          </div>
        ))}
      </div>

      {/* Mastery & Recent History */}
      <div className="two-col">
        <div className="card">
          <h3 className="section-title">
            <TrendingUp size={18} color="var(--emerald)" /> Penguasaan Per Kategori
          </h3>
          {category_mastery.length === 0 ? (
            <p style={{ fontSize: 13.5, color: 'var(--slate-500)', margin: 0 }}>
              Kerjakan minimal 1 sesi simulasi atau drilling untuk melihat analisis akurasi per
              kategori di sini.
            </p>
          ) : (
            category_mastery.map((m) => (
              <div className="progress-row" key={m.category}>
                <div className="progress-head">
                  <span>{m.label}</span>
                  <span className="mono">{m.accuracy}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${m.accuracy}%`,
                      background:
                        m.accuracy >= 80
                          ? 'var(--emerald)'
                          : m.accuracy >= 60
                          ? 'var(--blue)'
                          : 'var(--amber)',
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 8 }}>
            <h3 className="section-title" style={{ margin: 0 }}>
              <History size={18} color="var(--blue)" /> Riwayat Tryout Terakhir
            </h3>
            {onNavigateProgress && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={onNavigateProgress}
              >
                Grafik Progres →
              </button>
            )}
          </div>
          {recent_attempts.length === 0 ? (
            <p style={{ fontSize: 13.5, color: 'var(--slate-500)', margin: 0 }}>
              Belum ada riwayat ujian. Klik <strong>Tryout Acak SKD</strong> atau{' '}
              <strong>SKB {activeCluster.shortName}</strong> di atas untuk mengukur skor awalmu!
            </p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Ujian</th>
                    <th>Skor</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {recent_attempts.map((a) => (
                    <tr key={a.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{a.title}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--slate-500)' }}>
                          {new Date(a.started_at).toLocaleString('id-ID', {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </td>
                      <td className="mono nowrap" style={{ fontWeight: 700 }}>
                        {a.status === 'IN_PROGRESS'
                          ? 'Berjalan'
                          : a.mode === 'CAT_SKD'
                          ? `${a.projected_bkn_score}/550`
                          : `${a.total_score}/${a.max_score}`}
                      </td>
                      <td className="nowrap">
                        {a.status === 'IN_PROGRESS' ? (
                          <span className="badge badge-amber">Aktif</span>
                        ) : a.passed_pg ? (
                          <span className="badge badge-emerald">
                            <CheckCircle2 size={12} /> Lulus
                          </span>
                        ) : (
                          <span className="badge badge-red">
                            <AlertTriangle size={12} /> Belum PG
                          </span>
                        )}
                      </td>
                      <td className="nowrap" style={{ textAlign: 'right' }}>
                        {a.status === 'IN_PROGRESS' ? (
                          <button
                            type="button"
                            className="btn btn-amber btn-sm"
                            onClick={() => onResumeExam(a.id)}
                          >
                            Lanjut
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => onOpenResult(a.id)}
                          >
                            Pembahasan
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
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
