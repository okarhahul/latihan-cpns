function mc(opts, correctKey) {
  return opts.map(([key, text]) => ({
    key,
    text,
    score: key === correctKey ? 5 : 0,
  }));
}

function figuralMc(opts, correctKey) {
  return opts.map(([key, text, svg]) => ({
    key,
    text,
    svg,
    score: key === correctKey ? 5 : 0,
  }));
}

const DATA_SUFFICIENCY_OPTS = [
  ['A', 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.'],
  ['B', 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.'],
  ['C', 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.'],
  ['D', 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.'],
  ['E', 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.'],
];

// Crisp SVG generators for 3x3 Matrix questions (KepmenPAN-RB 674/2026)
const cellBox = (inner) =>
  `<svg viewBox="0 0 80 80" width="80" height="80" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="76" height="76" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>${inner}</svg>`;

const matrix3x3 = (cells) => {
  const rendered = cells
    .map((inner, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = 12 + col * 82;
      const y = 12 + row * 82;
      if (inner === '?') {
        return `<g transform="translate(${x},${y})"><rect x="0" y="0" width="76" height="76" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 4"/><text x="38" y="48" text-anchor="middle" font-size="30" font-weight="800" fill="#1d4ed8">?</text></g>`;
      }
      return `<g transform="translate(${x},${y})"><rect x="0" y="0" width="76" height="76" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>${inner}</g>`;
    })
    .join('');
  return `<svg viewBox="0 0 264 264" width="236" height="236" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="260" height="260" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>${rendered}</svg>`;
};

const arrowInner = (deg) =>
  `<g transform="rotate(${deg} 38 38)"><line x1="38" y1="60" x2="38" y2="20" stroke="#0f294a" stroke-width="5" stroke-linecap="round"/><polygon points="38,10 27,26 49,26" fill="#0f294a"/></g>`;

const dotsInner = (count) => {
  const layouts = {
    1: [[38, 38]],
    2: [[26, 38], [50, 38]],
    3: [[38, 24], [24, 50], [52, 50]],
    4: [[25, 25], [51, 25], [25, 51], [51, 51]],
    5: [[23, 23], [53, 23], [38, 38], [23, 53], [53, 53]],
    6: [[24, 21], [52, 21], [24, 38], [52, 38], [24, 55], [52, 55]],
  };
  return (layouts[count] || [])
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="5.5" fill="#1d4ed8"/>`)
    .join('');
};

const quadInner = (activeSet) => {
  // 0: TL, 1: TR, 2: BL, 3: BR
  const coords = [
    [13, 13],
    [38, 13],
    [13, 38],
    [38, 38],
  ];
  return coords
    .map(
      ([x, y], i) =>
        `<rect x="${x}" y="${y}" width="25" height="25" fill="${
          activeSet.includes(i) ? '#0f294a' : '#f8fafc'
        }" stroke="#334155" stroke-width="2"/>`
    )
    .join('');
};

const polyInner = (sides, fill = '#eff6ff', stroke = '#1d4ed8', r = 23) => {
  const pts = [];
  for (let i = 0; i < sides; i += 1) {
    const a = (Math.PI * 2 * i) / sides - Math.PI / 2;
    pts.push(`${(38 + r * Math.cos(a)).toFixed(1)},${(38 + r * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
};

const circleInner = (r, fill, stroke = '#0f294a') =>
  `<circle cx="38" cy="38" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;

const squareInner = (size, fill, stroke = '#0f294a') => {
  const o = 38 - size / 2;
  return `<rect x="${o}" y="${o}" width="${size}" height="${size}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
};

const triInner = (r, fill, stroke = '#0f294a') => polyInner(3, fill, stroke, r);

export const TIU_2026_QUESTIONS = [
  // ===================== TIU VERBAL — PENALARAN INDUKTIF (8 SOAL — RESMI KEPMENPANRB 674/2026) =====================
  {
    code: 'TIU-IND-01',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Verbal - Penalaran Induktif',
    difficulty: 'Menengah',
    question_text:
      'Dalam lima tahun terakhir, setiap kali suatu kementerian menerapkan sistem antrean layanan secara daring terintegrasi, rata-rata waktu tunggu masyarakat turun minimal 40% dan skor indeks kepuasan masyarakat meningkat. Tahun ini, Dinas Kependudukan Kota M mulai menerapkan sistem antrean daring terintegrasi. Kesimpulan induktif yang paling logis dan tepat adalah...',
    options: mc(
      [
        ['A', 'Dinas Kependudukan Kota M pasti tidak akan pernah mengalami gangguan server selamanya.'],
        ['B', 'Rata-rata waktu tunggu masyarakat di Dinas Kependudukan Kota M berpotensi menurun signifikan dan kepuasan masyarakat cenderung meningkat.'],
        ['C', 'Seluruh pegawai loket di Dinas Kependudukan Kota M akan langsung diberhentikan tahun ini.'],
        ['D', 'Sistem antrean daring hanya berhasil di kementerian pusat dan tidak bisa dipakai pemerintah daerah.'],
        ['E', 'Waktu tunggu masyarakat di Kota M pasti meningkat 40% pada bulan pertama.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Penalaran induktif menarik kesimpulan probabilistik/generalisasi yang didukung pola fakta sebelumnya ("berpotensi/cenderung"), bukan klaim mutlak ekstrem ("pasti tidak pernah", "seluruh pegawai diberhentikan").',
  },
  {
    code: 'TIU-IND-02',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Verbal - Penalaran Induktif',
    difficulty: 'Menengah',
    question_text:
      'Hasil survei di empat kecamatan menunjukkan pola berikut: Kecamatan A yang memiliki 4 perpustakaan desa mencatat minat baca 78%; Kecamatan B (3 perpustakaan) 71%; Kecamatan C (1 perpustakaan) 54%; dan Kecamatan D (0 perpustakaan) 42%. Generalisasi induktif yang paling didukung data tersebut adalah...',
    options: mc(
      [
        ['A', 'Ketersediaan fasilitas perpustakaan desa berkorelasi positif dengan tingginya tingkat minat baca masyarakat di wilayah tersebut.'],
        ['B', 'Satu-satunya faktor yang menentukan kecerdasan penduduk adalah jumlah perpustakaan.'],
        ['C', 'Masyarakat di Kecamatan D tidak bisa membaca sama sekali.'],
        ['D', 'Membangun 10 perpustakaan di Kecamatan D otomatis membuat minat bacanya menjadi 100%.'],
        ['E', 'Minat baca di Kecamatan A menurun karena terlalu banyak perpustakaan.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Data menunjukkan kecenderungan linear positif antara jumlah perpustakaan dan persentase minat baca. Opsi B, C, dan D adalah overgeneralisasi yang tidak didukung fakta.',
  },
  {
    code: 'TIU-IND-03',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Verbal - Penalaran Induktif',
    difficulty: 'Menengah',
    question_text:
      'Di sebuah kantor instansi, dalam 3 bulan berturut-turut lonjakan tiket gangguan jaringan selalu terjadi pada pukul 08.00–09.00 WIB setiap hari Senin, bertepatan dengan jadwal sinkronisasi otomatis backup seluruh komputer pegawai dan rapat video serentak. Hipotesis induktif paling masuk akal untuk ditindaklanjuti tim IT adalah...',
    options: mc(
      [
        ['A', 'Gangguan jaringan kemungkinan besar dipicu oleh kemacetan bandwidth akibat jadwal backup otomatis yang bertabrakan dengan trafik rapat pagi Senin.'],
        ['B', 'Seluruh kabel fiber optik gedung pasti putus setiap hari Senin lalu menyambung sendiri hari Selasa.'],
        ['C', 'Pegawai kantor seharusnya dilarang mengikuti rapat pada hari Senin.'],
        ['D', 'Gangguan jaringan disebabkan oleh suhu ruangan yang terlalu dingin.'],
        ['E', 'Komputer pegawai tidak perlu dibackup lagi selamanya.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Penalaran induktif berbasis pola kejadian berulang (hari Senin 08.00–09.00 saat backup + video call bersamaan) mengarah pada hipotesis paling logis: tabrakan beban bandwidth yang dapat diuji dengan memindahkan jadwal backup ke luar jam kerja.',
  },
  {
    code: 'TIU-IND-04',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Verbal - Penalaran Induktif',
    difficulty: 'Menengah',
    question_text:
      'Catatan evaluasi pelatihan CPNS menunjukkan bahwa peserta yang rutin mengerjakan simulasi berbatas waktu minimal 3 kali seminggu memiliki rata-rata nilai TIU 135, sedangkan peserta yang hanya membaca rangkuman materi tanpa simulasi waktu memiliki rata-rata nilai TIU 95. Kesimpulan induktif yang paling tepat adalah...',
    options: mc(
      [
        ['A', 'Membaca rangkuman materi sama sekali tidak ada gunanya bagi peserta CPNS.'],
        ['B', 'Latihan simulasi berbatas waktu secara rutin cenderung berkontribusi besar terhadap peningkatan capaian nilai TIU.'],
        ['C', 'Setiap peserta yang ikut simulasi 3 kali seminggu dijamin pasti mendapat nilai sempurna 175.'],
        ['D', 'Peserta yang hanya membaca materi pasti tidak lulus Passing Grade TIU.'],
        ['E', 'Nilai TIU peserta sepenuhnya ditentukan oleh jenis laptop yang dipakai latihan.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Perhatikan perbedaan rata-rata 135 vs 95 (padahal PG TIU = 80, sehingga opsi D salah karena rata-rata 95 tetap bisa di atas 80). Opsi B tepat, proporsional, dan menghindari klaim absolut yang keliru.',
  },
  {
    code: 'TIU-IND-05',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Verbal - Penalaran Induktif',
    difficulty: 'Sulit',
    question_text:
      'Pada uji coba program makan bergizi di 12 sekolah dasar, tingkat kehadiran siswa naik 14%, keluhan kelelahan di jam pelajaran siang turun 35%, dan konsumsi jajan tinggi gula di kantin turun 40%. Pernyataan berikut yang merupakan kesimpulan induktif PALING KUAT adalah...',
    options: mc(
      [
        ['A', 'Program makan bergizi di sekolah berpotensi meningkatkan kehadiran sekaligus mendukung kondisi fisik dan pola konsumsi siswa yang lebih sehat.'],
        ['B', 'Seluruh kantin sekolah di Indonesia akan segera tutup karena sepi pembeli.'],
        ['C', 'Program tersebut terbukti langsung menaikkan nilai matematika seluruh siswa menjadi 100.'],
        ['D', 'Penurunan konsumsi gula disebabkan oleh larangan membawa uang saku dari rumah.'],
        ['E', 'Uji coba tersebut gagal karena keluhan kelelahan masih tersisa 65%.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Opsi A merangkum ketiga bukti empiris (kehadiran naik, kelelahan turun, konsumsi gula turun) secara akurat tanpa menambah asumsi di luar data.',
  },
  {
    code: 'TIU-IND-06',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Verbal - Penalaran Induktif',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan pengamatan selama tiga musim kemarau di Provinsi X, titik panas (hotspot) selalu meningkat tajam di lahan gambut yang kanal airnya dibiarkan kering, sementara lahan gambut yang kanalnya disekat (canal blocking) tetap lembap dan nyaris tanpa titik panas. Rekomendasi induktif yang paling tepat adalah...',
    options: mc(
      [
        ['A', 'Pembangunan dan pemeliharaan sekat kanal untuk menjaga kebasahan gambut efektif diprioritaskan guna menekan risiko kebakaran lahan gambut pada musim kemarau.'],
        ['B', 'Seluruh lahan gambut harus dikeringkan total agar mudah ditanami.'],
        ['C', 'Titik panas hanya muncul pada musim hujan lebat.'],
        ['D', 'Sekat kanal tidak memiliki pengaruh apa pun terhadap kelembapan gambut.'],
        ['E', 'Kebakaran hutan tidak mungkin terjadi di luar Provinsi X.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Perbandingan langsung antara lahan gambut dengan kanal kering (banyak hotspot) vs kanal bersekat (lembap, nyaris tanpa hotspot) mendukung kesimpulan induktif bahwa sekat kanal efektif mencegah karhutla gambut.',
  },
  {
    code: 'TIU-IND-07',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Verbal - Penalaran Induktif',
    difficulty: 'Menengah',
    question_text:
      'Dari 10 insiden kebocoran akun pegawai yang diaudit selama setahun terakhir, 9 insiden terjadi pada akun yang belum mengaktifkan Multi-Factor Authentication (MFA) dan memakai kata sandi sederhana. Kesimpulan induktif yang paling tepat adalah...',
    options: mc(
      [
        ['A', 'Akun yang sudah mengaktifkan MFA 100% kebal terhadap segala jenis serangan siber di dunia.'],
        ['B', 'Ketiadaan MFA dan penggunaan kata sandi lemah merupakan faktor kerentanan dominan dalam insiden pengambilalihan akun pegawai.'],
        ['C', 'Hanya 1 pegawai yang memiliki kata sandi kuat di seluruh instansi tersebut.'],
        ['D', 'Audit keamanan siber menyebabkan terjadinya kebocoran akun pegawai.'],
        ['E', 'Pegawai tidak perlu mengganti kata sandi selama menggunakan komputer kantor.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      '9 dari 10 kasus (90%) terjadi pada akun tanpa MFA & password lemah, sehingga secara induktif keduanya adalah faktor kerentanan dominan. (1 kasus sisanya membuktikan opsi A "100% kebal" itu keliru).',
  },
  {
    code: 'TIU-IND-08',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Verbal - Penalaran Induktif',
    difficulty: 'Sulit',
    question_text:
      'Di tiga kota besar yang memperluas integrasi bus pengumpan (feeder) ke stasiun kereta komuter serta menerapkan tarif terintegrasi, jumlah penumpang harian transportasi publik tumbuh rata-rata 28% dalam setahun. Sementara di kota keempat yang hanya menambah armada bus tanpa integrasi tarif dan stasiun, pertumbuhan penumpang hanya 4%. Kesimpulan induktif yang paling akurat adalah...',
    options: mc(
      [
        ['A', 'Penambahan armada bus sama sekali tidak dibutuhkan oleh kota besar.'],
        ['B', 'Integrasi antarmoda dan integrasi tarif tampak berperan lebih kuat dalam mendorong adopsi transportasi publik dibanding sekadar menambah jumlah armada secara terpisah.'],
        ['C', 'Penduduk kota keempat tidak menyukai kereta komuter.'],
        ['D', 'Jika tarif digratiskan seluruhnya, kemacetan pasti langsung hilang dalam satu hari.'],
        ['E', 'Keempat kota tersebut memiliki jumlah penduduk yang persis sama.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Dengan membandingkan kelompok perlakuan (3 kota terintegrasi: +28%) vs pembanding (kota ke-4 tanpa integrasi: +4%), penalaran induktif menyimpulkan integrasi antarmoda & tarif berdampak jauh lebih kuat.',
  },

  // ===================== TIU NUMERIK — KECUKUPAN DATA & PERBANDINGAN 3 DATA (8 SOAL HOTS) =====================
  {
    code: 'TIU-KD-01',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Numerik - Kecukupan Data',
    difficulty: 'Sulit',
    question_text:
      'Berapakah luas persegi panjang ABCD?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\nPERNYATAAN (1): Keliling persegi panjang ABCD adalah 28 cm.\nPERNYATAAN (2): Selisih antara panjang dan lebar persegi panjang ABCD adalah 2 cm.',
    options: mc(DATA_SUFFICIENCY_OPTS, 'C'),
    correct_key: 'C',
    explanation:
      'Dari (1): 2(p + l) = 28 → p + l = 14 (belum cukup karena banyak pasangan p, l). Dari (2): p - l = 2 (belum cukup sendiri). Jika (1) dan (2) digabung: 2p = 16 → p = 8 cm dan l = 6 cm, sehingga Luas = 8 × 6 = 48 cm². Jadi DUA pernyataan bersama-sama cukup (C).',
  },
  {
    code: 'TIU-KD-02',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Numerik - Kecukupan Data',
    difficulty: 'Sulit',
    question_text:
      'Diketahui x adalah bilangan bulat. Apakah x merupakan bilangan genap?\n\nPERNYATAAN (1): x + 5 adalah bilangan ganjil.\nPERNYATAAN (2): 2x adalah bilangan genap.',
    options: mc(DATA_SUFFICIENCY_OPTS, 'A'),
    correct_key: 'A',
    explanation:
      'Dari (1): x + 5 = ganjil → karena 5 ganjil, agar jumlahnya ganjil maka x PASTI genap (cukup sendiri!). Dari (2): 2x selalu genap untuk semua bilangan bulat x baik genap maupun ganjil, sehingga (2) TIDAK cukup. Jawaban: A.',
  },
  {
    code: 'TIU-KD-03',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Numerik - Kecukupan Data',
    difficulty: 'Sulit',
    question_text:
      'Berapakah harga 1 buah buku tulis?\n\nPERNYATAAN (1): Harga 2 buku tulis dan 3 pulpen adalah Rp26.000.\nPERNYATAAN (2): Harga 4 buku tulis dan 6 pulpen adalah Rp52.000.',
    options: mc(DATA_SUFFICIENCY_OPTS, 'E'),
    correct_key: 'E',
    explanation:
      'Perhatikan jebakan klasik! Persamaan (1): 2b + 3p = 26.000. Persamaan (2): 4b + 6p = 52.000 — ini persis 2 × persamaan (1) (bergantung linear / informasi identik), sehingga kita tetap hanya punya 1 persamaan untuk 2 variabel. Keduanya TIDAK cukup (E).',
  },
  {
    code: 'TIU-KD-04',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Numerik - Kecukupan Data',
    difficulty: 'Menengah',
    question_text:
      'Berapakah usia Dodi saat ini?\n\nPERNYATAAN (1): Lima tahun yang akan datang, usia Dodi menjadi 30 tahun.\nPERNYATAAN (2): Dua kali usia Dodi saat ini dikurangi 10 adalah 40.',
    options: mc(DATA_SUFFICIENCY_OPTS, 'D'),
    correct_key: 'D',
    explanation:
      'Dari (1) saja: d + 5 = 30 → d = 25 tahun (cukup!). Dari (2) saja: 2d - 10 = 40 → 2d = 50 → d = 25 tahun (cukup!). Maka (1) saja cukup DAN (2) saja cukup (D).',
  },
  {
    code: 'TIU-KD-05',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Numerik - Kecukupan Data',
    difficulty: 'Menengah',
    question_text:
      'Berapa jam waktu yang dibutuhkan sebuah mobil untuk menempuh perjalanan dari Kota X ke Kota Y?\n\nPERNYATAAN (1): Kecepatan rata-rata mobil selama perjalanan adalah 60 km/jam.\nPERNYATAAN (2): Jarak Kota X ke Kota Y adalah 180 km dan mobil melaju dengan kecepatan tetap 60 km/jam tanpa berhenti.',
    options: mc(DATA_SUFFICIENCY_OPTS, 'B'),
    correct_key: 'B',
    explanation:
      'Pernyataan (1) saja tidak mencantumkan jarak sehingga tidak cukup. Pernyataan (2) saja sudah memuat jarak (180 km) sekaligus kecepatan (60 km/jam), sehingga waktu = 180 / 60 = 3 jam (cukup sendiri!). Jawaban: B.',
  },
  {
    code: 'TIU-KD-06',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Numerik - Perbandingan Kuantitatif 3 Data',
    difficulty: 'Menengah',
    question_text:
      'Diketahui tiga nilai kuantitatif:\nA = 1/4 dari 120\nB = 20% dari 150\nC = 0,6 × 45\n\nHubungan perbandingan ketiga data tersebut yang tepat adalah...',
    options: mc(
      [
        ['A', 'A > B > C'],
        ['B', 'A = B > C'],
        ['C', 'C > A = B'],
        ['D', 'B > A > C'],
        ['E', 'A = B = C'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'A = 120 / 4 = 30. B = 0,20 × 150 = 30. C = 0,6 × 45 = 27. Maka A = B > C (opsi B).',
  },
  {
    code: 'TIU-KD-07',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Numerik - Perbandingan Kuantitatif 3 Data',
    difficulty: 'Sulit',
    question_text:
      'Diketahui x adalah bilangan real dengan syarat x > 2. Jika P = 3x + 4, Q = 3x - 2, dan R = 2x + 4, maka pernyataan perbandingan yang PASTI benar untuk semua nilai x > 2 adalah...',
    options: mc(
      [
        ['A', 'Q selalu lebih besar daripada R.'],
        ['B', 'R selalu lebih besar daripada Q.'],
        ['C', 'P selalu lebih besar daripada Q maupun R (P > Q dan P > R).'],
        ['D', 'P + Q = R untuk seluruh nilai x > 2.'],
        ['E', 'P selalu lebih kecil daripada R.'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'P - Q = (3x + 4) - (3x - 2) = 6 > 0 → P > Q selalu benar. P - R = (3x + 4) - (2x + 4) = x > 2 > 0 → P > R selalu benar. Sementara Q - R = x - 6 bisa negatif (saat x=3) atau positif (saat x=10). Maka hanya C yang pasti benar.',
  },
  {
    code: 'TIU-KD-08',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Numerik - Perbandingan Kuantitatif 3 Data',
    difficulty: 'Mudah',
    question_text:
      'Diketahui P = 5/8, Q = 65%, dan R = 0,6. Urutan ketiga bilangan tersebut dari yang TERKECIL hingga TERBESAR adalah...',
    options: mc(
      [
        ['A', 'P < Q < R'],
        ['B', 'R < P < Q'],
        ['C', 'R < Q < P'],
        ['D', 'Q < P < R'],
        ['E', 'P < R < Q'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Ubah semua ke desimal 3 angka: P = 5/8 = 0,625; Q = 65% = 0,650; R = 0,600. Urutan dari terkecil: R (0,600) < P (0,625) < Q (0,650) → opsi B.',
  },

  // ===================== TIU FIGURAL — PENALARAN MATRIKS 3×3 (6 SOAL SVG — RESMI KEPMENPANRB 674/2026) =====================
  {
    code: 'TIU-MAT-01',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Penalaran Matriks 3×3',
    difficulty: 'Menengah',
    question_text:
      'Amati pola rotasi panah pada setiap baris dan kolom matriks 3×3 berikut. Gambar manakah yang tepat mengisi kotak (?)?',
    visual_svg: matrix3x3([
      arrowInner(0),
      arrowInner(90),
      arrowInner(180),
      arrowInner(90),
      arrowInner(180),
      arrowInner(270),
      arrowInner(180),
      arrowInner(270),
      '?',
    ]),
    options: figuralMc(
      [
        ['A', 'Panah menghadap atas (0°)', cellBox(arrowInner(0))],
        ['B', 'Panah menghadap kanan (90°)', cellBox(arrowInner(90))],
        ['C', 'Panah menghadap bawah (180°)', cellBox(arrowInner(180))],
        ['D', 'Panah menghadap kiri (270°)', cellBox(arrowInner(270))],
        ['E', 'Panah serong kanan atas (45°)', cellBox(arrowInner(45))],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Bergerak ke kanan (tiap kolom) atau ke bawah (tiap baris), panah berputar +90° searah jarum jam. Baris 3: 180° → 270° → berikutnya 360° = 0° (menghadap atas, opsi A).',
  },
  {
    code: 'TIU-MAT-02',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Penalaran Matriks 3×3',
    difficulty: 'Menengah',
    question_text:
      'Perhatikan hubungan jumlah titik antara Kolom 1, Kolom 2, dan Kolom 3 pada setiap baris matriks 3×3 berikut. Pilih gambar yang tepat untuk sel (?)!',
    visual_svg: matrix3x3([
      dotsInner(1),
      dotsInner(2),
      dotsInner(3),
      dotsInner(2),
      dotsInner(2),
      dotsInner(4),
      dotsInner(3),
      dotsInner(2),
      '?',
    ]),
    options: figuralMc(
      [
        ['A', '1 titik', cellBox(dotsInner(1))],
        ['B', '3 titik', cellBox(dotsInner(3))],
        ['C', '4 titik', cellBox(dotsInner(4))],
        ['D', '5 titik', cellBox(dotsInner(5))],
        ['E', '6 titik', cellBox(dotsInner(6))],
      ],
      'D'
    ),
    correct_key: 'D',
    explanation:
      'Pola penjumlahan per baris: Kolom 1 + Kolom 2 = Kolom 3. Baris 1: 1+2=3. Baris 2: 2+2=4. Baris 3: 3+2 = 5 titik (opsi D).',
  },
  {
    code: 'TIU-MAT-03',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Penalaran Matriks 3×3',
    difficulty: 'Sulit',
    question_text:
      'Pada setiap baris matriks 3×3 berikut, gambar di Kolom 3 merupakan hasil penggabungan area arsiran dari Kolom 1 dan Kolom 2. Gambar manakah yang tepat untuk mengisi sel (?)?',
    visual_svg: matrix3x3([
      quadInner([0]),
      quadInner([1]),
      quadInner([0, 1]),
      quadInner([2]),
      quadInner([3]),
      quadInner([2, 3]),
      quadInner([0]),
      quadInner([3]),
      '?',
    ]),
    options: figuralMc(
      [
        ['A', 'Arsir atas (kiri atas + kanan atas)', cellBox(quadInner([0, 1]))],
        ['B', 'Arsir kiri (kiri atas + kiri bawah)', cellBox(quadInner([0, 2]))],
        ['C', 'Arsir diagonal (kiri atas + kanan bawah)', cellBox(quadInner([0, 3]))],
        ['D', 'Arsir diagonal (kanan atas + kiri bawah)', cellBox(quadInner([1, 2]))],
        ['E', 'Semua kuadran terarsir', cellBox(quadInner([0, 1, 2, 3]))],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Aturan penggabungan (union) per baris: Kolom 1 ∪ Kolom 2 = Kolom 3. Pada baris 3, Kiri-Atas digabung dengan Kanan-Bawah menghasilkan arsiran diagonal Kiri-Atas & Kanan-Bawah (opsi C).',
  },
  {
    code: 'TIU-MAT-04',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Penalaran Matriks 3×3',
    difficulty: 'Mudah',
    question_text:
      'Setiap baris dan setiap kolom pada matriks 3×3 berikut harus memuat ketiga bentuk dasar (Lingkaran, Persegi, dan Segitiga) masing-masing tepat satu kali. Bentuk manakah yang tepat mengisi sel (?)?',
    visual_svg: matrix3x3([
      circleInner(20, '#eff6ff', '#1d4ed8'),
      squareInner(36, '#ecfdf5', '#059669'),
      triInner(22, '#fffbeb', '#d97706'),
      squareInner(36, '#ecfdf5', '#059669'),
      triInner(22, '#fffbeb', '#d97706'),
      circleInner(20, '#eff6ff', '#1d4ed8'),
      triInner(22, '#fffbeb', '#d97706'),
      circleInner(20, '#eff6ff', '#1d4ed8'),
      '?',
    ]),
    options: figuralMc(
      [
        ['A', 'Lingkaran biru', cellBox(circleInner(20, '#eff6ff', '#1d4ed8'))],
        ['B', 'Persegi hijau', cellBox(squareInner(36, '#ecfdf5', '#059669'))],
        ['C', 'Segitiga kuning', cellBox(triInner(22, '#fffbeb', '#d97706'))],
        ['D', 'Segilima biru', cellBox(polyInner(5))],
        ['E', 'Segienam hijau', cellBox(polyInner(6, '#ecfdf5', '#059669'))],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Pola Latin Square: Baris 3 sudah memiliki Segitiga dan Lingkaran, sementara Kolom 3 sudah memiliki Segitiga dan Lingkaran. Maka elemen yang hilang di sel (3,3) adalah Persegi hijau (opsi B).',
  },
  {
    code: 'TIU-MAT-05',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Penalaran Matriks 3×3',
    difficulty: 'Menengah',
    question_text:
      'Perhatikan pertambahan jumlah sisi poligon dari kiri ke kanan maupun dari atas ke bawah pada matriks 3×3 berikut. Bangun manakah yang tepat untuk sel (?)?',
    visual_svg: matrix3x3([
      polyInner(3),
      polyInner(4),
      polyInner(5),
      polyInner(4),
      polyInner(5),
      polyInner(6),
      polyInner(5),
      polyInner(6),
      '?',
    ]),
    options: figuralMc(
      [
        ['A', 'Segilima (5 sisi)', cellBox(polyInner(5))],
        ['B', 'Segienam (6 sisi)', cellBox(polyInner(6))],
        ['C', 'Segitujuh (7 sisi)', cellBox(polyInner(7))],
        ['D', 'Segidelapan (8 sisi)', cellBox(polyInner(8))],
        ['E', 'Persegi (4 sisi)', cellBox(polyInner(4))],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Jumlah sisi bertambah +1 setiap bergerak ke kanan maupun ke bawah: Baris 3 memiliki 5 sisi → 6 sisi → berikutnya 7 sisi / Segitujuh (opsi C).',
  },
  {
    code: 'TIU-MAT-06',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'TIU Figural - Penalaran Matriks 3×3',
    difficulty: 'Menengah',
    question_text:
      'Amati pola bentuk, warna, dan pertumbuhan ukuran (kecil → sedang → besar) pada matriks 3×3 berikut. Pilih gambar yang tepat mengisi kotak (?)!',
    visual_svg: matrix3x3([
      circleInner(10, '#3b82f6', '#1e40af'),
      circleInner(16, '#3b82f6', '#1e40af'),
      circleInner(23, '#3b82f6', '#1e40af'),
      squareInner(18, '#10b981', '#065f46'),
      squareInner(28, '#10b981', '#065f46'),
      squareInner(40, '#10b981', '#065f46'),
      triInner(12, '#ef4444', '#991b1b'),
      triInner(18, '#ef4444', '#991b1b'),
      '?',
    ]),
    options: figuralMc(
      [
        ['A', 'Segitiga merah kecil', cellBox(triInner(12, '#ef4444', '#991b1b'))],
        ['B', 'Segitiga merah besar', cellBox(triInner(25, '#ef4444', '#991b1b'))],
        ['C', 'Segitiga biru besar', cellBox(triInner(25, '#3b82f6', '#1e40af'))],
        ['D', 'Persegi merah besar', cellBox(squareInner(40, '#ef4444', '#991b1b'))],
        ['E', 'Lingkaran merah besar', cellBox(circleInner(23, '#ef4444', '#991b1b'))],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Setiap baris konsisten bentuk & warnanya (Baris 3 = Segitiga merah), sedangkan dari Kolom 1 ke Kolom 3 ukurannya membesar (Kecil → Sedang → Besar). Maka sel kanan bawah adalah Segitiga merah besar (opsi B).',
  },
];
