export const CATEGORY_LABELS = {
  TWK: 'Tes Wawasan Kebangsaan (TWK)',
  TIU: 'Tes Intelegensia Umum (TIU)',
  TKP: 'Tes Karakteristik Pribadi (TKP)',
  // Rumpun 1: TI & Siber
  JARINGAN: 'Infrastruktur & Jaringan',
  DATABASE_DEV: 'Database & Pemrograman',
  CYBER_SECURITY: 'Keamanan Informasi & UU PDP',
  SPBE_PRANKOM: 'Tata Kelola TI, SPBE & Satu Data',
  // Rumpun 2: Hukum, Kebijakan & Administrasi
  HUKUM_PERADILAN: 'Hukum, Peradilan & HAM',
  KEBIJAKAN_ADM: 'Kebijakan Publik, ASN & Administrasi',
  // Rumpun 3: Keuangan, Audit & Statistika
  KEUANGAN_AUDIT: 'Keuangan Negara, APBN & Audit',
  STATISTIKA_DATA: 'Statistika & Analisis Data',
  // Rumpun 4: Kesehatan
  KESEHATAN_UMUM: 'Sistem Kesehatan & Regulasi (UU 17/2023)',
  KLINIS_GIZI: 'Klinis Dasar, Gizi & Keselamatan Pasien',
  // Rumpun 5: Pendidikan & Dosen
  PEDAGOGIK_PT: 'Pedagogik, Tridharma & Teknologi Belajar',
  RISET_ETIKA: 'Metodologi Riset & Integritas Akademik',
  // Rumpun 6: Teknis Lapangan
  KEHUTANAN_PANGAN: 'Kehutanan, Pertanian & Perikanan',
  IMIGRASI_PAS: 'Keimigrasian & Pemasyarakatan',
};

export const SKB_CLUSTERS = {
  TI: {
    id: 'TI',
    name: 'Rumpun TI & Siber',
    shortName: 'Bidang TI & Siber',
    description:
      'Infrastruktur & Jaringan, Database & Pemrograman, Keamanan Informasi & UU PDP, serta Tata Kelola TI, SPBE & Satu Data.',
    categories: ['JARINGAN', 'DATABASE_DEV', 'CYBER_SECURITY', 'SPBE_PRANKOM'],
  },
  HUKUM_KEBIJAKAN: {
    id: 'HUKUM_KEBIJAKAN',
    name: 'Rumpun Hukum, Kebijakan & Administrasi',
    shortName: 'Hukum, Kebijakan & Adm',
    description:
      'Hukum Tata Negara/Administrasi, Peradilan, HAM, HKI, Analisis Kebijakan Publik, Manajemen ASN, Kearsipan, dan Diplomasi.',
    categories: ['HUKUM_PERADILAN', 'KEBIJAKAN_ADM'],
  },
  KEUANGAN_STATISTIK: {
    id: 'KEUANGAN_STATISTIK',
    name: 'Rumpun Keuangan, Audit & Statistika',
    shortName: 'Keuangan, Audit & Statistik',
    description:
      'Pengelolaan Keuangan Negara & APBN, SAP Akrual, Audit/SPIP, Perpajakan, Pengadaan Barang/Jasa, serta Statistika & Indikator Makro.',
    categories: ['KEUANGAN_AUDIT', 'STATISTIKA_DATA'],
  },
  KESEHATAN: {
    id: 'KESEHATAN',
    name: 'Rumpun Kesehatan & Gizi',
    shortName: 'Kesehatan & Gizi',
    description:
      'UU Kesehatan No. 17/2023, Transformasi Kesehatan, JKN, Patient Safety, PPI, Klinis Dasar, Farmasi, Radiasi ALARA, dan Gizi/Stunting.',
    categories: ['KESEHATAN_UMUM', 'KLINIS_GIZI'],
  },
  PENDIDIKAN_DOSEN: {
    id: 'PENDIDIKAN_DOSEN',
    name: 'Rumpun Pendidikan & Dosen',
    shortName: 'Pendidikan & Dosen',
    description:
      'UU Dikti & Sisdiknas, Tridharma PT, Taksonomi Bloom, OBE/RPS, Teknologi Pembelajaran, Metodologi Riset, dan Etika Publikasi Ilmiah.',
    categories: ['PEDAGOGIK_PT', 'RISET_ETIKA'],
  },
  TEKNIS_LAPANGAN: {
    id: 'TEKNIS_LAPANGAN',
    name: 'Rumpun Teknis Lapangan (Kehutanan, Pangan & Imipas)',
    shortName: 'Kehutanan, Pangan & Imipas',
    description:
      'Pengamanan Hutan & Karhutla, Penyuluhan Pertanian/PHT, Perikanan Berkelanjutan, serta UU Pemasyarakatan & Keimigrasian.',
    categories: ['KEHUTANAN_PANGAN', 'IMIGRASI_PAS'],
  },
};

