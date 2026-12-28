import React, { useState } from 'react';
import { Award, CheckCircle2, Layers, ShieldCheck, Timer } from 'lucide-react';
import { api } from '../api.js';

export default function AuthView({ onAuthenticated }) {
  const [tab, setTab] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [targetAgency, setTargetAgency] = useState('');
  const [targetFormation, setTargetFormation] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res =
        tab === 'login'
          ? await api.login({ email, password })
          : await api.register({
              name,
              email,
              password,
              target_agency: targetAgency || 'Instansi Pusat / Daerah',
              target_formation: targetFormation || 'Formasi Umum CPNS',
            });
      onAuthenticated(res.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLogin() {
    setError('');
    setLoading(true);
    try {
      const res = await api.login({
        email: 'demo@cat-cpns.id',
        password: 'cpns2026',
      });
      onAuthenticated(res.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrapper">
      <section className="auth-hero">
        <div>
          <span
            className="badge badge-blue"
            style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}
          >
            <Award size={14} /> Persiapan Seleksi CPNS · CAT BKN
          </span>
          <h1>Platform Simulasi Tryout CAT CPNS untuk Semua Formasi</h1>
          <p>
            Latihan ujian berbasis sistem <strong>CAT BKN</strong> untuk pelamar instansi pusat
            maupun daerah. Dilengkapi soal HOTS SKD (TWK, TIU, TKP), latihan SKB Bidang TI,
            pengacakan pintar anti-bosan, dan pembahasan lengkap.
          </p>

          <div className="hero-points">
            <div className="hero-point">
              <Timer size={20} style={{ flexShrink: 0, color: '#60a5fa' }} />
              <div>
                <strong>Simulasi CAT BKN Autentik</strong> — Timer hitung mundur, navigasi grid
                nomor soal, status ragu-ragu, autosave jawaban, serta cek Passing Grade resmi (TWK
                65 · TIU 80 · TKP 166).
              </div>
            </div>
            <div className="hero-point">
              <Layers size={20} style={{ flexShrink: 0, color: '#34d399' }} />
              <div>
                <strong>180+ Bank Soal HOTS &amp; Acak Prioritas Soal Baru</strong> — Soal SKD
                lengkap (TWK penalaran, TIU logika/numerik, TKP bobot 1–5 asli) ditambah modul SKB
                Bidang TI / Pranata Komputer.
              </div>
            </div>
            <div className="hero-point">
              <ShieldCheck size={20} style={{ flexShrink: 0, color: '#fbbf24' }} />
              <div>
                <strong>Pembahasan Pasca-Ujian &amp; Error Log</strong> — Kunci jawaban dan
                pembahasan lengkap baru terbuka setelah ujian dikumpulkan, sehingga latihan tetap
                jujur dan akurat.
              </div>
            </div>
          </div>
        </div>

        <div style={{ fontSize: 12.5, color: '#94a3b8', marginTop: 28 }}>
          CAT CPNS Simulator · Multi-User Fullstack Web App
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-box">
          <div style={{ marginBottom: 18 }}>
            <h2 style={{ margin: '0 0 4px', fontSize: 22 }}>
              {tab === 'login' ? 'Masuk ke Akun Peserta' : 'Daftar Akun Peserta Baru'}
            </h2>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--slate-500)' }}>
              {tab === 'login'
                ? 'Lanjutkan progres tryout dan riwayat skor CAT kamu.'
                : 'Buat akun gratis untuk menyimpan skor, analisis kelemahan, dan error log.'}
            </p>
          </div>

          <div className="tabs">
            <button
              type="button"
              className={`tab-btn ${tab === 'login' ? 'active' : ''}`}
              onClick={() => {
                setTab('login');
                setError('');
              }}
            >
              Login
            </button>
            <button
              type="button"
              className={`tab-btn ${tab === 'register' ? 'active' : ''}`}
              onClick={() => {
                setTab('register');
                setError('');
              }}
            >
              Daftar Akun
            </button>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            {tab === 'register' && (
              <div className="field">
                <label>Nama Lengkap</label>
                <input
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Rizky Pratama"
                  required
                />
              </div>
            )}

            <div className="field">
              <label>Email</label>
              <input
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                required
              />
            </div>

            <div className="field">
              <label>Password</label>
              <input
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                minLength={6}
                required
              />
            </div>

            {tab === 'register' && (
              <>
                <div className="field">
                  <label>Target Instansi (Opsional)</label>
                  <input
                    className="input"
                    value={targetAgency}
                    onChange={(e) => setTargetAgency(e.target.value)}
                    placeholder="Contoh: Kemenkum / BPS / MA / Pemda"
                  />
                </div>
                <div className="field">
                  <label>Target Formasi Jabatan (Opsional)</label>
                  <input
                    className="input"
                    value={targetFormation}
                    onChange={(e) => setTargetFormation(e.target.value)}
                    placeholder="Contoh: Analis Kebijakan / Pranata Komputer"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 6 }}
              disabled={loading}
            >
              {loading ? 'Memproses...' : tab === 'login' ? 'Masuk Sekarang' : 'Buat Akun & Mulai'}
            </button>
          </form>

          <div
            style={{
              marginTop: 18,
              paddingTop: 16,
              borderTop: '1px solid var(--slate-200)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 12.5, color: 'var(--slate-500)', marginBottom: 10 }}>
              Ingin langsung coba tanpa daftar dulu?
            </div>
            <button
              type="button"
              className="btn btn-outline"
              style={{ width: '100%' }}
              onClick={handleDemoLogin}
              disabled={loading}
            >
              <CheckCircle2 size={16} /> Masuk dengan Akun Demo (demo@cat-cpns.id)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
