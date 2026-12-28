function mc(opts, correctKey) {
  return opts.map(([key, text]) => ({
    key,
    text,
    score: key === correctKey ? 5 : 0,
  }));
}

export const SKB_KEUANGAN_QUESTIONS = [
  // ===================== KEUANGAN NEGARA, APBN & AUDIT (15 SOAL) =====================
  {
    code: 'SKB-KEU-01',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Keuangan Negara (UU No. 17/2003)',
    difficulty: 'Mudah',
    question_text:
      'Menurut UU No. 17 Tahun 2003 tentang Keuangan Negara, kekuasaan pengelolaan keuangan negara yang dikuasakan oleh Presiden kepada Menteri Keuangan berperan sebagai...',
    options: mc(
      [
        ['A', 'Chief Operational Officer (COO)'],
        ['B', 'Chief Financial Officer (CFO) Pemerintah RI (Pengelola Fiskal dan Wakil Pemerintah dalam kepemilikan kekayaan negara yang dipisahkan)'],
        ['C', 'Auditor Eksternal Independen pengganti BPK'],
        ['D', 'Pemegang tunggal fungsi moneter dan pencetakan uang rupiah'],
        ['E', 'Ketua Badan Anggaran DPR RI'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'UU 17/2003 memisahkan peran secara jelas: Menteri Keuangan sebagai CFO (pengelola fiskal & Bendahara Umum Negara), sedangkan Menteri/Pimpinan Lembaga teknis sebagai COO (Pengguna Anggaran/Barang).',
  },
  {
    code: 'SKB-KEU-02',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Standar Akuntansi Pemerintahan (PP 71/2010)',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan PP No. 71 Tahun 2010 tentang Standar Akuntansi Pemerintahan (SAP) berbasis akrual, laporan keuangan pemerintah yang menyajikan ikhtisar sumber, alokasi, dan pemakaian sumber daya keuangan yang dikelola (Pendapatan-LRA, Belanja, Transfer, Pembiayaan) adalah...',
    options: mc(
      [
        ['A', 'Laporan Realisasi Anggaran (LRA)'],
        ['B', 'Neraca'],
        ['C', 'Laporan Perubahan Ekuitas (LPE)'],
        ['D', 'Laporan Arus Kas (LAK)'],
        ['E', 'Catatan atas Laporan Keuangan (CaLK)'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'LRA menyajikan perbandingan antara anggaran dan realisasinya (berbasis kas), sedangkan Laporan Operasional (LO) dan Neraca disusun berbasis akrual. Total 7 komponen LKPP: LRA, LPSAL, Neraca, LO, LAK, LPE, dan CaLK.',
  },
  {
    code: 'SKB-KEU-03',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Jenis Opini Audit BPK',
    difficulty: 'Mudah',
    question_text:
      'Opini audit tertinggi yang diberikan oleh Badan Pemeriksa Keuangan (BPK) apabila laporan keuangan instansi disajikan secara wajar dalam semua hal yang material sesuai SAP, kecukupan pengungkapan, kepatuhan pada peraturan, dan efektivitas SPI adalah...',
    options: mc(
      [
        ['A', 'Wajar Dengan Pengecualian (WDP / Qualified Opinion)'],
        ['B', 'Wajar Tanpa Pengecualian (WTP / Unqualified Opinion)'],
        ['C', 'Tidak Wajar (TW / Adverse Opinion)'],
        ['D', 'Tidak Menyatakan Pendapat (TMP / Disclaimer of Opinion)'],
        ['E', 'Audit Dengan Tujuan Tertentu (ADTT)'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Empat jenis opini audit BPK: (1) WTP (tertinggi), (2) WDP, (3) Tidak Wajar (Adverse), dan (4) Tidak Menyatakan Pendapat (Disclaimer — mis. karena pembatasan lingkup audit ekstrem).',
  },
  {
    code: 'SKB-KEU-04',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'SPIP (PP No. 60/2008)',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan PP No. 60 Tahun 2008 tentang Sistem Pengendalian Intern Pemerintah (SPIP), lima unsur utama SPIP yang saling terkait adalah...',
    options: mc(
      [
        ['A', 'Lingkungan Pengendalian, Penilaian Risiko, Kegiatan Pengendalian, Informasi dan Komunikasi, serta Pemantauan Pengendalian Intern.'],
        ['B', 'Perencanaan, Penganggaran, Pencairan, Pelaporan, dan Pengarsipan.'],
        ['C', 'Audit Eksternal, Sanksi Pidana, Pemotongan Anggaran, Lelang, dan Hibah.'],
        ['D', 'Likuiditas, Solvabilitas, Rentabilitas, Efisiensi, dan Inflasi.'],
        ['E', 'Penerimaan Pajak, Bea Masuk, PNBP, Utang Negara, dan Subsidi.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'PP 60/2008 mengadaptasi kerangka COSO menjadi 5 unsur SPIP: Lingkungan Pengendalian, Penilaian Risiko, Kegiatan Pengendalian, Informasi & Komunikasi, dan Pemantauan.',
  },
  {
    code: 'SKB-KEU-05',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Peran BPK vs BPKP (Audit Eksternal vs Internal)',
    difficulty: 'Mudah',
    question_text:
      'Perbedaan kedudukan dan fungsi utama antara BPK dan BPKP dalam ekosistem pengawasan keuangan negara adalah...',
    options: mc(
      [
        ['A', 'BPK adalah auditor EKSTERNAL yang bebas dan mandiri di luar eksekutif (melapor ke DPR/DPD/DPRD), sedangkan BPKP adalah auditor INTERNAL pemerintah (APIP) yang berada di bawah dan bertanggung jawab langsung kepada Presiden.'],
        ['B', 'BPKP adalah auditor eksternal di bawah DPR, sedangkan BPK berada di bawah Menteri Keuangan.'],
        ['C', 'BPK hanya mengaudit pemerintah desa, sedangkan BPKP hanya mengaudit perusahaan swasta.'],
        ['D', 'Keduanya merupakan unit kerja di bawah Kementerian Keuangan.'],
        ['E', 'BPK tidak berwenang memeriksa APBN, hanya BPKP yang berwenang.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'BPK = Lembaga negara tinggi yang independen (external auditor). BPKP = Lembaga Pemerintah Nonkementerian (LPNK) di bawah Presiden sebagai pembina SPIP dan auditor intern pemerintah (internal auditor).',
  },
  {
    code: 'SKB-KEU-06',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Jenis Audit Sektor Publik (3E)',
    difficulty: 'Menengah',
    question_text:
      'Audit yang berfokus menilai aspek Ekonomi, Efisiensi, dan Efektivitas (3E) dari suatu program atau kegiatan instansi pemerintah disebut...',
    options: mc(
      [
        ['A', 'Audit Keuangan (Financial Audit)'],
        ['B', 'Audit Kinerja (Performance Audit)'],
        ['C', 'Audit Investigatif / Forensik'],
        ['D', 'Audit Kepatuhan Hukum'],
        ['E', 'Reviu Laporan Keuangan'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Audit Kinerja (Performance Audit / Value for Money Audit) mengevaluasi 3E: Ekonomi (hemat input), Efisiensi (rasio output/input), dan Efektivitas (ketercapaian tujuan/outcome program).',
  },
  {
    code: 'SKB-KEU-07',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Pengelolaan APBN & DIPA',
    difficulty: 'Mudah',
    question_text:
      'Dokumen pelaksanaan anggaran yang disusun oleh Pengguna Anggaran/Kuasa Pengguna Anggaran dan disahkan oleh Menteri Keuangan sebagai dasar pelaksanaan belanja satuan kerja pemerintah pusat adalah...',
    options: mc(
      [
        ['A', 'DIPA (Daftar Isian Pelaksanaan Anggaran)'],
        ['B', 'SP2D (Surat Perintah Pencairan Dana)'],
        ['C', 'SPT (Surat Pemberitahuan Tahunan)'],
        ['D', 'RKAKL Mentah tanpa pengesahan'],
        ['E', 'Faktur Pajak Masukan'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'DIPA adalah dokumen pelaksanaan anggaran resmi bagi satker pemerintah pusat (di Pemda disebut DPA). Tanpa DIPA yang disahkan, satker tidak boleh melakukan pengeluaran anggaran.',
  },
  {
    code: 'SKB-KEU-08',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Mekanisme Pembayaran APBN (LS vs UP)',
    difficulty: 'Menengah',
    question_text:
      'Dalam pelaksanaan pembayaran belanja APBN, perbedaan mendasar antara mekanisme LS (Pembayaran Langsung) dan UP (Uang Persediaan) adalah...',
    options: mc(
      [
        ['A', 'LS dibayarkan langsung oleh KPPN ke rekening penyedia barang/jasa atau penerima hak, sedangkan UP adalah uang muka kerja yang dikelola Bendahara Pengeluaran untuk membiayai operasional sehari-hari satker yang tidak dapat dilakukan via LS.'],
        ['B', 'UP hanya digunakan untuk proyek konstruksi bernilai di atas Rp10 miliar.'],
        ['C', 'LS selalu dibayarkan tunai langsung oleh bendahara tanpa melalui bank.'],
        ['D', 'UP tidak perlu dipertanggungjawabkan dengan bukti kuitansi.'],
        ['E', 'Keduanya hanya berlaku untuk pembayaran gaji pokok ASN.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Prinsip utama pelaksanaan APBN mengutamakan pembayaran Langsung (LS) langsung dari Kas Negara (KPPN) ke rekening pihak ketiga/penerima, sedangkan UP/TUP bersifat revolving untuk kebutuhan operasional rutin.',
  },
  {
    code: 'SKB-KEU-09',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Pengadaan Barang/Jasa Pemerintah (Perpres 16/2018)',
    difficulty: 'Menengah',
    question_text:
      'Dalam Pengadaan Barang/Jasa Pemerintah (Perpres No. 16 Tahun 2018 beserta perubahannya), pejabat yang diberi kewenangan oleh PA/KPA untuk menetapkan spesifikasi teknis/KAK, HPS, rancangan kontrak, serta mengendalikan pelaksanaan kontrak adalah...',
    options: mc(
      [
        ['A', 'PPK (Pejabat Pembuat Komitmen)'],
        ['B', 'Pokja Pemilihan'],
        ['C', 'Bendahara Penerimaan'],
        ['D', 'Auditor BPKP'],
        ['E', 'Pejabat Fungsional Arsiparis'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'PPK bertugas menyusun perencanaan pengadaan, spesifikasi/KAK, HPS, menandatangani & mengendalikan kontrak, serta serah terima pekerjaan. Pokja Pemilihan/Pejabat Pengadaan bertugas melaksanakan proses pemilihan penyedia.',
  },
  {
    code: 'SKB-KEU-10',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Perpajakan (Self-Assessment & PPN)',
    difficulty: 'Menengah',
    question_text:
      'Dalam mekanisme Pajak Pertambahan Nilai (PPN) di Indonesia, apabila dalam satu Masa Pajak jumlah Pajak Keluaran Pengusaha Kena Pajak (PKP) lebih besar daripada Pajak Masukan yang dapat dikreditkan, maka selisihnya merupakan...',
    options: mc(
      [
        ['A', 'PPN Kurang Bayar yang wajib disetor ke Kas Negara oleh PKP tersebut.'],
        ['B', 'PPN Lebih Bayar yang langsung dikembalikan tunai tanpa pemeriksaan.'],
        ['C', 'Pajak Bumi dan Bangunan terutang.'],
        ['D', 'Bea Masuk Impor yang ditangguhkan.'],
        ['E', 'Penghasilan Tidak Kena Pajak (PTKP).'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Mekanisme kredit pajak PPN: Pajak Keluaran (PPN yang dipungut saat menjual) dikurangi Pajak Masukan (PPN yang dibayar saat membeli). Jika PK > PM → Kurang Bayar (wajib setor); jika PM > PK → Lebih Bayar (kompensasi/restitusi).',
  },
  {
    code: 'SKB-KEU-11',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Kepabeanan & Cukai',
    difficulty: 'Mudah',
    question_text:
      'Ciri utama barang yang ditetapkan sebagai Barang Kena Cukai (BKC) menurut UU Cukai di Indonesia adalah barang yang...',
    options: mc(
      [
        ['A', 'Konsumsi atau peredarannya perlu dikendalikan/diawasi karena dapat menimbulkan dampak negatif bagi masyarakat atau lingkungan hidup (seperti hasil tembakau dan minuman mengandung etil alkohol).'],
        ['B', 'Merupakan kebutuhan pokok sehari-hari seperti beras, garam, dan air minum isi ulang.'],
        ['C', 'Diproduksi khusus untuk bantuan bencana alam.'],
        ['D', 'Berupa buku pelajaran sekolah dasar dan menengah.'],
        ['E', 'Hanya diperdagangkan secara gratis antarinstansi pemerintah.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'UU Cukai menetapkan 4 karakteristik BKC: konsumsinya perlu dikendalikan, peredarannya perlu diawasi, pemakaiannya berdampak negatif bagi masyarakat/lingkungan, atau perlu pembebanan pungutan demi keadilan dan keseimbangan.',
  },
  {
    code: 'SKB-KEU-12',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Kebijakan Fiskal vs Moneter',
    difficulty: 'Mudah',
    question_text:
      'Instrumen berikut yang merupakan instrumen kebijakan FISKAL (kewenangan Pemerintah/Kementerian Keuangan) untuk menstimulasi perekonomian saat lesu adalah...',
    options: mc(
      [
        ['A', 'Menurunkan suku bunga acuan BI-Rate dan rasio Giro Wajib Minimum (GWM).'],
        ['B', 'Meningkatkan belanja produktif APBN (infrastruktur/perlindungan sosial) dan memberikan insentif pengurangan pajak.'],
        ['C', 'Melakukan operasi pasar terbuka dengan membeli Surat Berharga Negara oleh Bank Sentral.'],
        ['D', 'Mencetak uang kartal baru secara langsung oleh Bank Indonesia.'],
        ['E', 'Mengubah kebijakan nilai tukar harian di pasar valuta asing oleh bank sentral.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Kebijakan Fiskal = pengelolaan belanja negara (G) dan penerimaan/pajak (T) melalui APBN oleh Pemerintah. Suku bunga acuan, GWM, dan Operasi Pasar Terbuka adalah instrumen Kebijakan Moneter oleh Bank Indonesia.',
  },
  {
    code: 'SKB-KEU-13',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Bukti Audit & Materialitas',
    difficulty: 'Menengah',
    question_text:
      'Dalam standar audit, dua karakteristik utama yang harus dipenuhi oleh bukti audit (audit evidence) agar auditor dapat menarik kesimpulan yang valid adalah...',
    options: mc(
      [
        ['A', 'Cukup (Sufficient — kuantitas) dan Tepat/Kompeten (Appropriate — relevansi & keandalan).'],
        ['B', 'Murah dan lisan semata tanpa dokumen pendukung.'],
        ['C', 'Panjang halamannya dan berasal dari opini pihak yang diaudit saja.'],
        ['D', 'Selalu berupa foto kegiatan tanpa pencocokan angka pembukuan.'],
        ['E', 'Dikumpulkan setelah laporan hasil audit selesai diterbitkan.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Standar audit (SPKN & ISA) mensyaratkan bukti audit yang cukup (sufficiency/jumlah memadai) dan tepat (appropriateness/relevan dan andal, mis. konfirmasi pihak ketiga independen lebih andal dari sekadar keterangan lisan).',
  },
  {
    code: 'SKB-KEU-14',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Defisit APBN & Batas Fiskal',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan Penjelasan UU No. 17 Tahun 2003 tentang Keuangan Negara, batas maksimal defisit APBN tahunan terhadap Produk Domestik Bruto (PDB) dalam kondisi normal ditetapkan sebesar...',
    options: mc(
      [
        ['A', '1% dari PDB'],
        ['B', '3% dari PDB'],
        ['C', '10% dari PDB'],
        ['D', '25% dari PDB'],
        ['E', '60% dari PDB'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Aturan disiplin fiskal (fiscal rule) UU 17/2003 menetapkan batas defisit anggaran maksimal 3% dari PDB per tahun, dan batas kumulatif rasio utang pemerintah maksimal 60% dari PDB.',
  },
  {
    code: 'SKB-KEU-15',
    exam_type: 'SKB',
    category: 'KEUANGAN_AUDIT',
    subtopic: 'Pemisahan Tugas (Segregation of Duties)',
    difficulty: 'Mudah',
    question_text:
      'Alasan utama mengapa dalam pengendalian intern keuangan, fungsi otorisasi transaksi, pencatatan akuntansi, dan penyimpanan kas/aset harus dipisahkan pada orang yang berbeda adalah...',
    options: mc(
      [
        ['A', 'Untuk mencegah dan mendeteksi kecurangan (fraud) maupun kesalahan pencatatan karena tidak ada satu orang pun yang dapat melakukan sekaligus menutupi penyimpangan sendirian.'],
        ['B', 'Untuk memperlambat proses pembayaran kepada vendor.'],
        ['C', 'Agar biaya gaji pegawai keuangan meningkat tiga kali lipat.'],
        ['D', 'Karena perangkat lunak akuntansi hanya bisa dipakai satu orang per komputer.'],
        ['E', 'Untuk menghilangkan kewajiban audit tahunan.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Segregation of Duties (pemisahan fungsi otorisasi, pencatatan, dan kustodian) adalah pilar utama pengendalian intern untuk meminimalkan risiko kecurangan dan human error.',
  },

  // ===================== STATISTIKA & ANALISIS DATA (15 SOAL) =====================
  {
    code: 'SKB-STA-01',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Ukuran Pemusatan & Outlier',
    difficulty: 'Mudah',
    question_text:
      'Diketahui data pendapatan (dalam juta rupiah) dari 5 responden: 6, 8, 10, 12, dan 24. Nilai rata-rata (mean) dan median dari data tersebut berturut-turut adalah...',
    options: mc(
      [
        ['A', 'Mean = 10 dan Median = 12'],
        ['B', 'Mean = 12 dan Median = 10'],
        ['C', 'Mean = 12 dan Median = 12'],
        ['D', 'Mean = 11 dan Median = 10'],
        ['E', 'Mean = 14 dan Median = 10'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Mean = (6 + 8 + 10 + 12 + 24) / 5 = 60 / 5 = 12. Median (nilai tengah data terurut ke-3 dari 5 data) = 10. Perhatikan bahwa nilai ekstrem (24) menarik mean ke atas, sehingga median lebih tahan terhadap outlier.',
  },
  {
    code: 'SKB-STA-02',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Skala Pengukuran Data',
    difficulty: 'Mudah',
    question_text:
      'Variabel "Tingkat Pendidikan (SD, SMP, SMA, S1)" dan variabel "Suhu dalam derajat Celcius" berturut-turut termasuk skala pengukuran...',
    options: mc(
      [
        ['A', 'Nominal dan Rasio'],
        ['B', 'Ordinal dan Interval'],
        ['C', 'Interval dan Rasio'],
        ['D', 'Ordinal dan Nominal'],
        ['E', 'Rasio dan Ordinal'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Tingkat pendidikan memiliki urutan/jenjang jelas tanpa jarak numerik pasti → Ordinal. Suhu Celcius memiliki jarak seragam tetapi nilai 0°C bukan nol mutlak → Interval. (Berat/tinggi/pendapatan punya nol mutlak → Rasio).',
  },
  {
    code: 'SKB-STA-03',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Uji Hipotesis & p-value',
    difficulty: 'Menengah',
    question_text:
      'Dalam suatu uji hipotesis dua arah dengan taraf signifikansi α = 0,05, diperoleh hasil p-value = 0,02. Keputusan statistik yang tepat adalah...',
    options: mc(
      [
        ['A', 'Gagal menolak H₀ karena p-value lebih kecil dari α.'],
        ['B', 'Menolak H₀ karena p-value (0,02) < α (0,05), artinya terdapat bukti statistik yang signifikan pada taraf nyata 5%.'],
        ['C', 'Menerima H₀ secara mutlak karena p-value positif.'],
        ['D', 'Mengganti α menjadi 0,01 setelah melihat hasil agar H₀ tidak ditolak.'],
        ['E', 'Uji hipotesis tidak valid karena p-value kurang dari 1.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Aturan keputusan uji hipotesis: jika p-value ≤ α, maka Tolak H₀. Jika p-value > α, maka Gagal Menolak H₀. Mengubah α setelah melihat p-value (p-hacking) melanggar etika statistik.',
  },
  {
    code: 'SKB-STA-04',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Galat Tipe I vs Galat Tipe II',
    difficulty: 'Menengah',
    question_text:
      'Kesalahan pengambilan keputusan dalam pengujian hipotesis di mana peneliti MENOLAK hipotesis nol (H₀) padahal sebenarnya H₀ BENAR disebut...',
    options: mc(
      [
        ['A', 'Galat Tipe I (Type I Error / α / False Positive)'],
        ['B', 'Galat Tipe II (Type II Error / β / False Negative)'],
        ['C', 'Sampling Bias'],
        ['D', 'Multikolinearitas'],
        ['E', 'Overfitting'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Galat Tipe I (α) = menolak H₀ yang benar (false positive). Galat Tipe II (β) = gagal menolak H₀ yang salah (false negative). Power of test = 1 - β.',
  },
  {
    code: 'SKB-STA-05',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Korelasi Pearson',
    difficulty: 'Mudah',
    question_text:
      'Suatu analisis menghasilkan koefisien korelasi Pearson r = -0,85 antara variabel X dan Y. Interpretasi yang paling tepat adalah...',
    options: mc(
      [
        ['A', 'Terdapat hubungan linear negatif yang sangat kuat antara X dan Y (saat X meningkat, Y cenderung menurun), namun korelasi saja belum membuktikan hubungan sebab-akibat.'],
        ['B', 'Hubungan antara X dan Y sangat lemah karena nilainya negatif.'],
        ['C', 'X pasti menjadi penyebab langsung turunnya Y sebesar 85%.'],
        ['D', 'Tidak ada hubungan sama sekali antara X dan Y.'],
        ['E', 'Perhitungan korelasi salah karena nilai r harus selalu positif.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Nilai r berkisar dari -1 hingga +1. Tanda (-) menunjukkan arah berlawanan, dan |r| = 0,85 menunjukkan kekuatan hubungan linear sangat kuat. Ingat prinsip emas statistika: "correlation does not imply causation".',
  },
  {
    code: 'SKB-STA-06',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Regresi Linear & Koefisien Determinasi (R²)',
    difficulty: 'Menengah',
    question_text:
      'Pada model regresi linear sederhana antara biaya promosi (X) dan omzet penjualan (Y), diperoleh koefisien determinasi R² = 0,64. Artinya adalah...',
    options: mc(
      [
        ['A', '64% variasi pada omzet penjualan (Y) dapat dijelaskan oleh variasi biaya promosi (X) dalam model, sedangkan 36% sisanya dijelaskan faktor lain di luar model.'],
        ['B', 'Omzet penjualan pasti meningkat Rp64 juta setiap tahun.'],
        ['C', 'Model memiliki tingkat kesalahan prediksi sebesar 64%.'],
        ['D', '64% data responden hilang saat survei dilakukan.'],
        ['E', 'Terdapat 64 variabel bebas di dalam model regresi tersebut.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Koefisien determinasi R² (0 sampai 1) mengukur proporsi variasi variabel dependen (Y) yang mampu dijelaskan oleh variabel independen (X) dalam model regresi.',
  },
  {
    code: 'SKB-STA-07',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Teknik Sampling Probabilitas',
    difficulty: 'Menengah',
    question_text:
      'Untuk memperkirakan rata-rata pengeluaran rumah tangga pada populasi yang sangat heterogen antara wilayah perkotaan dan perdesaan, teknik penarikan sampel probabilitas yang membagi populasi ke dalam kelompok homogen terlebih dahulu lalu mengambil sampel acak dari setiap kelompok adalah...',
    options: mc(
      [
        ['A', 'Stratified Random Sampling (Sampling Acak Berlapis)'],
        ['B', 'Convenience Sampling'],
        ['C', 'Snowball Sampling'],
        ['D', 'Purposive Sampling'],
        ['E', 'Quota Sampling'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Stratified Random Sampling membagi populasi heterogen ke dalam strata yang homogen (mis. kota & desa) lalu mengambil sampel acak dari tiap strata, sehingga presisi estimasi lebih tinggi daripada Simple Random Sampling.',
  },
  {
    code: 'SKB-STA-08',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Indikator Makro BPS - Rasio Gini',
    difficulty: 'Mudah',
    question_text:
      'Indikator statistik yang digunakan BPS untuk mengukur tingkat ketimpangan distribusi pengeluaran/pendapatan penduduk pada rentang nilai 0 (pemerataan sempurna) hingga 1 (ketimpangan sempurna) adalah...',
    options: mc(
      [
        ['A', 'Indeks Harga Konsumen (IHK)'],
        ['B', 'Rasio Gini (Gini Ratio)'],
        ['C', 'Tingkat Pengangguran Terbuka (TPT)'],
        ['D', 'Indeks Pembangunan Manusia (IPM)'],
        ['E', 'Nilai Tukar Petani (NTP)'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Rasio Gini (dihitung dari Kurva Lorenz) berkisar antara 0 (sangat merata) hingga 1 (sangat timpang). Semakin kecil Rasio Gini, semakin merata distribusi pengeluaran masyarakat.',
  },
  {
    code: 'SKB-STA-09',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Indikator Makro BPS - IPM (HDI)',
    difficulty: 'Mudah',
    question_text:
      'Tiga dimensi dasar yang menyusun perhitungan Indeks Pembangunan Manusia (IPM) di BPS adalah...',
    options: mc(
      [
        ['A', 'Umur panjang dan hidup sehat (kesehatan), pengetahuan (pendidikan), serta standar hidup layak (pengeluaran riil per kapita).'],
        ['B', 'Jumlah gedung pencakar langit, panjang jalan tol, dan ekspor tambang.'],
        ['C', 'Inflasi bulanan, nilai tukar dolar, dan suku bunga bank.'],
        ['D', 'Luas wilayah hutan, curah hujan tahunan, dan hasil panen padi.'],
        ['E', 'Jumlah pengguna internet, kepemilikan mobil, dan tarif listrik.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'IPM dihitung dari rata-rata geometrik 3 dimensi: Kesehatan (Umur Harapan Hidup saat lahir), Pendidikan (Harapan Lama Sekolah & Rata-rata Lama Sekolah), dan Standar Hidup Layak (Pengeluaran Riil per Kapita disesuaikan).',
  },
  {
    code: 'SKB-STA-10',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Indikator Makro BPS - Inflasi & IHK',
    difficulty: 'Menengah',
    question_text:
      'Jika Indeks Harga Konsumen (IHK) suatu kota meningkat dari 100 pada tahun dasar menjadi 104 pada tahun berikutnya, maka secara umum dapat disimpulkan terjadi...',
    options: mc(
      [
        ['A', 'Deflasi sebesar 4%'],
        ['B', 'Inflasi sebesar 4%'],
        ['C', 'Pertumbuhan PDB riil sebesar 4%'],
        ['D', 'Penurunan pengangguran sebesar 4%'],
        ['E', 'Kenaikan nilai tukar rupiah sebesar 4%'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Inflasi = ((IHK_t - IHK_{t-1}) / IHK_{t-1}) × 100% = ((104 - 100) / 100) × 100% = +4% (kenaikan harga barang/jasa secara umum dan terus-menerus).',
  },
  {
    code: 'SKB-STA-11',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Uji ANOVA vs Uji-t',
    difficulty: 'Menengah',
    question_text:
      'Untuk menguji perbedaan rata-rata skor produktivitas pada EMPAT wilayah provinsi sekaligus (data numerik, asumsi normal & homogen terpenuhi), uji parametrik yang paling tepat adalah...',
    options: mc(
      [
        ['A', 'One-Way ANOVA (Analisis Varians Satu Arah)'],
        ['B', 'Uji-t Satu Sampel'],
        ['C', 'Uji Chi-Square Independensi'],
        ['D', 'Korelasi Spearman'],
        ['E', 'Regresi Logistik Biner'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'One-Way ANOVA membandingkan rata-rata dari ≥ 3 kelompok sekaligus tanpa memperbesar risiko Galat Tipe I (dibanding melakukan uji-t berpasangan berkali-kali).',
  },
  {
    code: 'SKB-STA-12',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Uji Chi-Square (Data Kategorik)',
    difficulty: 'Menengah',
    question_text:
      'Seorang analis data ingin menguji apakah terdapat hubungan antara "Jenis Kelamin (Laki-laki/Perempuan)" dan "Status Bekerja (Formal/Informal)" pada tabel kontingensi 2×2. Uji statistik yang paling tepat adalah...',
    options: mc(
      [
        ['A', 'Uji Chi-Square (Kai Kuadrat) Independensi'],
        ['B', 'Uji-t Berpasangan (Paired t-test)'],
        ['C', 'Regresi Linear Sederhana'],
        ['D', 'One-Way ANOVA'],
        ['E', 'Uji Shapiro-Wilk'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Uji Chi-Square Independensi menguji hubungan antara dua variabel kategorik (nominal/ordinal) yang disusun dalam tabel kontingensi.',
  },
  {
    code: 'SKB-STA-13',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Asumsi Klasik Regresi - Multikolinearitas',
    difficulty: 'Sulit',
    question_text:
      'Dalam regresi linear berganda, kondisi di mana dua atau lebih variabel independen (X₁, X₂, ...) memiliki korelasi sangat tinggi satu sama lain—yang biasanya dideteksi menggunakan nilai VIF (Variance Inflation Factor) > 10—disebut...',
    options: mc(
      [
        ['A', 'Heteroskedastisitas'],
        ['B', 'Autokorelasi'],
        ['C', 'Multikolinearitas'],
        ['D', 'Normalitas Residual'],
        ['E', 'Spurious Seasonality'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Multikolinearitas (VIF tinggi) membuat standar error koefisien regresi membengkak sehingga estimasi koefisien menjadi tidak stabil dan sulit memisahkan pengaruh masing-masing variabel bebas.',
  },
  {
    code: 'SKB-STA-14',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Distribusi Normal & Aturan Empiris',
    difficulty: 'Menengah',
    question_text:
      'Pada kurva distribusi normal, sekitar berapa persen data berada dalam rentang ±1 standar deviasi (μ - σ hingga μ + σ) dari nilai rata-rata?',
    options: mc(
      [
        ['A', 'Sekitar 50%'],
        ['B', 'Sekitar 68%'],
        ['C', 'Sekitar 80%'],
        ['D', 'Sekitar 95%'],
        ['E', 'Sekitar 99,7%'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Aturan Empiris (68-95-99,7 Rule) pada distribusi normal: ±1σ mencakup ~68%, ±2σ mencakup ~95%, dan ±3σ mencakup ~99,7% dari seluruh observasi.',
  },
  {
    code: 'SKB-STA-15',
    exam_type: 'SKB',
    category: 'STATISTIKA_DATA',
    subtopic: 'Sensus vs Survei Sampel',
    difficulty: 'Mudah',
    question_text:
      'Keunggulan utama metode Survei Sampel dibandingkan Sensus Penuh dalam pengumpulan data statistik nasional adalah...',
    options: mc(
      [
        ['A', 'Biaya lebih hemat, waktu pengumpulan lebih cepat, cakupan pertanyaan bisa lebih mendalam, dan non-sampling error dapat dikendalikan lebih baik meskipun terdapat sampling error.'],
        ['B', 'Survei sampel tidak memiliki sampling error sama sekali.'],
        ['C', 'Survei sampel mendata 100% seluruh penduduk tanpa terkecuali.'],
        ['D', 'Sensus selalu jauh lebih murah daripada survei sampel.'],
        ['E', 'Survei sampel tidak memerlukan kerangka sampel (sampling frame).'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Sensus mendata seluruh populasi (tanpa sampling error, tapi mahal dan dilakukan berkala tiap 10 tahun). Survei sampel jauh lebih cepat, hemat, dan bisa dilakukan rutin (mis. Susenas & Sakernas BPS).',
  },
];
