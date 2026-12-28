function tkp(opts) {
  return opts.map(([key, text, score]) => ({ key, text, score }));
}

function figuralMc(opts, correctKey) {
  return opts.map(([key, text, svg]) => ({
    key,
    text,
    svg,
    score: key === correctKey ? 5 : 0,
  }));
}

// Crisp lightweight SVG helpers for CAT BKN TIU Figural
const box = (inner, w = 80, h = 80) =>
  `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>${inner}</svg>`;

const arrowSvg = (deg, fill = '#0f294a') =>
  box(
    `<g transform="rotate(${deg} 40 40)"><line x1="40" y1="62" x2="40" y2="22" stroke="${fill}" stroke-width="5" stroke-linecap="round"/><polygon points="40,12 28,28 52,28" fill="${fill}"/></g>`
  );

const polySvg = (sides, fill = '#eff6ff', stroke = '#1d4ed8') => {
  const cx = 40;
  const cy = 40;
  const r = 24;
  const pts = [];
  for (let i = 0; i < sides; i += 1) {
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return box(`<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`);
};

const quadSvg = (activeIndex) => {
  // 0: TL, 1: TR, 2: BR, 3: BL
  const coords = [
    [14, 14],
    [40, 14],
    [40, 40],
    [14, 40],
  ];
  const cells = coords
    .map(
      ([x, y], idx) =>
        `<rect x="${x}" y="${y}" width="26" height="26" fill="${
          idx === activeIndex ? '#1d4ed8' : '#f8fafc'
        }" stroke="#334155" stroke-width="2"/>`
    )
    .join('');
  return box(cells);
};

const dotsSvg = (count) => {
  const layouts = {
    1: [[40, 40]],
    2: [[28, 40], [52, 40]],
    3: [[40, 26], [26, 52], [54, 52]],
    4: [[28, 28], [52, 28], [28, 52], [52, 52]],
    5: [[26, 26], [54, 26], [40, 40], [26, 54], [54, 54]],
    6: [[26, 24], [54, 24], [26, 40], [54, 40], [26, 56], [54, 56]],
  };
  const circles = (layouts[count] || [])
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="5.5" fill="#0f294a"/>`)
    .join('');
  return box(`<circle cx="40" cy="40" r="28" fill="#f8fafc" stroke="#0f294a" stroke-width="2.5"/>${circles}`);
};

const stripPrompt = (svgs, showQuestionMark = true) => {
  const itemW = 86;
  const total = svgs.length + (showQuestionMark ? 1 : 0);
  const w = total * itemW + 10;
  const items = svgs
    .map((s, i) => `<g transform="translate(${i * itemW + 6}, 6)">${s.replace(/<svg[^>]*>|<\/svg>/g, '')}</g>`)
    .join('');
  const qMark = showQuestionMark
    ? `<g transform="translate(${svgs.length * itemW + 6}, 6)"><rect x="2" y="2" width="76" height="76" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 4"/><text x="40" y="50" text-anchor="middle" font-size="32" font-weight="800" fill="#1d4ed8">?</text></g>`
    : '';
  return `<svg viewBox="0 0 ${w} 92" style="max-width:100%;height:auto;" xmlns="http://www.w3.org/2000/svg">${items}${qMark}</svg>`;
};

const dialSvg = (deg, filled) =>
  box(
    `<circle cx="40" cy="40" r="26" fill="${filled ? '#0f294a' : '#ffffff'}" stroke="#0f294a" stroke-width="2.5"/><g transform="rotate(${deg} 40 40)"><line x1="40" y1="40" x2="40" y2="16" stroke="${filled ? '#ffffff' : '#0f294a'}" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="18" r="4" fill="${filled ? '#60a5fa' : '#1d4ed8'}"/></g>`
  );

export const SKD_FIGURAL_AND_TKP_QUESTIONS = [
  // ===================== TIU FIGURAL SVG (10 SOAL VISUAL ASLI CAT BKN) =====================
  {
    code: 'TIU-FIG-01',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Serial Rotasi',
    difficulty: 'Mudah',
    question_text: 'Perhatikan pola rotasi anak panah berikut. Gambar manakah yang tepat untuk mengisi kotak bertanda tanya (?)?',
    visual_svg: stripPrompt([arrowSvg(0), arrowSvg(90), arrowSvg(180)]),
    options: figuralMc(
      [
        ['A', 'Panah menghadap atas', arrowSvg(0)],
        ['B', 'Panah menghadap kanan', arrowSvg(90)],
        ['C', 'Panah menghadap bawah', arrowSvg(180)],
        ['D', 'Panah menghadap kiri', arrowSvg(270)],
        ['E', 'Panah menyerong kanan atas', arrowSvg(45)],
      ],
      'D'
    ),
    correct_key: 'D',
    explanation:
      'Setiap langkah panah berputar 90° searah jarum jam: Atas (0°) → Kanan (90°) → Bawah (180°) → maka selanjutnya adalah Kiri (270°), yaitu opsi D.',
  },
  {
    code: 'TIU-FIG-02',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Serial Poligon',
    difficulty: 'Mudah',
    question_text: 'Amati perkembangan jumlah sisi bangun datar berikut. Bangun manakah yang tepat melanjutkan deret gambar?',
    visual_svg: stripPrompt([polySvg(3), polySvg(4), polySvg(5)]),
    options: figuralMc(
      [
        ['A', 'Segitiga (3 sisi)', polySvg(3)],
        ['B', 'Segienam (6 sisi)', polySvg(6)],
        ['C', 'Segitujuh (7 sisi)', polySvg(7)],
        ['D', 'Segidelapan (8 sisi)', polySvg(8)],
        ['E', 'Lingkaran', box('<circle cx="40" cy="40" r="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>')],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Jumlah sisi bertambah +1 setiap langkah: Segitiga (3) → Persegi (4) → Segilima (5) → maka berikutnya adalah Segienam (6 sisi), yaitu opsi B.',
  },
  {
    code: 'TIU-FIG-03',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Serial Kuadran',
    difficulty: 'Mudah',
    question_text: 'Perhatikan pergerakan kotak berwarna biru pada grid 2×2 berikut. Posisi manakah yang tepat untuk langkah berikutnya?',
    visual_svg: stripPrompt([quadSvg(0), quadSvg(1), quadSvg(2)]),
    options: figuralMc(
      [
        ['A', 'Kiri atas', quadSvg(0)],
        ['B', 'Kanan atas', quadSvg(1)],
        ['C', 'Kanan bawah', quadSvg(2)],
        ['D', 'Kiri bawah', quadSvg(3)],
        ['E', 'Semua kosong', box('<rect x="14" y="14" width="52" height="52" fill="#f8fafc" stroke="#334155" stroke-width="2"/>')],
      ],
      'D'
    ),
    correct_key: 'D',
    explanation:
      'Kotak terarsir biru berpindah 1 kuadran searah jarum jam: Kiri-Atas → Kanan-Atas → Kanan-Bawah → selanjutnya Kiri-Bawah (opsi D).',
  },
  {
    code: 'TIU-FIG-04',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Serial Penambahan Elemen',
    difficulty: 'Mudah',
    question_text: 'Tentukan gambar berikutnya berdasarkan pola jumlah titik di dalam lingkaran!',
    visual_svg: stripPrompt([dotsSvg(1), dotsSvg(2), dotsSvg(3), dotsSvg(4)]),
    options: figuralMc(
      [
        ['A', '2 titik', dotsSvg(2)],
        ['B', '3 titik', dotsSvg(3)],
        ['C', '5 titik', dotsSvg(5)],
        ['D', '6 titik', dotsSvg(6)],
        ['E', '1 titik', dotsSvg(1)],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Jumlah titik bertambah +1 setiap langkah (1, 2, 3, 4), sehingga gambar kelima memiliki 5 titik (opsi C).',
  },
  {
    code: 'TIU-FIG-05',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Ketidaksamaan',
    difficulty: 'Mudah',
    question_text: 'Dari lima gambar berikut, manakah SATU gambar yang berbeda (tidak termasuk kelompok yang sama) dengan empat gambar lainnya?',
    options: figuralMc(
      [
        ['A', 'Segitiga', polySvg(3)],
        ['B', 'Persegi', polySvg(4)],
        ['C', 'Segilima', polySvg(5)],
        ['D', 'Lingkaran', box('<circle cx="40" cy="40" r="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>')],
        ['E', 'Segienam', polySvg(6)],
      ],
      'D'
    ),
    correct_key: 'D',
    explanation:
      'Opsi A, B, C, dan E semuanya adalah poligon (bangun datar tertutup bersisi lurus dan memiliki sudut). Hanya D (Lingkaran) yang berupa kurva lengkung tanpa sudut.',
  },
  {
    code: 'TIU-FIG-06',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Ketidaksamaan Posisi',
    difficulty: 'Menengah',
    question_text: 'Temukan SATU gambar yang memiliki pola posisi titik BERBEDA dibandingkan empat gambar lainnya!',
    options: figuralMc(
      [
        ['A', 'Titik di dalam persegi', box('<rect x="18" y="18" width="44" height="44" fill="#f8fafc" stroke="#0f294a" stroke-width="2.5"/><circle cx="40" cy="40" r="6" fill="#dc2626"/>')],
        ['B', 'Titik di dalam lingkaran', box('<circle cx="40" cy="40" r="24" fill="#f8fafc" stroke="#0f294a" stroke-width="2.5"/><circle cx="40" cy="40" r="6" fill="#dc2626"/>')],
        ['C', 'Titik di luar segitiga', box('<polygon points="40,18 18,60 62,60" fill="#f8fafc" stroke="#0f294a" stroke-width="2.5"/><circle cx="64" cy="20" r="6" fill="#dc2626"/>')],
        ['D', 'Titik di dalam belah ketupat', box('<polygon points="40,14 66,40 40,66 14,40" fill="#f8fafc" stroke="#0f294a" stroke-width="2.5"/><circle cx="40" cy="40" r="6" fill="#dc2626"/>')],
        ['E', 'Titik di dalam segilima', box('<polygon points="40,15 64,33 55,62 25,62 16,33" fill="#f8fafc" stroke="#0f294a" stroke-width="2.5"/><circle cx="40" cy="42" r="6" fill="#dc2626"/>')],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Pada opsi A, B, D, dan E, titik merah berada DI DALAM bangun datar. Hanya pada opsi C titik merah berada DI LUAR bangun datar.',
  },
  {
    code: 'TIU-FIG-07',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Analogi Gambar',
    difficulty: 'Menengah',
    question_text: 'Perhatikan hubungan pasangan gambar pertama (kiri → tengah-kiri), lalu terapkan aturan perubahan yang sama pada persegi putih besar untuk mengisi kotak (?)!',
    visual_svg: `<svg viewBox="0 0 380 92" style="max-width:100%;height:auto;" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(6,6)"><rect x="2" y="2" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><circle cx="40" cy="40" r="25" fill="#fff" stroke="#0f294a" stroke-width="3"/></g>
      <text x="96" y="52" font-size="22" font-weight="800" fill="#64748b">→</text>
      <g transform="translate(116,6)"><rect x="2" y="2" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><circle cx="40" cy="40" r="13" fill="#0f294a"/></g>
      <text x="206" y="52" font-size="22" font-weight="800" fill="#1d4ed8">::</text>
      <g transform="translate(226,6)"><rect x="2" y="2" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><rect x="16" y="16" width="48" height="48" fill="#fff" stroke="#0f294a" stroke-width="3"/></g>
      <g transform="translate(310,6)"><rect x="2" y="2" width="64" height="76" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 4"/><text x="34" y="50" text-anchor="middle" font-size="30" font-weight="800" fill="#1d4ed8">?</text></g>
    </svg>`,
    options: figuralMc(
      [
        ['A', 'Persegi hitam besar', box('<rect x="16" y="16" width="48" height="48" fill="#0f294a"/>')],
        ['B', 'Persegi hitam kecil', box('<rect x="27" y="27" width="26" height="26" fill="#0f294a"/>')],
        ['C', 'Persegi putih kecil', box('<rect x="27" y="27" width="26" height="26" fill="#ffffff" stroke="#0f294a" stroke-width="3"/>')],
        ['D', 'Lingkaran hitam kecil', box('<circle cx="40" cy="40" r="13" fill="#0f294a"/>')],
        ['E', 'Segitiga hitam kecil', box('<polygon points="40,26 26,54 54,54" fill="#0f294a"/>')],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Aturan perubahan: bentuk tetap sama, ukuran mengecil, dan warna berubah dari putih menjadi hitam penuh. Maka Persegi putih besar berubah menjadi Persegi hitam kecil (opsi B).',
  },
  {
    code: 'TIU-FIG-08',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Pencerminan',
    difficulty: 'Menengah',
    question_text: 'Pasangan pertama menunjukkan pencerminan horizontal (kiri ↔ kanan). Gambar manakah yang merupakan hasil pencerminan horizontal dari segitiga siku-siku pada gambar ketiga?',
    visual_svg: `<svg viewBox="0 0 380 92" style="max-width:100%;height:auto;" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(6,6)"><rect x="2" y="2" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><path d="M24,18 L24,62 L58,62" fill="none" stroke="#0f294a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
      <text x="96" y="52" font-size="22" font-weight="800" fill="#64748b">→</text>
      <g transform="translate(116,6)"><rect x="2" y="2" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><path d="M56,18 L56,62 L22,62" fill="none" stroke="#0f294a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
      <text x="206" y="52" font-size="22" font-weight="800" fill="#1d4ed8">::</text>
      <g transform="translate(226,6)"><rect x="2" y="2" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><polygon points="22,18 22,62 60,62" fill="#1d4ed8"/></g>
      <g transform="translate(310,6)"><rect x="2" y="2" width="64" height="76" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 4"/><text x="34" y="50" text-anchor="middle" font-size="30" font-weight="800" fill="#1d4ed8">?</text></g>
    </svg>`,
    options: figuralMc(
      [
        ['A', 'Segitiga siku menghadap kiri (cermin horizontal)', box('<polygon points="58,18 58,62 20,62" fill="#1d4ed8"/>')],
        ['B', 'Segitiga siku terbalik atas', box('<polygon points="22,62 22,18 60,18" fill="#1d4ed8"/>')],
        ['C', 'Segitiga siku menghadap kanan', box('<polygon points="22,18 22,62 60,62" fill="#1d4ed8"/>')],
        ['D', 'Segitiga siku terbalik kiri atas', box('<polygon points="58,62 58,18 20,18" fill="#1d4ed8"/>')],
        ['E', 'Segitiga sama sisi', box('<polygon points="40,18 18,62 62,62" fill="#1d4ed8"/>')],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pencerminan horizontal membalik posisi kiri dan kanan sambil mempertahankan orientasi atas-bawah. Segitiga dengan sisi tegak di kiri dicerminkan menjadi sisi tegak di kanan (opsi A).',
  },
  {
    code: 'TIU-FIG-09',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Penalaran Matriks 3×3',
    difficulty: 'Menengah',
    question_text: 'Amati pola baris dan kolom pada matriks 3×3 berikut. Gambar manakah yang tepat melengkapi sel kanan bawah (?)?',
    visual_svg: `<svg viewBox="0 0 264 264" width="230" height="230" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="260" height="260" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <!-- Row 1: Circles (white, blue, dark) -->
      <rect x="12" y="12" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1"/><circle cx="50" cy="50" r="22" fill="#fff" stroke="#0f294a" stroke-width="3"/>
      <rect x="94" y="12" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1"/><circle cx="132" cy="50" r="22" fill="#93c5fd" stroke="#0f294a" stroke-width="3"/>
      <rect x="176" y="12" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1"/><circle cx="214" cy="50" r="22" fill="#0f294a"/>
      <!-- Row 2: Squares -->
      <rect x="12" y="94" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1"/><rect x="30" y="112" width="40" height="40" fill="#fff" stroke="#0f294a" stroke-width="3"/>
      <rect x="94" y="94" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1"/><rect x="112" y="112" width="40" height="40" fill="#93c5fd" stroke="#0f294a" stroke-width="3"/>
      <rect x="176" y="94" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1"/><rect x="194" y="112" width="40" height="40" fill="#0f294a"/>
      <!-- Row 3: Triangles -->
      <rect x="12" y="176" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1"/><polygon points="50,192 28,236 72,236" fill="#fff" stroke="#0f294a" stroke-width="3"/>
      <rect x="94" y="176" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1"/><polygon points="132,192 110,236 154,236" fill="#93c5fd" stroke="#0f294a" stroke-width="3"/>
      <rect x="176" y="176" width="76" height="76" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 4"/><text x="214" y="224" text-anchor="middle" font-size="32" font-weight="800" fill="#1d4ed8">?</text>
    </svg>`,
    options: figuralMc(
      [
        ['A', 'Segitiga putih', box('<polygon points="40,18 18,62 62,62" fill="#fff" stroke="#0f294a" stroke-width="3"/>')],
        ['B', 'Segitiga biru muda', box('<polygon points="40,18 18,62 62,62" fill="#93c5fd" stroke="#0f294a" stroke-width="3"/>')],
        ['C', 'Segitiga hitam/navy', box('<polygon points="40,18 18,62 62,62" fill="#0f294a"/>')],
        ['D', 'Persegi hitam/navy', box('<rect x="20" y="20" width="40" height="40" fill="#0f294a"/>')],
        ['E', 'Lingkaran hitam/navy', box('<circle cx="40" cy="40" r="22" fill="#0f294a"/>')],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Tiap baris memiliki bentuk tetap (Baris 1: Lingkaran, Baris 2: Persegi, Baris 3: Segitiga). Tiap kolom memiliki warna tetap (Kolom 1: Putih, Kolom 2: Biru muda, Kolom 3: Hitam/Navy). Maka sel Baris 3 Kolom 3 adalah Segitiga Hitam/Navy (opsi C).',
  },
  {
    code: 'TIU-FIG-10',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Serial Rotasi & Warna',
    difficulty: 'Sulit',
    question_text: 'Perhatikan perubahan arah jarum (+45° tiap langkah) sekaligus pergantian warna lingkaran (gelap ↔ terang). Gambar manakah yang tepat untuk posisi ke-5 (?)?',
    visual_svg: stripPrompt([dialSvg(0, true), dialSvg(45, false), dialSvg(90, true), dialSvg(135, false)]),
    options: figuralMc(
      [
        ['A', 'Jarum ke bawah (180°), lingkaran terang', dialSvg(180, false)],
        ['B', 'Jarum ke bawah (180°), lingkaran gelap', dialSvg(180, true)],
        ['C', 'Jarum ke kanan (90°), lingkaran gelap', dialSvg(90, true)],
        ['D', 'Jarum serong kiri bawah (225°), lingkaran gelap', dialSvg(225, true)],
        ['E', 'Jarum ke atas (0°), lingkaran gelap', dialSvg(0, true)],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Dua pola berjalan bersamaan: (1) Jarum berputar +45° searah jarum jam: 0° → 45° → 90° → 135° → berikutnya 180° (lurus ke bawah); (2) Warna bergantian: Gelap → Terang → Gelap → Terang → berikutnya Gelap. Maka jawabannya opsi B.',
  },

  // ===================== TKP TAMBAHAN 10 SOAL (TOTAL TKP = 45 -> SKD FULL PERSIS 110 SOAL!) =====================
  {
    code: 'TKP-36',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    difficulty: 'Menengah',
    question_text:
      'Saat antrean loket layanan memanjang karena sistem antrean online sempat mengalami kendala jaringan selama 15 menit, beberapa warga mulai gelisah dan bertanya-tanya. Sikap Anda yang paling tepat adalah...',
    options: tkp([
      ['A', 'Diam saja di balik kaca loket sampai jaringan pulih sendiri.', 1],
      ['B', 'Segera berdiri menyampaikan permohonan maaf secara terbuka kepada warga di ruang tunggu, menjelaskan penyebab gangguan dan estimasi pemulihan secara jujur, serta menyiapkan alur verifikasi berkas manual sementara agar antrean tetap bergerak.', 5],
      ['C', 'Meminta satpam menyuruh warga pulang dulu dan datang lagi besok pagi.', 2],
      ['D', 'Hanya menjelaskan kepada satu orang yang berdiri paling depan di antrean.', 4],
      ['E', 'Menempelkan kertas tulisan "SISTEM ERROR" di kaca loket tanpa penjelasan lisan.', 3],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Komunikasi publik yang transparan, empatik, dan solutif (menjaga layanan tetap berjalan saat gangguan teknis) mencerminkan standar pelayanan publik tertinggi.',
  },
  {
    code: 'TKP-37',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    difficulty: 'Menengah',
    question_text:
      'Unit kerja Anda diminta berkolaborasi dengan dinas daerah yang memiliki kecepatan respons lebih lambat daripada standar tim pusat, padahal laporan gabungan harus selesai pekan depan. Langkah Anda adalah...',
    options: tkp([
      ['A', 'Menyalahkan dinas daerah tersebut di laporan ke pimpinan pusat tanpa menjalin komunikasi dulu.', 1],
      ['B', 'Menghubungi PIC daerah secara ramah, menanyakan kendala riil yang mereka hadapi, menyediakan template pengisian yang simpel, dan menyepakati jadwal cek progres bersama.', 5],
      ['C', 'Mengerjakan data daerah dengan angka perkiraan sendiri tanpa konfirmasi mereka.', 2],
      ['D', 'Mengirim email pengingat formal setiap hari tanpa menawarkan kemudahan teknis.', 4],
      ['E', 'Menunggu sampai mendekati tenggat baru menanyakan progres mereka.', 3],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Membangun sinergi lintas instansi yang efektif dilakukan dengan empati, mempermudah teknis kolaborasi (template simpel), dan monitoring progres bersama.',
  },
  {
    code: 'TKP-38',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    difficulty: 'Menengah',
    question_text:
      'Anda melihat rekan kerja yang sangat akrab dengan Anda sering menitipkan absensi atau meninggalkan kantor berjam-jam pada jam kerja tanpa izin atasan untuk urusan bisnis pribadinya. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Ikut membantu menutup-nutupi kepergiannya setiap kali atasan menanyakan keberadaannya.', 1],
      ['B', 'Mengingatkannya secara personal dan santun tentang disiplin kerja dan integritas ASN, menolak membantu menutupi pelanggaran, serta menyerahkan pembinaan kepada atasan jika perilaku tetap berlanjut.', 5],
      ['C', 'Membiarkannya saja karena takut merusak hubungan pertemanan di kantor.', 3],
      ['D', 'Membicarakannya di belakang bersama pegawai lain setiap jam makan siang.', 2],
      ['E', 'Langsung menegurnya dengan keras di hadapan tamu yang sedang berkunjung.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Profesionalisme dan integritas menuntut keberanian mengingatkan rekan secara beradab, tidak ikut melanggar aturan, dan mengembalikan kewenangan pembinaan ke jalur struktural.',
  },
  {
    code: 'TKP-39',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'TIK',
    difficulty: 'Mudah',
    question_text:
      'Saat rapat daring (video conference) penting lintas wilayah, koneksi internet di kantor tiba-tiba melambat sehingga layar presentasi sering terputus. Tindakan cepat dan adaptif Anda adalah...',
    options: tkp([
      ['A', 'Langsung keluar dari rapat dan tidak bergabung lagi hingga rapat selesai.', 1],
      ['B', 'Segera mematikan kamera sementara untuk menghemat bandwidth, beralih ke jaringan cadangan (tethering/hotspot), serta membagikan file materi presentasi ke panitia agar bisa dibantu share screen bila perlu.', 5],
      ['C', 'Membiarkan suara dan layar terus terputus-putus tanpa melakukan penyesuaian teknis.', 2],
      ['D', 'Meminta rapat dibatalkan dan dijadwalkan ulang minggu depan.', 3],
      ['E', 'Hanya mengetik di kolom chat bahwa sinyal sedang jelek lalu diam saja.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Menunjukkan penguasaan TIK praktis dan ketangkasan mencari solusi cadangan agar agenda kerja tetap berjalan mulus.',
  },
  {
    code: 'TKP-40',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    difficulty: 'Mudah',
    question_text:
      'Di kantor Anda diadakan kegiatan buka puasa bersama sekaligus silaturahmi lintas pegawai. Salah satu rekan Anda yang berbeda keyakinan terlihat ragu apakah boleh ikut hadir. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Menyuruhnya tidak usah datang karena acaranya tidak berkaitan dengan keyakinannya.', 1],
      ['B', 'Menyambutnya dengan hangat dan menjelaskan bahwa kegiatan silaturahmi kantor terbuka secara inklusif bagi seluruh pegawai sebagai wadah mempererat kebersamaan tanpa paksaan.', 5],
      ['C', 'Membiarkannya memutuskan sendiri tanpa menyapanya sama sekali.', 3],
      ['D', 'Memaksanya wajib hadir dan mengikuti seluruh rangkaian ibadah.', 2],
      ['E', 'Menyarankannya datang sebentar saja hanya untuk mengisi daftar hadir.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Membangun lingkungan kerja yang harmonis, inklusif, dan saling menghormati kebebasan beragama tanpa diskriminasi maupun pemaksaan.',
  },
  {
    code: 'TKP-41',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    difficulty: 'Menengah',
    question_text:
      'Saat mengikuti forum diskusi daring alumni kampus, seorang anggota mulai menyebarkan selebaran digital yang mengajak menolak seluruh produk hukum negara karena dianggap tidak sesuai dengan tafsir sempit kelompoknya. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Ikut menyebarkan selebaran tersebut ke grup kantor agar ramai dibahas.', 1],
      ['B', 'Menyampaikan pandangan secara tenang, berbasis fakta dan konstitusi bahwa Indonesia adalah negara hukum berdasarkan Pancasila yang melindungi seluruh warga negara, serta melaporkan konten ekstrem jika melanggar aturan platform.', 5],
      ['C', 'Membalas dengan ejekan personal yang memicu perpecahan lebih besar.', 2],
      ['D', 'Membaca saja lalu membiarkan narasi ekstrem tersebut memengaruhi anggota muda.', 3],
      ['E', 'Keluar dari grup alumni tanpa memberikan masukan konstruktif apa pun.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Berperan aktif menjaga wawasan kebangsaan dengan narasi konstitusional yang santun dan menyejukkan, sekaligus mencegah penyebaran paham ekstrem.',
  },
  {
    code: 'TKP-42',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    difficulty: 'Menengah',
    question_text:
      'Seorang pemohon layanan dari luar daerah datang dengan membawa berkas yang ternyata kurang satu lembar fotokopi dokumen pendukung. Di sekitar kantor tidak ada tempat fotokopi yang dekat. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Langsung menolak berkasnya dan menyuruhnya kembali lagi minggu depan.', 1],
      ['B', 'Membantu mengarahkan alternatif pengunggahan dokumen digital (scan dari ponsel) sesuai ketentuan layanan atau memfasilitasi solusi cepat yang diperbolehkan SOP agar ia tidak perlu pulang dengan tangan kosong.', 5],
      ['C', 'Meloloskan permohonannya tanpa dokumen wajib tersebut meskipun melanggar syarat hukum.', 2],
      ['D', 'Menunjukkan lokasi fotokopi yang jaraknya 5 km tanpa mencari solusi digital yang sah.', 4],
      ['E', 'Memintanya menunggu sampai sore tanpa kepastian apakah berkas bisa diproses.', 3],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Tetap patuh pada kelengkapan syarat SOP (tidak melanggar aturan), namun kreatif memanfaatkan solusi sah (mis. salinan digital/scan resmi) untuk memudahkan masyarakat.',
  },
  {
    code: 'TKP-43',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    difficulty: 'Mudah',
    question_text:
      'Atasan memberikan penugasan baru di bidang yang belum pernah Anda tangani sebelumnya, sementara rekan lain menilai tugas tersebut cukup rumit. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Menolak tugas tersebut dengan alasan belum pernah mendapat pelatihan formal.', 1],
      ['B', 'Menerima sebagai peluang mengembangkan kompetensi, segera mempelajari pedoman/SOP terkait, dan proaktif berkonsultasi dengan senior atau atasan saat menemukan hal baru.', 5],
      ['C', 'Menerima dengan terpaksa lalu mengerjakannya ala kadarnya.', 2],
      ['D', 'Meminta rekan lain mengerjakan bagian tersulitnya tanpa mau belajar.', 3],
      ['E', 'Menerima tugas namun langsung meminta tenggat diperpanjang dua kali lipat sebelum mencoba.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Mencerminkan growth mindset, nilai Kompeten & Adaptif BerAKHLAK, serta kesiapan belajar mandiri dan kolaboratif.',
  },
  {
    code: 'TKP-44',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    difficulty: 'Menengah',
    question_text:
      'Anda baru saja menyelesaikan riset/analisis internal yang temuannya ternyata sangat berguna juga bagi divisi lain di kantor Anda. Langkah yang paling tepat adalah...',
    options: tkp([
      ['A', 'Menyimpannya di folder pribadi agar hanya divisi Anda yang terlihat unggul.', 1],
      ['B', 'Berkoordinasi dengan atasan untuk membagikan ringkasan temuan tersebut secara resmi kepada divisi terkait agar kinerja organisasi secara keseluruhan meningkat.', 5],
      ['C', 'Baru membagikannya jika divisi lain datang memohon bantuan.', 3],
      ['D', 'Membagikan data mentah rahasia secara informal lewat chat pribadi tanpa seizin atasan.', 2],
      ['E', 'Menyebutkan sekilas saat obrolan santai di kantin tanpa menindaklanjutinya.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Semangat kolaboratif lintas unit (hilangkan ego sektoral) dilakukan secara profesional dan sesuai tata kelola/izin atasan.',
  },
  {
    code: 'TKP-45',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'TIK',
    difficulty: 'Menengah',
    question_text:
      'Kantor Anda mewajibkan penggunaan aplikasi arsip digital baru untuk mengurangi pemakaian kertas (paperless), tetapi masih banyak pegawai yang mencetak setiap dokumen masuk karena merasa lebih nyaman membaca di kertas. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Ikut mencetak seluruh dokumen karena lebih nyaman dibaca di atas meja.', 2],
      ['B', 'Menjadi teladan menerapkan alur kerja digital secara konsisten, memanfaatkan fitur catatan/bookmark digital, serta berbagi tips praktis kepada rekan kerja agar transisi paperless terasa nyaman.', 5],
      ['C', 'Menyembunyikan kertas printer kantor tanpa memberi tahu siapa pun.', 1],
      ['D', 'Hanya memakai arsip digital saat atasan sedang mengawasi ruangan.', 3],
      ['E', 'Menerapkan untuk diri sendiri saja tanpa peduli kebiasaan tim lainnya.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Menjadi agen perubahan digital (role model) yang konsisten sekaligus membantu rekan kerja beradaptasi secara positif.',
  },
];
