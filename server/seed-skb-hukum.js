function mc(opts, correctKey) {
  return opts.map(([key, text]) => ({
    key,
    text,
    score: key === correctKey ? 5 : 0,
  }));
}

export const SKB_HUKUM_QUESTIONS = [
  // ===================== HUKUM, PERADILAN & HAM (15 SOAL) =====================
  {
    code: 'SKB-HKM-01',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Hukum Administrasi Negara (UU 30/2014)',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan, prinsip yang digunakan sebagai pedoman pejabat pemerintahan dalam membuat keputusan dan tindakan agar tidak sewenang-wenang disebut...',
    options: mc(
      [
        ['A', 'Asas Praduga Tak Bersalah'],
        ['B', 'Asas-Asas Umum Pemerintahan yang Baik (AUPB)'],
        ['C', 'Asas Pacta Sunt Servanda'],
        ['D', 'Asas Ne Bis In Idem'],
        ['E', 'Asas Lex Posterior Derogat Legi Priori'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'UU No. 30 Tahun 2014 mengatur AUPB (kepastian hukum, kemanfaatan, ketidakberpihakan, kecermatan, tidak menyalahgunakan kewenangan, keterbukaan, kepentingan umum, dan pelayanan yang baik) sebagai dasar sahnya keputusan/tindakan pemerintahan.',
  },
  {
    code: 'SKB-HKM-02',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Kekuasaan Kehakiman & Lingkungan Peradilan',
    difficulty: 'Mudah',
    question_text:
      'Berdasarkan Pasal 24 ayat (2) UUD NRI Tahun 1945, empat lingkungan peradilan yang berada di bawah Mahkamah Agung RI terdiri atas...',
    options: mc(
      [
        ['A', 'Peradilan Umum, Peradilan Agama, Peradilan Militer, dan Peradilan Tata Usaha Negara.'],
        ['B', 'Peradilan Umum, Peradilan Konstitusi, Peradilan Adat, dan Peradilan Niaga.'],
        ['C', 'Peradilan Pidana, Peradilan Perdata, Peradilan Tipikor, dan Peradilan HAM.'],
        ['D', 'Peradilan Agama, Peradilan Pajak, Peradilan Konstitusi, dan Peradilan Militer.'],
        ['E', 'Peradilan Umum, Peradilan Syariah, Peradilan Arbitrase, dan Peradilan Tata Usaha Negara.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Empat lingkungan peradilan di bawah Mahkamah Agung RI adalah Peradilan Umum, Peradilan Agama, Peradilan Militer, dan Peradilan Tata Usaha Negara (PTUN).',
  },
  {
    code: 'SKB-HKM-03',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Asas Hukum Perundang-undangan',
    difficulty: 'Menengah',
    question_text:
      'Apabila terdapat dua peraturan perundang-undangan yang sederajat mengatur hal yang sama, di mana satu peraturan bersifat umum dan satu peraturan bersifat khusus, maka peraturan yang bersifat khusus mengesampingkan yang umum. Asas ini dikenal sebagai...',
    options: mc(
      [
        ['A', 'Lex superior derogat legi inferiori'],
        ['B', 'Lex specialis derogat legi generali'],
        ['C', 'Lex posterior derogat legi priori'],
        ['D', 'Ignorantia juris non excusat'],
        ['E', 'Nullum delictum nulla poena sine praevia lege poenali'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Lex specialis derogat legi generali = hukum khusus mengesampingkan hukum umum (mis. UU Tipikor terhadap KUHP umum). Lex superior = lebih tinggi mengalahkan lebih rendah; Lex posterior = baru mengalahkan lama.',
  },
  {
    code: 'SKB-HKM-04',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Hukum Acara Pidana & Peran Kejaksaan',
    difficulty: 'Menengah',
    question_text:
      'Dalam sistem peradilan pidana Indonesia (KUHAP), asas dominus litis yang melekat pada lembaga Kejaksaan RI berarti...',
    options: mc(
      [
        ['A', 'Kejaksaan berwenang memutus vonis hukuman pidana di persidangan menggantikan hakim.'],
        ['B', 'Jaksa Penuntut Umum merupakan pengendali perkara yang menentukan apakah suatu berkas hasil penyidikan layak dilimpahkan ke pengadilan untuk penuntutan atau dihentikan.'],
        ['C', 'Kejaksaan hanya bertugas menjaga keamanan ruang sidang.'],
        ['D', 'Penyidik kepolisian dapat langsung menuntut terdakwa di pengadilan tanpa melalui jaksa.'],
        ['E', 'Kejaksaan berwenang menguji undang-undang terhadap UUD 1945.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Asas dominus litis menempatkan Jaksa Penuntut Umum sebagai pemegang kendali penuntutan (termasuk penilaian kelengkapan berkas P-21, penuntutan, maupun penyelesaian berbasis restorative justice sesuai ketentuan).',
  },
  {
    code: 'SKB-HKM-05',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Hak Asasi Manusia (UU No. 39/1999)',
    difficulty: 'Menengah',
    question_text:
      'Hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights) menurut Pasal 28I ayat (1) UUD 1945 dan UU No. 39 Tahun 1999 meliputi...',
    options: mc(
      [
        ['A', 'Hak hidup, hak tidak disiksa, hak kemerdekaan pikiran dan hati nurani, hak beragama, hak tidak diperbudak, hak diakui sebagai pribadi di hadapan hukum, dan hak tidak dituntut atas dasar hukum yang berlaku surut.'],
        ['B', 'Hak berkumpul di jalan raya tanpa izin, hak mogok kerja mutlak, dan hak bebas pajak.'],
        ['C', 'Hak memiliki properti komersial, hak mendirikan bank, dan hak bepergian tanpa paspor.'],
        ['D', 'Hak memilih dalam pemilu tanpa syarat usia dan hak membentuk organisasi bersenjata.'],
        ['E', 'Hak memperoleh subsidi energi dan hak bebas dari aturan lalu lintas.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pasal 28I ayat (1) UUD NRI Tahun 1945 secara tegas mencantumkan 7 non-derogable rights yang tidak dapat dikurangi dalam keadaan apa pun, termasuk keadaan darurat.',
  },
  {
    code: 'SKB-HKM-06',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Hukum Pidana & Asas Legalitas',
    difficulty: 'Mudah',
    question_text:
      'Makna utama dari asas legalitas dalam hukum pidana ("Nullum delictum, nulla poena sine praevia lege poenali") adalah...',
    options: mc(
      [
        ['A', 'Setiap orang dianggap bersalah sebelum terbukti tidak bersalah.'],
        ['B', 'Tidak ada perbuatan yang dapat dipidana kecuali berdasarkan ketentuan peraturan perundang-undangan pidana yang telah ada sebelum perbuatan itu dilakukan.'],
        ['C', 'Hakim bebas menjatuhkan hukuman berdasarkan kemauan pribadi tanpa dasar hukum.'],
        ['D', 'Seseorang dapat dituntut berulang kali atas perkara pidana yang sudah berkekuatan hukum tetap.'],
        ['E', 'Hukum pidana hanya berlaku bagi pejabat pemerintahan.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Asas legalitas (Pasal 1 ayat (1) KUHP) menjamin kepastian hukum dan melarang pemberlakuan hukum pidana secara surut (retroaktif), kecuali dalam pengecualian khusus seperti perubahan aturan yang lebih menguntungkan terdakwa.',
  },
  {
    code: 'SKB-HKM-07',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Kekayaan Intelektual (Merek vs Paten vs Hak Cipta)',
    difficulty: 'Menengah',
    question_text:
      'Perbedaan mendasar antara Paten, Merek, dan Hak Cipta dalam rezim Kekayaan Intelektual (KI) di Indonesia adalah...',
    options: mc(
      [
        ['A', 'Paten melindungi invensi di bidang teknologi, Merek melindungi tanda pembeda barang/jasa dalam perdagangan, dan Hak Cipta melindungi karya cipta bidang ilmu pengetahuan, seni, dan sastra secara deklaratif sejak diwujudkan.'],
        ['B', 'Hak Cipta melindungi logo merek dagang, sedangkan Paten melindungi lagu dan puisi.'],
        ['C', 'Merek tidak perlu didaftarkan karena otomatis berlaku seumur hidup tanpa perpanjangan.'],
        ['D', 'Paten berlaku selamanya tanpa batas waktu sejak tanggal permohonan.'],
        ['E', 'Ketiganya merupakan istilah berbeda untuk perlindungan rahasia dagang saja.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Paten (invensi teknologi, konstitutif/wajib daftar), Merek (tanda pembeda dagang, sistem first-to-file), dan Hak Cipta (karya ilmu/seni/sastra termasuk program komputer, prinsip deklaratif).',
  },
  {
    code: 'SKB-HKM-08',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Peradilan Tata Usaha Negara (PTUN)',
    difficulty: 'Menengah',
    question_text:
      'Objek sengketa utama yang dapat digugat masyarakat atau badan hukum perdata di Pengadilan Tata Usaha Negara (PTUN) adalah...',
    options: mc(
      [
        ['A', 'Perjanjian jual beli tanah antar warga sipil biasa.'],
        ['B', 'Keputusan Tata Usaha Negara (KTUN) yang dikeluarkan badan/pejabat TUN yang bersifat konkret, individual, dan final serta menimbulkan akibat hukum bagi seseorang atau badan hukum perdata.'],
        ['C', 'Perkara perceraian dan pembagian harta warisan umat Islam.'],
        ['D', 'Tindak pidana pencurian kendaraan bermotor di jalan umum.'],
        ['E', 'Uji materiil undang-undang terhadap UUD 1945.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'PTUN memeriksa sengketa TUN terhadap KTUN (konkret, individual, final) dan tindakan faktual pemerintahan (setelah menempuh upaya administratif sesuai UU 30/2014 & PERMA terkait).',
  },
  {
    code: 'SKB-HKM-09',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Hukum Perdata - Syarat Sah Perjanjian',
    difficulty: 'Mudah',
    question_text:
      'Menurut Pasal 1320 KUHPerdata, empat syarat sahnya suatu perjanjian meliputi...',
    options: mc(
      [
        ['A', 'Sepakat mereka yang mengikatkan dirinya, kecakapan membuat perikatan, suatu hal tertentu, dan suatu sebab yang halal.'],
        ['B', 'Harus tertulis di atas kertas bermeterai, disaksikan pejabat kecamatan, dicetak rangkap tiga, dan diumumkan di koran.'],
        ['C', 'Adanya uang muka, jaminan tanah, saksi dua orang, dan persetujuan pengadilan.'],
        ['D', 'Kesepakatan lisan saja tanpa memperhatikan objek maupun kepatuhan pada undang-undang.'],
        ['E', 'Harus melibatkan minimal satu badan usaha milik negara.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pasal 1320 KUHPerdata: dua syarat subjektif (sepakat & cakap — jika dilanggar dapat dibatalkan) dan dua syarat objektif (suatu hal tertentu & sebab yang halal — jika dilanggar batal demi hukum).',
  },
  {
    code: 'SKB-HKM-10',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Pembentukan PUU (UU No. 12/2011)',
    difficulty: 'Menengah',
    question_text:
      'Urutan lima tahapan pembentukan peraturan perundang-undangan menurut UU No. 12 Tahun 2011 (beserta perubahannya) yang benar adalah...',
    options: mc(
      [
        ['A', 'Perencanaan → Penyusunan → Pembahasan → Pengesahan/Penetapan → Pengundangan'],
        ['B', 'Pengundangan → Perencanaan → Pembahasan → Penyusunan → Pengesahan'],
        ['C', 'Penyusunan → Pengesahan → Perencanaan → Pembahasan → Sosialisasi'],
        ['D', 'Pembahasan → Perencanaan → Pengundangan → Penyusunan → Evaluasi'],
        ['E', 'Perencanaan → Pengesahan → Penyusunan → Pengundangan → Pembahasan'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Lima tahapan resmi pembentukan PUU: (1) Perencanaan (Prolegnas), (2) Penyusunan (Naskah Akademik & RUU), (3) Pembahasan (DPR & Presiden), (4) Pengesahan/Penetapan, dan (5) Pengundangan dalam Lembaran Negara.',
  },
  {
    code: 'SKB-HKM-11',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Upaya Hukum di Mahkamah Agung',
    difficulty: 'Menengah',
    question_text:
      'Upaya hukum luar biasa yang diajukan kepada Mahkamah Agung terhadap putusan pengadilan yang telah berkekuatan hukum tetap (inkracht) apabila ditemukan bukti baru yang bersifat menentukan (novum) disebut...',
    options: mc(
      [
        ['A', 'Banding'],
        ['B', 'Verzet'],
        ['C', 'Peninjauan Kembali (PK)'],
        ['D', 'Praperadilan'],
        ['E', 'Mediasi'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Banding dan Kasasi adalah upaya hukum biasa terhadap putusan yang belum inkracht. Peninjauan Kembali (PK) adalah upaya hukum luar biasa terhadap putusan yang sudah berkekuatan hukum tetap (mis. karena novum atau kekhilafan hakim yang nyata).',
  },
  {
    code: 'SKB-HKM-12',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Asas Ne Bis In Idem',
    difficulty: 'Mudah',
    question_text:
      'Asas "Ne Bis In Idem" dalam hukum acara pidana dan perdata memberikan perlindungan hukum bahwa...',
    options: mc(
      [
        ['A', 'Seseorang tidak dapat dituntut atau diadili untuk kedua kalinya atas perkara yang sama yang sebelumnya telah diputus dengan putusan pengadilan berkekuatan hukum tetap.'],
        ['B', 'Hakim tidak boleh menolak perkara dengan alasan hukum tidak jelas.'],
        ['C', 'Setiap persidangan wajib terbuka untuk umum tanpa pengecualian.'],
        ['D', 'Terdakwa wajib membuktikan sendiri bahwa dirinya tidak bersalah.'],
        ['E', 'Saksi ahli tidak perlu disumpah di hadapan majelis hakim.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Ne Bis In Idem menjamin kepastian hukum agar satu perkara yang sudah memiliki putusan final dan mengikat (inkracht) tidak diperiksa dan diputus ulang.',
  },
  {
    code: 'SKB-HKM-13',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Diskresi Pejabat Pemerintahan',
    difficulty: 'Menengah',
    question_text:
      'Menurut UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan, kapan seorang pejabat pemerintahan diperbolehkan menggunakan Diskresi?',
    options: mc(
      [
        ['A', 'Kapan saja untuk menguntungkan kerabat pejabat meskipun bertentangan dengan undang-undang.'],
        ['B', 'Untuk melancarkan penyelenggaraan pemerintahan, mengisi kekosongan hukum, memberikan kepastian hukum, dan mengatasi stagnasi pemerintahan demi kemanfaatan serta kepentingan umum sesuai AUPB.'],
        ['C', 'Untuk membatalkan putusan pengadilan yang telah berkekuatan hukum tetap.'],
        ['D', 'Hanya untuk menambah anggaran pribadi tanpa pertanggungjawaban.'],
        ['E', 'Diskresi dilarang sepenuhnya dalam seluruh sistem hukum Indonesia.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Pasal 22 UU 30/2014 mengatur diskresi secara ketat: hanya oleh pejabat berwenang, bertujuan mengatasi kekosongan hukum/stagnasi demi kepentingan umum, sesuai AUPB, objektif, dan tidak menimbulkan konflik kepentingan.',
  },
  {
    code: 'SKB-HKM-14',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Keadilan Restoratif (Restorative Justice)',
    difficulty: 'Mudah',
    question_text:
      'Pendekatan penyelesaian perkara tindak pidana ringan tertentu dengan melibatkan pelaku, korban, keluarga, dan masyarakat guna memulihkan keadaan semula—bukan semata pembalasan penjara—disebut...',
    options: mc(
      [
        ['A', 'Retributive Justice'],
        ['B', 'Restorative Justice (Keadilan Restoratif)'],
        ['C', 'Strict Liability'],
        ['D', 'Arbitrase Dagang'],
        ['E', 'Judicial Review'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Restorative Justice menekankan pemulihan hubungan dan kerugian korban secara musyawarah untuk perkara tertentu yang memenuhi syarat ketat (mis. bukan residivis, ancaman pidana ringan, dan ada perdamaian).',
  },
  {
    code: 'SKB-HKM-15',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Bantuan Hukum & Akses Keadilan',
    difficulty: 'Mudah',
    question_text:
      'Berdasarkan UU No. 16 Tahun 2011 tentang Bantuan Hukum, penerima bantuan hukum secara cuma-cuma dari negara adalah...',
    options: mc(
      [
        ['A', 'Setiap perusahaan multinasional yang menghadapi sengketa bisnis.'],
        ['B', 'Setiap orang atau kelompok orang miskin yang tidak dapat memenuhi hak dasar secara layak dan mandiri ketika menghadapi masalah hukum.'],
        ['C', 'Hanya pejabat eselon I yang sedang menjalani proses hukum.'],
        ['D', 'Warga negara asing yang sedang berwisata di Indonesia.'],
        ['E', 'Hanya pihak penggugat dalam perkara perdata bernilai miliaran rupiah.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'UU Bantuan Hukum menjamin hak konstitusional kesamaan di hadapan hukum (equality before the law) bagi masyarakat miskin melalui Organisasi Bantuan Hukum (OBH) terakreditasi Kemenkum.',
  },

  // ===================== KEBIJAKAN PUBLIK, ASN & ADMINISTRASI (15 SOAL) =====================
  {
    code: 'SKB-ADM-01',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Siklus Kebijakan Publik',
    difficulty: 'Menengah',
    question_text:
      'Urutan tahapan utama dalam siklus kebijakan publik (William Dunn / Howlett & Ramesh) yang benar adalah...',
    options: mc(
      [
        ['A', 'Penyusunan Agenda (Agenda Setting) → Formulasi Kebijakan → Adopsi/Legitimasi → Implementasi → Evaluasi Kebijakan'],
        ['B', 'Implementasi → Evaluasi → Penyusunan Agenda → Formulasi → Adopsi'],
        ['C', 'Evaluasi → Adopsi → Implementasi → Formulasi → Penyusunan Agenda'],
        ['D', 'Formulasi → Implementasi → Penyusunan Agenda → Adopsi → Evaluasi'],
        ['E', 'Adopsi → Penyusunan Agenda → Evaluasi → Formulasi → Implementasi'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Siklus kebijakan publik dimulai dari identifikasi masalah & Agenda Setting, Formulasi alternatif, Adopsi/Pengambilan Keputusan, Implementasi, hingga Evaluasi untuk perbaikan kebijakan berikutnya.',
  },
  {
    code: 'SKB-ADM-02',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Policy Brief vs Policy Paper',
    difficulty: 'Menengah',
    question_text:
      'Karakteristik utama dokumen "Policy Brief" yang disusun oleh seorang Analis Kebijakan untuk pengambil keputusan (pimpinan kementerian/daerah) adalah...',
    options: mc(
      [
        ['A', 'Berupa laporan riset akademis tebal 150 halaman penuh rumus statistik mentah.'],
        ['B', 'Ringkas (umumnya 2–4 halaman), fokus pada satu isu kebijakan mendesak, berbasis bukti (evidence-based), bahasa lugas non-teknis, dan memuat rekomendasi opsi tindakan yang konkret.'],
        ['C', 'Berisi catatan notulensi rapat harian tanpa analisis alternatif solusi.'],
        ['D', 'Hanya memuat opini pribadi penulis tanpa dukungan data maupun regulasi.'],
        ['E', 'Digunakan semata-mata untuk dokumentasi arsip surat masuk.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Policy Brief dirancang untuk dibaca cepat oleh pengambil keputusan yang sibuk: ringkas, jelas, didukung data/bukti kuat, membandingkan opsi, dan menyimpulkan rekomendasi yang dapat langsung dieksekusi.',
  },
  {
    code: 'SKB-ADM-03',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'UU ASN Baru (UU No. 20/2023)',
    difficulty: 'Mudah',
    question_text:
      'Sistem manajemen ASN yang mendasarkan kebijakan rekrutmen, promosi, dan pengembangan karier pada kualifikasi, kompetensi, dan kinerja secara adil dan wajar tanpa membedakan latar belakang SARA maupun politik disebut...',
    options: mc(
      [
        ['A', 'Spoil System'],
        ['B', 'Sistem Merit'],
        ['C', 'Seniority System'],
        ['D', 'Patronage System'],
        ['E', 'Closed Career System'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Sistem Merit (UU No. 20 Tahun 2023 tentang ASN) menempatkan kualifikasi, kompetensi, dan kinerja objektif sebagai dasar utama manajemen talenta ASN.',
  },
  {
    code: 'SKB-ADM-04',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Pelayanan Publik (UU No. 25/2009)',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan UU No. 25 Tahun 2009 tentang Pelayanan Publik, komponen Standar Pelayanan yang wajib dipublikasikan penyelenggara layanan kepada masyarakat (service delivery) mencakup...',
    options: mc(
      [
        ['A', 'Persyaratan, sistem/mekanisme/prosedur, jangka waktu penyelesaian, biaya/tarif, produk pelayanan, serta penanganan pengaduan/saran/masukan.'],
        ['B', 'Hanya nama kepala kantor dan denah ruang parkir pegawai.'],
        ['C', 'Daftar gaji seluruh pegawai dan rincian belanja alat tulis kantor.'],
        ['D', 'Riwayat pendidikan pribadi seluruh petugas loket.'],
        ['E', 'Jumlah anggaran perjalanan dinas luar negeri tahun sebelumnya.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pasal 21 UU No. 25/2009 membagi Standar Pelayanan menjadi 6 komponen service delivery (yang langsung dirasakan masyarakat: syarat, prosedur, waktu, biaya, produk, pengaduan) dan 8 komponen manufacturing (internal).',
  },
  {
    code: 'SKB-ADM-05',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Kearsipan (UU No. 43/2009)',
    difficulty: 'Menengah',
    question_text:
      'Dalam manajemen kearsipan pemerintahan (UU No. 43 Tahun 2009), perbedaan antara Arsip Dinamis dan Arsip Statis adalah...',
    options: mc(
      [
        ['A', 'Arsip Dinamis adalah arsip yang masih digunakan secara langsung dalam kegiatan pencipta arsip (aktif/inaktif/vital), sedangkan Arsip Statis adalah arsip bernilai guna kesejarahan yang sudah habis retensinya dan dipermanenkan oleh lembaga kearsipan (ANRI/LKD).'],
        ['B', 'Arsip Dinamis selalu berbentuk digital, sedangkan Arsip Statis selalu berbentuk kertas.'],
        ['C', 'Arsip Statis boleh dimusnahkan kapan saja oleh unit pengolah tanpa jadwal retensi.'],
        ['D', 'Arsip Dinamis tidak boleh digunakan lagi untuk kegiatan operasional kantor.'],
        ['E', 'Tidak ada perbedaan fungsi antara keduanya.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Arsip Dinamis meliputi arsip aktif, inaktif, dan vital yang masih relevan untuk operasional organisasi. Arsip Statis memiliki nilai guna kesejarahan/kebangsaan dan diserahkan ke ANRI atau Lembaga Kearsipan Daerah.',
  },
  {
    code: 'SKB-ADM-06',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Keterbukaan Informasi Publik (UU No. 14/2008)',
    difficulty: 'Menengah',
    question_text:
      'Pejabat di badan publik yang bertanggung jawab dalam penyimpanan, pendokumentasian, penyediaan, dan pelayanan informasi publik sesuai UU No. 14 Tahun 2008 tentang KIP adalah...',
    options: mc(
      [
        ['A', 'PPID (Pejabat Pengelola Informasi dan Dokumentasi)'],
        ['B', 'PPK (Pejabat Pembuat Komitmen)'],
        ['C', 'KPA (Kuasa Pengguna Anggaran)'],
        ['D', 'APIK (Aparat Pengawas Internal)'],
        ['E', 'PPSPM (Pejabat Penandatangan SPM)'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'PPID adalah pejabat yang ditunjuk badan publik untuk mengelola layanan informasi publik (informasi berkala, serta-merta, tersedia setiap saat, serta uji konsekuensi informasi yang dikecualikan).',
  },
  {
    code: 'SKB-ADM-07',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Regulatory Impact Assessment (RIA)',
    difficulty: 'Menengah',
    question_text:
      'Tujuan utama metode RIA (Regulatory Impact Assessment) dalam perumusan regulasi atau kebijakan pemerintah adalah...',
    options: mc(
      [
        ['A', 'Menganalisis secara sistematis manfaat, biaya, dan dampak positif-negatif dari berbagai opsi kebijakan/regulasi sebelum ditetapkan agar tidak membebani masyarakat secara tidak perlu.'],
        ['B', 'Memperbanyak jumlah peraturan menteri setiap tahun tanpa melihat dampaknya.'],
        ['C', 'Menghapus seluruh tahap konsultasi publik agar peraturan lebih cepat disahkan.'],
        ['D', 'Menghitung pajak penghasilan pegawai negeri secara otomatis.'],
        ['E', 'Menggantikan fungsi DPR dalam menyetujui undang-undang.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'RIA membantu pembuat kebijakan mengevaluasi apakah regulasi benar-benar dibutuhkan dan opsi mana yang memberi manfaat bersih terbesar bagi publik dengan beban biaya kepatuhan paling minimal.',
  },
  {
    code: 'SKB-ADM-08',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Reformasi Birokrasi & SAKIP',
    difficulty: 'Mudah',
    question_text:
      'Dalam sistem pemerintahan Indonesia, SAKIP (Sistem Akuntabilitas Kinerja Instansi Pemerintah) bertujuan utama untuk...',
    options: mc(
      [
        ['A', 'Memastikan setiap rupiah anggaran yang dibelanjakan instansi menghasilkan outcome/manfaat kinerja yang terukur bagi masyarakat (money follow program).'],
        ['B', 'Mengukur seberapa cepat anggaran habis terserap di akhir tahun tanpa peduli hasil.'],
        ['C', 'Menggantikan sistem absensi sidik jari di kantor.'],
        ['D', 'Menghitung jumlah surat undangan yang diterbitkan setiap bulan.'],
        ['E', 'Mengatur desain seragam dinas ASN.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'SAKIP mengintegrasikan perencanaan strategis, perjanjian kinerja, pengukuran, pelaporan (LKjIP), dan evaluasi untuk memastikan anggaran benar-benar menghasilkan dampak (outcome), bukan sekadar output administratif.',
  },
  {
    code: 'SKB-ADM-09',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Analisis Manajemen (SWOT & Fishbone)',
    difficulty: 'Mudah',
    question_text:
      'Dalam pemecahan masalah organisasi dan kebijakan, Diagram Fishbone (Ishikawa) paling tepat digunakan untuk...',
    options: mc(
      [
        ['A', 'Mengidentifikasi dan memetakan berbagai akar penyebab (root causes) dari suatu masalah secara terstruktur berdasarkan kategori (mis. Man, Method, Machine, Material, Environment).'],
        ['B', 'Mengukur rasio likuiditas keuangan perusahaan.'],
        ['C', 'Menghitung rute terpendek pengiriman logistik antarprovinsi.'],
        ['D', 'Menyusun jadwal cuti tahunan pegawai.'],
        ['E', 'Mengenkripsi dokumen rahasia negara.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Diagram Fishbone (Cause-and-Effect Diagram) membantu tim menganalisis akar masalah secara sistematis sebelum merancang solusi kebijakan atau perbaikan SOP.',
  },
  {
    code: 'SKB-ADM-10',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Tata Naskah Dinas & Korespondensi',
    difficulty: 'Mudah',
    question_text:
      'Dalam tata naskah dinas pemerintahan, naskah dinas internal yang digunakan untuk komunikasi antar-unit kerja/pejabat di dalam satu instansi yang sama disebut...',
    options: mc(
      [
        ['A', 'Nota Dinas'],
        ['B', 'Peraturan Presiden'],
        ['C', 'Perjanjian Internasional'],
        ['D', 'Akta Notaris'],
        ['E', 'Berita Acara Lelang Publik'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Nota Dinas adalah naskah dinas korespondensi internal yang dibuat pejabat dalam melaksanakan tugas guna menyampaikan laporan, pemberitahuan, pernyataan, atau permintaan kepada pejabat lain di lingkungan instansi yang sama.',
  },
  {
    code: 'SKB-ADM-11',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Pengembangan Kompetensi ASN',
    difficulty: 'Menengah',
    question_text:
      'Dalam pendekatan pengembangan kompetensi ASN modern ("Corporate University" / model 10-20-70), porsi pembelajaran terbesar (70%) berasal dari...',
    options: mc(
      [
        ['A', 'Pelatihan klasikal di ruang kelas semata.'],
        ['B', 'Pengalaman kerja nyata dan penugasan menantang langsung di tempat kerja (experiential learning / on-the-job).'],
        ['C', 'Membaca buku teks secara mandiri tanpa praktik.'],
        ['D', 'Menghadiri seminar seremonial tanpa tindak lanjut.'],
        ['E', 'Ujian pilihan ganda sekali setahun.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Model pembelajaran 70-20-10: 70% melalui pengalaman/penugasan kerja langsung, 20% melalui coaching/mentoring dan interaksi sosial, serta 10% melalui pelatihan formal/kursus.',
  },
  {
    code: 'SKB-ADM-12',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Diplomasi & Hubungan Internasional',
    difficulty: 'Menengah',
    question_text:
      'Dalam hukum dan praktik diplomasi internasional (Konvensi Wina 1961 tentang Hubungan Diplomatik), fungsi utama perwakilan diplomatik (Kedutaan Besar) di negara penerima meliputi...',
    options: mc(
      [
        ['A', 'Mewakili negara pengirim, melindungi kepentingan negara dan WNI, berunding dengan pemerintah negara penerima, melaporkan kondisi secara sah, serta memajukan hubungan persahabatan ekonomi, budaya, dan iptek.'],
        ['B', 'Ikut campur dalam pemilihan umum dan urusan politik dalam negeri negara penerima.'],
        ['C', 'Menarik pajak penghasilan dari seluruh warga negara penerima.'],
        ['D', 'Menggantikan sistem hukum pengadilan lokal di negara penerima.'],
        ['E', 'Membentuk pasukan militer sendiri di ibu kota negara penerima.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pasal 3 Konvensi Wina 1961 menetapkan 5 fungsi pokok misi diplomatik: representing, protecting, negotiating, ascertaining/reporting by lawful means, dan promoting friendly relations (dengan kewajiban tidak mencampuri urusan dalam negeri negara penerima).',
  },
  {
    code: 'SKB-ADM-13',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Perkoperasian (UU No. 25/1992)',
    difficulty: 'Mudah',
    question_text:
      'Perangkat organisasi koperasi di Indonesia yang merupakan pemegang kekuasaan tertinggi dalam koperasi menurut UU No. 25 Tahun 1992 adalah...',
    options: mc(
      [
        ['A', 'Rapat Anggota'],
        ['B', 'Ketua Pengurus'],
        ['C', 'Manajer Operasional'],
        ['D', 'Akuntan Publik'],
        ['E', 'Kreditur Bank'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Perangkat organisasi koperasi terdiri atas: Rapat Anggota (kekuasaan tertinggi — menetapkan AD/ART, memilih pengurus/pengawas, pembagian SHU), Pengurus, dan Pengawas.',
  },
  {
    code: 'SKB-ADM-14',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Manajemen Risiko & Good Governance',
    difficulty: 'Mudah',
    question_text:
      'Tiga pilar utama prinsip Good Governance (Tata Kelola Pemerintahan yang Baik) yang paling fundamental dalam pelayanan publik adalah...',
    options: mc(
      [
        ['A', 'Transparansi, Akuntabilitas, dan Partisipasi Publik.'],
        ['B', 'Kerahasiaan mutlak, Sentralisasi penuh, dan Monopoli.'],
        ['C', 'Kecepatan tanpa prosedur, Diskriminasi, dan Informalitas.'],
        ['D', 'Otoritarianisme, Birokrasi panjang, dan Tertutup.'],
        ['E', 'Profitabilitas maksimum, Privatisasi total, dan Deregulasi penuh.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Good Governance bertumpu pada transparansi informasi, akuntabilitas kinerja & anggaran, partisipasi masyarakat, supremasi hukum, efektivitas-efisiensi, serta kesetaraan.',
  },
  {
    code: 'SKB-ADM-15',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Siklus Intelijen (Intelligence Cycle)',
    difficulty: 'Menengah',
    question_text:
      'Dalam penyelenggaraan fungsi intelijen negara, urutan dasar Siklus Intelijen (Intelligence Cycle) untuk menghasilkan produk intelijen strategis bagi pengambil keputusan adalah...',
    options: mc(
      [
        ['A', 'Perencanaan & Pengarahan → Pengumpulan (Collection) → Pengolahan & Analisis → Penyajian/Diseminasi'],
        ['B', 'Diseminasi → Pengumpulan → Perencanaan → Analisis'],
        ['C', 'Analisis → Diseminasi → Pengumpulan → Perencanaan'],
        ['D', 'Pengumpulan → Diseminasi → Evaluasi → Perencanaan'],
        ['E', 'Perencanaan → Diseminasi → Pengolahan → Pengumpulan'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Siklus intelijen: Planning & Direction → Collection → Processing & Analysis → Dissemination & Feedback kepada end-user (pengambil keputusan).',
  },
];
