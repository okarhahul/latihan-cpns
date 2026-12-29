import React, { useEffect, useState } from 'react';
import {
  Check,
  Cloud,
  CloudOff,
  Copy,
  Eye,
  Monitor,
  RefreshCw,
  Search,
  Smartphone,
  Users,
  X,
} from 'lucide-react';
import { api } from '../api.js';

const SUPABASE_SCHEMA_SQL = `create table if not exists public.cat_users (
  user_key text primary key,
  name text not null,
  email text not null,
  is_demo boolean not null default false,
  target_agency text not null default 'Instansi Pusat / Daerah',
  target_formation text not null default 'Formasi Umum CPNS',
  device_type text not null default 'Laptop / Desktop',
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);

create table if not exists public.cat_attempts (
  id bigint generated always as identity primary key,
  user_key text not null references public.cat_users(user_key) on delete cascade,
  mode text not null,
  title text not null,
  total_score integer not null default 0,
  max_score integer not null default 0,
  projected_bkn_score integer,
  passed_pg boolean not null default false,
  completed_at timestamptz not null default now()
);

create index if not exists idx_cat_attempts_user_key on public.cat_attempts(user_key);
create index if not exists idx_cat_users_last_seen on public.cat_users(last_seen_at desc);

alter table public.cat_users enable row level security;
alter table public.cat_attempts enable row level security;

grant usage on schema public to service_role;
grant all privileges on table public.cat_users, public.cat_attempts to service_role;
grant usage, select on all sequences in schema public to service_role;`;

function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatModeLabel(mode) {
  if (mode === 'CAT_SKD') return 'SKD BKN';
  if (mode === 'CAT_SKB') return 'SKB';
  if (mode === 'DRILLING_SUBTOPIC') return 'Subtopik';
  if (mode === 'ERROR_REVIEW') return 'Error Log';
  return 'Drilling';
}

