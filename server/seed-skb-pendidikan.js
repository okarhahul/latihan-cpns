function mc(opts, correctKey) {
  return opts.map(([key, text]) => ({
    key,
    text,
    score: key === correctKey ? 5 : 0,
  }));
}

export const SKB_PENDIDIKAN_QUESTIONS = [
  // ===================== PEDAGOGIK, TRIDHARMA & TEKNOLOGI BELAJAR (13 SOAL) =====================
  {
    code: 'SKB-DIK-01',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'UU Pendidikan Tinggi (UU No. 12/2012) - Tridharma',
    difficulty: 'Mudah',
    question_text:
      'Berdasarkan UU No. 12 Tahun 2012 tentang Pendidikan Tinggi, tiga kewajiban utama perguruan tinggi dan dosen yang dikenal sebagai Tridharma Perguruan Tinggi adalah...',
    options: mc(
      [
        ['A', 'Pendidikan, Penelitian, dan Pengabdian kepada Masyarakat.'],
        ['B', 'Pengajaran, Komersialisasi Produk, dan Administrasi Keuangan.'],
        ['C', 'Penerimaan Mahasiswa, Wisuda, dan Akreditasi Bangunan.'],
        ['D', 'Pendidikan Dasar, Menengah, dan Vokasi.'],
        ['E', 'Pelatihan Militer, Olahraga, dan Diplomasi.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Tridharma Perguruan Tinggi (Pasal 1 angka 9 UU 12/2012): Pendidikan, Penelitian, dan Pengabdian kepada Masyarakat.',
  },
  {
    code: 'SKB-DIK-02',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Taksonomi Bloom Revisi (Anderson & Krathwohl)',
    difficulty: 'Menengah',
    question_text:
      'Urutan enam tingkatan ranah kognitif Taksonomi Bloom Revisi dari tingkat berpikir rendah (LOTS) hingga tingkat berpikir tinggi (HOTS: C4–C6) yang benar adalah...',
    options: mc(
      [
        ['A', 'Mengingat (C1) → Memahami (C2) → Menerapkan (C3) → Menganalisis (C4) → Mengevaluasi (C5) → Mencipta (C6)'],
        ['B', 'Memahami (C1) → Mengingat (C2) → Mencipta (C3) → Menerapkan (C4) → Menganalisis (C5) → Mengevaluasi (C6)'],
        ['C', 'Mengingat (C1) → Menerapkan (C2) → Memahami (C3) → Mengevaluasi (C4) → Menganalisis (C5) → Mencipta (C6)'],
        ['D', 'Menganalisis (C1) → Mengevaluasi (C2) → Mencipta (C3) → Mengingat (C4) → Memahami (C5) → Menerapkan (C6)'],
        ['E', 'Mengingat (C1) → Memahami (C2) → Menerapkan (C3) → Mencipta (C4) → Mengevaluasi (C5) → Menganalisis (C6)'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Taksonomi Bloom Revisi (2001): C1 Remember, C2 Understand, C3 Apply (LOTS); C4 Analyze, C5 Evaluate, C6 Create (HOTS).',
  },
  {
    code: 'SKB-DIK-03',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Kurikulum OBE (Outcome-Based Education) & RPS',
    difficulty: 'Menengah',
    question_text:
      'Prinsip utama perancangan kurikulum dan Rencana Pembelajaran Semester (RPS) berbasis OBE (Outcome-Based Education) adalah...',
    options: mc(
      [
        ['A', 'Dimulai dari merumuskan Capaian Pembelajaran Lulusan (CPL/CPMK) yang konkret, lalu menyelaraskan metode pembelajaran dan asesmen untuk membuktikan tercapainya capaian tersebut (constructive alignment).'],
        ['B', 'Hanya menyalin daftar isi buku teks terbitan lama tanpa merumuskan capaian kompetensi.'],
        ['C', 'Menilai mahasiswa semata-mata berdasarkan tingkat kehadiran fisik di kelas.'],
        ['D', 'Menghapus seluruh proyek praktikum dan studi kasus agar kelas cukup berupa ceramah satu arah.'],
        ['E', 'Menentukan nilai akhir sebelum perkuliahan semester dimulai.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'OBE menggunakan backward design (Constructive Alignment oleh John Biggs): mulai dari Capaian Pembelajaran (CPL/CPMK), lalu rancang asesmen autentik dan aktivitas belajar (SCL/PjBL/Case Method) yang selaras.',
  },
  {
    code: 'SKB-DIK-04',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Asesmen Formatif vs Sumatif',
    difficulty: 'Mudah',
    question_text:
      'Perbedaan tujuan utama antara Asesmen Formatif dan Asesmen Sumatif dalam proses pembelajaran adalah...',
    options: mc(
      [
        ['A', 'Asesmen Formatif dilakukan SELAMA proses belajar untuk memantau pemahaman dan memberi umpan balik perbaikan (assessment for learning), sedangkan Asesmen Sumatif dilakukan di AKHIR periode untuk mengukur pencapaian hasil belajar dan penentuan nilai/kelulusan (assessment of learning).'],
        ['B', 'Asesmen Formatif hanya berupa ujian akhir semester tertulis, sedangkan Sumatif berupa kuis harian.'],
        ['C', 'Asesmen Sumatif tidak boleh menggunakan rubrik penilaian.'],
        ['D', 'Asesmen Formatif bertujuan mengeluarkan peserta didik yang nilainya rendah.'],
        ['E', 'Keduanya memiliki waktu pelaksanaan dan tujuan yang identik.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Formatif = diagnosis & umpan balik perbaikan di tengah proses belajar. Sumatif = evaluasi pencapaian akhir (UTS/UAS/proyek akhir) untuk pelaporan nilai.',
  },
  {
    code: 'SKB-DIK-05',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Model Pembelajaran Case Method & Project-Based Learning',
    difficulty: 'Menengah',
    question_text:
      'Karakteristik utama metode pembelajaran Project-Based Learning (PjBL) yang sangat didorong dalam IKU Perguruan Tinggi adalah...',
    options: mc(
      [
        ['A', 'Mahasiswa bekerja kolaboratif dalam jangka waktu tertentu untuk memecahkan masalah nyata dan menghasilkan produk/artefak nyata yang dipresentasikan dan dievaluasi secara autentik.'],
        ['B', 'Dosen berceramah penuh selama 150 menit sementara mahasiswa mencatat pasif.'],
        ['C', 'Mahasiswa menghafalkan definisi kamus lalu mengikuti tes pilihan ganda semata.'],
        ['D', 'Setiap mahasiswa dilarang berdiskusi atau berkolaborasi satu sama lain.'],
        ['E', 'Penilaian hanya berdasarkan ketebalan makalah tanpa melihat solusi masalahnya.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'PjBL (Team-Based Project) dan Case Method menempatkan mahasiswa sebagai subjek aktif (Student-Centered Learning) dalam memecahkan persoalan dunia nyata dan menghasilkan karya/solusi terukur.',
  },
  {
    code: 'SKB-DIK-06',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Desain Instruksional (Model ADDIE)',
    difficulty: 'Mudah',
    question_text:
      'Dalam pengembangan teknologi pembelajaran dan media ajar, lima tahapan sistematis model ADDIE secara berurutan adalah...',
    options: mc(
      [
        ['A', 'Analysis, Design, Development, Implementation, Evaluation'],
        ['B', 'Assessment, Delivery, Documentation, Integration, Execution'],
        ['C', 'Action, Discussion, Demonstration, Inquiry, Exam'],
        ['D', 'Architecture, Database, Deployment, Interface, Encryption'],
        ['E', 'Application, Data, Device, Internet, Education'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Model ADDIE adalah kerangka klasik Instructional Design: Analysis (kebutuhan/peserta), Design (rancangan/storyboard), Development (produksi media), Implementation (uji/penerapan), dan Evaluation (formatif & sumatif).',
  },
  {
    code: 'SKB-DIK-07',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Kerangka TPACK dalam Pembelajaran Digital',
    difficulty: 'Menengah',
    question_text:
      'Konsep TPACK (Technological Pedagogical Content Knowledge) menekankan bahwa pendidik profesional di era digital harus mampu mengintegrasikan tiga domain pengetahuan utama, yaitu...',
    options: mc(
      [
        ['A', 'Penguasaan materi ajar (Content), strategi mengajar (Pedagogy), dan pemanfaatan teknologi secara tepat guna (Technology).'],
        ['B', 'Keuangan, Hukum, dan Pemasaran.'],
        ['C', 'Hardware komputer saja tanpa perlu memahami metode mengajar.'],
        ['D', 'Penggunaan media sosial semata untuk menggantikan kurikulum nasional.'],
        ['E', 'Hafalan teori belajar tanpa menguasai bidang keilmuan.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'TPACK (Mishra & Koehler) menunjukkan bahwa teknologi dalam kelas baru efektif jika selaras dengan karakteristik konten keilmuan dan strategi pedagogik yang tepat.',
  },
  {
    code: 'SKB-DIK-08',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Blended Learning & Flipped Classroom',
    difficulty: 'Mudah',
    question_text:
      'Dalam model pembelajaran "Flipped Classroom" (Kelas Terbalik), urutan aktivitas belajar yang tepat adalah...',
    options: mc(
      [
        ['A', 'Mahasiswa mempelajari materi konsep dasar secara mandiri sebelum kelas (melalui video/modul LMS), lalu waktu tatap muka di kelas difokuskan untuk diskusi mendalam, praktik, dan pemecahan masalah bersama dosen.'],
        ['B', 'Mahasiswa tidak perlu membaca materi apa pun sebelum maupun sesudah kelas.'],
        ['C', 'Dosen hanya memberi tugas rumah tanpa pernah bertemu atau berdiskusi dengan mahasiswa.'],
        ['D', 'Ujian akhir dilakukan di pertemuan pertama sebelum materi diajarkan.'],
        ['E', 'Mahasiswa menggantikan dosen untuk mengisi seluruh nilai di sistem akademik.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Flipped Classroom membalik pola tradisional: transfer materi tingkat dasar (C1–C2) dipindahkan ke pra-kelas asinkron, sehingga sesi sinkron/tatap muka dimaksimalkan untuk aktivitas HOTS (C3–C6).',
  },
  {
    code: 'SKB-DIK-09',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'SPMI & Akreditasi Pendidikan Tinggi',
    difficulty: 'Menengah',
    question_text:
      'Siklus Sistem Penjaminan Mutu Internal (SPMI) di perguruan tinggi yang diwajibkan oleh regulasi pendidikan tinggi dikenal dengan singkatan PPEPP, yaitu...',
    options: mc(
      [
        ['A', 'Penetapan, Pelaksanaan, Evaluasi, Pengendalian, dan Peningkatan standar pendidikan tinggi.'],
        ['B', 'Perencanaan, Penganggaran, Eksekusi, Pelaporan, dan Pengarsipan.'],
        ['C', 'Pendaftaran, Perkuliahan, Evaluasi, Praktikum, dan Pengabdian.'],
        ['D', 'Pengajaran, Penelitian, Eksperimen, Publikasi, dan Paten.'],
        ['E', 'Pemilihan, Pelatihan, Evaluasi, Promosi, dan Pensiun.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Siklus SPMI (Permendikbudristek tentang SN-Dikti) berjalan terus-menerus melalui PPEPP: Penetapan standar, Pelaksanaan, Evaluasi pelaksanaan, Pengendalian, dan Peningkatan standar.',
  },
  {
    code: 'SKB-DIK-10',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Pengelolaan Laboratorium Pendidikan (PLP) & K3',
    difficulty: 'Menengah',
    question_text:
      'Dokumen standar keselamatan yang wajib tersedia di laboratorium kimia/biologi/teknik untuk memberikan informasi bahaya bahan, cara penyimpanan, APD, serta penanganan darurat tumpahan adalah...',
    options: mc(
      [
        ['A', 'SDS / MSDS (Safety Data Sheet / Lembar Data Keselamatan Bahan)'],
        ['B', 'Daftar Hadir Mahasiswa'],
        ['C', 'Katalog Perpustakaan'],
        ['D', 'Brosur Promosi Kampus'],
        ['E', 'Kartu Rencana Studi (KRS)'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'SDS/MSDS (berstandar GHS) adalah dokumen wajib K3 laboratorium yang memuat identifikasi bahaya, komposisi, P3K, pemadaman kebakaran, APD, dan pengelolaan limbah tiap bahan kimia.',
  },
  {
    code: 'SKB-DIK-11',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Pendidikan Inklusif & Pembelajaran Berdiferensiasi',
    difficulty: 'Mudah',
    question_text:
      'Esensi dari "Pembelajaran Berdiferensiasi" di kelas adalah...',
    options: mc(
      [
        ['A', 'Menyesuaikan konten, proses, produk, atau lingkungan belajar dengan kesiapan, minat, dan profil belajar peserta didik yang beragam tanpa menurunkan standar tujuan belajar.'],
        ['B', 'Memberikan perlakuan istimewa hanya kepada siswa dengan nilai tertinggi dan mengabaikan yang lain.'],
        ['C', 'Membuat satu soal dan satu metode ceramah yang persis sama tanpa peduli kemampuan siswa.'],
        ['D', 'Menghapus seluruh evaluasi belajar agar tidak ada siswa yang merasa tertekan.'],
        ['E', 'Memisahkan siswa berdasarkan status ekonomi orang tua.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pembelajaran berdiferensiasi (Carol Ann Tomlinson) mengakui keberagaman kesiapan, minat, dan gaya belajar peserta didik dengan fleksibilitas pada konten, proses, produk, dan lingkungan belajar.',
  },
  {
    code: 'SKB-DIK-12',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Teori Belajar Konstruktivisme (Vygotsky)',
    difficulty: 'Menengah',
    question_text:
      'Dalam teori konstruktivisme sosial Lev Vygotsky, dukungan bertahap yang diberikan pendidik kepada peserta didik pada tahap awal belajar lalu dikurangi sedikit demi sedikit seiring meningkatnya kemandirian disebut...',
    options: mc(
      [
        ['A', 'Scaffolding'],
        ['B', 'Classical Conditioning'],
        ['C', 'Punishment'],
        ['D', 'Rote Memorization'],
        ['E', 'Passive Lecture'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Scaffolding membantu peserta didik menjembatani ZPD (Zone of Proximal Development)—jarak antara apa yang bisa dikerjakan sendiri dan apa yang bisa dicapai dengan bimbingan.',
  },
  {
    code: 'SKB-DIK-13',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Rubrik Penilaian Analitik vs Holistik',
    difficulty: 'Mudah',
    question_text:
      'Keunggulan utama menggunakan Rubrik Analitik saat menilai tugas esai, presentasi, atau proyek praktikum mahasiswa adalah...',
    options: mc(
      [
        ['A', 'Memberikan penilaian yang lebih objektif, transparan, dan umpan balik diagnostik spesifik untuk setiap kriteria (mis. ketepatan konsep, metodologi, tata tulis, dan presentasi).'],
        ['B', 'Membuat dosen bisa memberi nilai secara subjektif berdasarkan firasat tanpa kriteria jelas.'],
        ['C', 'Menghilangkan kebutuhan membaca isi pekerjaan mahasiswa.'],
        ['D', 'Hanya menghasilkan satu angka tunggal tanpa menjelaskan bagian mana yang perlu diperbaiki.'],
        ['E', 'Hanya dapat dipakai pada ujian pilihan ganda otomatis.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Rubrik analitik memecah penilaian ke beberapa dimensi/kriteria dengan deskriptor tingkat capaian yang jelas, sehingga mengurangi bias penilai dan memberi umpan balik konkret bagi mahasiswa.',
  },

  // ===================== METODOLOGI RISET & INTEGRITAS AKADEMIK (12 SOAL) =====================
  {
    code: 'SKB-RIS-01',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Validitas vs Reliabilitas Instrumen',
    difficulty: 'Mudah',
    question_text:
      'Perbedaan mendasar antara Validitas dan Reliabilitas instrumen penelitian (kuesioner/tes) adalah...',
    options: mc(
      [
        ['A', 'Validitas mengukur ketepatan instrumen dalam mengukur apa yang seharusnya diukur, sedangkan Reliabilitas mengukur konsistensi/keajegan hasil pengukuran jika diulang (mis. diuji dengan Cronbach’s Alpha).'],
        ['B', 'Reliabilitas mengukur ketepatan isi soal, sedangkan Validitas mengukur jumlah halaman kuesioner.'],
        ['C', 'Instrumen yang reliabel sudah pasti selalu valid.'],
        ['D', 'Validitas hanya diuji pada penelitian kualitatif saja.'],
        ['E', 'Keduanya adalah istilah yang persis sama.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Analogi papan panah: Reliabel = anak panah mengumpul rapat konsisten (walau bisa meleset dari pusat); Valid = tepat mengenai titik sasaran yang memang ingin diukur. Instrumen yang valid pasti reliabel, tetapi yang reliabel belum tentu valid.',
  },
  {
    code: 'SKB-RIS-02',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Integritas Akademik — FFP (Fabrication, Falsification, Plagiarism)',
    difficulty: 'Mudah',
    question_text:
      'Tiga pelanggaran paling berat terhadap integritas akademik dalam publikasi ilmiah yang disingkat FFP adalah...',
    options: mc(
      [
        ['A', 'Fabrikasi (mengarang data fiktif), Falsifikasi (memanipulasi/mengubah data agar sesuai keinginan), dan Plagiarisme (mengakui karya/gagasan orang lain tanpa sitasi yang sah).'],
        ['B', 'Formulasi, Fokus, dan Publikasi.'],
        ['C', 'Funding, Fieldwork, dan Presentation.'],
        ['D', 'Format, Font, dan Pagination.'],
        ['E', 'Feedback, Follow-up, dan Peer-review.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Fabrikasi, Falsifikasi, dan Plagiarisme (FFP) adalah pelanggaran berat integritas akademik (Permendikbudristek No. 39 Tahun 2021 tentang Integritas Akademik dalam Menghasilkan Karya Ilmiah).',
  },
  {
    code: 'SKB-RIS-03',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Jenis Penelitian (Kuantitatif vs Kualitatif vs Mixed Methods)',
    difficulty: 'Mudah',
    question_text:
      'Seorang peneliti ingin memahami secara mendalam pengalaman hidup dan makna budaya lokal masyarakat adat melalui wawancara mendalam dan observasi partisipatif tanpa menguji hipotesis numerik. Pendekatan penelitian yang paling tepat adalah...',
    options: mc(
      [
        ['A', 'Penelitian Kualitatif (Etnografi / Fenomenologi)'],
        ['B', 'Eksperimen Murni Kuantitatif'],
        ['C', 'Regresi Panel Ekonometrika'],
        ['D', 'Survei Pilihan Ganda Terutup'],
        ['E', 'Analisis Varians Multivariat'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Penelitian kualitatif (seperti etnografi, fenomenologi, studi kasus) berfokus pada eksplorasi makna mendalam, konteks sosial, dan fenomena alami menggunakan wawancara mendalam dan observasi.',
  },
  {
    code: 'SKB-RIS-04',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Triangulasi dalam Penelitian Kualitatif',
    difficulty: 'Menengah',
    question_text:
      'Tujuan utama teknik Triangulasi (sumber, metode, atau waktu) dalam penelitian kualitatif adalah...',
    options: mc(
      [
        ['A', 'Meningkatkan kredibilitas dan keabsahan temuan penelitian dengan memeriksa silang data dari berbagai sumber, teknik pengumpulan, atau perspektif.'],
        ['B', 'Menghitung luas segitiga pada grafik histogram.'],
        ['C', 'Mempercepat penulisan dengan hanya mewawancarai satu narasumber saja.'],
        ['D', 'Menghapus data wawancara yang tidak sesuai dengan harapan awal peneliti.'],
        ['E', 'Mengubah seluruh teks wawancara menjadi skor rata-rata tunggal.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Triangulasi (mis. membandingkan hasil wawancara, observasi lapangan, dan dokumen resmi) mengurangi bias subjektivitas dan memperkuat keabsahan (trustworthiness) penelitian kualitatif.',
  },
  {
    code: 'SKB-RIS-05',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Variabel Penelitian (Independen, Dependen, Moderasi, Mediasi)',
    difficulty: 'Menengah',
    question_text:
      'Dalam penelitian: "Pengaruh Metode Blended Learning (X) terhadap Hasil Belajar Mahasiswa (Y) melalui Motivasi Belajar (M)". Peran variabel Motivasi Belajar (M) yang menjadi perantara pengaruh X ke Y disebut...',
    options: mc(
      [
        ['A', 'Variabel Mediasi / Intervening'],
        ['B', 'Variabel Dependen'],
        ['C', 'Variabel Kontrol'],
        ['D', 'Variabel Konstanta'],
        ['E', 'Variabel Acak Murni'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Variabel Mediasi (Intervening) menjelaskan mekanisme/jalur tidak langsung bagaimana X memengaruhi Y (X → M → Y). Variabel Moderasi memperkuat atau memperlemah hubungan X terhadap Y.',
  },
  {
    code: 'SKB-RIS-06',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Peer Review & Jurnal Predator',
    difficulty: 'Menengah',
    question_text:
      'Ciri-ciri utama "Jurnal Predator" (Predatory Journal) yang wajib dihindari dosen dan peneliti saat akan mempublikasikan karya ilmiah adalah...',
    options: mc(
      [
        ['A', 'Menjanjikan penerbitan sangat cepat dalam beberapa hari tanpa proses peer-review yang ketat, memungut biaya publikasi tidak transparan, sering mengirim email spam agresif, dan memalsukan klaim indeksasi/editorial board.'],
        ['B', 'Melakukan proses double-blind peer review yang ketat oleh pakar bidang ilmu selama beberapa minggu/bulan.'],
        ['C', 'Terdaftar resmi di DOAJ, SINTA Kemdiktisaintek, atau Scopus/Web of Science yang masih aktif.'],
        ['D', 'Menolak naskah yang terdeteksi plagiarisme atau metodologinya lemah.'],
        ['E', 'Memiliki kebijakan etika publikasi COPE yang jelas dan terbuka.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Jurnal predator mengorbankan kualitas ilmiah demi biaya APC (Article Processing Charge) tanpa peer-review substansial. Publikasi di jurnal predator dapat ditolak untuk penilaian angka kredit/jabatan akademik.',
  },
  {
    code: 'SKB-RIS-07',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Etika Penelitian Subjek Manusia (Ethical Clearance)',
    difficulty: 'Mudah',
    question_text:
      'Prinsip etika penelitian ketika melibatkan responden manusia—terutama kelompok rentan atau data klinis/psikologis—mewajibkan peneliti memperoleh...',
    options: mc(
      [
        ['A', 'Persetujuan etik (Ethical Clearance) dari Komite Etik Penelitian serta Informed Consent sukarela dari responden, disertai jaminan kerahasiaan/anonimitas data.'],
        ['B', 'Paksaan tertulis agar seluruh mahasiswa di kelas wajib mengisi survei demi nilai lulus.'],
        ['C', 'Publikasi nama lengkap, NIK, dan alamat rumah responden di lampiran jurnal.'],
        ['D', 'Pengambilan data diam-diam tanpa memberi tahu tujuan penelitian sama sekali.'],
        ['E', 'Izin lisan dari rekan satu ruangan saja.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Etika penelitian melindungi hak, keselamatan, privasi, dan kesukarelaan partisipan (termasuk hak mengundurkan diri kapan saja tanpa konsekuensi merugikan).',
  },
  {
    code: 'SKB-RIS-08',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Indeksasi & Metrik Publikasi (h-index & SINTA)',
    difficulty: 'Menengah',
    question_text:
      'Seorang dosen memiliki nilai h-index = 10 pada profil Google Scholar/Scopus-nya. Makna dari angka h-index = 10 adalah...',
    options: mc(
      [
        ['A', 'Dosen tersebut memiliki tepat 10 artikel ilmiah sepanjang kariernya.'],
        ['B', 'Dosen tersebut memiliki minimal 10 publikasi yang masing-masing telah disitasi minimal sebanyak 10 kali.'],
        ['C', 'Total seluruh sitasi dari semua artikelnya adalah 10 kali.'],
        ['D', 'Dosen tersebut telah mengajar selama 10 tahun.'],
        ['E', 'Nilai rata-rata akreditasi jurnal tempat ia menerbitkan adalah 10.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'h-index (Jorge Hirsch) menggabungkan produktivitas (jumlah publikasi) dan dampak (jumlah sitasi): h-index = h berarti ada h artikel yang masing-masing disitasi minimal h kali.',
  },
  {
    code: 'SKB-RIS-09',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Desain Penelitian Eksperimen (True vs Quasi)',
    difficulty: 'Menengah',
    question_text:
      'Perbedaan utama antara True Experiment (Eksperimen Murni) dan Quasi-Experiment (Eksperimen Semu) yang sering dilakukan di lingkungan pendidikan adalah...',
    options: mc(
      [
        ['A', 'True Experiment menggunakan pengacakan penuh (random assignment) subjek ke kelompok eksperimen dan kontrol, sedangkan Quasi-Experiment menggunakan kelompok utuh yang sudah ada (mis. kelas A dan kelas B) tanpa random assignment murni.'],
        ['B', 'Quasi-Experiment tidak pernah menggunakan kelompok pembanding atau pre-test.'],
        ['C', 'True Experiment tidak boleh dilakukan dengan analisis statistik kuantitatif.'],
        ['D', 'Quasi-Experiment hanya mengandalkan opini tanpa perlakuan (treatment).'],
        ['E', 'Tidak ada perbedaan metodologis di antara keduanya.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Di sekolah/kampus sering sulit mengacak individu siswa ke kelas baru sehingga Quasi-Experiment (mis. Nonequivalent Control Group Design dengan Pretest-Posttest) banyak dipakai.',
  },
  {
    code: 'SKB-RIS-10',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Etika Kepenulisan (Authorship & Salami Slicing)',
    difficulty: 'Menengah',
    question_text:
      'Praktik tidak etis dalam publikasi ilmiah di mana peneliti memecah satu set data penelitian tunggal yang utuh menjadi banyak artikel kecil yang terfragmentasi hanya demi mengejar jumlah publikasi disebut...',
    options: mc(
      [
        ['A', 'Salami Slicing'],
        ['B', 'Systematic Literature Review'],
        ['C', 'Meta-Analysis'],
        ['D', 'Open Access Publishing'],
        ['E', 'Replication Study'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Salami Slicing memecah satu studi utuh secara artifisial menjadi banyak artikel terpisah sehingga menurunkan kualitas dan nilai kebaruan ilmiah (novelty) tiap artikel.',
  },
  {
    code: 'SKB-RIS-11',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Tinjauan Pustaka (Systematic Literature Review / PRISMA)',
    difficulty: 'Menengah',
    question_text:
      'Standar pelaporan diagram alur yang paling luas digunakan secara internasional untuk memastikan transparansi proses identifikasi, penyaringan (screening), kelayakan, dan inklusi artikel pada Systematic Literature Review (SLR) adalah...',
    options: mc(
      [
        ['A', 'PRISMA (Preferred Reporting Items for Systematic Reviews and Meta-Analyses)'],
        ['B', 'SCORM'],
        ['C', 'EBITDA'],
        ['D', 'OSHA'],
        ['E', 'INCOTERMS'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'PRISMA 2020 menyediakan checklist dan flow diagram baku agar tinjauan pustaka sistematis dapat direplikasi secara objektif dan bebas bias seleksi.',
  },
  {
    code: 'SKB-RIS-12',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Jenjang Jabatan Fungsional Dosen',
    difficulty: 'Mudah',
    question_text:
      'Urutan jenjang jabatan akademik/fungsional dosen di perguruan tinggi Indonesia dari awal hingga tertinggi yang benar adalah...',
    options: mc(
      [
        ['A', 'Asisten Ahli → Lektor → Lektor Kepala → Profesor (Guru Besar)'],
        ['B', 'Lektor → Asisten Ahli → Lektor Kepala → Profesor'],
        ['C', 'Terampil → Mahir → Penyelia → Utama'],
        ['D', 'Instruktur → Asisten → Dekan → Rektor'],
        ['E', 'Asisten Ahli → Lektor Muda → Lektor Madya → Rektor'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Sesuai UU Guru dan Dosen & regulasi Kemenristekdikti/Kemdiktisaintek, 4 jenjang jabatan akademik dosen adalah: Asisten Ahli, Lektor, Lektor Kepala, dan Profesor (Guru Besar).',
  },
];