export const SKB_CLUSTER_LIST = Object.values(SKB_CLUSTERS);

export function detectSkbCluster(formation = '', agency = '') {
  const f = String(formation || '').toLowerCase();
  const a = String(agency || '').toLowerCase();

  // 1. TI & Siber
  if (
    /pranata komputer|sistem dan teknologi informasi|teknologi informasi|informatika|sandiman|pengolah data|siber|cyber|programmer|developer/.test(
      f
    )
  ) {
    return 'TI';
  }

  // 2. Kesehatan & Gizi
  if (
    /dokter|perawat|apoteker|radiografer|nutrisionis|gizi|bidan|kesehatan|keluarga berencana|kependudukan|epidemiolog|farmasi/.test(
      f
    )
  ) {
    return 'KESEHATAN';
  }

  // 3. Pendidikan & Dosen
  if (
    /dosen|lektor|asisten ahli|guru|widyaprada|teknologi pembelajaran|laboratorium pendidikan|pengajar/.test(
      f
    )
  ) {
    return 'PENDIDIKAN_DOSEN';
  }

  // 4. Keuangan, Audit & Statistika
  if (
    /statistisi|auditor|pemeriksa pajak|bea dan cukai|pemeriksa ahli|keuangan|apbn|akuntan|ekonom|perencana|bendahara/.test(
      f
    )
  ) {
    return 'KEUANGAN_STATISTIK';
  }

  // 5. Teknis Lapangan (Kehutanan, Pertanian, Perikanan, Imipas)
  if (
    /kehutanan|manggala agni|ekosistem hutan|pertanian|organisme pengganggu|veteriner|perikanan|akuakultur|ikan|pemasyarakatan|keimigrasian|tahanan/.test(
      f
    )
  ) {
    return 'TEKNIS_LAPANGAN';
  }

  // 6. Hukum, Kebijakan & Administrasi
  if (
    /hukum|peradilan|jaksa|perundang|merek|paten|hak asasi|kebijakan|perkantoran|arsiparis|sdm aparatur|konselor|diplomat|kanselerai|koperasi|intelijen|operasional|administrasi/.test(
      f
    )
  ) {
    return 'HUKUM_KEBIJAKAN';
  }

  // Agency-based fallback if formation is generic
  if (/siber dan sandi/.test(a)) return 'TI';
  if (/kesehatan|gizi|bkkbn|kependudukan/.test(a)) return 'KESEHATAN';
  if (/pendidikan|agama/.test(a)) return 'PENDIDIKAN_DOSEN';
  if (/statistik|keuangan|bpkp|pemeriksa keuangan/.test(a)) return 'KEUANGAN_STATISTIK';
  if (/kehutanan|pertanian|kelautan|imigrasi/.test(a)) return 'TEKNIS_LAPANGAN';
  if (/mahkamah agung|kejaksaan|hukum|hak asasi|luar negeri|koperasi|intelijen|kepolisian/.test(a)) {
    return 'HUKUM_KEBIJAKAN';
  }

  return 'HUKUM_KEBIJAKAN';
}

