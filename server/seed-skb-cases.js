function mc(opts, correctKey) {
  return opts.map(([key, text]) => ({
    key,
    text,
    score: key === correctKey ? 5 : 0,
  }));
}

export const SKB_CASE_STUDY_QUESTIONS = [
  // ===================== STUDI KASUS TERAPAN: RUMPUN TI & SIBER (2 SOAL SULIT) =====================
  {
    code: 'SKB-CASE-TI-01',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Studi Kasus Arsitektur & Isolasi Server',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: Sebuah unit kerja hanya memiliki 1 server fisik (RAM 32 GB, CPU 8 core) tanpa anggaran beli server baru tahun ini. Mereka harus menjalankan 1 aplikasi legacy yang hanya berjalan di OS lama dengan kernel berbeda, sekaligus 3 layanan API modern berbasis Linux terbaru secara terisolasi aman. Pilihan arsitektur paling tepat adalah...',
    options: mc(
      [
        ['A', 'Menjalankan hypervisor (VM) pada server fisik agar aplikasi legacy terisolasi penuh dengan Guest OS/kernel sendiri pada 1 VM, sementara 3 API modern dijalankan dalam kontainer di VM Linux modern terpisah.'],
        ['B', 'Menjalankan seluruh aplikasi termasuk OS legacy langsung di dalam Docker kontainer biasa pada satu kernel yang sama.'],
        ['C', 'Menginstal 4 sistem operasi secara dual-boot lalu me-restart server bergantian tiap jam.'],
        ['D', 'Menonaktifkan firewall dan SELinux agar aplikasi legacy bisa dipaksa berjalan di OS baru.'],
        ['E', 'Memindahkan aplikasi legacy ke laptop pribadi pegawai tanpa backup.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Kontainer berbagi kernel OS host sehingga tidak bisa menjalankan aplikasi yang membutuhkan kernel/OS legacy berbeda secara terisolasi penuh. Hypervisor (VM) memungkinkan isolasi Guest OS + kernel berbeda di 1 mesin fisik, lalu kontainer di atas VM modern memaksimalkan efisiensi 3 API.',
  },
  {
    code: 'SKB-CASE-TI-02',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Studi Kasus Integrasi Data Multi-Daerah SPBE',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: 500 kantor cabang daerah mengirimkan jutaan baris hasil survei setiap akhir bulan ke server pusat. Koneksi sebagian daerah tidak stabil dan format input kadang memiliki duplikasi. Sesuai prinsip SPBE & rekayasa data yang andal, desain alur integrasi paling tepat adalah...',
    options: mc(
      [
        ['A', 'Memberikan akses tulis langsung (direct INSERT) dari semua komputer cabang ke tabel produksi utama tanpa validasi.'],
        ['B', 'Menerapkan mekanisme API bertahap/asinkron (message queue / staging area) dengan validasi skema otomatis, idempotency key untuk cegah duplikasi saat retry, lalu ETL terjadwal ke database analitik pusat.'],
        ['C', 'Meminta seluruh 500 cabang mengirim file Excel lewat grup chat lalu disalin manual oleh admin pusat.'],
        ['D', 'Menghapus mekanisme autentikasi API agar pengiriman data dari daerah lambat tidak gagal.'],
        ['E', 'Mematikan seluruh aplikasi publik selama 5 hari setiap akhir bulan saat data cabang masuk.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Staging area + queue + idempotency key menangani jaringan tidak stabil (aman di-retry tanpa data ganda), menjaga performa tabel produksi, dan menegakkan standar kualitas data Satu Data/SPBE.',
  },

  // ===================== STUDI KASUS TERAPAN: HUKUM & KEBIJAKAN (2 SOAL SULIT) =====================
  {
    code: 'SKB-CASE-HKM-01',
    exam_type: 'SKB',
    category: 'HUKUM_PERADILAN',
    subtopic: 'Studi Kasus Sengketa KTUN & Upaya Administratif',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: Seorang warga merasa dirugikan oleh Surat Keputusan pencabutan izin usaha yang diterbitkan Kepala Dinas Daerah. Sebelum mengajukan gugatan ke Pengadilan Tata Usaha Negara (PTUN), berdasarkan UU No. 30 Tahun 2014 dan PERMA No. 6 Tahun 2018, langkah hukum yang wajib ditempuh terlebih dahulu adalah...',
    options: mc(
      [
        ['A', 'Langsung mengajukan Peninjauan Kembali (PK) ke Mahkamah Agung.'],
        ['B', 'Menempuh Upaya Administratif (Keberatan kepada pejabat yang menerbitkan keputusan dan/atau Banding Administratif kepada atasan pejabat) dalam tenggat waktu yang ditentukan sebelum menggugat ke PTUN.'],
        ['C', 'Mengajukan uji materiil terhadap Surat Keputusan tersebut ke Mahkamah Konstitusi.'],
        ['D', 'Melaporkan secara pidana ke Pengadilan Agama setempat.'],
        ['E', 'Mengabaikan keputusan tersebut tanpa mengajukan upaya hukum apa pun.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Sesuai UU 30/2014 & PERMA 6/2018, PTUN baru berwenang memeriksa gugatan sengketa TUN setelah penggugat menempuh seluruh Upaya Administratif (keberatan/banding administratif) yang tersedia.',
  },
  {
    code: 'SKB-CASE-HKM-02',
    exam_type: 'SKB',
    category: 'KEBIJAKAN_ADM',
    subtopic: 'Studi Kasus Evaluasi Kebijakan & PBJ',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: Sebuah kebijakan subsidi transportasi umum daerah sudah berjalan 1 tahun, namun serapan hanya 30% dan kelompok masyarakat berpenghasilan rendah yang menjadi sasaran justru jarang memakainya karena rute tidak melewati permukiman mereka. Rekomendasi berbasis bukti (evidence-based policy) paling tepat yang disusun Analis Kebijakan adalah...',
    options: mc(
      [
        ['A', 'Menambah anggaran subsidi 3 kali lipat pada rute yang sama tanpa mengevaluasi pola perjalanan warga.'],
        ['B', 'Melakukan pemetaan ulang rute (re-routing) berdasarkan data asal-tujuan (origin-destination) warga sasaran, memperbaiki akses feeder, dan mengomunikasikan skema tarif secara lebih masif.'],
        ['C', 'Menutup seluruh layanan transportasi umum karena dianggap tidak diminati.'],
        ['D', 'Mengalihkan seluruh dana subsidi untuk membeli mobil dinas pejabat.'],
        ['E', 'Mewajibkan seluruh warga membayar denda jika tidak naik bus.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Evaluasi kebijakan berbasis data mengidentifikasi akar masalah desain implementasi (ketidakcocokan rute dengan demografi sasaran), bukan sekadar menambah anggaran atau menutup program.',
  },

  // ===================== STUDI KASUS TERAPAN: KEUANGAN & STATISTIKA (2 SOAL SULIT) =====================
  {
    code: 'SKB-CASE-KEU-01',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Studi Kasus Audit Pengadaan & Pengendalian Intern',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: Saat melakukan audit pengadaan perangkat komputer, auditor menemukan bahwa PPK memecah satu paket pengadaan senilai Rp600 juta menjadi 4 paket pengadaan langsung masing-masing Rp150 juta kepada vendor yang masih berafiliasi pada tanggal berdekatan. Temuan ini mengindikasikan pelanggaran prinsip PBJ berupa...',
    options: mc(
      [
        ['A', 'Pemecahan paket pengadaan secara tidak sah untuk menghindari proses tender/e-purchasing terbuka dan membuka potensi persaingan tidak sehat/fraud.'],
        ['B', 'Efisiensi anggaran yang sangat dianjurkan oleh Perpres Pengadaan Barang/Jasa.'],
        ['C', 'Penerapan prinsip akuntansi berbasis akrual yang tepat.'],
        ['D', 'Kesalahan penulisan kode mata anggaran perjalanan dinas.'],
        ['E', 'Kepatuhan penuh terhadap asas transparansi pengadaan.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Perpres 16/2018 (beserta perubahannya) secara tegas melarang pemecahan paket (splitting) untuk menghindari batas nilai tender/seleksi. Ini merupakan red flag klasik dalam audit PBJ.',
  },
  {
    code: 'SKB-CASE-KEU-02',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Studi Kasus Analisis Data & Bias Sampel',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: Sebuah survei kepuasan layanan publik disebarkan hanya melalui tautan media sosial selama 2 hari dan menghasilkan skor kepuasan 92%, namun di lapangan banyak warga lansia dan warga perdesaan mengeluhkan sulitnya layanan. Kelemahan metodologis paling fatal pada survei tersebut adalah...',
    options: mc(
      [
        ['A', 'Coverage bias dan self-selection bias karena kerangka sampel hanya menjangkau pengguna aktif media sosial sehingga tidak representatif terhadap seluruh populasi penerima layanan.'],
        ['B', 'Skor kepuasan 92% terlalu tinggi untuk dihitung rata-ratanya.'],
        ['C', 'Survei dilakukan menggunakan komputer sehingga datanya tidak valid.'],
        ['D', 'Jumlah variabel independen kurang dari sepuluh.'],
        ['E', 'Penggunaan skala persentase dilarang dalam statistika deskriptif.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Survei online terbuka rentan undercoverage (warga tanpa akses internet/lansia terlewat) dan self-selection bias. Untuk inferensi populasi akurat diperlukan probability sampling yang mencakup seluruh strata.',
  },

  // ===================== STUDI KASUS TERAPAN: KESEHATAN (2 SOAL SULIT) =====================
  {
    code: 'SKB-CASE-KES-01',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'Studi Kasus KLB & Surveilans Epidemiologi',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: Dalam 48 jam, sebuah Puskesmas menerima 22 pasien dari dua dusun berdekatan dengan gejala diare cair akut dan muntah hebat setelah menghadiri acara hajatan desa yang sama. Langkah surveilans & penanggulangan awal paling tepat sesuai standar Kemenkes adalah...',
    options: mc(
      [
        ['A', 'Menunggu hingga jumlah pasien mencapai 100 orang baru melapor ke Dinas Kesehatan.'],
        ['B', 'Segera melakukan tatalaksana rehidrasi pasien, melapor cepat (1×24 jam via SKDR) sebagai dugaan KLB keracunan pangan/diare ke Dinkes, serta melakukan penyelidikan epidemiologi (PE) dan pengambilan sampel makanan/air.'],
        ['C', 'Memberikan antibiotik spektrum luas kepada seluruh penduduk kecamatan tanpa investigasi sumber.'],
        ['D', 'Menutup layanan Puskesmas sementara agar tenaga kesehatan tidak tertular.'],
        ['E', 'Hanya mencatat nama pasien di buku kunjungan rutin bulanan.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Lonjakan kasus mendadak dengan sumber paparan bersama (point-source outbreak) wajib ditangani cepat: selamatkan pasien (rehidrasi), pelaporan cepat KLB < 24 jam (SKDR), dan PE + sampel untuk memutus rantai penularan.',
  },
  {
    code: 'SKB-CASE-KES-02',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Studi Kasus Keselamatan Pasien (Medication Safety)',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: Seorang dokter memberikan instruksi perubahan dosis obat melalui telepon pada malam hari karena kondisi pasien memburuk. Agar tidak terjadi kesalahan pemberian dosis (medication error), prosedur komunikasi efektif yang wajib dilakukan perawat penerima instruksi adalah...',
    options: mc(
      [
        ['A', 'Langsung menyuntikkan obat berdasarkan ingatan saja lalu baru mencatatnya keesokan pagi.'],
        ['B', 'Menerapkan TBaK: Menulis lengkap instruksi di rekam medis, Membaca ulang (read-back) termasuk mengeja nama obat LASA dan angka dosis secara jelas, meminta Konfirmasi dokter, serta verifikasi tanda tangan dalam 1×24 jam.'],
        ['C', 'Meminta keluarga pasien yang berbicara langsung dengan dokter lalu menyampaikan dosisnya ke perawat.'],
        ['D', 'Mengubah dosis sendiri menjadi setengahnya agar lebih aman.'],
        ['E', 'Menunda seluruh penanganan sampai dokter datang langsung minggu depan.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'SKP 2 (Komunikasi Efektif) mewajibkan TBaK (Tulis, Baca ulang, Konfirmasi) pada setiap instruksi verbal/telepon untuk mencegah kesalahan dengar nama obat maupun angka dosis.',
  },

  // ===================== STUDI KASUS TERAPAN: PENDIDIKAN & DOSEN (2 SOAL SULIT) =====================
  {
    code: 'SKB-CASE-DIK-01',
    exam_type: 'SKB',
    category: 'PEDAGOGIK_PT',
    subtopic: 'Studi Kasus Evaluasi OBE & Perbaikan Pembelajaran',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: Setelah ujian tengah semester mata kuliah Pemrograman, 65% mahasiswa mendapat nilai tinggi pada soal hafalan sintaks tetapi gagal total pada soal studi kasus pemecahan masalah nyata (CPMK level C4–C5). Tindakan pedagogik paling tepat bagi dosen sesuai prinsip OBE adalah...',
    options: mc(
      [
        ['A', 'Menurunkan seluruh soal UAS menjadi soal hafalan definisi saja agar tingkat kelulusan 100%.'],
        ['B', 'Mengevaluasi keselarasan metode ajar dengan CPMK, meningkatkan porsi latihan studi kasus/live-coding terpandu (scaffolding) dan umpan balik formatif sebelum UAS, tanpa menurunkan standar capaian kompetensi.'],
        ['C', 'Meluluskan seluruh mahasiswa secara otomatis dengan menambah bonus 40 poin tanpa remedial.'],
        ['D', 'Menghapus sesi praktikum dan menggantinya dengan ceramah teori penuh.'],
        ['E', 'Menyalahkan mahasiswa karena dianggap tidak cukup menghafal buku teks.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Dalam OBE, jika capaian HOTS belum tercapai, dosen memperbaiki proses pembelajaran (constructive alignment, scaffolding, feedback formatif) — bukan menurunkan standar CPMK atau memanipulasi nilai.',
  },
  {
    code: 'SKB-CASE-DIK-02',
    exam_type: 'SKB',
    category: 'RISET_ETIKA',
    subtopic: 'Studi Kasus Integritas Akademik & Publikasi',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: Menjelang pengajuan kenaikan jabatan akademik, seorang peneliti menemukan bahwa sebagian data eksperimennya tidak signifikan (p > 0,05). Seorang rekan menyarankan menghapus 15 data observasi secara selektif tanpa dasar metodologis agar hasil menjadi signifikan (p < 0,05) dan cepat terbit. Sikap berintegritas ilmiah adalah...',
    options: mc(
      [
        ['A', 'Menyetujui penghapusan selektif tersebut asalkan tidak diceritakan di bagian metodologi.'],
        ['B', 'Menolak manipulasi data (falsifikasi/p-hacking), melaporkan seluruh data dan hasil apa adanya secara transparan disertai analisis keterbatasan studi serta saran perbaikan desain riset berikutnya.'],
        ['C', 'Menambahkan 20 data fiktif buatan sendiri agar distribusi terlihat normal.'],
        ['D', 'Mengganti angka p-value di tabel hasil secara manual sebelum dikirim ke jurnal.'],
        ['E', 'Menerbitkan hasil palsu di jurnal predator agar tidak dicek reviewer.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Menghapus data secara selektif demi mengejar p < 0,05 (cherry-picking / p-hacking) adalah bentuk Falsifikasi (pelanggaran berat FFP). Hasil tidak signifikan yang jujur tetap bernilai ilmiah tinggi jika dilaporkan transparan.',
  },

  // ===================== STUDI KASUS TERAPAN: TEKNIS LAPANGAN (2 SOAL SULIT) =====================
  {
    code: 'SKB-CASE-LAP-01',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Studi Kasus Patroli & Penindakan Illegal Logging',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: Saat patroli rutin di kawasan hutan lindung, tim Polisi Kehutanan memergoki dua unit truk sedang memuat kayu bulat tanpa dokumen SKSHH (Surat Keterangan Sahnya Hasil Hutan) yang sah, sementara jumlah pekerja di lokasi lebih banyak daripada personel patroli. Langkah taktis paling tepat sesuai SOP adalah...',
    options: mc(
      [
        ['A', 'Meninggalkan lokasi dan mengabaikan temuan tersebut agar tidak mengambil risiko apa pun.'],
        ['B', 'Mengamankan posisi keselamatan tim, mendokumentasikan bukti (koordinat GPS, foto/video jenis kayu & plat nomor), segera meminta bantuan back-up (Polhut/PPNS/Polri terdekat), lalu melakukan pengamanan pelaku dan barang bukti secara terkoordinasi sesuai prosedur hukum.'],
        ['C', 'Membakar seluruh tumpukan kayu di tempat agar tidak sempat dibawa keluar hutan.'],
        ['D', 'Meminta uang damai agar truk diizinkan keluar kawasan hutan malam itu juga.'],
        ['E', 'Melakukan tindakan kekerasan fisik langsung sendirian tanpa koordinasi maupun pencatatan bukti.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Penanganan tindak pidana kehutanan (UU 18/2013 P3H) mengutamakan keselamatan personel, preservasi alat bukti sah (GPS, dokumentasi, barang bukti kayu/alat angkut), dan koordinasi cepat dengan PPNS/Polri.',
  },
  {
    code: 'SKB-CASE-LAP-02',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Studi Kasus Pengawasan WNA & Penegakan Keimigrasian',
    difficulty: 'Sulit',
    question_text:
      'Studi Kasus: Dalam operasi pengawasan gabungan TIMPORA di kawasan wisata, ditemukan seorang WNA pemegang Visa Kunjungan Wisata (ITK) kedapatan bekerja secara aktif mengelola bisnis penyewaan vila dan menerima bayaran langsung dari tamu. Tindakan keimigrasian yang paling tepat sesuai UU No. 6 Tahun 2011 adalah...',
    options: mc(
      [
        ['A', 'Membiarkannya karena ia turut mendatangkan wisatawan asing ke daerah tersebut.'],
        ['B', 'Mengamankan dokumen perjalanannya dengan berita acara resmi, melakukan pemeriksaan/BAP penyalahgunaan izin tinggal (Pasal 122), serta memproses Tindakan Administratif Keimigrasian (pembatalan izin tinggal, pendetensian bila perlu, deportasi & penangkalan) atau pro justitia sesuai ketentuan.'],
        ['C', 'Menarik denda pribadi tanpa kuitansi resmi lalu mengizinkannya lanjut bekerja.'],
        ['D', 'Langsung menerbitkan paspor Indonesia agar status kerjanya menjadi legal.'],
        ['E', 'Menyuruhnya bersembunyi saat ada pemeriksaan dari instansi lain.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Pemegang Izin Tinggal Kunjungan (wisata) dilarang bekerja/menjalankan kegiatan di luar maksud pemberian izin tinggalnya (Pasal 122 huruf a UU 6/2011), sehingga dikenai pemeriksaan resmi dan TAK (deportasi/penangkalan) atau proses pro justitia.',
  },
];
