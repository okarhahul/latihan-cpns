function mc(opts, correctKey) {
  return opts.map(([key, text]) => ({
    key,
    text,
    score: key === correctKey ? 5 : 0,
  }));
}

function tkp(opts) {
  return opts.map(([key, text, score]) => ({ key, text, score }));
}

export const SKD_EXTRA_QUESTIONS = [
  // ===================== TWK TAMBAHAN (20 SOAL HOTS) =====================
  {
    code: 'TWK-16',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Integritas - Konflik Kepentingan',
    difficulty: 'Menengah',
    question_text:
      'Anda ditunjuk menjadi anggota tim evaluasi teknis pengadaan server di instansi. Saat membuka dokumen penawaran, ternyata salah satu perusahaan peserta tender adalah milik kakak kandung Anda. Sikap yang paling tepat sesuai kode etik dan integritas ASN adalah...',
    options: mc(
      [
        ['A', 'Tetap ikut menilai secara objektif tanpa memberi tahu ketua panitia agar tidak menimbulkan kecurigaan.'],
        ['B', 'Memberikan nilai terendah pada perusahaan kakak agar terlihat tidak memihak.'],
        ['C', 'Secara terbuka mendeklarasikan adanya benturan kepentingan (conflict of interest) kepada pimpinan/ketua panitia dan mengundurkan diri dari proses penilaian tender tersebut.'],
        ['D', 'Meminta kakak Anda mengganti nama perusahaannya agar hubungan keluarga tidak terdeteksi.'],
        ['E', 'Tetap menjadi penilai namun meminta anggota panitia lain menandatangani berita acara.'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Prinsip penanganan benturan kepentingan ASN mewajibkan deklarasi terbuka (disclosure) dan menarik diri dari proses pengambilan keputusan untuk menjaga objektivitas serta kepercayaan publik.',
  },
  {
    code: 'TWK-17',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - UUD 1945 (Amandemen)',
    difficulty: 'Menengah',
    question_text:
      'Salah satu perubahan fundamental pasca-amandemen UUD NRI Tahun 1945 terhadap sistem ketatanegaraan Indonesia adalah...',
    options: mc(
      [
        ['A', 'MPR tetap menjadi lembaga tertinggi negara yang membawahi Presiden dan MA.'],
        ['B', 'Kedudukan seluruh lembaga tinggi negara menjadi sejajar dengan mekanisme checks and balances, serta masa jabatan Presiden dibatasi maksimal dua periode.'],
        ['C', 'Presiden dan Wakil Presiden dipilih langsung oleh MPR setiap lima tahun.'],
        ['D', 'Mahkamah Agung dihapuskan dan fungsinya dipindahkan seluruhnya ke DPR.'],
        ['E', 'Indonesia mengubah bentuk negara kesatuan menjadi negara serikat.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Pasca-amandemen (1999–2002), supremasi beralih dari MPR ke konstitusi (UUD 1945), lembaga negara bersifat sejajar dengan checks and balances, Presiden dipilih langsung oleh rakyat, dan dibatasi maksimal 2 periode (Pasal 7).',
  },
  {
    code: 'TWK-18',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - Pancasila Sila ke-4',
    difficulty: 'Mudah',
    question_text:
      'Dalam rapat penetapan standar operasional layanan digital instansi, mayoritas peserta rapat menyetujui opsi A, sedangkan Anda mengusulkan opsi B yang menurut Anda lebih modern. Pengamalan nilai Pancasila sila ke-4 yang paling tepat setelah keputusan resmi disepakati bersama adalah...',
    options: mc(
      [
        ['A', 'Tetap menjalankan opsi B secara diam-diam di unit kerja sendiri.'],
        ['B', 'Menerima dan melaksanakan keputusan hasil musyawarah dengan penuh tanggung jawab sembari mengevaluasinya secara objektif pada forum evaluasi berikutnya.'],
        ['C', 'Mengajak rekan lain menolak implementasi opsi A di media sosial internal.'],
        ['D', 'Keluar dari tim kerja karena usulan pribadi tidak disetujui.'],
        ['E', 'Menunda pelaksanaan keputusan sampai seluruh peserta setuju dengan opsi B.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) mengajarkan sikap dewasa dalam bermusyawarah: menghormati dan melaksanakan keputusan bersama dengan itikad baik.',
  },
  {
    code: 'TWK-19',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bela Negara - Cinta Tanah Air',
    difficulty: 'Menengah',
    question_text:
      'Pemerintah mendorong kebijakan Peningkatan Penggunaan Produk Dalam Negeri (P3DN) termasuk perangkat lunak dan layanan komputasi buatan anak bangsa selama memenuhi standar teknis dan keamanan. Partisipasi aktif ASN dalam kebijakan ini paling mencerminkan nilai dasar Bela Negara berupa...',
    options: mc(
      [
        ['A', 'Cinta tanah air dan rela berkorban untuk kemandirian ekonomi serta teknologi nasional.'],
        ['B', 'Sikap anti-asing yang menolak seluruh standar internasional.'],
        ['C', 'Pembatasan perdagangan bebas demi keuntungan kelompok tertentu.'],
        ['D', 'Kewajiban militer bagi penyedia perangkat lunak lokal.'],
        ['E', 'Pengurangan kualitas sistem demi menghemat anggaran.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Mendukung produk dan talenta teknologi dalam negeri yang berkualitas memperkuat kemandirian ekonomi dan ketahanan nasional, yang merupakan wujud nyata nilai Cinta Tanah Air dalam Bela Negara.',
  },
  {
    code: 'TWK-20',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Nasionalisme - Wawasan Nusantara',
    difficulty: 'Menengah',
    question_text:
      'Deklarasi Djuanda tanggal 13 Desember 1957 memiliki arti sangat penting bagi kedaulatan NKRI karena...',
    options: mc(
      [
        ['A', 'Menetapkan Jakarta sebagai ibu kota negara secara permanen.'],
        ['B', 'Menegaskan prinsip negara kepulauan (archipelagic state) bahwa laut di antara pulau-pulau Indonesia bukan pemisah, melainkan penghubung yang merupakan bagian utuh wilayah NKRI.'],
        ['C', 'Menjadi awal pembentukan sistem pemerintahan parlementer di Indonesia.'],
        ['D', 'Membagi wilayah Indonesia menjadi tiga zona waktu resmi.'],
        ['E', 'Mengakhiri perjuangan pembebasan Irian Barat secara militer.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Deklarasi Djuanda 1957 menyatukan perairan antar-pulau sebagai bagian kedaulatan NKRI (Wawasan Nusantara) yang kemudian diakui secara internasional melalui UNCLOS 1982.',
  },
  {
    code: 'TWK-21',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - Hierarki Peraturan Perundang-undangan',
    difficulty: 'Menengah',
    question_text:
      'Menurut UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan (beserta perubahannya), urutan hierarki peraturan dari yang tertinggi hingga lebih rendah yang benar adalah...',
    options: mc(
      [
        ['A', 'UUD 1945 → UU/Perppu → Tap MPR → Peraturan Pemerintah → Peraturan Presiden'],
        ['B', 'UUD 1945 → Tap MPR → UU/Perppu → Peraturan Pemerintah → Peraturan Presiden'],
        ['C', 'UUD 1945 → Peraturan Presiden → UU/Perppu → Peraturan Pemerintah → Perda'],
        ['D', 'Tap MPR → UUD 1945 → UU/Perppu → Peraturan Pemerintah → Peraturan Daerah'],
        ['E', 'UUD 1945 → Tap MPR → Peraturan Pemerintah → UU/Perppu → Peraturan Presiden'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Pasal 7 ayat (1) UU No. 12 Tahun 2011: (1) UUD NRI 1945, (2) Ketetapan MPR, (3) UU/Perppu, (4) Peraturan Pemerintah (PP), (5) Peraturan Presiden (Perpres), (6) Perda Provinsi, (7) Perda Kabupaten/Kota.',
  },
  {
    code: 'TWK-22',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia - Penulisan Gelar & Singkatan (EYD V)',
    difficulty: 'Menengah',
    question_text:
      'Penulisan nama beserta gelar akademik dan singkatan yang benar sesuai kaidah EYD V adalah...',
    options: mc(
      [
        ['A', 'Dr. Budi Santoso, S.Kom., M.T.I.'],
        ['B', 'Dr Budi Santoso S.Kom, M.T.I'],
        ['C', 'Dr. Budi Santoso, S.Kom, M.T.I.'],
        ['D', 'dr. Budi Santoso. S.Kom., M.T.I'],
        ['E', 'Dr, Budi Santoso, S.Kom., M.T.I'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Menurut EYD V, gelar di belakang nama dipisahkan tanda koma, setiap unsur singkatan gelar diakhiri titik, dan antar-gelar dipisahkan tanda koma: Dr. Budi Santoso, S.Kom., M.T.I.',
  },
  {
    code: 'TWK-23',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia - Konjungsi Antarkalimat',
    difficulty: 'Menengah',
    question_text:
      'Penggunaan konjungsi antarkalimat beserta tanda baca yang tepat terdapat pada kalimat...',
    options: mc(
      [
        ['A', 'Server cadangan telah disiapkan. Namun tim tetap memantau trafik setiap jam.'],
        ['B', 'Server cadangan telah disiapkan. Oleh karena itu, tim dapat menjaga layanan tetap stabil.'],
        ['C', 'Server cadangan telah disiapkan. Sedangkan, server utama sedang diperbarui.'],
        ['D', 'Server cadangan telah disiapkan. Sehingga gangguan tidak dirasakan pengguna.'],
        ['E', 'Server cadangan telah disiapkan, oleh karena itu tim tetap berjaga.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Konjungsi antarkalimat ("Oleh karena itu", "Namun", "Akan tetapi") diletakkan di awal kalimat dan wajib diikuti tanda koma. "Sedangkan" dan "sehingga" adalah konjungsi intrakalimat, bukan awal kalimat.',
  },
  {
    code: 'TWK-24',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia - Penalaran Paragraf',
    difficulty: 'Menengah',
    question_text:
      'Bacalah teks berikut: "Transformasi digital pemerintahan tidak cukup diukur dari banyaknya aplikasi yang dibuat. Ribuan aplikasi yang berjalan sendiri-sendiri justru membingungkan masyarakat dan memboroskan anggaran pemeliharaan. Integrasi layanan dalam satu portal terpadu jauh lebih berdampak bagi kemudahan warga." Pernyataan yang TIDAK sesuai dengan isi teks adalah...',
    options: mc(
      [
        ['A', 'Banyaknya aplikasi pemerintahan belum tentu menandakan keberhasilan transformasi digital.'],
        ['B', 'Aplikasi yang tidak terintegrasi berpotensi memboroskan anggaran pemeliharaan.'],
        ['C', 'Integrasi layanan dalam portal terpadu lebih memudahkan masyarakat.'],
        ['D', 'Keberhasilan transformasi digital ditentukan semata-mata oleh jumlah aplikasi yang diluncurkan tiap instansi.'],
        ['E', 'Keberadaan ribuan aplikasi terpisah dapat membingungkan warga.'],
      ],
      'D'
    ),
    correct_key: 'D',
    explanation:
      'Opsi D bertentangan langsung dengan kalimat pertama teks yang menegaskan bahwa transformasi digital tidak cukup diukur dari banyaknya aplikasi yang dibuat.',
  },
  {
    code: 'TWK-25',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Integritas - Kode Etik ASN (BerAKHLAK)',
    difficulty: 'Mudah',
    question_text:
      'Core Values ASN "BerAKHLAK" yang ditetapkan pemerintah terdiri dari tujuh nilai dasar, yaitu...',
    options: mc(
      [
        ['A', 'Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif.'],
        ['B', 'Berani, Aktif, Kreatif, Humanis, Lugas, Amanah, dan Konsisten.'],
        ['C', 'Berorientasi Hasil, Akurat, Kritis, Harmonis, Loyal, Amanah, dan Kooperatif.'],
        ['D', 'Berintegritas, Akuntabel, Kompetitif, Hemat, Loyal, Adaptif, dan Komunikatif.'],
        ['E', 'Berorientasi Pelayanan, Adil, Kompeten, Hebat, Lugas, Aktif, dan Kolaboratif.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Core Values ASN BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif (SE MenPAN-RB No. 20 Tahun 2021 & UU No. 20 Tahun 2023 tentang ASN).',
  },
  {
    code: 'TWK-26',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - Hak Asasi Manusia (UUD 1945)',
    difficulty: 'Menengah',
    question_text:
      'Pasal 28J ayat (2) UUD NRI Tahun 1945 menegaskan bahwa dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk kepada pembatasan yang ditetapkan dengan undang-undang. Prinsip ini bermakna bahwa...',
    options: mc(
      [
        ['A', 'Hak asasi manusia di Indonesia bersifat mutlak tanpa batas apa pun.'],
        ['B', 'Pelaksanaan HAM di Indonesia harus selaras dengan penghormatan atas hak orang lain, moral, nilai agama, keamanan, dan ketertiban umum.'],
        ['C', 'Negara boleh mencabut seluruh hak dasar warga negara tanpa dasar hukum.'],
        ['D', 'Kebebasan berpendapat dilarang sepenuhnya di ruang digital.'],
        ['E', 'Hanya warga negara tertentu yang memiliki hak konstitusional.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Pasal 28J ayat (2) UUD 1945 menempatkan pelaksanaan HAM secara seimbang dengan kewajiban menghormati hak orang lain serta pertimbangan moral, nilai agama, keamanan, dan ketertiban umum dalam masyarakat demokratis.',
  },
  {
    code: 'TWK-27',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Sejarah - Sidang BPUPKI & Perumusan Pancasila',
    difficulty: 'Mudah',
    question_text:
      'Tanggal 1 Juni diperingati sebagai Hari Lahir Pancasila karena pada 1 Juni 1945 dalam sidang pertama BPUPKI...',
    options: mc(
      [
        ['A', 'UUD 1945 resmi disahkan oleh PPKI bersama pemilihan Presiden dan Wakil Presiden.'],
        ['B', 'Ir. Soekarno menyampaikan pidato gagasan dasar negara dan secara eksplisit memperkenalkan istilah "Pancasila".'],
        ['C', 'Piagam Jakarta ditandatangani oleh Panitia Sembilan.'],
        ['D', 'Proklamasi Kemerdekaan Indonesia dibacakan di Jalan Pegangsaan Timur 56.'],
        ['E', 'Indonesia kembali ke bentuk Negara Kesatuan Republik Indonesia dari RIS.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Pada 1 Juni 1945, Ir. Soekarno berpidato di sidang pertama BPUPKI dan pertama kali mengemukakan istilah "Pancasila" sebagai nama dasar negara Indonesia merdeka.',
  },
  {
    code: 'TWK-28',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - Pancasila sebagai Ideologi Terbuka',
    difficulty: 'Menengah',
    question_text:
      'Sebagai ideologi terbuka, nilai-nilai Pancasila memiliki dimensi fleksibilitas (pengembangan), yang artinya...',
    options: mc(
      [
        ['A', 'Lima sila dasar Pancasila dapat diubah sewaktu-waktu sesuai tren politik global.'],
        ['B', 'Nilai-nilai dasar Pancasila tetap dan tidak berubah, namun penjabarannya dalam nilai instrumental dan praksis dapat berkembang menjawab tantangan zaman seperti transformasi digital dan AI.'],
        ['C', 'Pancasila boleh digabungkan dengan ideologi komunisme maupun radikalisme.'],
        ['D', 'Setiap daerah bebas membuat dasar ideologi sendiri di luar Pancasila.'],
        ['E', 'Pancasila hanya diterapkan pada sektor pendidikan formal saja.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Ideologi terbuka memiliki 3 tingkatan nilai: nilai dasar (tetap), nilai instrumental (peraturan/kebijakan yang dinamis), dan nilai praksis (penerapan nyata yang adaptif mengikuti perkembangan zaman tanpa meninggalkan nilai dasar).',
  },
  {
    code: 'TWK-29',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Integritas - Transparansi Data Publik',
    difficulty: 'Menengah',
    question_text:
      'Seorang pejabat daerah meminta pegawai statistik mengubah angka kemiskinan daerahnya agar terlihat menurun menjelang evaluasi kinerja tahunan. Penolakan pegawai tersebut merupakan cerminan nilai...',
    options: mc(
      [
        ['A', 'Ketidakpatuhan terhadap atasan langsung di daerah.'],
        ['B', 'Integritas, objektivitas, dan akuntabilitas dalam menjaga independensi data negara bagi kebijakan publik yang benar.'],
        ['C', 'Sikap kaku yang menghambat pencitraan positif pemerintah daerah.'],
        ['D', 'Pelanggaran asas rahasia jabatan.'],
        ['E', 'Kurangnya kemampuan diplomasi antarinstansi.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Independensi dan kejujuran data statistik adalah tulang punggung integritas ASN (khususnya BPS). Memanipulasi data merusak akuntabilitas dan menyebabkan kebijakan negara salah sasaran.',
  },
  {
    code: 'TWK-30',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bela Negara - Kesadaran Berbangsa & Bernegara',
    difficulty: 'Mudah',
    question_text:
      'Kepatuhan warga negara membayar pajak secara jujur dan tepat waktu merupakan contoh nyata bela negara karena...',
    options: mc(
      [
        ['A', 'Pajak hanya digunakan untuk membeli alat utama sistem senjata TNI.'],
        ['B', 'Pajak menjadi sumber utama pembiayaan pembangunan nasional, layanan publik, pendidikan, kesehatan, dan pertahanan negara.'],
        ['C', 'Membayar pajak membebaskan warga negara dari seluruh aturan hukum lainnya.'],
        ['D', 'Pajak hanya diwajibkan bagi ASN dan pegawai BUMN.'],
        ['E', 'Pajak digunakan untuk menggantikan fungsi devisa ekspor secara penuh.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Kepatuhan pajak menopang APBN yang membiayai seluruh fungsi pemerintahan, pembangunan infrastruktur, jaring pengaman sosial, dan ketahanan negara—wujud nyata kesadaran berbangsa dan bernegara.',
  },
  {
    code: 'TWK-31',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - Lembaga Pemeriksa Keuangan',
    difficulty: 'Mudah',
    question_text:
      'Berdasarkan Pasal 23E UUD NRI Tahun 1945, lembaga negara yang bebas dan mandiri untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara adalah...',
    options: mc(
      [
        ['A', 'Kementerian Keuangan'],
        ['B', 'Bank Indonesia'],
        ['C', 'Badan Pemeriksa Keuangan (BPK)'],
        ['D', 'Otoritas Jasa Keuangan (OJK)'],
        ['E', 'Komisi Pemberantasan Korupsi (KPK)'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Pasal 23E ayat (1) UUD 1945 menegaskan bahwa untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara diadakan satu Badan Pemeriksa Keuangan (BPK) yang bebas dan mandiri.',
  },
  {
    code: 'TWK-32',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia - Kata Serapan & Istilah IT',
    difficulty: 'Mudah',
    question_text:
      'Padanan istilah teknologi informasi dalam bahasa Indonesia yang baku menurut KBBI berikut ini yang seluruhnya tepat adalah...',
    options: mc(
      [
        ['A', 'download = unduh, upload = unggah, server = peladen, browser = peramban'],
        ['B', 'download = unggah, upload = unduh, server = peramban, browser = peladen'],
        ['C', 'download = salin, upload = kirim, server = gawai, browser = tautan'],
        ['D', 'download = unduh, upload = unggah, server = tetikus, browser = papan ketik'],
        ['E', 'download = muat turun, upload = muat naik, server = layar, browser = beranda'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Padanan baku KBBI: download = unduh, upload = unggah, server = peladen, browser = peramban (mouse = tetikus, link = tautan, gadget = gawai).',
  },
  {
    code: 'TWK-33',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bhinneka Tunggal Ika - Moderasi Beragama',
    difficulty: 'Menengah',
    question_text:
      'Di sebuah kantor instansi pusat yang pegawainya beragam agama, saat rapat koordinasi bertepatan dengan waktu ibadah atau hari besar keagamaan salah satu kelompok, tindakan pimpinan yang mencerminkan harmoni Bhinneka Tunggal Ika adalah...',
    options: mc(
      [
        ['A', 'Melarang seluruh kegiatan keagamaan dibahas atau diperhatikan dalam penjadwalan kantor.'],
        ['B', 'Mengatur jadwal rapat secara inklusif dengan memberi jeda waktu ibadah yang layak bagi seluruh pegawai tanpa membedakan mayoritas maupun minoritas.'],
        ['C', 'Hanya menyesuaikan jadwal dengan hari besar kelompok mayoritas saja.'],
        ['D', 'Membagi rapat menjadi beberapa sesi berdasarkan agama peserta.'],
        ['E', 'Menunda seluruh pekerjaan kantor setiap kali ada perayaan apa pun.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Sikap inklusif, adil, dan saling menghormati hak beribadah seluruh pegawai tanpa diskriminasi merupakan praktik nyata Sila ke-1, Bhinneka Tunggal Ika, dan nilai Harmonis BerAKHLAK.',
  },
  {
    code: 'TWK-34',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - Politik Luar Negeri Bebas Aktif',
    difficulty: 'Menengah',
    question_text:
      'Makna prinsip politik luar negeri Indonesia yang "bebas dan aktif" sesuai amanat Pembukaan UUD 1945 adalah...',
    options: mc(
      [
        ['A', 'Bebas ikut serta dalam pakta militer blok barat maupun timur secara bergantian.'],
        ['B', 'Tidak memihak kekuatan blok militer mana pun serta aktif berkontribusi mewujudkan perdamaian dunia, keadilan sosial, dan kerja sama internasional.'],
        ['C', 'Menutup diri dari seluruh perjanjian ekonomi internasional agar bebas dari pengaruh asing.'],
        ['D', 'Hanya menjalin hubungan diplomatik dengan negara-negara di Asia Tenggara.'],
        ['E', 'Menyerahkan arah kebijakan luar negeri kepada organisasi internasional sepenuhnya.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Bebas artinya Indonesia tidak terikat pakta militer/blok kekuasaan tertentu dan menentukan sikap sendiri; Aktif artinya turut serta secara konstruktif menjaga ketertiban dan perdamaian dunia (alinea ke-4 Pembukaan UUD 1945).',
  },
  {
    code: 'TWK-35',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia - Kalimat Tidak Baku / Pleonasme',
    difficulty: 'Menengah',
    question_text:
      'Kalimat berikut yang mengandung kesalahan pleonasme (pemborosan kata) adalah...',
    options: mc(
      [
        ['A', 'Tim infrastruktur memindahkan basis data lama ke server baru pada akhir pekan.'],
        ['B', 'Para peserta wajib membawa kartu ujian dan kartu identitas asli.'],
        ['C', 'Agar supaya proses verifikasi berjalan lancar, pelamar harus mengunggah berkas asli sejak awal.'],
        ['D', 'Aplikasi layanan publik tersebut dirancang agar mudah diakses oleh penyandang disabilitas.'],
        ['E', 'Kepala badan meresmikan pusat data terpadu di Jakarta Pusat.'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Frasa "Agar supaya" merupakan pleonasme karena "agar" dan "supaya" memiliki makna yang sama. Cukup gunakan salah satu saja ("Agar proses verifikasi...").',
  },

  // ===================== TIU TAMBAHAN (20 SOAL TERVERIFIKASI) =====================
  {
    code: 'TIU-16',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Deret Angka',
    difficulty: 'Mudah',
    question_text: 'Tentukan suku selanjutnya dari deret: 3, 5, 9, 17, 33, ...',
    options: mc(
      [
        ['A', '49'],
        ['B', '57'],
        ['C', '63'],
        ['D', '65'],
        ['E', '67'],
      ],
      'D'
    ),
    correct_key: 'D',
    explanation:
      'Selisih antar suku selalu dikali 2: +2, +4, +8, +16, berikutnya +32. Jadi 33 + 32 = 65.',
  },
  {
    code: 'TIU-17',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Deret Angka (Dua Larik)',
    difficulty: 'Menengah',
    question_text: 'Bilangan yang tepat melanjutkan deret 100, 95, 90, 96, 80, 97, 70, ... adalah...',
    options: mc(
      [
        ['A', '60'],
        ['B', '96'],
        ['C', '98'],
        ['D', '99'],
        ['E', '100'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Dua larik berselang-seling: Larik ganjil (-10): 100, 90, 80, 70. Larik genap (+1): 95, 96, 97, maka suku berikutnya adalah 98.',
  },
  {
    code: 'TIU-18',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Deret Huruf',
    difficulty: 'Menengah',
    question_text: 'Huruf yang tepat untuk melengkapi deret A, C, F, J, O, ... adalah...',
    options: mc(
      [
        ['A', 'S'],
        ['B', 'T'],
        ['C', 'U'],
        ['D', 'V'],
        ['E', 'W'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Konversi ke posisi alfabet: A(1), C(3), F(6), J(10), O(15). Pola penambahan: +2, +3, +4, +5, berikutnya +6 → 15 + 6 = 21, yaitu huruf U.',
  },
  {
    code: 'TIU-19',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Deret Fibonacci',
    difficulty: 'Mudah',
    question_text: 'Tentukan angka berikutnya pada pola: 2, 3, 5, 8, 13, 21, ...',
    options: mc(
      [
        ['A', '29'],
        ['B', '32'],
        ['C', '34'],
        ['D', '35'],
        ['E', '38'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Pola Fibonacci (jumlah dua suku sebelumnya): 2+3=5, 3+5=8, 5+8=13, 8+13=21, maka 13 + 21 = 34.',
  },
  {
    code: 'TIU-20',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Aritmetika Sosial (Persentase Untung)',
    difficulty: 'Mudah',
    question_text:
      'Sebuah perangkat router dibeli seharga Rp1.200.000 lalu dijual kembali dengan keuntungan 15%. Berapakah harga jual perangkat tersebut?',
    options: mc(
      [
        ['A', 'Rp1.320.000'],
        ['B', 'Rp1.350.000'],
        ['C', 'Rp1.380.000'],
        ['D', 'Rp1.400.000'],
        ['E', 'Rp1.420.000'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Untung 15% × Rp1.200.000 = Rp180.000. Harga jual = Rp1.200.000 + Rp180.000 = Rp1.380.000.',
  },
  {
    code: 'TIU-21',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Perbandingan Senilai (Rasio)',
    difficulty: 'Mudah',
    question_text:
      'Perbandingan usia Andi dan Budi adalah 3 : 5. Jika selisih usia mereka adalah 12 tahun, berapakah jumlah usia Andi dan Budi?',
    options: mc(
      [
        ['A', '36 tahun'],
        ['B', '42 tahun'],
        ['C', '48 tahun'],
        ['D', '54 tahun'],
        ['E', '60 tahun'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Selisih rasio = 5 - 3 = 2 bagian = 12 tahun → 1 bagian = 6 tahun. Jumlah rasio = 3 + 5 = 8 bagian → 8 × 6 = 48 tahun.',
  },
  {
    code: 'TIU-22',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Kecepatan & Waktu Menyusul',
    difficulty: 'Menengah',
    question_text:
      'Mobil A berangkat pukul 08.00 WIB dengan kecepatan 60 km/jam. Pukul 09.00 WIB, Mobil B menyusul dari titik dan jalur yang sama dengan kecepatan 80 km/jam. Pada pukul berapa Mobil B tepat menyusul Mobil A?',
    options: mc(
      [
        ['A', '11.00 WIB'],
        ['B', '11.30 WIB'],
        ['C', '12.00 WIB'],
        ['D', '12.30 WIB'],
        ['E', '13.00 WIB'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Saat B berangkat (09.00), A sudah menempuh jarak 1 jam × 60 km/jam = 60 km. Waktu menyusul = Selisih Jarak / Selisih Kecepatan = 60 / (80 - 60) = 3 jam. Jadi menyusul pukul 09.00 + 3 jam = 12.00 WIB.',
  },
  {
    code: 'TIU-23',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Pekerjaan Bersama',
    difficulty: 'Menengah',
    question_text:
      'Server A mampu memproses seluruh batch data sensus dalam 6 jam, sedangkan Server B mampu memproses batch yang sama dalam 3 jam. Jika kedua server dijalankan bersamaan, berapa lama seluruh batch selesai diproses?',
    options: mc(
      [
        ['A', '1,5 jam'],
        ['B', '2 jam'],
        ['C', '2,5 jam'],
        ['D', '3 jam'],
        ['E', '4,5 jam'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Kecepatan gabungan = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 pekerjaan per jam. Maka waktu selesai = 2 jam (atau rumus cepat: (6×3)/(6+3) = 18/9 = 2 jam).',
  },
  {
    code: 'TIU-24',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    difficulty: 'Mudah',
    question_text:
      'Diketahui P = 2/3 × 45 dan Q = 3/4 × 36. Hubungan antara P dan Q yang tepat adalah...',
    options: mc(
      [
        ['A', 'P > Q'],
        ['B', 'P < Q'],
        ['C', 'P = Q'],
        ['D', 'P = Q + 6'],
        ['E', 'Hubungan tidak dapat ditentukan'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'P = (2/3) × 45 = 30. Q = (3/4) × 36 = 27. Maka P > Q (selisihnya 3).',
  },
  {
    code: 'TIU-25',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Aljabar Cepat (Selisih Kuadrat)',
    difficulty: 'Mudah',
    question_text: 'Nilai dari 47² - 43² adalah...',
    options: mc(
      [
        ['A', '180'],
        ['B', '320'],
        ['C', '360'],
        ['D', '400'],
        ['E', '450'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Gunakan identitas a² - b² = (a - b)(a + b): (47 - 43)(47 + 43) = 4 × 90 = 360.',
  },
  {
    code: 'TIU-26',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Peluang Dasar',
    difficulty: 'Mudah',
    question_text:
      'Sebuah dadu bersisi enam dilempar satu kali secara acak. Peluang munculnya mata dadu bilangan prima adalah...',
    options: mc(
      [
        ['A', '1/6'],
        ['B', '1/3'],
        ['C', '1/2'],
        ['D', '2/3'],
        ['E', '5/6'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Ruang sampel = {1, 2, 3, 4, 5, 6} (6 kemungkinan). Bilangan prima = {2, 3, 5} (3 kemungkinan; ingat 1 bukan bilangan prima). Peluang = 3/6 = 1/2.',
  },
  {
    code: 'TIU-27',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Kombinatorika',
    difficulty: 'Menengah',
    question_text:
      'Dari 6 orang Pranata Komputer di sebuah divisi, akan dipilih 2 orang untuk menghadiri konferensi keamanan siber. Berapa banyak cara pemilihan pasangan peserta tersebut?',
    options: mc(
      [
        ['A', '12 cara'],
        ['B', '15 cara'],
        ['C', '18 cara'],
        ['D', '30 cara'],
        ['E', '36 cara'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Karena urutan tidak diperhatikan, gunakan kombinasi C(6, 2) = 6! / (2! × 4!) = (6 × 5) / 2 = 15 cara.',
  },
  {
    code: 'TIU-28',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Silogisme (Kontraposisi / Ekuivalensi)',
    difficulty: 'Menengah',
    question_text:
      'Pernyataan: "Jika proyek selesai tepat waktu, maka tim mendapat penghargaan." Pernyataan yang secara logika ekuivalen dengan kalimat tersebut adalah...',
    options: mc(
      [
        ['A', 'Jika tim mendapat penghargaan, maka proyek selesai tepat waktu.'],
        ['B', 'Jika proyek tidak selesai tepat waktu, maka tim tidak mendapat penghargaan.'],
        ['C', 'Jika tim tidak mendapat penghargaan, maka proyek tidak selesai tepat waktu.'],
        ['D', 'Proyek selesai tepat waktu dan tim tidak mendapat penghargaan.'],
        ['E', 'Tim selalu mendapat penghargaan meskipun proyek terlambat.'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Implikasi (p → q) selalu ekuivalen dengan kontraposisinya (~q → ~p): "Jika tim tidak mendapat penghargaan, maka proyek tidak selesai tepat waktu."',
  },
  {
    code: 'TIU-29',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Silogisme (Negasi Kuantor)',
    difficulty: 'Mudah',
    question_text:
      'Ingkaran (negasi) yang tepat dari pernyataan "Semua server produksi memiliki sistem backup otomatis" adalah...',
    options: mc(
      [
        ['A', 'Semua server produksi tidak memiliki sistem backup otomatis.'],
        ['B', 'Ada server produksi yang tidak memiliki sistem backup otomatis.'],
        ['C', 'Tidak ada server produksi yang memiliki sistem backup otomatis.'],
        ['D', 'Sebagian server cadangan memiliki sistem backup otomatis.'],
        ['E', 'Semua sistem backup otomatis berada di server produksi.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Negasi dari kuantor universal "Semua A adalah B" adalah kuantor eksistensial "Ada/Beberapa/Sebagian A yang bukan/tidak B".',
  },
  {
    code: 'TIU-30',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Silogisme Kategoris',
    difficulty: 'Mudah',
    question_text:
      'Premis 1: Semua ASN BPS menjunjung tinggi integritas data.\nPremis 2: Sebagian peserta diklat nasional adalah ASN BPS.\nKesimpulan yang sah adalah...',
    options: mc(
      [
        ['A', 'Semua peserta diklat nasional adalah ASN BPS.'],
        ['B', 'Sebagian peserta diklat nasional menjunjung tinggi integritas data.'],
        ['C', 'Semua peserta diklat nasional menjunjung tinggi integritas data.'],
        ['D', 'Tidak ada peserta diklat nasional yang menjunjung integritas data.'],
        ['E', 'Sebagian ASN BPS tidak menjunjung integritas data.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Premis universal + premis partikular menghasilkan kesimpulan partikular: sebagian peserta diklat nasional menjunjung tinggi integritas data.',
  },
  {
    code: 'TIU-31',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Penalaran Analitis (Penjadwalan)',
    difficulty: 'Menengah',
    question_text:
      'Lima modul pelatihan (M, N, O, P, Q) dijadwalkan berturut-turut dari Senin hingga Jumat (1 modul per hari). Modul O dilaksanakan pada hari Rabu. Modul P dilaksanakan tepat sehari setelah O. Modul Q dilaksanakan pada hari Senin. Jika M dilaksanakan lebih awal daripada N, maka modul yang dilaksanakan pada hari Selasa dan Jumat berturut-turut adalah...',
    options: mc(
      [
        ['A', 'N dan M'],
        ['B', 'M dan N'],
        ['C', 'M dan P'],
        ['D', 'P dan N'],
        ['E', 'Q dan N'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Senin = Q, Rabu = O, Kamis = P (tepat setelah O). Tersisa hari Selasa dan Jumat untuk M dan N. Karena M lebih awal daripada N, maka Selasa = M dan Jumat = N.',
  },
  {
    code: 'TIU-32',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Analogi Verbal',
    difficulty: 'Mudah',
    question_text: 'FIREWALL : SERANGAN SIBER = VAKSIN : ...',
    options: mc(
      [
        ['A', 'DOKTER'],
        ['B', 'INFEKSI PENYAKIT'],
        ['C', 'APOTEK'],
        ['D', 'JARUM SUNTIK'],
        ['E', 'RESEP OBAT'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Hubungan fungsi perlindungan: Firewall berfungsi melindungi sistem dari serangan siber, sebagaimana vaksin berfungsi melindungi tubuh dari infeksi penyakit.',
  },
  {
    code: 'TIU-33',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Analogi Verbal',
    difficulty: 'Mudah',
    question_text: 'PETA : KARTOGRAFI = DATA : ...',
    options: mc(
      [
        ['A', 'GEOLOGI'],
        ['B', 'STATISTIKA'],
        ['C', 'ASTRONOMI'],
        ['D', 'BOTANI'],
        ['E', 'ANTROPOLOGI'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Kartografi adalah ilmu yang mempelajari pembuatan peta, sebagaimana statistika adalah ilmu yang mempelajari pengumpulan, pengolahan, dan analisis data.',
  },
  {
    code: 'TIU-34',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Skala & Jarak',
    difficulty: 'Mudah',
    question_text:
      'Pada sebuah peta berskala 1 : 250.000, jarak antara dua kantor cabang adalah 4 cm. Berapakah jarak sebenarnya antara kedua kantor tersebut?',
    options: mc(
      [
        ['A', '1 km'],
        ['B', '4 km'],
        ['C', '10 km'],
        ['D', '25 km'],
        ['E', '100 km'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Jarak sebenarnya = 4 cm × 250.000 = 1.000.000 cm. Karena 1 km = 100.000 cm, maka 1.000.000 / 100.000 = 10 km.',
  },
  {
    code: 'TIU-35',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Persentase Kenaikan',
    difficulty: 'Mudah',
    question_text:
      'Jumlah pengguna aktif portal layanan data meningkat dari 800 pengguna per hari menjadi 1.000 pengguna per hari. Berapa persen kenaikan pengguna aktif tersebut?',
    options: mc(
      [
        ['A', '15%'],
        ['B', '20%'],
        ['C', '25%'],
        ['D', '30%'],
        ['E', '40%'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Kenaikan = 1.000 - 800 = 200. Persentase kenaikan = (200 / 800) × 100% = 25%. (Hati-hati: pembaginya adalah nilai awal 800, bukan 1.000).',
  },

  // ===================== TKP TAMBAHAN (20 SOAL BOBOT 1–5 ASLI) =====================
  {
    code: 'TKP-16',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    difficulty: 'Menengah',
    question_text:
      'Seorang warga lanjut usia datang ke kantor Anda untuk menanyakan data kependudukan, namun ternyata layanan tersebut berada di instansi lain yang letaknya tidak jauh. Sikap Anda yang paling tepat adalah...',
    options: tkp([
      ['A', 'Mengatakan singkat bahwa ia salah alamat dan langsung memanggil antrean berikutnya.', 1],
      ['B', 'Menjelaskan dengan ramah bahwa layanan tersebut berada di instansi lain, membantu menuliskan alamat serta persyaratannya secara singkat agar ia tidak bolak-balik, dan mengarahkannya dengan sopan.', 5],
      ['C', 'Menyuruhnya mencari sendiri alamat instansi yang benar di internet.', 2],
      ['D', 'Menjelaskan instansi yang dituju tanpa membantu memberi informasi arah atau syarat umumnya.', 4],
      ['E', 'Meminta satpam di depan pintu saja yang menjelaskan kepadanya.', 3],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Pelayanan publik yang berempati tetap membantu warga rentan/lansia memperoleh kejelasan informasi agar tidak kebingungan meski bukan kewenangan unit kita.',
  },
  {
    code: 'TKP-17',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    difficulty: 'Menengah',
    question_text:
      'Anda secara tidak sengaja melakukan kesalahan konfigurasi kecil yang menyebabkan laporan harian internal terlambat 20 menit. Belum ada seorang pun di ruangan yang menyadari penyebabnya adalah kesalahan Anda. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Diam saja karena keterlambatannya singkat dan tidak ada yang bertanya.', 1],
      ['B', 'Menyalahkan gangguan jaringan internet kantor agar reputasi Anda tetap aman.', 2],
      ['C', 'Segera memperbaiki konfigurasi, mengakui kesalahan secara jujur kepada atasan, serta menambahkan checklist verifikasi agar tidak terulang.', 5],
      ['D', 'Memperbaikinya diam-diam lalu baru mengaku jika suatu saat ada yang mengaudit log.', 3],
      ['E', 'Mengaku kepada rekan dekat saja tanpa melapor ke atasan.', 4],
    ]),
    correct_key: 'C',
    explanation:
      'Poin 5 (C): Profesionalisme dan akuntabilitas tinggi ditunjukkan dengan keberanian mengakui kesalahan, segera memperbaikinya, dan membangun langkah pencegahan sistematis.',
  },
  {
    code: 'TKP-18',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'TIK - Literasi Digital',
    difficulty: 'Menengah',
    question_text:
      'Anda menerima email yang mengaku dari "Admin Pusat Kepegawaian" meminta Anda segera mengklik tautan dan mengisi NIP serta password akun SSO dalam waktu 1 jam agar akun tidak diblokir. Alamat pengirim terlihat sedikit janggal. Tindakan Anda adalah...',
    options: tkp([
      ['A', 'Segera mengisi formulir tersebut agar akun kepegawaian tidak terblokir.', 1],
      ['B', 'Mengabaikan email tersebut dan menghapusnya tanpa memberi tahu siapa pun.', 3],
      ['C', 'Tidak mengklik tautan, memverifikasi domain pengirim, segera melaporkannya ke tim keamanan siber/CSIRT instansi, dan mengingatkan rekan kerja agar waspada terhadap phishing tersebut.', 5],
      ['D', 'Meneruskan email tersebut ke grup kantor sambil bertanya apakah ada yang sudah mengisinya.', 2],
      ['E', 'Menunggu hingga besok untuk menanyakan langsung ke bagian kepegawaian tanpa melapor ke tim IT.', 4],
    ]),
    correct_key: 'C',
    explanation:
      'Poin 5 (C): Tanggap keamanan siber yang ideal: tidak mengklik tautan phishing, melapor ke tim keamanan/CSIRT, dan mencegah rekan kerja lain menjadi korban.',
  },
  {
    code: 'TKP-19',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    difficulty: 'Menengah',
    question_text:
      'Seorang rekan baru dari unit lain tampak kewalahan menyesuaikan diri dengan alur kerja dan standar dokumentasi di proyek gabungan yang sedang kalian kerjakan. Tindakan Anda adalah...',
    options: tkp([
      ['A', 'Membiarkannya belajar sendiri karena setiap pegawai seharusnya sudah mandiri.', 1],
      ['B', 'Mengambil alih seluruh bagian pekerjaannya agar proyek tidak tertunda.', 3],
      ['C', 'Menyempatkan waktu berbagi contoh dokumentasi, menjelaskan alur kerja secara ringkas, dan membuka ruang diskusi bila ia menemui kendala.', 5],
      ['D', 'Melaporkannya ke ketua proyek agar diganti dengan pegawai yang lebih berpengalaman.', 2],
      ['E', 'Mengirimkan file panduan panjang melalui email tanpa menanyakan bagian mana yang ia bingungkan.', 4],
    ]),
    correct_key: 'C',
    explanation:
      'Poin 5 (C): Jejaring kerja dan nilai Harmonis menekankan pendampingan kolaboratif agar rekan baru cepat mandiri dan kinerja tim meningkat bersama.',
  },
  {
    code: 'TKP-20',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    difficulty: 'Menengah',
    question_text:
      'Saat dinas luar daerah untuk supervisi lapangan, tuan rumah menyajikan makanan khas daerah yang belum pernah Anda coba dan rasanya sangat asing bagi Anda. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Menolak secara terang-terangan di depan tuan rumah karena tidak sesuai selera Anda.', 1],
      ['B', 'Mencicipinya dengan sopan sebagai bentuk penghormatan terhadap keramahan tuan rumah (selama tidak melanggar pantangan agama/kesehatan) dan mengapresiasinya dengan ramah.', 5],
      ['C', 'Mengambil banyak lalu membuangnya diam-diam saat tidak dilihat.', 2],
      ['D', 'Meminta tuan rumah membelikan makanan cepat saji dari luar saja.', 3],
      ['E', 'Hanya meminum air putih sambil tersenyum tanpa menyentuh hidangan sama sekali.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Penghormatan terhadap budaya lokal dan keramahan tuan rumah ditunjukkan melalui apresiasi sopan tanpa melanggar prinsip pribadi/kesehatan.',
  },
  {
    code: 'TKP-21',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    difficulty: 'Menengah',
    question_text:
      'Salah satu akun media sosial yang diikuti banyak mahasiswa magang di instansi Anda mulai memposting konten yang membenarkan kekerasan atas nama kelompok tertentu dan menyebut sistem demokrasi Pancasila sebagai sistem yang harus dihancurkan. Respons Anda adalah...',
    options: tkp([
      ['A', 'Membiarkannya karena terjadi di luar jam kantor dan ranah media sosial pribadi.', 1],
      ['B', 'Berdebat panjang menggunakan kata-kata kasar di kolom komentar akun tersebut.', 2],
      ['C', 'Melaporkan akun tersebut melalui fitur pelaporan konten ekstrem/jalur resmi, serta mengedukasi mahasiswa magang secara tenang tentang literasi digital dan wawasan kebangsaan.', 5],
      ['D', 'Meng-unfollow akun tersebut tanpa melakukan langkah edukasi apa pun.', 3],
      ['E', 'Menyimpan tangkapan layarnya saja untuk berjaga-jaga tanpa melapor.', 4],
    ]),
    correct_key: 'C',
    explanation:
      'Poin 5 (C): Mengambil langkah konkret mencegah penyebaran paham ekstremisme lewat pelaporan resmi dan edukasi konstruktif kepada generasi muda.',
  },
  {
    code: 'TKP-22',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Profesionalisme - Manajemen Waktu',
    difficulty: 'Menengah',
    question_text:
      'Pada hari yang sama, Anda mendapat tiga tugas sekaligus: memperbaiki bug layanan publik yang sedang berjalan, menyusun laporan rutin bulanan (tenggat lusa), dan merapikan dokumentasi kode lama. Urutan prioritas paling profesional adalah...',
    options: tkp([
      ['A', 'Mengerjakan dokumentasi kode dulu karena paling ringan dan cepat selesai.', 2],
      ['B', 'Menangani perbaikan bug layanan publik terlebih dahulu (karena mendesak & berdampak luas), kemudian menyusun laporan rutin bulanan, lalu menjadwalkan perapian dokumentasi kode.', 5],
      ['C', 'Mengerjakan ketiganya bersamaan dengan berpindah-pindah setiap 15 menit.', 3],
      ['D', 'Menunda semuanya lalu meminta tambahan personel kepada atasan.', 1],
      ['E', 'Menyelesaikan laporan bulanan dulu karena dinilai langsung oleh pimpinan, baru memperbaiki bug layanan.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Menggunakan matriks urgensi-dampak (Eisenhower Matrix): insiden layanan publik berdampak langsung pada masyarakat adalah prioritas #1.',
  },
  {
    code: 'TKP-23',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'TIK - Adaptasi Teknologi Baru',
    difficulty: 'Mudah',
    question_text:
      'Instansi Anda mulai mengadopsi arsitektur kontainer (Docker/Kubernetes) untuk efisiensi server, padahal selama ini Anda terbiasa mengelola server secara manual tanpa kontainer. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Menolak perpindahan tersebut karena cara lama masih berjalan dengan baik.', 1],
      ['B', 'Antusias mempelajari teknologi tersebut melalui dokumentasi, pelatihan internal, serta praktik di lingkungan staging agar siap mendukung migrasi tim.', 5],
      ['C', 'Menunggu sampai seluruh rekan lain menguasainya dulu baru ikut belajar.', 3],
      ['D', 'Meminta dipindahkan ke bagian administrasi non-teknis agar tidak perlu belajar hal baru.', 2],
      ['E', 'Mengikuti pelatihan wajib saja tanpa mencoba mempraktikkannya lebih lanjut.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Menunjukkan nilai Adaptif dan Kompeten dengan proaktif belajar teknologi baru dan langsung mempraktikkannya di lingkungan uji (staging).',
  },
  {
    code: 'TKP-24',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Pelayanan Publik - Aksesibilitas',
    difficulty: 'Menengah',
    question_text:
      'Anda melihat portal informasi instansi belum ramah bagi pengguna penyandang disabilitas netra karena gambar grafik tidak memiliki teks alternatif (alt-text) dan kontras warna tombol terlalu rendah. Sebagai pengembang web instansi, tindakan Anda adalah...',
    options: tkp([
      ['A', 'Membiarkannya karena jumlah pengguna penyandang disabilitas dianggap tidak banyak.', 1],
      ['B', 'Mengusulkan dan menerapkan perbaikan standar aksesibilitas web (WCAG), seperti kontras warna jelas, alt-text, serta navigasi keyboard agar seluruh warga memperoleh akses setara.', 5],
      ['C', 'Menunggu sampai ada keluhan resmi masuk melalui kotak pengaduan baru memperbaikinya.', 3],
      ['D', 'Membuat halaman terpisah berisi teks mentah tanpa memperbarui portal utama.', 4],
      ['E', 'Menganggap hal tersebut bukan bagian dari tugas pengembang web.', 2],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Pelayanan publik yang inklusif dan berkualitas proaktif memastikan seluruh kelompok masyarakat, termasuk penyandang disabilitas, mendapat akses setara.',
  },
  {
    code: 'TKP-25',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Jejaring Kerja - Delegasi & Koordinasi',
    difficulty: 'Menengah',
    question_text:
      'Sebagai koordinator tim kecil, Anda menyadari salah satu anggota tim selalu menyelesaikan tugasnya melebihi tenggat sehingga menghambat tahapan kerja anggota lain. Langkah paling konstruktif yang Anda lakukan adalah...',
    options: tkp([
      ['A', 'Memarahinya di depan seluruh anggota tim agar menjadi pelajaran bagi yang lain.', 1],
      ['B', 'Mengajaknya berbicara empat mata secara objektif untuk menggali kendala yang dihadapi, menyepakati target harian yang terukur, serta memberikan dukungan teknis bila diperlukan.', 5],
      ['C', 'Diam-diam memindahkan semua tugasnya ke anggota tim yang lebih rajin tanpa membicarakannya.', 2],
      ['D', 'Menunggu proyek selesai baru menuliskan penilaian buruk pada laporan kinerjanya.', 3],
      ['E', 'Mengirim pesan singkat di grup agar semua orang bekerja lebih cepat tanpa menyebut kendalanya.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Pendekatan coaching empat mata yang objektif, mencari akar masalah, dan membuat kesepakatan target jelas menjaga martabat rekan sekaligus menyelesaikan hambatan tim.',
  },
  {
    code: 'TKP-26',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Sosial Budaya - Keberagaman Usia',
    difficulty: 'Mudah',
    question_text:
      'Dalam tim kerja lintas generasi, pegawai senior lebih menyukai rapat tatap muka terstruktur, sementara pegawai muda lebih nyaman berkoordinasi cepat melalui aplikasi chat. Sebagai jembatan di tim, sikap Anda adalah...',
    options: tkp([
      ['A', 'Memaksakan semua koordinasi pindah ke aplikasi chat agar lebih modern.', 2],
      ['B', 'Menggabungkan keduanya secara seimbang: koordinasi harian ringkas via chat, disertai pertemuan sinkronisasi singkat yang terstruktur dan notulensi jelas agar semua generasi nyaman.', 5],
      ['C', 'Membentuk dua grup terpisah antara pegawai muda dan senior.', 1],
      ['D', 'Mengikuti gaya senior saja meski proses harian menjadi lambat.', 4],
      ['E', 'Tidak ikut campur dan bekerja sendiri sesuai gaya masing-masing.', 3],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Mampu mengharmonisasikan gaya kerja lintas generasi secara inklusif tanpa meminggirkan salah satu pihak.',
  },
  {
    code: 'TKP-27',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme - Seleksi Informasi',
    difficulty: 'Mudah',
    question_text:
      'Anda menerima pesan berantai di grup keluarga besar berisi berita provokatif bahwa pemerintah akan menghapus hak kelompok tertentu, lengkap dengan ajakan menyebarkannya ke 10 grup lain. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Langsung meneruskannya agar keluarga lain cepat waspada.', 1],
      ['B', 'Memeriksa kebenaran informasi tersebut melalui kanal resmi pemerintah/cek fakta terlebih dahulu, lalu meluruskan dengan santun jika terbukti hoaks agar tidak memicu keresahan.', 5],
      ['C', 'Membiarkan saja pesan tersebut beredar meski Anda curiga itu hoaks.', 3],
      ['D', 'Langsung memarahi kerabat yang mengirim pesan tersebut di grup.', 2],
      ['E', 'Menghapus pesan di ponsel sendiri tanpa melakukan klarifikasi apa pun.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Prinsip "saring sebelum sharing" plus peran aktif ASN meluruskan disinformasi secara santun berbasis sumber resmi.',
  },
  {
    code: 'TKP-28',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Profesionalisme - Batas Kewenangan',
    difficulty: 'Menengah',
    question_text:
      'Seorang jurnalis menghubungi Anda secara pribadi untuk meminta data mentah survei nasional yang belum resmi dirilis oleh pimpinan instansi. Sikap Anda yang paling tepat adalah...',
    options: tkp([
      ['A', 'Memberikan ringkasan angkanya secara off-the-record demi keterbukaan informasi.', 1],
      ['B', 'Menolak memberikan data yang belum dirilis sesuai aturan kerahasiaan data, lalu mengarahkan jurnalis tersebut secara sopan kepada bagian humas/PPID resmi instansi serta jadwal rilis resminya.', 5],
      ['C', 'Langsung menutup telepon tanpa memberi penjelasan apa pun.', 2],
      ['D', 'Memberikan data tahun lalu saja tanpa menjelaskan prosedurnya.', 3],
      ['E', 'Menjanjikan akan mengirimkannya setelah pulang kantor apabila tidak ada yang tahu.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Menjaga kerahasiaan data pra-rilis (embargo data statistik) secara tegas namun tetap profesional dan komunikatif mengarahkan ke jalur PPID/humas resmi.',
  },
  {
    code: 'TKP-29',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'TIK - Dokumentasi & Keberlanjutan Sistem',
    difficulty: 'Menengah',
    question_text:
      'Anda berhasil membangun aplikasi internal penting sendirian dan bulan depan akan menjalani rotasi ke divisi lain. Agar sistem tetap berjalan lancar setelah Anda pindah, langkah terbaik adalah...',
    options: tkp([
      ['A', 'Menyimpan seluruh pengetahuan teknis di kepala sendiri agar tim lama tetap bergantung pada Anda.', 1],
      ['B', 'Menyusun dokumentasi arsitektur, panduan operasional, serta melakukan sesi transfer pengetahuan (handover) terstruktur kepada pengganti Anda sebelum tanggal rotasi.', 5],
      ['C', 'Hanya menyerahkan tautan repository kode sumber tanpa penjelasan lisan maupun panduan instalasi.', 3],
      ['D', 'Meminta rotasi dibatalkan karena hanya Anda yang menguasai aplikasi tersebut.', 2],
      ['E', 'Berjanji akan membantu lewat chat kapan pun mereka bingung setelah Anda pindah.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Profesionalisme IT dan keberlanjutan organisasi diwujudkan lewat dokumentasi rapi dan handover terstruktur sehingga sistem tidak bergantung pada satu individu.',
  },
  {
    code: 'TKP-30',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Pelayanan Publik - Penanganan Keluhan Online',
    difficulty: 'Menengah',
    question_text:
      'Sebuah unggahan viral di media sosial mengeluhkan formulir pengajuan layanan online instansi Anda yang sering gagal unggah dokumen. Meskipun itu bukan jam kerja penuh dan bukan Anda yang membuat modul tersebut, sikap Anda keesokan paginya di kantor adalah...',
    options: tkp([
      ['A', 'Tidak peduli karena modul unggah dokumen dikerjakan oleh sub-tim lain.', 1],
      ['B', 'Membahas keluhan tersebut bersama tim terkait untuk membantu mereproduksi bug, mencari solusi perbaikan cepat, dan memastikan humas dapat memberi pembaruan informatif kepada publik.', 5],
      ['C', 'Membalas komentar warganet dari akun pribadi bahwa kesalahan berasal dari koneksi internet mereka.', 2],
      ['D', 'Menunggu instruksi tertulis dari kepala dinas sebelum mengecek kendala teknisnya.', 4],
      ['E', 'Sekadar mengirim tangkapan layar unggahan viral itu ke grup tanpa ikut menawarkan bantuan.', 3],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Cepat tanggap terhadap keluhan publik, kolaboratif lintas sub-tim, dan fokus pada solusi perbaikan layanan.',
  },
  {
    code: 'TKP-31',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Jejaring Kerja - Apresiasi Tim',
    difficulty: 'Mudah',
    question_text:
      'Saat presentasi akhir proyek di hadapan pimpinan, pimpinan memuji Anda secara khusus atas keberhasilan sistem baru, padahal keberhasilan itu merupakan hasil kerja keras bersama empat anggota tim lainnya. Respons Anda adalah...',
    options: tkp([
      ['A', 'Menerima pujian tersebut sepenuhnya karena Anda yang paling banyak berbicara saat presentasi.', 1],
      ['B', 'Mengucapkan terima kasih lalu secara tulus menyampaikan bahwa keberhasilan tersebut adalah hasil kolaborasi seluruh anggota tim dan menyebutkan kontribusi masing-masing.', 5],
      ['C', 'Merendah secara berlebihan dengan mengatakan sistemnya sebenarnya masih banyak kekurangan.', 3],
      ['D', 'Diam saja sambil tersenyum tanpa menyebut rekan tim lainnya.', 2],
      ['E', 'Baru mengucapkan terima kasih kepada anggota tim setelah rapat selesai di luar ruangan.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Berbagi kredit keberhasilan secara adil membangun kepercayaan, semangat kolaborasi, dan iklim kerja yang sehat.',
  },
  {
    code: 'TKP-32',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Sosial Budaya - Penempatan Baru',
    difficulty: 'Menengah',
    question_text:
      'Anda ditempatkan di lingkungan kerja baru yang mayoritas pegawainya sudah lama bekerja bersama dan terlihat memiliki lingkaran pertemanan yang akrab. Agar cepat beradaptasi dengan sehat, sikap Anda adalah...',
    options: tkp([
      ['A', 'Tetap menjaga jarak sampai mereka yang lebih dulu mengajak Anda mengobrol.', 2],
      ['B', 'Bersikap ramah, proaktif menyapa dan mengenal budaya kerja setempat, menunjukkan kinerja yang baik, serta ikut berpartisipasi dalam kegiatan kebersamaan kantor.', 5],
      ['C', 'Langsung mengkritik kebiasaan lama mereka agar terlihat sebagai pegawai baru yang kritis.', 1],
      ['D', 'Hanya bergaul dengan sesama CPNS baru saja sepanjang waktu.', 3],
      ['E', 'Berusaha mencari perhatian atasan saja tanpa membangun relasi dengan rekan sejawat.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Adaptasi sosial budaya yang efektif memadukan sikap terbuka, ramah, menghormati lingkungan lama, dan kontribusi nyata.',
  },
  {
    code: 'TKP-33',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme - Sikap Inklusif',
    difficulty: 'Mudah',
    question_text:
      'Seorang rekan kerja menolak bekerja satu tim dengan pegawai lain hanya karena perbedaan latar belakang suku dan keyakinan. Sebagai sesama rekan kerja, sikap Anda adalah...',
    options: tkp([
      ['A', 'Mendukung keinginannya agar tidak terjadi pertengkaran di dalam tim.', 1],
      ['B', 'Mengingatkannya secara persuasif bahwa di lingkungan ASN penilaian dan kerja sama didasarkan pada profesionalisme serta kompetensi, bukan SARA, lalu mendorong kolaborasi yang sehat.', 5],
      ['C', 'Membiarkannya karena itu hak pribadi masing-masing orang dalam memilih teman.', 2],
      ['D', 'Menyebarkan sikap intolerannya ke seluruh pegawai kantor agar ia dijauhi.', 3],
      ['E', 'Meminta ketua tim memisahkan mereka tanpa memberi pemahaman apa pun.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Menolak diskriminasi SARA di lingkungan kerja secara konstruktif dan mengedepankan profesionalisme serta persatuan.',
  },
  {
    code: 'TKP-34',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Profesionalisme - Tekanan Tenggat',
    difficulty: 'Menengah',
    question_text:
      'Mendekati batas akhir pelaporan akhir tahun, beban kerja meningkat tajam dan sebagian rekan kerja mulai tampak kelelahan serta mudah tersulut emosi. Sikap Anda untuk menjaga kualitas kerja tim adalah...',
    options: tkp([
      ['A', 'Ikut mengeluh soal tingginya beban kerja agar terasa kompak dengan rekan lain.', 2],
      ['B', 'Tetap tenang, membagi pekerjaan dalam target-target kecil yang realistis, saling membantu saat ada yang kesulitan, dan menjaga komunikasi tetap positif.', 5],
      ['C', 'Fokus menyelesaikan bagian sendiri secepatnya lalu langsung pulang tanpa peduli progres tim.', 3],
      ['D', 'Mengurangi standar pengecekan kualitas agar pekerjaan cepat selesai.', 1],
      ['E', 'Menyarankan tim mengajukan penundaan tenggat tanpa mencoba menyusun pembagian tugas dulu.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Ketangguhan kerja di bawah tekanan ditunjukkan lewat ketenangan, pemecahan target terukur, empati, dan menjaga standar kualitas.',
  },
  {
    code: 'TKP-35',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'TIK - Pemanfaatan Data & AI secara Etis',
    difficulty: 'Menengah',
    question_text:
      'Anda ingin memanfaatkan alat AI generatif publik di internet untuk membantu meringkas dokumen laporan internal yang masih bersifat rahasia dan memuat data pribadi pegawai. Langkah yang paling tepat adalah...',
    options: tkp([
      ['A', 'Langsung menempelkan seluruh isi dokumen rahasia ke situs AI publik agar pekerjaan selesai dalam hitungan detik.', 1],
      ['B', 'Tidak memasukkan data rahasia maupun data pribadi ke layanan AI publik eksternal sesuai kebijakan keamanan data & UU PDP; menggunakan alat internal yang disetujui atau mengolahnya secara manual/anonim.', 5],
      ['C', 'Mengunggahnya menggunakan akun email pribadi agar tidak terlacak memakai akun kantor.', 2],
      ['D', 'Menghapus nama file saja sebelum mengunggah dokumen tersebut ke layanan AI publik.', 3],
      ['E', 'Menanyakan di grup chat apakah rekan lain pernah melakukan hal yang sama.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Pemanfaatan TIK modern wajib tetap patuh pada keamanan informasi, kerahasiaan data negara, dan UU Pelindungan Data Pribadi.',
  },
];
