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

export const SKD_QUESTIONS = [
  // ===================== TWK (15 SOAL HOTS) =====================
  {
    code: 'TWK-01',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Integritas',
    difficulty: 'Menengah',
    question_text:
      'Seorang Pranata Komputer di instansi pusat mengetahui adanya celah pada sistem pengadaan yang membuat rekan satu divisinya dapat memanipulasi skor vendor. Rekan tersebut meminta Anda menunda pelaporan bug selama dua hari hingga pengumuman pemenang selesai. Sikap yang paling mencerminkan nilai integritas ASN adalah...',
    options: mc(
      [
        ['A', 'Menunda pelaporan demi menjaga keharmonisan tim lalu memperbaikinya diam-diam setelah tender selesai.'],
        ['B', 'Segera melaporkan celah dan indikasi penyimpangan tersebut kepada atasan serta tim keamanan informasi sesuai prosedur resmi.'],
        ['C', 'Meminta rekan tersebut membatalkan niatnya saja tanpa perlu membuat laporan tertulis ke atasan.'],
        ['D', 'Memperbaiki celah secara diam-diam tanpa mencatatnya dalam log insiden agar tidak memicu konflik internal.'],
        ['E', 'Mengajukan cuti sementara agar tidak ikut terlibat dalam proses pengumuman pemenang tender.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Integritas ASN menuntut kejujuran, keberanian menegakkan aturan, dan transparansi terhadap potensi konflik kepentingan atau kecurangan. Melaporkan celah serta indikasi penyimpangan melalui jalur resmi melindungi kepentingan negara dan akuntabilitas sistem.',
  },
  {
    code: 'TWK-02',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bela Negara',
    difficulty: 'Menengah',
    question_text:
      'Sebagai talenta digital ASN yang mengelola infrastruktur data pembangunan nasional, bentuk implementasi paling relevan dari nilai Bela Negara "Kemampuan Awal Bela Negara" di era siber adalah...',
    options: mc(
      [
        ['A', 'Mengikuti wajib militer setiap akhir pekan di kesatuan terdekat.'],
        ['B', 'Menolak penggunaan perangkat lunak open-source dari luar negeri secara total.'],
        ['C', 'Menerapkan standar keamanan informasi, melindungi data negara dari kebocoran, serta meningkatkan literasi keamanan siber di unit kerja.'],
        ['D', 'Membatasi akses publik terhadap seluruh data statistik agar tidak disalahgunakan pihak asing.'],
        ['E', 'Menghafalkan seluruh pasal dalam Undang-Undang Pertahanan Negara saat apel pagi.'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Bela Negara bagi ASN diwujudkan melalui pelaksanaan tugas profesi secara profesional. Bagi ASN bidang IT, menjaga ketahanan siber, keamanan data strategis negara, dan literasi keamanan digital adalah wujud nyata kemampuan awal bela negara non-fisik.',
  },
  {
    code: 'TWK-03',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - UUD 1945',
    difficulty: 'Menengah',
    question_text:
      'Menurut UUD NRI Tahun 1945 pasca-amandemen, lembaga negara yang berwenang menguji undang-undang terhadap Undang-Undang Dasar serta memutus perselisihan tentang hasil pemilihan umum adalah...',
    options: mc(
      [
        ['A', 'Mahkamah Agung (MA)'],
        ['B', 'Komisi Yudisial (KY)'],
        ['C', 'Mahkamah Konstitusi (MK)'],
        ['D', 'Majelis Permusyawaratan Rakyat (MPR)'],
        ['E', 'Dewan Perwakilan Rakyat (DPR)'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Berdasarkan Pasal 24C ayat (1) UUD NRI Tahun 1945, Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, pembubaran parpol, dan perselisihan hasil pemilu.',
  },
  {
    code: 'TWK-04',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - Pancasila',
    difficulty: 'Menengah',
    question_text:
      'Pemerintah membangun jaringan internet di wilayah 3T (Tertinggal, Terdepan, dan Terluar) agar masyarakat daerah terpencil memperoleh akses layanan pendidikan, kesehatan, dan data publik yang setara dengan kota besar. Kebijakan ini paling tepat mencerminkan pengamalan Pancasila sila ke...',
    options: mc(
      [
        ['A', 'Sila pertama, karena menjamin kebebasan beribadah melalui media digital.'],
        ['B', 'Sila kedua, karena berfokus pada hubungan diplomasi antarbangsa.'],
        ['C', 'Sila ketiga, semata-mata karena memperluas jangkauan sinyal radio nasional.'],
        ['D', 'Sila keempat, karena mengutamakan musyawarah desa dalam pembangunan menara.'],
        ['E', 'Sila kelima, karena mewujudkan pemerataan pembangunan dan keadilan sosial bagi seluruh rakyat Indonesia.'],
      ],
      'E'
    ),
    correct_key: 'E',
    explanation:
      'Pemerataan infrastruktur dan akses layanan publik bagi wilayah 3T agar tidak terjadi ketimpangan sosial-ekonomi antarwilayah merupakan wujud nyata Sila ke-5: Keadilan Sosial bagi Seluruh Rakyat Indonesia.',
  },
  {
    code: 'TWK-05',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    difficulty: 'Menengah',
    question_text:
      'Perbedaan mendasar antara semangat nasionalisme yang sehat dengan chauvinisme dalam konteks kehidupan berbangsa dan bernegara adalah...',
    options: mc(
      [
        ['A', 'Nasionalisme menolak seluruh bentuk kerja sama internasional, sedangkan chauvinisme menerimanya.'],
        ['B', 'Nasionalisme menumbuhkan cinta tanah air sekaligus menghargai kedaulatan bangsa lain, sedangkan chauvinisme menganggap bangsanya paling unggul dan merendahkan bangsa lain.'],
        ['C', 'Nasionalisme hanya berlaku saat perjuangan fisik, sedangkan chauvinisme berlaku pada era globalisasi.'],
        ['D', 'Nasionalisme mengutamakan kepentingan daerah asal, sedangkan chauvinisme mengutamakan kepentingan pusat.'],
        ['E', 'Tidak ada perbedaan berarti karena keduanya sama-sama memperjuangkan supremasi budaya nasional.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Nasionalisme Indonesia berlandaskan Pancasila (khususnya Sila ke-2 dan ke-3): mencintai tanah air tanpa bersikap merendahkan bangsa lain. Chauvinisme adalah cinta tanah air berlebihan yang bersifat sempit dan merendahkan bangsa lain.',
  },
  {
    code: 'TWK-06',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - Bhinneka Tunggal Ika',
    difficulty: 'Menengah',
    question_text:
      'Dalam sebuah rapat proyek pengembangan aplikasi layanan publik nasional, anggota tim berasal dari berbagai daerah dengan gaya komunikasi yang berbeda. Terjadi perdebatan tajam antara dua anggota tim hingga suasana memanas. Tindakan yang paling mencerminkan prinsip Bhinneka Tunggal Ika adalah...',
    options: mc(
      [
        ['A', 'Meminta anggota tim dari daerah minoritas mengalah demi cepatnya pengambilan keputusan.'],
        ['B', 'Membentuk sub-tim berdasarkan kesamaan asal daerah agar tidak terjadi perbedaan pendapat.'],
        ['C', 'Menengahi diskusi dengan memfokuskan kembali pada tujuan bersama dan menghargai setiap masukan secara objektif.'],
        ['D', 'Menutup rapat secara sepihak dan menentukan keputusan berdasarkan pendapat sendiri.'],
        ['E', 'Membiarkan perdebatan berlanjut agar kedua pihak belajar menyelesaikan konflik sendiri.'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Bhinneka Tunggal Ika menekankan persatuan dalam keberagaman melalui sikap inklusif, saling menghormati, dan berorientasi pada tujuan bersama tanpa diskriminasi latar belakang.',
  },
  {
    code: 'TWK-07',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia - Kalimat Efektif',
    difficulty: 'Menengah',
    question_text:
      'Manakah di antara kalimat berikut yang merupakan kalimat efektif dan sesuai kaidah EYD V?',
    options: mc(
      [
        ['A', 'Bagi seluruh peserta CPNS diharapkan hadir tepat waktu di lokasi ujian.'],
        ['B', 'Para hadirin sekalian dimohon untuk berdiri sejenak menyanyikan lagu Indonesia Raya.'],
        ['C', 'Meskipun server sempat mengalami gangguan, tetapi tim teknis berhasil memulihkannya dalam sepuluh menit.'],
        ['D', 'Tim teknis berhasil memulihkan gangguan server dalam sepuluh menit sehingga layanan publik kembali normal.'],
        ['E', 'Dalam rapat tersebut membahas mengenai strategi percepatan transformasi digital nasional.'],
      ],
      'D'
    ),
    correct_key: 'D',
    explanation:
      'Opsi A dan E kehilangan subjek akibat preposisi di awal kalimat ("Bagi...", "Dalam..."). Opsi B pleonasme ("Para hadirin sekalian"). Opsi C menggunakan konjungsi ganda ("Meskipun..., tetapi..."). Opsi D memiliki struktur S-P-O-K yang jelas dan hemat.',
  },
  {
    code: 'TWK-08',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia - Ejaan (EYD V)',
    difficulty: 'Mudah',
    question_text:
      'Penulisan kata baku dan imbuhan yang seluruhnya benar menurut KBBI dan EYD V terdapat pada kelompok kata...',
    options: mc(
      [
        ['A', 'analisa, sistem, mengkoordinir, aktifitas'],
        ['B', 'analisis, sistem, mengoordinasikan, aktivitas'],
        ['C', 'analisis, sistim, mengkoordinasikan, aktivitas'],
        ['D', 'analisa, sistem, mengoordinir, aktifitas'],
        ['E', 'analisis, sistem, mengkoordinir, aktivitas'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Bentuk baku dalam KBBI adalah: analisis (bukan analisa), sistem (bukan sistim), mengoordinasikan (awalan meng- + koordinasi meleburkan huruf k), dan aktivitas (bukan aktifitas).',
  },
  {
    code: 'TWK-09',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - NKRI & Otonomi Daerah',
    difficulty: 'Menengah',
    question_text:
      'Dalam penyelenggaraan pemerintahan daerah di Indonesia berdasarkan UU Pemerintahan Daerah, urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat meliputi...',
    options: mc(
      [
        ['A', 'Pendidikan dasar, kesehatan, dan pekerjaan umum.'],
        ['B', 'Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama.'],
        ['C', 'Pertanian, kehutanan, kelautan, dan pariwisata.'],
        ['D', 'Kependudukan, ketenagakerjaan, koperasi, dan UMKM.'],
        ['E', 'Perhubungan daerah, lingkungan hidup, dan statistik sektoral daerah.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Berdasarkan Pasal 10 ayat (1) UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, terdapat 6 urusan pemerintahan absolut yang mutlak menjadi kewenangan Pemerintah Pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama.',
  },
  {
    code: 'TWK-10',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Integritas - Gratifikasi',
    difficulty: 'Menengah',
    question_text:
      'Setelah membantu menyelesaikan integrasi API untuk mitra vendor perangkat lunak, vendor tersebut mengirimkan bingkisan gadget mahal ke rumah Anda sebagai "ucapan terima kasih". Sesuai aturan pengendalian gratifikasi ASN (UU Tipikor & KPK), langkah paling tepat adalah...',
    options: mc(
      [
        ['A', 'Menerimanya karena dikirim ke rumah di luar jam kerja sehingga tidak memengaruhi keputusan proyek.'],
        ['B', 'Menolak dengan santun; apabila terlanjur diterima karena dikirim lewat kurir, segera melaporkannya ke UPG/KPK maksimal 30 hari kerja.'],
        ['C', 'Membagikannya kepada staf lain di kantor agar tidak menikmati gratifikasi sendirian.'],
        ['D', 'Menyimpannya di lemari kantor tanpa melapor karena proyek sudah selesai diserahterimakan.'],
        ['E', 'Menjualnya lalu menyumbangkan hasilnya ke panti asuhan tanpa perlu pelaporan resmi.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Gratifikasi yang berhubungan dengan jabatan dan berlawanan dengan kewajiban wajib ditolak. Jika tidak dapat ditolak langsung (misal dikirim via kurir), ASN wajib melaporkan kepada KPK atau Unit Pengendali Gratifikasi (UPG) paling lambat 30 hari kerja sejak diterima.',
  },
  {
    code: 'TWK-11',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Sejarah & Nasionalisme',
    difficulty: 'Mudah',
    question_text:
      'Makna strategis Sumpah Pemuda 28 Oktober 1928 dalam perjalanan terbentuknya Negara Kesatuan Republik Indonesia adalah...',
    options: mc(
      [
        ['A', 'Menghapus seluruh budaya dan bahasa daerah demi penyeragaman budaya nasional.'],
        ['B', 'Menjadi titik konsolidasi perjuangan pemuda yang melampaui sekat kedaerahan menuju kesadaran satu tanah air, satu bangsa, dan bahasa persatuan Indonesia.'],
        ['C', 'Menandai dibentuknya pemerintahan darurat pertama di Yogyakarta.'],
        ['D', 'Menjadi dasar pembagian wilayah otonomi provinsi di Hindia Belanda.'],
        ['E', 'Mengakhiri seluruh bentuk pergerakan politik kooperatif terhadap pemerintah kolonial.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Sumpah Pemuda 1928 menyatukan organisasi pemuda yang sebelumnya bersifat kedaerahan (Jong Java, Jong Sumatranen Bond, Jong Celebes, dll.) dalam satu identitas kebangsaan Indonesia tanpa menghilangkan eksistensi budaya daerah.',
  },
  {
    code: 'TWK-12',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia - Ide Pokok',
    difficulty: 'Menengah',
    question_text:
      'Bacalah paragraf berikut: "Kualitas kebijakan publik sangat bergantung pada akurasi data yang digunakan pemerintah. Tanpa data yang mutakhir dan terstandar, program bantuan sosial maupun pembangunan infrastruktur berisiko tidak tepat sasaran. Oleh karena itu, integrasi data lintas instansi melalui Satu Data Indonesia menjadi fondasi krusial bagi pengambilan keputusan yang efektif." Ide pokok paragraf tersebut adalah...',
    options: mc(
      [
        ['A', 'Program bantuan sosial sering kali tidak tepat sasaran di daerah terpencil.'],
        ['B', 'Pembangunan infrastruktur memerlukan anggaran negara yang besar.'],
        ['C', 'Kualitas kebijakan publik sangat bergantung pada akurasi dan integrasi data.'],
        ['D', 'Satu Data Indonesia menggantikan seluruh fungsi statistik daerah.'],
        ['E', 'Pemerintah harus membatasi jumlah instansi pengumpul data.'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Kalimat pertama dan simpulan di kalimat terakhir saling menegaskan inti paragraf: kualitas kebijakan publik bergantung pada akurasi data dan integrasi data lintas instansi.',
  },
  {
    code: 'TWK-13',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - Netralitas ASN',
    difficulty: 'Menengah',
    question_text:
      'Menjelang Pilkada, seorang ASN membagikan unggahan kampanye salah satu pasangan calon di akun media sosial pribadinya sambil menuliskan dukungan terbuka. Pelanggaran prinsip utama yang terjadi dalam kasus tersebut berkaitan dengan...',
    options: mc(
      [
        ['A', 'Kebebasan berekspresi sebagai warga negara di luar jam kantor.'],
        ['B', 'Asas netralitas ASN yang melarang keberpihakan terhadap peserta pemilu/pilkada demi profesionalisme pelayanan publik.'],
        ['C', 'Pelanggaran hak cipta konten kampanye digital.'],
        ['D', 'Ketentuan jam kerja fleksibel ASN di instansi pusat.'],
        ['E', 'Kewajiban penggunaan bahasa Indonesia baku di media sosial.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Sesuai UU ASN (UU No. 20 Tahun 2023), ASN wajib menjaga netralitas dan bebas dari pengaruh serta intervensi semua golongan dan partai politik, termasuk tidak memberikan dukungan/like/share kampanye di media sosial.',
  },
  {
    code: 'TWK-14',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Bela Negara - Ancaman Non-Militer',
    difficulty: 'Menengah',
    question_text:
      'Penyebaran disinformasi (hoaks) yang memicu polarisasi SARA di media sosial menjelang agenda strategis nasional dikategorikan sebagai ancaman non-militer di bidang...',
    options: mc(
      [
        ['A', 'Pertahanan udara dan maritim'],
        ['B', 'Ideologi dan sosial budaya'],
        ['C', 'Moneter dan perdagangan internasional'],
        ['D', 'Keselamatan lalu lintas nasional'],
        ['E', 'Sumber daya alam dan geologi'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Disinformasi bermuatan SARA yang memecah belah persatuan bangsa merupakan ancaman non-militer berdimensi ideologi (melemahkan Pancasila) dan sosial budaya (merusak kohesi sosial dan Bhinneka Tunggal Ika).',
  },
  {
    code: 'TWK-15',
    exam_type: 'SKD',
    category: 'TWK',
    subtopic: 'Pilar Negara - Hak & Kewajiban Warga Negara',
    difficulty: 'Mudah',
    question_text:
      'Pasal 27 ayat (3) UUD NRI Tahun 1945 menegaskan bahwa "Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara." Makna "berhak dan wajib" dalam pasal tersebut adalah...',
    options: mc(
      [
        ['A', 'Warga negara bebas memilih ikut atau menolak bela negara sesuai profesi masing-masing.'],
        ['B', 'Bela negara hanya menjadi kewajiban TNI dan Polri, sedangkan warga sipil hanya memiliki hak dilindungi.'],
        ['C', 'Setiap warga negara memiliki kesempatan sekaligus tanggung jawab konstitusional untuk membela negara sesuai peran dan kemampuannya.'],
        ['D', 'Kewajiban bela negara hanya berlaku ketika negara berada dalam kondisi darurat perang.'],
        ['E', 'Hanya warga negara yang bekerja di instansi pemerintah yang wajib melakukan bela negara.'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Frasa "berhak dan wajib" berarti pembelaan negara merupakan kehormatan (hak) sekaligus tanggung jawab konstitusional (kewajiban) seluruh warga negara dalam kondisi damai maupun darurat sesuai profesi dan peran masing-masing.',
  },

  // ===================== TIU (15 SOAL) =====================
  {
    code: 'TIU-01',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Deret Angka',
    difficulty: 'Menengah',
    question_text: 'Tentukan bilangan selanjutnya pada deret berikut: 4, 7, 13, 25, 49, ...',
    options: mc(
      [
        ['A', '85'],
        ['B', '93'],
        ['C', '97'],
        ['D', '99'],
        ['E', '101'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Pola selisih antar suku selalu dikali 2: +3, +6, +12, +24, sehingga berikutnya +48. Maka 49 + 48 = 97. (Atau pola 2n - 1: 2×49 - 1 = 97).',
  },
  {
    code: 'TIU-02',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Deret Angka (Dua Larik)',
    difficulty: 'Menengah',
    question_text: 'Lanjutkan pola deret berikut: 2, 5, 6, 10, 18, 20, 54, ...',
    options: mc(
      [
        ['A', '30'],
        ['B', '36'],
        ['C', '40'],
        ['D', '60'],
        ['E', '162'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Terdapat 2 larik berselang-seling. Larik ganjil (×3): 2, 6, 18, 54. Larik genap (×2): 5, 10, 20, maka suku berikutnya adalah 20 × 2 = 40.',
  },
  {
    code: 'TIU-03',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Deret Angka Bertingkat',
    difficulty: 'Mudah',
    question_text: 'Angka yang tepat untuk melengkapi deret 5, 8, 14, 23, 35, ... adalah...',
    options: mc(
      [
        ['A', '47'],
        ['B', '49'],
        ['C', '50'],
        ['D', '52'],
        ['E', '55'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Selisih antar suku membentuk kelipatan 3: +3, +6, +9, +12, maka berikutnya +15. Jadi 35 + 15 = 50.',
  },
  {
    code: 'TIU-04',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Silogisme',
    difficulty: 'Menengah',
    question_text:
      'Premis 1: Semua Pranata Komputer yang lulus seleksi ditempatkan di unit pengelola data.\nPremis 2: Sebagian lulusan S-1 Informatika adalah Pranata Komputer yang lulus seleksi.\nKesimpulan yang paling tepat adalah...',
    options: mc(
      [
        ['A', 'Semua lulusan S-1 Informatika ditempatkan di unit pengelola data.'],
        ['B', 'Sebagian lulusan S-1 Informatika ditempatkan di unit pengelola data.'],
        ['C', 'Semua pegawai di unit pengelola data adalah lulusan S-1 Informatika.'],
        ['D', 'Tidak ada lulusan S-1 Informatika yang ditempatkan di unit pengelola data.'],
        ['E', 'Sebagian Pranata Komputer tidak berasal dari S-1 Informatika.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Aturan silogisme: Premis universal ("Semua A adalah B") + Premis partikular ("Sebagian C adalah A") menghasilkan kesimpulan partikular: "Sebagian C adalah B" (Sebagian lulusan S-1 Informatika ditempatkan di unit pengelola data).',
  },
  {
    code: 'TIU-05',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Silogisme (Modus Tollens)',
    difficulty: 'Menengah',
    question_text:
      'Jika server pusat mengalami overload, maka akses portal sensus menjadi lambat.\nHari ini akses portal sensus berjalan cepat (tidak lambat).\nKesimpulan yang sah secara logika adalah...',
    options: mc(
      [
        ['A', 'Server pusat sedang mengalami overload namun jaringan sangat kuat.'],
        ['B', 'Server pusat hari ini tidak mengalami overload.'],
        ['C', 'Jumlah pengunjung portal sensus hari ini nol.'],
        ['D', 'Akses portal sensus hanya lambat pada malam hari.'],
        ['E', 'Tidak dapat ditarik kesimpulan.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Menggunakan Modus Tollens: (p → q) dan (~q), maka kesimpulan sah adalah (~p). Karena akses tidak lambat (~q), maka server pusat tidak mengalami overload (~p).',
  },
  {
    code: 'TIU-06',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Perbandingan Berbalik Nilai',
    difficulty: 'Menengah',
    question_text:
      'Sebuah proyek migrasi basis data direncanakan selesai dalam 20 hari oleh 12 orang programmer. Setelah bekerja selama 5 hari, proyek terpaksa dihentikan selama 3 hari karena pemeliharaan infrastruktur. Agar proyek tetap selesai tepat waktu, berapa banyak tambahan programmer yang diperlukan?',
    options: mc(
      [
        ['A', '2 orang'],
        ['B', '3 orang'],
        ['C', '4 orang'],
        ['D', '5 orang'],
        ['E', '6 orang'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Sisa pekerjaan setelah 5 hari = 12 orang × (20 - 5) hari = 180 orang-hari. Sisa hari efektif setelah libur 3 hari = 20 - 5 - 3 = 12 hari. Pekerja dibutuhkan = 180 / 12 = 15 orang. Tambahan pekerja = 15 - 12 = 3 orang.',
  },
  {
    code: 'TIU-07',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Kecepatan & Waktu Berpapasan',
    difficulty: 'Mudah',
    question_text:
      'Jarak kota A dan kota B adalah 240 km. Pada pukul 07.00 WIB, Mobil 1 berangkat dari A menuju B dengan kecepatan rata-rata 50 km/jam. Pada waktu yang sama, Mobil 2 berangkat dari B menuju A dengan kecepatan rata-rata 70 km/jam melalui jalur yang sama. Pada pukul berapa kedua mobil berpapasan?',
    options: mc(
      [
        ['A', '08.30 WIB'],
        ['B', '09.00 WIB'],
        ['C', '09.15 WIB'],
        ['D', '09.30 WIB'],
        ['E', '10.00 WIB'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Waktu berpapasan (berangkat bersamaan) = Jarak / (v1 + v2) = 240 / (50 + 70) = 240 / 120 = 2 jam. Maka berpapasan pukul 07.00 + 2 jam = 09.00 WIB.',
  },
  {
    code: 'TIU-08',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Aritmetika Sosial (Diskon Bertingkat)',
    difficulty: 'Mudah',
    question_text:
      'Sebuah buku persiapan CAT CPNS dijual seharga Rp200.000. Toko memberikan diskon 20%, kemudian memberikan diskon tambahan 10% dari harga setelah diskon pertama bagi pembeli daring. Berapa harga akhir yang harus dibayar?',
    options: mc(
      [
        ['A', 'Rp140.000'],
        ['B', 'Rp144.000'],
        ['C', 'Rp148.000'],
        ['D', 'Rp150.000'],
        ['E', 'Rp160.000'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Setelah diskon 20%: Rp200.000 × 80% = Rp160.000. Setelah diskon tambahan 10%: Rp160.000 × 90% = Rp144.000. (Ingat: diskon 20% + 10% tidak sama dengan 30% langsung).',
  },
  {
    code: 'TIU-09',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    difficulty: 'Mudah',
    question_text:
      'Diketahui X adalah 35% dari 80, dan Y adalah 40% dari 70. Hubungan antara X dan Y yang benar adalah...',
    options: mc(
      [
        ['A', 'X > Y'],
        ['B', 'X < Y'],
        ['C', 'X = Y'],
        ['D', 'X = 2Y'],
        ['E', 'Hubungan X dan Y tidak dapat ditentukan'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'X = 0,35 × 80 = 28. Y = 0,40 × 70 = 28. Maka X = Y.',
  },
  {
    code: 'TIU-10',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Penalaran Analitis (Urutan)',
    difficulty: 'Menengah',
    question_text:
      'Lima peserta tryout SKD—Andi, Budi, Citra, Dedi, dan Eka—memperoleh skor berbeda. Skor Citra lebih tinggi daripada Andi, tetapi lebih rendah daripada Eka. Skor Budi lebih tinggi daripada Eka. Skor Dedi berada tepat di antara Andi dan Citra. Siapakah yang memperoleh skor tertinggi kedua?',
    options: mc(
      [
        ['A', 'Andi'],
        ['B', 'Budi'],
        ['C', 'Citra'],
        ['D', 'Dedi'],
        ['E', 'Eka'],
      ],
      'E'
    ),
    correct_key: 'E',
    explanation:
      'Urutan dari tertinggi ke terendah: Budi > Eka > Citra > Dedi > Andi. Maka peringkat tertinggi kedua adalah Eka.',
  },
  {
    code: 'TIU-11',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Analogi Verbal',
    difficulty: 'Mudah',
    question_text: 'KOMPILATOR : KODE SUMBER = ... : ...',
    options: mc(
      [
        ['A', 'PENERJEMAH : BAHASA ASING'],
        ['B', 'MONITOR : LISTRIK'],
        ['C', 'DOKTER : RUMAH SAKIT'],
        ['D', 'PENA : BUKU'],
        ['E', 'PETANI : CANGKUL'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Hubungan fungsi: Kompilator berfungsi menerjemahkan kode sumber (ke bahasa mesin), sebagaimana penerjemah berfungsi menerjemahkan bahasa asing.',
  },
  {
    code: 'TIU-12',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Analogi Verbal',
    difficulty: 'Mudah',
    question_text: 'SENSUS : POPULASI = AUDIT : ...',
    options: mc(
      [
        ['A', 'AKUNTAN'],
        ['B', 'LAPORAN KEUANGAN'],
        ['C', 'PAJAK'],
        ['D', 'KANTOR'],
        ['E', 'ANGGARAN'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Sensus adalah pemeriksaan/pendataan menyeluruh terhadap populasi, sedangkan audit adalah pemeriksaan sistematis terhadap laporan keuangan.',
  },
  {
    code: 'TIU-13',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Hitung Cepat Pecahan',
    difficulty: 'Menengah',
    question_text: 'Nilai dari (3/4 + 2/5) × 20 - 13 adalah...',
    options: mc(
      [
        ['A', '8'],
        ['B', '10'],
        ['C', '11'],
        ['D', '12'],
        ['E', '15'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Gunakan sifat distributif agar cepat: (3/4 × 20) + (2/5 × 20) - 13 = 15 + 8 - 13 = 10.',
  },
  {
    code: 'TIU-14',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Penalaran Analitis (Meja Bundar)',
    difficulty: 'Sulit',
    question_text:
      'Enam orang (P, Q, R, S, T, U) duduk mengelilingi meja bundar. P duduk tepat di seberang S. Q duduk di sebelah kanan P. T duduk tepat di antara S dan U, dengan U berada di sebelah kiri P. Siapakah yang duduk tepat di seberang Q?',
    options: mc(
      [
        ['A', 'R'],
        ['B', 'S'],
        ['C', 'T'],
        ['D', 'U'],
        ['E', 'P'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Susunan melingkar (searah/berlawanan jarum jam): P di posisi 12, S di posisi 6. Q di kanan P (posisi 10), U di kiri P (posisi 2). Karena T di antara S (6) dan U (2), maka T di posisi 4. Sisa R di posisi 8. Posisi seberang Q (10) adalah posisi 4, yaitu T.',
  },
  {
    code: 'TIU-15',
    exam_type: 'SKD',
    category: 'TIU',
    subtopic: 'Statistika Rata-Rata Gabungan',
    difficulty: 'Menengah',
    question_text:
      'Rata-rata nilai tryout 15 peserta kelompok A adalah 400, sedangkan rata-rata nilai 10 peserta kelompok B adalah 450. Berapakah rata-rata nilai gabungan seluruh peserta?',
    options: mc(
      [
        ['A', '415'],
        ['B', '420'],
        ['C', '425'],
        ['D', '430'],
        ['E', '435'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Total nilai A = 15 × 400 = 6.000. Total nilai B = 10 × 450 = 4.500. Rata-rata gabungan = (6.000 + 4.500) / (15 + 10) = 10.500 / 25 = 420.',
  },

  // ===================== TKP (15 SOAL — BOBOT 1–5 ASLI CAT BKN) =====================
  {
    code: 'TKP-01',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    difficulty: 'Menengah',
    question_text:
      'Saat Anda bertugas di meja layanan data publik BPS, seorang peneliti senior datang dengan nada kesal karena aplikasi unduh data mikro mengalami error sejak pagi sementara tenggat risetnya sore ini. Sikap Anda yang paling tepat adalah...',
    options: tkp([
      ['A', 'Menjelaskan dengan tenang bahwa gangguan server berada di luar kendali petugas loket dan memintanya kembali besok.', 2],
      ['B', 'Meminta maaf dengan ramah, mendengarkan kebutuhannya, segera berkoordinasi dengan tim teknis untuk cek estimasi pemulihan, serta menawarkan jalur layanan data alternatif sesuai SOP.', 5],
      ['C', 'Langsung meminta peneliti tersebut menurunkan nada bicaranya agar tidak mengganggu pengunjung lain.', 1],
      ['D', 'Mencatat keluhannya pada buku pengaduan dan berjanji mengirim email apabila sistem sudah normal kembali.', 4],
      ['E', 'Menyarankannya membuka panduan FAQ di website resmi sembari menunggu perbaikan selesai.', 3],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Pelayanan publik terbaik menggabungkan empati (meminta maaf & mendengarkan), respons cepat (koordinasi teknis), dan solusi konkret sesuai SOP tanpa menyalahkan pengguna.',
  },
  {
    code: 'TKP-02',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Teknologi Informasi & Komunikasi (TIK)',
    difficulty: 'Menengah',
    question_text:
      'Instansi Anda meluncurkan sistem pelaporan kinerja baru berbasis cloud yang menggantikan cara manual. Beberapa pegawai senior di ruangan Anda kesulitan mengoperasikannya dan memilih tetap memakai spreadsheet manual. Sebagai pegawai muda bidang IT, tindakan Anda adalah...',
    options: tkp([
      ['A', 'Membiarkan mereka memakai cara manual asalkan pekerjaan divisi tetap selesai tepat waktu.', 1],
      ['B', 'Melaporkan pegawai senior tersebut kepada kepala bagian agar diberikan teguran resmi.', 2],
      ['C', 'Membuat panduan ringkas bergambar yang mudah dipahami, lalu secara proaktif menawarkan pendampingan singkat agar mereka nyaman memakai sistem baru.', 5],
      ['D', 'Menawarkan bantuan hanya apabila mereka datang langsung bertanya kepada Anda.', 3],
      ['E', 'Menginputkan seluruh data milik mereka ke sistem baru setiap minggu agar target adopsi tercapai.', 4],
    ]),
    correct_key: 'C',
    explanation:
      'Poin 5 (C): Aspek TIK menilai adaptabilitas sekaligus kemampuan memberdayakan rekan kerja agar transformasi digital berkelanjutan (mengajari & menyediakan panduan, bukan sekadar mengerjakan untuk mereka).',
  },
  {
    code: 'TKP-03',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    difficulty: 'Menengah',
    question_text:
      'Anda ditugaskan dalam tim lintas kementerian untuk mengintegrasikan data statistik sektoral. Pada pertemuan perdana, perwakilan kementerian mitra tampak tertutup dan enggan berbagi struktur tabel datanya karena khawatir disalahgunakan. Langkah terbaik Anda adalah...',
    options: tkp([
      ['A', 'Melaporkan sikap tidak kooperatif mitra kepada atasan agar integrasi dihentikan sementara.', 1],
      ['B', 'Meminta secara tegas agar mereka mematuhi Perpres Satu Data Indonesia tanpa perlu banyak diskusi.', 2],
      ['C', 'Membangun komunikasi terbuka, menjelaskan tujuan bersama, mekanisme keamanan & kerahasiaan data sesuai regulasi, serta menyepakati tata cara berbagi data yang aman.', 5],
      ['D', 'Menggunakan data publik seadanya tanpa melibatkan struktur data internal mereka.', 3],
      ['E', 'Mengusulkan pertemuan lanjutan di lain hari agar masing-masing pihak menyiapkan surat resmi terlebih dahulu.', 4],
    ]),
    correct_key: 'C',
    explanation:
      'Poin 5 (C): Jejaring kerja menuntut kemampuan membangun kepercayaan (*trust*), komunikasi persuasif, dan solusi kolaboratif yang mengatasi kekhawatiran mitra secara profesional.',
  },
  {
    code: 'TKP-04',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    difficulty: 'Menengah',
    question_text:
      'Dua jam sebelum batas akhir rilis pembaruan aplikasi, Anda menemukan bug kritis yang baru muncul saat simulasi beban tinggi. Jika diperbaiki sekarang, rilis akan mundur 3 jam namun aman; jika dipaksakan rilis tepat waktu, berisiko crash saat diakses masyarakat. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Tetap merilis tepat waktu agar penilaian ketepatan jadwal tim tidak turun, lalu menyiapkan patch darurat jika nanti benar-benar crash.', 2],
      ['B', 'Segera melaporkan temuan bug beserta analisis risiko dan estimasi waktu perbaikan kepada pimpinan agar diambil keputusan penundaan terukur demi kualitas layanan.', 5],
      ['C', 'Memperbaiki bug diam-diam tanpa memberi tahu pimpinan meski jadwal rilis akhirnya terlewat.', 3],
      ['D', 'Menyalahkan tim QA yang tidak menemukan bug tersebut sejak awal pengujian.', 1],
      ['E', 'Menanyakan pendapat rekan sesama developer terlebih dahulu sebelum memutuskan apakah bug perlu dilaporkan.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Profesionalisme ASN mengutamakan kualitas dan keselamatan layanan publik, disertai transparansi, analisis risiko berbasis data, dan koordinasi cepat dengan pimpinan.',
  },
  {
    code: 'TKP-05',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    difficulty: 'Menengah',
    question_text:
      'Anda baru saja diterima menjadi CPNS dan mendapat penugasan kunjungan lapangan ke daerah yang adat istiadat dan gaya komunikasinya sangat berbeda dengan tempat asal Anda. Di sana, masyarakat cenderung mengutamakan obrolan santai terlebih dahulu sebelum masuk ke topik teknis. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Langsung menyampaikan tujuan survei secara to the point agar menghemat waktu kunjungan.', 2],
      ['B', 'Mempelajari adat setempat, menghormati kebiasaan komunikasi mereka dengan ramah, lalu mengarahkan obrolan secara luwes ke agenda kerja.', 5],
      ['C', 'Meminta petugas lokal saja yang berbicara sementara Anda hanya mencatat data di laptop.', 3],
      ['D', 'Menunjukkan rasa kurang nyaman agar warga mengerti jadwal Anda sangat padat.', 1],
      ['E', 'Mengikuti obrolan mereka sepanjang waktu meski jadwal pengumpulan data menjadi tertunda.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Kompetensi Sosial Budaya menguji kepekaan menghormati kearifan lokal sekaligus tetap efektif mencapai target pekerjaan.',
  },
  {
    code: 'TKP-06',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    difficulty: 'Menengah',
    question_text:
      'Di grup pesan instan internal kantor yang tidak resmi, seorang rekan kerja mulai sering membagikan artikel provokatif yang merendahkan ideologi Pancasila dan mengajak rekan lain menolak upacara bendera. Sikap Anda yang paling tepat adalah...',
    options: tkp([
      ['A', 'Langsung keluar dari grup tanpa berkata apa-apa agar tidak ikut terseret masalah.', 2],
      ['B', 'Membalas dengan komentar keras dan memaki rekan tersebut di depan seluruh anggota grup.', 1],
      ['C', 'Tetap tenang, mengingatkan secara santun di grup atau secara personal tentang komitmen ASN terhadap Pancasila, serta melaporkan ke atasan/pengawas internal bila konten ekstrem terus berlanjut.', 5],
      ['D', 'Mengabaikan pesan tersebut karena menganggapnya hanya luapan emosi sesaat.', 3],
      ['E', 'Mengajak beberapa rekan dekat untuk membicarakan sikap orang tersebut di belakangnya.', 4],
    ]),
    correct_key: 'C',
    explanation:
      'Poin 5 (C): Anti-radikalisme menuntut sikap tegas namun beradab: tidak pasif/pembiaran, mengingatkan secara konstruktif, dan berani melapor melalui jalur resmi apabila mengarah pada penyebaran paham anti-Pancasila.',
  },
  {
    code: 'TKP-07',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    difficulty: 'Menengah',
    question_text:
      'Atasan Anda secara mendadak menugaskan Anda menggantikan rekan yang sakit untuk mempresentasikan arsitektur sistem di hadapan pejabat eselon II besok pagi, padahal Anda belum pernah mempresentasikan materi itu sebelumnya. Reaksi Anda adalah...',
    options: tkp([
      ['A', 'Menolak secara halus karena bukan tanggung jawab utama Anda dan khawatir tampil kurang maksimal.', 1],
      ['B', 'Menerima tugas dengan penuh tanggung jawab, segera meminta bahan presentasi, berdiskusi singkat dengan tim terkait, dan mempelajarinya secara fokus agar siap besok pagi.', 5],
      ['C', 'Menerima tugas namun meminta jadwal presentasi diundur satu minggu ke depan.', 3],
      ['D', 'Menerima tugas dan membacakan slide apa adanya besok tanpa melakukan pendalaman.', 2],
      ['E', 'Menyetujui tugas dengan syarat ada rekan lain yang mendampingi menjawab seluruh pertanyaan teknis.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Menunjukkan kesigapan, tanggung jawab, proaktif mencari informasi, dan komitmen belajar cepat saat menghadapi penugasan mendadak.',
  },
  {
    code: 'TKP-08',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'TIK - Keamanan Data',
    difficulty: 'Menengah',
    question_text:
      'Rekan satu ruangan Anda meminta meminjam akun admin database milik Anda karena akunnya sedang terkunci, sementara ia perlu menarik laporan cepat untuk rapat pimpinan 15 menit lagi. Tindakan Anda adalah...',
    options: tkp([
      ['A', 'Memberikan password akun Anda sementara lalu langsung menggantinya setelah ia selesai.', 2],
      ['B', 'Menolak berbagi kredensial akun sesuai kebijakan keamanan informasi, namun langsung membantu menarikkan data laporan yang ia butuhkan secara legal atau membantunya menghubungi tim helpdesk untuk reset akun.', 5],
      ['C', 'Menolak dengan tegas dan menyuruhnya menjelaskan sendiri kepada pimpinan mengapa laporannya terlambat.', 3],
      ['D', 'Membiarkannya menggunakan komputer Anda yang sedang login lalu Anda pergi ke kantin.', 1],
      ['E', 'Meminta izin tertulis dulu dari atasan sebelum meminjamkan password akun Anda.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Kredensial akun bersifat personal dan tidak boleh dibagikan (*non-repudiation* & keamanan informasi). Namun sikap ASN tetap solutif dengan membantu menarik laporan atau mempercepat reset akun secara sah.',
  },
  {
    code: 'TKP-09',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    difficulty: 'Menengah',
    question_text:
      'Dalam proyek pengembangan dashboard nasional, terjadi perbedaan pendapat tajam antara tim Frontend dan tim Backend mengenai format API sehingga progres terhenti dua hari. Sebagai anggota tim, yang Anda lakukan adalah...',
    options: tkp([
      ['A', 'Membela tim yang sejalan dengan keahlian Anda agar argumen cepat menang.', 2],
      ['B', 'Diam saja menunggu pimpinan proyek memutuskan sendiri dari atas.', 1],
      ['C', 'Menginisiasi sesi diskusi singkat kedua tim dengan menyusun kontrak API berbasis kebutuhan pengguna dan standar teknis yang disepakati bersama.', 5],
      ['D', 'Meminta kedua tim bekerja terpisah dulu lalu digabungkan saat mendekati tenggat.', 3],
      ['E', 'Mengusulkan rapat evaluasi di akhir pekan agar tidak mengganggu jam kerja harian.', 4],
    ]),
    correct_key: 'C',
    explanation:
      'Poin 5 (C): Proaktif menjadi jembatan kolaborasi dengan pendekatan objektif berbasis standar teknis dan tujuan bersama.',
  },
  {
    code: 'TKP-10',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    difficulty: 'Mudah',
    question_text:
      'Saat jam istirahat siang baru dimulai 5 menit, datang seorang warga dari luar kota yang sangat membutuhkan konsultasi data statistik untuk keperluan skripsi dan harus segera pulang mengejar jadwal kereta. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Menunjuk papan jam istirahat dan memintanya menunggu hingga pukul 13.00 WIB.', 2],
      ['B', 'Melayani kebutuhannya terlebih dahulu dengan ramah selama masih memungkinkan dilakukan secara cepat, lalu melanjutkan waktu istirahat setelahnya.', 5],
      ['C', 'Memintanya mengirim pertanyaan lewat email resmi saja tanpa menjelaskan lebih lanjut.', 3],
      ['D', 'Mengabaikannya karena jam istirahat adalah hak penuh pegawai.', 1],
      ['E', 'Meminta petugas satpam menyampaikan bahwa loket sudah tutup sementara.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Orientasi pelayanan publik menempatkan kepedulian dan solusi cepat bagi masyarakat yang punya kondisi mendesak tanpa melanggar aturan.',
  },
  {
    code: 'TKP-11',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    difficulty: 'Menengah',
    question_text:
      'Anda melihat seorang peserta magang di kantor Anda menyebarkan tautan ajakan donasi dari organisasi yang tidak jelas legalitasnya dan menggunakan narasi kebencian terhadap kelompok agama tertentu. Langkah paling bijak yang Anda ambil adalah...',
    options: tkp([
      ['A', 'Menghapus tautan tersebut secara diam-diam tanpa memberi tahu siapa pun.', 3],
      ['B', 'Mengajak diskusi secara persuasif untuk mengklarifikasi, memberikan edukasi tentang bahaya konten intoleran/ilegal, serta berkoordinasi dengan pembimbing magang/atasan untuk tindak lanjut.', 5],
      ['C', 'Langsung mengusir peserta magang tersebut dari ruangan di depan seluruh pegawai.', 2],
      ['D', 'Tidak ikut menyumbang dan membiarkan rekan lain menilainya sendiri.', 1],
      ['E', 'Hanya mengingatkan agar tidak mengirim tautan serupa di jam kerja.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Menggabungkan pendekatan edukatif-persuasif dengan koordinasi struktural agar pencegahan paham intoleran/radikal berjalan efektif dan tetap humanis.',
  },
  {
    code: 'TKP-12',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'TIK - Inovasi Kerja',
    difficulty: 'Menengah',
    question_text:
      'Anda melihat proses rekapitulasi laporan bulanan di unit kerja masih dilakukan dengan menyalin data secara manual dari puluhan file Excel sehingga rawan human error dan memakan waktu tiga hari. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Tetap mengikuti cara lama karena sudah menjadi kebiasaan bertahun-tahun di unit tersebut.', 1],
      ['B', 'Membuat skrip otomatisasi untuk diri sendiri saja agar pekerjaan Anda selesai lebih cepat daripada rekan lain.', 3],
      ['C', 'Merancang prototipe otomatisasi rekapitulasi yang aman, mendiskusikannya dengan atasan, dan membagikannya agar seluruh tim bekerja lebih cepat dan akurat.', 5],
      ['D', 'Mengeluhkan lambatnya proses manual tersebut saat rapat tanpa membawa usulan solusi.', 2],
      ['E', 'Menyarankan kantor membeli perangkat lunak berbayar yang mahal tanpa mengkaji anggaran.', 4],
    ]),
    correct_key: 'C',
    explanation:
      'Poin 5 (C): Inovasi TIK terbaik bukan hanya membantu diri sendiri, tetapi terstruktur, dikonsultasikan dengan pimpinan, aman, dan meningkatkan kinerja seluruh tim.',
  },
  {
    code: 'TKP-13',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    difficulty: 'Mudah',
    question_text:
      'Di lingkungan kerja baru, beberapa rekan seruangan sering berbicara menggunakan bahasa daerah mereka saat berdiskusi santai sehingga Anda dan satu rekan lain dari luar daerah tidak memahami isi pembicaraan. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Menegur mereka dengan ketus karena tidak memakai bahasa Indonesia di kantor instansi pusat.', 1],
      ['B', 'Menarik diri dari pergaulan kantor dan hanya berbicara soal pekerjaan seperlunya.', 2],
      ['C', 'Menghargai budaya mereka dengan antusias belajar beberapa kosakata dasar, sekaligus mengajak berkomunikasi dengan bahasa Indonesia secara ramah saat diskusi bersama.', 5],
      ['D', 'Diam saja sambil berpura-pura mengerti agar tidak merusak suasana.', 3],
      ['E', 'Meminta atasan mengeluarkan larangan berbicara bahasa daerah di seluruh gedung kantor.', 4],
    ]),
    correct_key: 'C',
    explanation:
      'Poin 5 (C): Adaptif terhadap keberagaman budaya lokal namun tetap menjaga inklusivitas komunikasi bersama dengan cara yang santun.',
  },
  {
    code: 'TKP-14',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Profesionalisme - Kritik',
    difficulty: 'Menengah',
    question_text:
      'Hasil rancangan antarmuka aplikasi yang sudah Anda kerjakan lembur selama sepekan dikritik cukup tajam oleh pimpinan saat rapat karena dinilai terlalu rumit bagi pengguna awam. Reaksi Anda adalah...',
    options: tkp([
      ['A', 'Mempertahankan rancangan tersebut karena secara teknis sudah mengikuti tren desain terbaru.', 2],
      ['B', 'Merasa kecewa dan kehilangan motivasi untuk mengerjakan revisi berikutnya.', 1],
      ['C', 'Menerima masukan dengan lapang dada, mencatat poin perbaikan yang spesifik, dan segera menyederhanakan antarmuka agar lebih ramah bagi pengguna awam.', 5],
      ['D', 'Menyetujui di dalam rapat namun tetap mempertahankan sebagian besar desain lama saat implementasi.', 3],
      ['E', 'Meminta rekan lain mengambil alih bagian desain antarmuka karena merasa kurang cocok.', 4],
    ]),
    correct_key: 'C',
    explanation:
      'Poin 5 (C): Sikap profesional terhadap kritik adalah tidak defensif, terbuka pada evaluasi, fokus pada kemudahan pengguna, dan segera menindaklanjuti perbaikan.',
  },
  {
    code: 'TKP-15',
    exam_type: 'SKD',
    category: 'TKP',
    subtopic: 'Pelayanan Publik & Integritas',
    difficulty: 'Menengah',
    question_text:
      'Seorang kenalan lama menghubungi Anda dan meminta didahulukan dalam antrean verifikasi permohonan data khusus yang sedang diproses tim Anda, padahal masih banyak pemohon lain yang mendaftar lebih dulu. Sikap Anda adalah...',
    options: tkp([
      ['A', 'Membantu mendahulukannya diam-diam demi menjaga hubungan pertemanan.', 1],
      ['B', 'Menolak dengan santun, menjelaskan bahwa seluruh permohonan diproses adil sesuai urutan antrean dan SOP, serta membantu memastikan kelengkapan syaratnya agar tidak tertunda saat gilirannya tiba.', 5],
      ['C', 'Memblokir nomor teleponnya agar tidak merasa tidak enak hati.', 2],
      ['D', 'Menyerahkan keputusannya kepada rekan kerja lain supaya Anda tidak terlihat menolak.', 3],
      ['E', 'Menolaknya dengan singkat tanpa memberi informasi apa pun tentang alur verifikasi.', 4],
    ]),
    correct_key: 'B',
    explanation:
      'Poin 5 (B): Menegakkan asas keadilan/non-diskriminasi dalam pelayanan publik secara tegas namun tetap komunikatif dan membantu dalam koridor aturan (cek kelengkapan dokumen).',
  },
];
