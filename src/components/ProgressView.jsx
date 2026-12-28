import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  History,
  Play,
  RotateCcw,
  TrendingUp,
} from 'lucide-react';
import { api } from '../api.js';

function SkdTrendChart({ attempts }) {
  const skdDone = [...attempts]
    .filter((a) => a.status === 'COMPLETED' && a.mode === 'CAT_SKD' && a.projected_bkn_score != null)
    .reverse()
    .slice(-12);

  if (skdDone.length === 0) {
    return (
      <p style={{ fontSize: 13.5, color: 'var(--slate-500)', margin: 0 }}>
        Belum ada riwayat Simulasi CAT SKD selesai. Kerjakan minimal 1 sesi SKD untuk melihat grafik
        perkembangan skor pribadimu di sini.
      </p>
    );
  }

  const width = 620;
  const height = 220;
  const padL = 42;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const maxY = 550;

  const yPos = (val) => padT + innerH - (Math.min(maxY, Math.max(0, val)) / maxY) * innerH;
  const xPos = (i) =>
    skdDone.length === 1 ? padL + innerW / 2 : padL + (i / (skdDone.length - 1)) * innerW;

  const linePts = skdDone.map((a, i) => `${xPos(i).toFixed(1)},${yPos(a.projected_bkn_score).toFixed(1)}`).join(' ');

  return (
    <div className="chart-wrap">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', minWidth: 320, maxHeight: 240, display: 'block' }}
      >
        {/* Grid lines */}
        {[0, 200, 311, 400, 550].map((v) => (
          <g key={v}>
            <line
              x1={padL}
              y1={yPos(v)}
              x2={width - padR}
              y2={yPos(v)}
              stroke={v === 400 ? '#059669' : v === 311 ? '#d97706' : '#e2e8f0'}
              strokeDasharray={v === 400 || v === 311 ? '5 4' : undefined}
              strokeWidth={v === 400 || v === 311 ? 1.5 : 1}
            />
            <text
              x={padL - 8}
              y={yPos(v) + 4}
              textAnchor="end"
              fontSize="11"
              fill={v === 400 ? '#059669' : v === 311 ? '#d97706' : '#64748b'}
              fontWeight={v === 400 || v === 311 ? '700' : '500'}
            >
              {v}
            </text>
          </g>
        ))}

        {/* Reference labels */}
        <text x={width - padR} y={yPos(400) - 5} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#059669">
          Target 400+
        </text>
        <text x={width - padR} y={yPos(311) - 5} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#d97706">
          Ambang 311
        </text>

        {/* Trend polyline */}
        {skdDone.length > 1 && (
          <polyline
            fill="none"
            stroke="#1d4ed8"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={linePts}
          />
        )}

        {/* Data points */}
        {skdDone.map((a, i) => {
          const cx = xPos(i);
          const cy = yPos(a.projected_bkn_score);
          return (
            <g key={a.id}>
              <circle
                cx={cx}
                cy={cy}
                r="5.5"
                fill={a.passed_pg ? '#059669' : '#1d4ed8'}
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text
                x={cx}
                y={cy - 10}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill="#0f172a"
              >
                {a.projected_bkn_score}
              </text>
              <text
                x={cx}
                y={height - 10}
                textAnchor="middle"
                fontSize="10.5"
                fill="#64748b"
              >
                TO #{i + 1}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function ProgressView({ onOpenResult, onResumeExam, onStartExam }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [starting, setStarting] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .dashboard()
      .then((res) => setData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function drillCategory(catKey) {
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
          Memuat data progres belajarmu...
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container">
        <div className="alert alert-error">{error || 'Gagal memuat progres.'}</div>
      </div>
    );
  }

  const { summary, category_mastery = [], recent_attempts = [] } = data;
  const sortedMastery = [...category_mastery].sort((a, b) => a.accuracy - b.accuracy);

  const filteredAttempts = recent_attempts.filter((a) => {
    if (statusFilter === 'IN_PROGRESS' && a.status !== 'IN_PROGRESS') return false;
    if (statusFilter === 'PASSED' && !(a.status === 'COMPLETED' && a.passed_pg)) return false;
    if (statusFilter === 'FAILED' && !(a.status === 'COMPLETED' && !a.passed_pg)) return false;

    if (typeFilter === 'SKD' && a.mode !== 'CAT_SKD') return false;
    if (typeFilter === 'SKB' && a.mode !== 'CAT_SKB') return false;
    if (typeFilter === 'DRILLING' && !['DRILLING', 'DRILLING_SUBTOPIC', 'ERROR_REVIEW'].includes(a.mode)) {
      return false;
    }
    return true;
  });

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
        <div>
          <h2 style={{ margin: '0 0 4px', fontSize: 22, display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={22} color="var(--emerald)" /> Progres Belajar Pribadi
          </h2>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--slate-500)' }}>
            Pantau tren kenaikan skor tryout, temukan kategori terlemah, dan evaluasi seluruh riwayat
            latihanmu tanpa tekanan pembanding.
          </p>
        </div>

        {summary.error_bank_count > 0 && (
          <button
            type="button"
            className="btn btn-amber btn-sm"
            onClick={launchErrorReview}
            disabled={Boolean(starting)}
          >
            <RotateCcw size={14} /> Latih Ulang {summary.error_bank_count} Soal Error Log
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Trend Chart + Weakest Categories */}
      <div className="two-col" style={{ marginBottom: 20 }}>
        <div className="card">
          <h3 className="section-title">
            <TrendingUp size={18} color="var(--blue)" /> Grafik Tren Skor SKD (Skala 550)
          </h3>
          <SkdTrendChart attempts={recent_attempts} />
        </div>

        <div className="card">
          <h3 className="section-title">
            <AlertTriangle size={18} color="var(--amber)" /> Prioritas Perbaikan (Terlemah → Terkuat)
          </h3>
          {sortedMastery.length === 0 ? (
            <p style={{ fontSize: 13.5, color: 'var(--slate-500)', margin: 0 }}>
              Kerjakan minimal 1 sesi tryout atau latihan subtopik untuk melihat peta akurasi per
              kategori.
            </p>
          ) : (
            sortedMastery.map((m) => (
              <div className="progress-row" key={m.category}>
                <div className="progress-head" style={{ alignItems: 'center' }}>
                  <span>{m.label}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="mono">{m.accuracy}%</span>
                    {m.accuracy < 80 && (
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ minHeight: 28, padding: '3px 9px', fontSize: 12 }}
                        onClick={() => drillCategory(m.category)}
                        disabled={Boolean(starting)}
                      >
                        <Play size={11} /> Latih
                      </button>
                    )}
                  </div>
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
      </div>

      {/* Full History with Status & Type Filters */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          <h3 className="section-title" style={{ margin: 0 }}>
            <History size={18} color="var(--navy)" /> Riwayat Lengkap ({filteredAttempts.length})
          </h3>
          <select
            className="select"
            style={{ width: 190, minHeight: 36, fontSize: 13 }}
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="ALL">Semua Jenis Ujian</option>
            <option value="SKD">Tryout CAT SKD</option>
            <option value="SKB">Tryout CAT SKB</option>
            <option value="DRILLING">Latihan Subtopik / Error Log</option>
          </select>
        </div>

        <div className="pill-bar">
          {[
            ['ALL', 'Semua Status'],
            ['IN_PROGRESS', 'Sedang Dikerjakan'],
            ['PASSED', 'Lulus / Target Tercapai'],
            ['FAILED', 'Perlu Perbaikan'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`pill-btn ${statusFilter === key ? 'active' : ''}`}
              onClick={() => setStatusFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {filteredAttempts.length === 0 ? (
          <p style={{ fontSize: 13.5, color: 'var(--slate-500)', margin: 0 }}>
            Belum ada riwayat pada filter yang dipilih.
          </p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Ujian</th>
                  <th>Waktu</th>
                  <th>Skor</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredAttempts.map((a) => (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 600 }}>{a.title}</td>
                    <td className="nowrap" style={{ fontSize: 12.5, color: 'var(--slate-500)' }}>
                      {new Date(a.started_at).toLocaleString('id-ID', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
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
  );
}