export const SKD_SUBTOPIC_GROUPS = [
  // TWK (5)
  { id: 'TWK_INTEGRITAS', category: 'TWK', group: 'TWK', label: 'TWK — Integritas & Kode Etik', match: /integritas|gratifikasi|konflik|kode etik/i },
  { id: 'TWK_BELA_NEGARA', category: 'TWK', group: 'TWK', label: 'TWK — Bela Negara', match: /bela negara|ancaman/i },
  { id: 'TWK_NASIONALISME', category: 'TWK', group: 'TWK', label: 'TWK — Nasionalisme & Sejarah', match: /nasionalisme|sejarah|bpupki|wawasan nusantara/i },
  { id: 'TWK_PILAR_NEGARA', category: 'TWK', group: 'TWK', label: 'TWK — Pilar Negara (Pancasila, UUD, NKRI, Bhinneka)', match: /pilar|uud|pancasila|bhinneka|nkri|hierarki|ham|politik luar negeri/i },
  { id: 'TWK_BAHASA', category: 'TWK', group: 'TWK', label: 'TWK — Bahasa Indonesia (EYD V & Penalaran)', match: /bahasa indonesia/i },
  // TIU (6) — Order matters: TIU_FIGURAL before TIU_VERBAL, TIU_KECUKUPAN before TIU_NUMERIK!
  { id: 'TIU_FIGURAL', category: 'TIU', group: 'TIU', label: 'TIU Figural — Matriks 3×3, Serial & Analogi (SVG)', match: /figural/i },
  { id: 'TIU_INDUKTIF', category: 'TIU', group: 'TIU', label: 'TIU Verbal — Penalaran Induktif (Kisi-kisi 2026)', match: /induktif/i },
  { id: 'TIU_VERBAL', category: 'TIU', group: 'TIU', label: 'TIU Verbal — Silogisme & Analogi', match: /silogisme|analogi/i },
  { id: 'TIU_ANALITIS', category: 'TIU', group: 'TIU', label: 'TIU Verbal — Penalaran Analitis', match: /analitis/i },
  { id: 'TIU_KECUKUPAN', category: 'TIU', group: 'TIU', label: 'TIU Numerik — Kecukupan Data & Perbandingan 3 Data', match: /kecukupan data|perbandingan kuantitatif 3 data/i },
  { id: 'TIU_NUMERIK', category: 'TIU', group: 'TIU', label: 'TIU Numerik — Deret, Hitung & Soal Cerita', match: /deret|perbandingan|kecepatan|aritmetika|pecahan|statistika|pekerjaan|aljabar|peluang|kombinatorika|skala|persentase/i },
  // TKP (6)
  { id: 'TKP_PELAYANAN', category: 'TKP', group: 'TKP', label: 'TKP — Pelayanan Publik', match: /pelayanan publik/i },
  { id: 'TKP_JEJARING', category: 'TKP', group: 'TKP', label: 'TKP — Jejaring Kerja', match: /jejaring kerja/i },
  { id: 'TKP_SOSBUD', category: 'TKP', group: 'TKP', label: 'TKP — Sosial Budaya', match: /sosial budaya/i },
  { id: 'TKP_TIK', category: 'TKP', group: 'TKP', label: 'TKP — Teknologi Informasi & Komunikasi (TIK)', match: /\btik\b/i },
  { id: 'TKP_PROFESIONAL', category: 'TKP', group: 'TKP', label: 'TKP — Profesionalisme', match: /profesionalisme/i },
  { id: 'TKP_ANTIRADIKAL', category: 'TKP', group: 'TKP', label: 'TKP — Anti-Radikalisme', match: /radikalisme/i },
];

export function matchSubtopicGroup(question) {
  if (!question) return null;
  if (question.exam_type === 'SKB') return question.category;
  const sub = String(question.subtopic || '');
  for (const g of SKD_SUBTOPIC_GROUPS) {
    if (g.category === question.category && g.match.test(sub)) {
      return g.id;
    }
  }
  return question.category;
}

