import React, { useEffect, useState } from 'react';
import { BookOpen, PlusCircle, Search, Upload } from 'lucide-react';
import { api } from '../api.js';

const SAMPLE_IMPORT_JSON = JSON.stringify(
  [
    {
      exam_type: 'SKB',
      category: 'DATABASE_DEV',
      subtopic: 'SQL Agregasi',
      difficulty: 'Menengah',
      question_text: 'Perintah SQL untuk menghitung jumlah baris unik pada kolom provinsi adalah...',
      options: [
        { key: 'A', text: 'SELECT COUNT(DISTINCT provinsi) FROM sensus;' },
        { key: 'B', text: 'SELECT SUM(provinsi) FROM sensus;' },
        { key: 'C', text: 'SELECT UNIQUE(provinsi) FROM sensus;' },
        { key: 'D', text: 'SELECT TOTAL(provinsi) FROM sensus;' },
        { key: 'E', text: 'SELECT GROUP(provinsi) FROM sensus;' },
      ],
      correct_key: 'A',
      explanation: 'COUNT(DISTINCT nama_kolom) menghitung jumlah nilai unik (tidak duplikat) pada kolom tersebut.',
    },
  ],
  null,
  2
);

const CATEGORIES_BY_TYPE = {
  SKD: [
    ['TWK', 'TWK — Wawasan Kebangsaan'],
    ['TIU', 'TIU — Intelegensia Umum'],
    ['TKP', 'TKP — Karakteristik Pribadi (Bobot 1–5)'],
  ],
  SKB: [
    ['JARINGAN', 'SKB — Infrastruktur & Jaringan'],
    ['DATABASE_DEV', 'SKB — Database & Pemrograman'],
    ['CYBER_SECURITY', 'SKB — Keamanan Informasi & UU PDP'],
    ['SPBE_PRANKOM', 'SKB TI — Tata Kelola TI, SPBE & Satu Data'],
  ],
};

