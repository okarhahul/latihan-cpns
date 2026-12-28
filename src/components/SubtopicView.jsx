import React, { useEffect, useState } from 'react';
import { BookOpen, Clock, Layers, Play, RotateCcw, Search, Sparkles } from 'lucide-react';
import { api } from '../api.js';
import { SKB_CLUSTERS, detectSkbCluster } from '../../shared/skbClusters.js';

export default function SubtopicView({ onStartExam }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filterGroup, setFilterGroup] = useState('ALL');
  const [search, setSearch] = useState('');
  const [starting, setStarting] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .dashboard()
      .then((res) => setData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function launchSubtopic(subId) {
    setError('');
    setStarting(subId);
    try {
      const res = await api.startExam({ mode: 'DRILLING_SUBTOPIC', subtopic_group: subId });
      onStartExam(res.attempt_id);
    } catch (err) {
      setError(err.message);
    } finally {
      setStarting('');
    }
  }

  async function launchSkbCategory(catKey) {
    setError('');
    setStarting(catKey);
    try {
      const res = await api.startExam({ mode: 'DRILLING', category: catKey, size: 'standard' });
      onStartExam(res.attempt_id);
    } catch (err) {
      setError(err.message);
    } finally {
      setStarting('');
    }
  }

  async function launchErrorReview() {
    setError('');
    setStarting('ERROR_REVIEW');
    try {
      const res = await api.startExam({ mode: 'ERROR_REVIEW' });
      onStartExam(res.attempt_id);
    } catch (err) {
      setError(err.message);
    } finally {
      setStarting('');
    }
  }

  if (loading) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center', padding: 48, color: 'var(--slate-500)' }}>
          Memuat katalog latihan per subtopik...
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container">
        <div className="alert alert-error">{error || 'Gagal memuat latihan subtopik.'}</div>
      </div>
    );
  }

  const { user, summary, subtopic_groups = [], counts_by_category = [] } = data;
  const userClusterId = detectSkbCluster(user.target_formation, user.target_agency);
  const userCluster = SKB_CLUSTERS[userClusterId] || SKB_CLUSTERS.HUKUM_KEBIJAKAN;

  const skbCategories = counts_by_category
    .filter((c) => c.exam_type === 'SKB')
    .map((c) => ({
      ...c,
      isUserCluster: userCluster.categories.includes(c.category),
    }));

  const q = search.trim().toLowerCase();

  const filteredSkd = subtopic_groups.filter((g) => {
    if (filterGroup === 'SKB_MY' || filterGroup === 'SKB_ALL') return false;
    if (['TWK', 'TIU', 'TKP'].includes(filterGroup) && g.group !== filterGroup) return false;
    if (q && !g.label.toLowerCase().includes(q)) return false;
    return true;
  });

  const filteredSkb = skbCategories.filter((c) => {
    if (['TWK', 'TIU', 'TKP'].includes(filterGroup)) return false;
    if (filterGroup === 'SKB_MY' && !c.isUserCluster) return false;
    if (filterGroup === 'ALL' && !c.isUserCluster && !q) return false;
    if (q && !c.label.toLowerCase().includes(q)) return false;
    return true;
  });

  return (
    <div className="container">
      <div style={{ marginBottom: 18 }}>
        <h2 style={{ margin: '0 0 6px', fontSize: 22, display: 'flex', alignItems: 'center', gap: 8 }}>
          <BookOpen size={22} color="var(--blue)" /> Latihan Subtopik &amp; Error Log
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: 'var(--slate-500)' }}>
          Latihan fokus cepat per subtopik kisi-kisi resmi <strong>KepmenPAN-RB 674/2026</strong>—termasuk{' '}
          <strong>Penalaran Induktif, Figural Matriks 3×3 (SVG), Kecukupan Data</strong>, dan SKB
          sesuai formasimu (<strong>{userCluster.shortName}</strong>).
        </p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Error Log Home Banner */}
      {summary.error_bank_count > 0 && (
        <div
          className="card"
          style={{
            marginBottom: 18,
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
            <RotateCcw size={22} color="#d97706" />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14.5 }}>
                Error Log: {summary.error_bank_count} soal belum poin penuh
              </div>
              <div style={{ fontSize: 13, color: '#92400e' }}>
                Kerjakan ulang khusus soal yang pernah salah/poin &lt; 5. Begitu dijawab sempurna,
                soal otomatis keluar dari daftar ini.
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-amber"
            onClick={launchErrorReview}
            disabled={Boolean(starting)}
          >
            <RotateCcw size={15} />{' '}
            {starting === 'ERROR_REVIEW' ? 'Menyiapkan...' : 'Latih Ulang Error Log'}
          </button>
        </div>
      )}

      {/* Search & Quick Filter Pills */}
      <div className="card" style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
          <Search size={18} color="var(--slate-500)" style={{ flexShrink: 0 }} />
          <input
            className="input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari subtopik (mis: Induktif, Matriks, Kecukupan Data, Figural, Integritas, Jaringan...)"
          />
        </div>

        <div className="pill-bar" style={{ marginBottom: 0 }}>
          {[
            ['ALL', 'Rekomendasi (SKD + SKB Saya)'],
            ['TWK', 'TWK'],
            ['TIU', 'TIU & Figural'],
            ['TKP', 'TKP'],
            ['SKB_MY', `SKB: ${userCluster.shortName}`],
            ['SKB_ALL', 'Semua SKB'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`pill-btn ${filterGroup === key ? 'active' : ''}`}
              onClick={() => setFilterGroup(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* SKD Subtopics */}
      {filteredSkd.length > 0 && (
        <div style={{ marginBottom: 26 }}>
          <h3 className="section-title">
            <Sparkles size={17} color="var(--blue)" /> Latihan Subtopik SKD (TWK · TIU · TKP)
          </h3>
          <div className="drilling-grid">
            {filteredSkd.map((item) => {
              const sessionCount = Math.min(10, item.count);
              const isFigural = item.id === 'TIU_FIGURAL';
              const isNew2026 = item.id === 'TIU_INDUKTIF' || item.id === 'TIU_KECUKUPAN';
              return (
                <div className="drill-card" key={item.id}>
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 6,
                        marginBottom: 8,
                        flexWrap: 'wrap',
                      }}
                    >
                      <span
                        className={`badge ${
                          isFigural ? 'badge-amber' : isNew2026 ? 'badge-emerald' : 'badge-blue'
                        }`}
                      >
                        {isFigural
                          ? 'TIU · Matriks & SVG'
                          : isNew2026
                            ? 'TIU · Kisi-kisi 2026'
                            : item.group}
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          color: 'var(--slate-500)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <Clock size={12} /> {sessionCount} soal · {Math.max(5, sessionCount)} mnt
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.4 }}>{item.label}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => launchSubtopic(item.id)}
                    disabled={Boolean(starting)}
                  >
                    <Play size={13} />{' '}
                    {starting === item.id ? 'Menyiapkan...' : 'Mulai Latihan'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SKB Categories */}
      {filteredSkb.length > 0 && (
        <div>
          <h3 className="section-title">
            <Layers size={17} color="var(--emerald)" /> Latihan Sub-Kategori SKB
          </h3>
          <div className="drilling-grid">
            {filteredSkb.map((cat) => {
              const sessionCount = Math.min(15, cat.count);
              return (
                <div className="drill-card" key={cat.category}>
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 6,
                        marginBottom: 8,
                        flexWrap: 'wrap',
                      }}
                    >
                      <span className="badge badge-emerald">
                        {cat.isUserCluster ? 'SKB ★ Formasimu' : 'SKB'}
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          color: 'var(--slate-500)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <Clock size={12} /> {sessionCount} soal · {Math.max(10, sessionCount)} mnt
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.4 }}>{cat.label}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-emerald btn-sm"
                    onClick={() => launchSkbCategory(cat.category)}
                    disabled={Boolean(starting)}
                  >
                    <Play size={13} />{' '}
                    {starting === cat.category ? 'Menyiapkan...' : 'Mulai Latihan'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {filteredSkd.length === 0 && filteredSkb.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 36, color: 'var(--slate-500)' }}>
          Tidak ditemukan subtopik yang cocok dengan pencarian &ldquo;{search}&rdquo;.
        </div>
      )}
    </div>
  );
}