export default function AdminParticipantsView() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('ALL'); // ALL | REGISTERED | DEMO | ACTIVE | PASSED
  const [selectedUser, setSelectedUser] = useState(null);
  const [copiedSql, setCopiedSql] = useState(false);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const res = await api.listParticipants();
      setData(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function handleCopySql() {
    navigator.clipboard?.writeText(SUPABASE_SCHEMA_SQL).then(() => {
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2200);
    });
  }

  if (loading && !data) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center', padding: 48, color: 'var(--slate-500)' }}>
          Memuat daftar peserta...
        </div>
      </div>
    );
  }

  const summary = data?.summary || {
    total_participants: 0,
    registered_count: 0,
    demo_count: 0,
    active_attempt_users: 0,
    total_completed_attempts: 0,
    skd_passed_users: 0,
  };

  const participants = data?.participants || [];
  const q = search.trim().toLowerCase();

  const filtered = participants.filter((p) => {
    if (filterType === 'REGISTERED' && p.is_demo) return false;
    if (filterType === 'DEMO' && !p.is_demo) return false;
    if (filterType === 'ACTIVE' && p.total_attempts === 0) return false;
    if (filterType === 'PASSED' && p.skd_passed_count === 0) return false;
    if (q) {
      const hay = `${p.name} ${p.email} ${p.target_agency} ${p.target_formation} ${p.device_type}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const isCloudReady = data?.configured && data?.source === 'supabase';
  const isLocalSqlite = data?.configured && data?.source === 'sqlite';

  return (
    <div className="container">
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div>
          <h2 style={{ margin: '0 0 6px', fontSize: 22, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Users size={22} color="var(--blue)" /> Monitor Peserta &amp; Uji Coba
          </h2>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--slate-500)' }}>
            Pantau siapa saja yang sudah daftar/mencoba website, target formasi mereka, hingga riwayat skor tryout.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {isCloudReady && (
            <span className="badge badge-emerald" style={{ padding: '6px 11px' }}>
              <Cloud size={13} /> Cloud Terhubung (Supabase)
            </span>
          )}
          {isLocalSqlite && (
            <span className="badge badge-blue" style={{ padding: '6px 11px' }}>
              <Cloud size={13} /> Database Lokal (SQLite)
            </span>
          )}
          {!data?.configured && (
            <span className="badge badge-amber" style={{ padding: '6px 11px' }}>
              <CloudOff size={13} /> Cloud Belum Terhubung (Preview Browser Ini)
            </span>
          )}
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={load}
            disabled={loading}
          >
            <RefreshCw size={14} /> {loading ? 'Memuat...' : 'Refresh'}
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Setup Guide Banner when Vercel doesn't have Supabase configured yet */}
      {data && !data.configured && (
        <div
          className="card"
          style={{
            marginBottom: 20,
            borderColor: '#fcd34d',
            background: '#fffbeb',
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 15, color: '#92400e', marginBottom: 6 }}>
            Hubungkan Supabase (Gratis Tanpa Kartu Kredit) Agar Peserta dari Semua HP Masuk ke Sini
          </div>
          {data.setup_error && (
            <div className="alert alert-error" style={{ marginBottom: 10 }}>
              Detail error Supabase: {data.setup_error}
            </div>
          )}
          <p style={{ margin: '0 0 10px', fontSize: 13, color: '#78350f', lineHeight: 1.55 }}>
            Saat ini tabel di bawah baru menampilkan data uji coba dari <strong>browser ini saja</strong>. Supaya semua teman
            yang buka dari HP/laptop masing-masing otomatis tercatat di sini, lakukan 3 langkah singkat ini (sekali saja, ±2 menit):
          </p>
          <ol style={{ margin: '0 0 12px', paddingLeft: 20, fontSize: 13, color: '#78350f', lineHeight: 1.6 }}>
            <li>
              Buat project gratis di <strong>supabase.com</strong> (login pakai GitHub, tanpa kartu kredit).
            </li>
            <li>
              Buka menu <strong>SQL Editor → New Query</strong>, tempel SQL di bawah ini, lalu klik <strong>Run</strong>.
            </li>
            <li>
              Buka <strong>Project Settings → API</strong> di Supabase, lalu masukkan 2 Environment Variables ini di{' '}
              <strong>Vercel → Settings → Environment Variables</strong> dan <em>Redeploy</em>:
              <div style={{ marginTop: 4, fontFamily: 'monospace', fontSize: 12.5 }}>
                • <strong>SUPABASE_URL</strong> = Project URL (contoh: https://xxxx.supabase.co)
                <br />• <strong>SUPABASE_SERVICE_ROLE_KEY</strong> = service_role secret key
              </div>
            </li>
          </ol>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#92400e' }}>SQL Schema (supabase/schema.sql):</span>
            <button type="button" className="btn btn-amber btn-sm" onClick={handleCopySql}>
              {copiedSql ? <Check size={13} /> : <Copy size={13} />}
              {copiedSql ? 'SQL Tersalin!' : 'Salin SQL Schema'}
            </button>
          </div>
          <pre
            style={{
              margin: 0,
              padding: 10,
              borderRadius: 8,
              background: '#0f172a',
              color: '#e2e8f0',
              fontSize: 11.5,
              overflowX: 'auto',
              maxHeight: 170,
            }}
          >
            {SUPABASE_SCHEMA_SQL}
          </pre>
        </div>
      )}

      {/* 4 KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">Total Peserta Unik</div>
          <div className="kpi-value mono">{summary.total_participants}</div>
          <div className="kpi-sub">
            {summary.registered_count} terdaftar · {summary.demo_count} akun demo
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Sudah Mengerjakan Tryout</div>
          <div className="kpi-value mono">{summary.active_attempt_users}</div>
          <div className="kpi-sub">Peserta dengan ≥ 1 sesi selesai</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Total Sesi Selesai</div>
          <div className="kpi-value mono">{summary.total_completed_attempts}</div>
          <div className="kpi-sub">Gabungan SKD, SKB &amp; Latihan</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Lulus Passing Grade SKD</div>
          <div className="kpi-value mono" style={{ color: 'var(--emerald)' }}>
            {summary.skd_passed_users}
          </div>
          <div className="kpi-sub">Peserta yang sudah tembus PG</div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="card" style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
          <Search size={18} color="var(--slate-500)" style={{ flexShrink: 0 }} />
          <input
            className="input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, email, target instansi, formasi, atau perangkat..."
          />
        </div>
        <div className="pill-bar" style={{ marginBottom: 0 }}>
          {[
            ['ALL', `Semua (${participants.length})`],
            ['REGISTERED', `Terdaftar (${summary.registered_count})`],
            ['DEMO', `Akun Demo (${summary.demo_count})`],
            ['ACTIVE', `Sudah Tryout (${summary.active_attempt_users})`],
            ['PASSED', `Lulus PG SKD (${summary.skd_passed_users})`],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`pill-btn ${filterType === key ? 'active' : ''}`}
              onClick={() => setFilterType(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Participants Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--slate-500)', fontSize: 14 }}>
            Belum ada peserta yang cocok dengan filter ini.
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Peserta</th>
                  <th>Target Instansi &amp; Formasi</th>
                  <th>Sesi Selesai</th>
                  <th>SKD Terbaik</th>
                  <th>SKB Terbaik</th>
                  <th>Terakhir Aktif</th>
                  <th style={{ textAlign: 'right' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const isMobile = /hp|mobile|tablet/i.test(p.device_type || '');
                  return (
                    <tr key={p.user_key}>
                      <td>
                        <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--slate-900)' }}>
                          {p.name}
                        </div>
                        <div style={{ fontSize: 12.5, color: 'var(--slate-500)', marginBottom: 4 }}>
                          {p.email}
                        </div>
                        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                          <span className={`badge ${p.is_demo ? 'badge-amber' : 'badge-blue'}`}>
                            {p.is_demo ? 'Akun Demo' : 'Terdaftar'}
                          </span>
                          <span className="badge badge-slate">
                            {isMobile ? <Smartphone size={11} /> : <Monitor size={11} />}{' '}
                            {p.device_type}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, fontSize: 13.5 }}>{p.target_agency}</div>
                        <div style={{ fontSize: 12.5, color: 'var(--slate-500)' }}>
                          {p.target_formation}
                        </div>
                      </td>
                      <td>
                        <div className="mono" style={{ fontWeight: 700, fontSize: 14 }}>
                          {p.total_attempts} sesi
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>
                          {p.skd_attempts} SKD · {p.skb_attempts} SKB
                        </div>
                      </td>
                      <td>
                        {p.best_skd_projected !== null ? (
                          <div>
                            <div className="mono" style={{ fontWeight: 700, fontSize: 14 }}>
                              {p.best_skd_projected} / 550
                            </div>
                            <span
                              className={`badge ${
                                p.skd_passed_count > 0 ? 'badge-emerald' : 'badge-slate'
                              }`}
                            >
                              {p.skd_passed_count > 0
                                ? `Lulus PG (${p.skd_passed_count}×)`
                                : 'Belum PG'}
                            </span>
                          </div>
                        ) : (
                          <span style={{ color: 'var(--slate-400)', fontSize: 13 }}>Belum coba</span>
                        )}
                      </td>
                      <td>
                        {p.best_skb_pct !== null ? (
                          <span className="mono" style={{ fontWeight: 700, fontSize: 14 }}>
                            {p.best_skb_pct}%
                          </span>
                        ) : (
                          <span style={{ color: 'var(--slate-400)', fontSize: 13 }}>—</span>
                        )}
                      </td>
                      <td style={{ fontSize: 12.5, color: 'var(--slate-600)', whiteSpace: 'nowrap' }}>
                        {formatDateTime(p.last_seen_at)}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setSelectedUser(p)}
                        >
                          <Eye size={13} /> Detail
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Participant Detail Modal */}
      {selectedUser && (
        <div className="modal-backdrop" onClick={() => setSelectedUser(null)}>
          <div
            className="modal-box"
            style={{ maxWidth: 640 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 12,
                marginBottom: 14,
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: 18 }}>{selectedUser.name}</h3>
                <div style={{ fontSize: 13, color: 'var(--slate-500)' }}>
                  {selectedUser.email} · {selectedUser.target_agency} ({selectedUser.target_formation})
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setSelectedUser(null)}
              >
                <X size={15} />
              </button>
            </div>

            <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 8 }}>
              Riwayat Tryout &amp; Latihan ({selectedUser.recent_attempts.length} terbaru)
            </div>

            {selectedUser.recent_attempts.length === 0 ? (
              <div
                style={{
                  padding: 24,
                  textAlign: 'center',
                  background: 'var(--slate-50)',
                  borderRadius: 10,
                  color: 'var(--slate-500)',
                  fontSize: 13.5,
                }}
              >
                Peserta ini baru login/daftar dan belum menyelesaikan sesi ujian.
              </div>
            ) : (
              <div style={{ maxHeight: 340, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {selectedUser.recent_attempts.map((a, i) => {
                  const pct = a.max_score ? Math.round((a.total_score / a.max_score) * 100) : 0;
                  return (
                    <div
                      key={`${a.id || i}-${a.completed_at}`}
                      style={{
                        border: '1px solid var(--slate-200)',
                        borderRadius: 10,
                        padding: '10px 12px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                        flexWrap: 'wrap',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                          <span className="badge badge-blue">{formatModeLabel(a.mode)}</span>
                          <strong style={{ fontSize: 13.5 }}>{a.title}</strong>
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>
                          {formatDateTime(a.completed_at)}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        {a.mode === 'CAT_SKD' ? (
                          <>
                            <div className="mono" style={{ fontWeight: 800, fontSize: 14 }}>
                              {a.projected_bkn_score ?? a.total_score} / 550
                            </div>
                            <span
                              className={`badge ${a.passed_pg ? 'badge-emerald' : 'badge-amber'}`}
                            >
                              {a.passed_pg ? 'Lulus PG' : 'Belum PG'}
                            </span>
                          </>
                        ) : (
                          <>
                            <div className="mono" style={{ fontWeight: 800, fontSize: 14 }}>
                              {pct}% ({a.total_score}/{a.max_score})
                            </div>
                            <span className="badge badge-slate">Selesai</span>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