export default function BankSoalView() {
  const [activeTab, setActiveTab] = useState('browse');
  const [questions, setQuestions] = useState([]);
  const [filterType, setFilterType] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Manual form state
  const [examType, setExamType] = useState('SKD');
  const [category, setCategory] = useState('TWK');
  const [subtopic, setSubtopic] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [correctKey, setCorrectKey] = useState('A');
  const [explanation, setExplanation] = useState('');
  const [optTexts, setOptTexts] = useState({ A: '', B: '', C: '', D: '', E: '' });
  const [tkpScores, setTkpScores] = useState({ A: 5, B: 4, C: 3, D: 2, E: 1 });

  // Bulk JSON state
  const [jsonInput, setJsonInput] = useState(SAMPLE_IMPORT_JSON);

  async function loadQuestions() {
    setLoading(true);
    try {
      const res = await api.listQuestions({
        exam_type: filterType,
        category: filterCategory,
        search,
      });
      setQuestions(res.questions);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadQuestions();
  }, [filterType, filterCategory]);

  async function handleCreateManual(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const options = ['A', 'B', 'C', 'D', 'E'].map((k) => ({
        key: k,
        text: optTexts[k],
        score: category === 'TKP' ? Number(tkpScores[k]) : k === correctKey ? 5 : 0,
      }));
      await api.createQuestion({
        exam_type: examType,
        category,
        subtopic: subtopic || 'Latihan Mandiri',
        question_text: questionText,
        options,
        correct_key: correctKey,
        explanation,
      });
      setMessage('Soal baru berhasil ditambahkan ke database!');
      setQuestionText('');
      setExplanation('');
      setOptTexts({ A: '', B: '', C: '', D: '', E: '' });
      loadQuestions();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleImportJson(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const parsed = JSON.parse(jsonInput);
      const arr = Array.isArray(parsed) ? parsed : parsed.questions;
      if (!Array.isArray(arr)) throw new Error('JSON harus berupa array soal.');
      const res = await api.importQuestions(arr);
      setMessage(
        `Berhasil mengimpor ${res.imported} soal!` +
          (res.errors?.length ? ` (${res.errors.length} gagal: ${res.errors[0]})` : '')
      );
      loadQuestions();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
        <div>
          <h2 style={{ margin: '0 0 4px', fontSize: 22 }}>Bank Soal Latihan CPNS (SKD &amp; SKB TI)</h2>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--slate-500)' }}>
            Telusuri seluruh soal latihan atau tambahkan soal baru untuk formasi apa pun (manual / import JSON).
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className={`btn btn-sm ${activeTab === 'browse' ? 'btn-navy' : 'btn-outline'}`}
            onClick={() => setActiveTab('browse')}
          >
            <BookOpen size={14} /> Daftar Soal ({questions.length})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${activeTab === 'add' ? 'btn-navy' : 'btn-outline'}`}
            onClick={() => setActiveTab('add')}
          >
            <PlusCircle size={14} /> Tambah Soal
          </button>
          <button
            type="button"
            className={`btn btn-sm ${activeTab === 'import' ? 'btn-navy' : 'btn-outline'}`}
            onClick={() => setActiveTab('import')}
          >
            <Upload size={14} /> Import JSON
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      {activeTab === 'browse' && (
        <>
          <div className="card" style={{ marginBottom: 16, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <select
              className="select"
              style={{ width: 150 }}
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setFilterCategory('');
              }}
            >
              <option value="">Semua Tipe</option>
              <option value="SKD">SKD</option>
              <option value="SKB">SKB Bidang TI</option>
            </select>

            <select
              className="select"
              style={{ width: 250 }}
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="">Semua Kategori</option>
              <option value="TWK">TWK</option>
              <option value="TIU">TIU</option>
              <option value="TKP">TKP</option>
              <option value="JARINGAN">SKB: Infrastruktur &amp; Jaringan</option>
              <option value="DATABASE_DEV">SKB: Database &amp; Pemrograman</option>
              <option value="CYBER_SECURITY">SKB: Keamanan Siber &amp; UU PDP</option>
              <option value="SPBE_PRANKOM">SKB TI: Tata Kelola TI, SPBE &amp; Satu Data</option>
            </select>

            <div style={{ flex: 1, minWidth: 200, display: 'flex', gap: 8 }}>
              <input
                className="input"
                placeholder="Cari kata kunci soal atau subtopik..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && loadQuestions()}
              />
              <button type="button" className="btn btn-primary btn-sm" onClick={loadQuestions}>
                <Search size={14} /> Cari
              </button>
            </div>
          </div>

          {loading ? (
            <div className="card" style={{ textAlign: 'center', padding: 32 }}>
              Memuat bank soal...
            </div>
          ) : (
            questions.map((q) => (
              <div className="review-card" key={q.id}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                  <span className={`badge ${q.exam_type === 'SKD' ? 'badge-blue' : 'badge-emerald'}`}>
                    {q.exam_type}
                  </span>
                  <span className="badge badge-slate">{q.category_label}</span>
                  <span className="badge badge-amber">{q.subtopic}</span>
                  {q.code && <span className="badge badge-slate mono">{q.code}</span>}
                </div>
                <div style={{ fontSize: 14.5, lineHeight: 1.6, marginBottom: 10, whiteSpace: 'pre-line' }}>
                  {q.question_text}
                </div>
                <div className="explanation-box">
                  <strong>Kunci: {q.correct_key}</strong> — {q.explanation}
                </div>
              </div>
            ))
          )}
        </>
      )}

      {activeTab === 'add' && (
        <div className="card" style={{ maxWidth: 780 }}>
          <h3 className="section-title">Tambah Soal Baru ke Database</h3>
          <form onSubmit={handleCreateManual}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              <div className="field">
                <label>Jenis Ujian</label>
                <select
                  className="select"
                  value={examType}
                  onChange={(e) => {
                    const nextType = e.target.value;
                    setExamType(nextType);
                    setCategory(CATEGORIES_BY_TYPE[nextType][0][0]);
                  }}
                >
                  <option value="SKD">SKD</option>
                  <option value="SKB">SKB Bidang TI</option>
                </select>
              </div>
              <div className="field">
                <label>Kategori</label>
                <select
                  className="select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES_BY_TYPE[examType].map(([val, label]) => (
                    <option key={val} value={val}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Subtopik</label>
                <input
                  className="input"
                  value={subtopic}
                  onChange={(e) => setSubtopic(e.target.value)}
                  placeholder="Mis. Subnetting / Silogisme"
                  required
                />
              </div>
            </div>

            <div className="field">
              <label>Teks Soal</label>
              <textarea
                className="textarea"
                rows={4}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                required
              />
            </div>

            {['A', 'B', 'C', 'D', 'E'].map((k) => (
              <div className="field" key={k} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <strong style={{ width: 22 }}>{k}.</strong>
                <input
                  className="input"
                  placeholder={`Teks opsi ${k}`}
                  value={optTexts[k]}
                  onChange={(e) => setOptTexts((prev) => ({ ...prev, [k]: e.target.value }))}
                  required
                />
                {category === 'TKP' && (
                  <select
                    className="select"
                    style={{ width: 110 }}
                    value={tkpScores[k]}
                    onChange={(e) =>
                      setTkpScores((prev) => ({ ...prev, [k]: Number(e.target.value) }))
                    }
                  >
                    {[5, 4, 3, 2, 1].map((s) => (
                      <option key={s} value={s}>
                        Poin {s}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            ))}

            {category !== 'TKP' && (
              <div className="field" style={{ maxWidth: 200 }}>
                <label>Kunci Jawaban Benar</label>
                <select
                  className="select"
                  value={correctKey}
                  onChange={(e) => setCorrectKey(e.target.value)}
                >
                  {['A', 'B', 'C', 'D', 'E'].map((k) => (
                    <option key={k} value={k}>
                      Opsi {k}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="field">
              <label>Pembahasan</label>
              <textarea
                className="textarea"
                rows={3}
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">
              <PlusCircle size={16} /> Simpan ke Bank Soal
            </button>
          </form>
        </div>
      )}

      {activeTab === 'import' && (
        <div className="card" style={{ maxWidth: 840 }}>
          <h3 className="section-title">Import Massal Soal (Format JSON)</h3>
          <p style={{ fontSize: 13.5, color: 'var(--slate-500)', marginTop: 0 }}>
            Kamu bisa menempelkan puluhan hingga ratusan soal sekaligus dalam format JSON di bawah
            ini. Kategori yang didukung: <code>TWK</code>, <code>TIU</code>, <code>TKP</code>,{' '}
            <code>JARINGAN</code>, <code>DATABASE_DEV</code>, <code>CYBER_SECURITY</code>,{' '}
            <code>SPBE_PRANKOM</code>.
          </p>
          <form onSubmit={handleImportJson}>
            <textarea
              className="textarea mono"
              rows={16}
              style={{ fontSize: 12.5, marginBottom: 14 }}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
            />
            <button type="submit" className="btn btn-emerald">
              <Upload size={16} /> Import Sekarang ke Database
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
