function mc(opts, correctKey) {
  return opts.map(([key, text]) => ({
    key,
    text,
    score: key === correctKey ? 5 : 0,
  }));
}

export const SKB_KESEHATAN_QUESTIONS = [
  // ===================== SISTEM KESEHATAN & REGULASI (13 SOAL) =====================
  {
    code: 'SKB-KES-01',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'Transformasi Sistem Kesehatan Kemenkes',
    difficulty: 'Menengah',
    question_text:
      'Enam pilar Transformasi Sistem Kesehatan Indonesia yang dicanangkan Kementerian Kesehatan meliputi...',
    options: mc(
      [
        ['A', 'Transformasi Layanan Primer, Layanan Rujukan, Sistem Ketahanan Kesehatan, Sistem Pembiayaan Kesehatan, SDM Kesehatan, dan Teknologi Kesehatan.'],
        ['B', 'Transformasi Industri Farmasi Asing, Rumah Sakit Swasta, Pajak Obat, Asuransi Komersial, Wisata Medis, dan Periklanan.'],
        ['C', 'Pembangunan Gedung, Pengadaan Ambulans, Kenaikan Tarif, Impor Alkes, Privatisasi Puskesmas, dan Penghapusan BPJS.'],
        ['D', 'Hanya Layanan Rujukan dan Teknologi Kesehatan saja.'],
        ['E', 'Sensus Penduduk, Imunisasi Dewasa, Bedah Estetika, Ekspor Herbal, dan Pendidikan Dasar.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Enam pilar Transformasi Kesehatan Kemenkes: (1) Layanan Primer, (2) Layanan Rujukan, (3) Sistem Ketahanan Kesehatan, (4) Sistem Pembiayaan Kesehatan, (5) SDM Kesehatan, dan (6) Teknologi Kesehatan (termasuk SATUSEHAT).',
  },
  {
    code: 'SKB-KES-02',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'UU Kesehatan (UU No. 17/2023)',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan UU No. 17 Tahun 2023 tentang Kesehatan, perubahan penting terkait Surat Tanda Registrasi (STR) bagi Tenaga Medis dan Tenaga Kesehatan adalah...',
    options: mc(
      [
        ['A', 'STR harus diperpanjang ulang setiap 1 tahun dengan biaya tinggi.'],
        ['B', 'STR berlaku seumur hidup (selama tidak dicabut sesuai ketentuan hukum), sementara Surat Izin Praktik (SIP) tetap diperpanjang secara berkala dengan pemenuhan SKP.'],
        ['C', 'Tenaga medis tidak lagi memerlukan SIP saat berpraktik di rumah sakit.'],
        ['D', 'STR hanya berlaku di provinsi tempat lulus kuliah.'],
        ['E', 'STR dihapuskan sepenuhnya tanpa pencatatan registrasi.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'UU No. 17 Tahun 2023 menyederhanakan regulasi tenaga kesehatan: STR berlaku seumur hidup, sedangkan SIP berlaku 5 tahun dan diperpanjang dengan pemenuhan Satuan Kredit Profesi (SKP).',
  },
  {
    code: 'SKB-KES-03',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'Keselamatan Pasien (6 Sasaran Patient Safety)',
    difficulty: 'Mudah',
    question_text:
      'Langkah pertama yang wajib dilakukan tenaga kesehatan sebelum memberikan obat, mengambil sampel darah, atau melakukan tindakan medis sesuai Sasaran Keselamatan Pasien (SKP 1) adalah...',
    options: mc(
      [
        ['A', 'Menyebut nomor kamar atau nomor tempat tidur pasien saja.'],
        ['B', 'Mengidentifikasi pasien secara benar menggunakan minimal dua identitas pasien (misalnya nama lengkap dan tanggal lahir/nomor rekam medis) serta mencocokkannya dengan gelang identitas.'],
        ['C', 'Menanyakan langsung apakah pasien sudah makan siang.'],
        ['D', 'Melihat wajah pasien sekilas tanpa mengecek rekam medis.'],
        ['E', 'Langsung menyuntikkan obat sesuai urutan tempat tidur dari pintu.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'SKP 1 (Ketepatan Identifikasi Pasien) mewajibkan verifikasi minimal 2 identitas (nama lengkap, tanggal lahir, atau nomor RM) dan melarang penggunaan nomor kamar/tempat tidur sebagai identitas.',
  },
  {
    code: 'SKB-KES-04',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'PPI — 5 Moments Hand Hygiene (WHO)',
    difficulty: 'Mudah',
    question_text:
      'Lima momen cuci tangan (Five Moments for Hand Hygiene) menurut WHO dalam Pencegahan dan Pengendalian Infeksi (PPI) adalah...',
    options: mc(
      [
        ['A', 'Sebelum menyentuh pasien, sebelum tindakan aseptik, setelah terpapar cairan tubuh pasien, setelah menyentuh pasien, dan setelah menyentuh lingkungan sekitar pasien.'],
        ['B', 'Hanya sebelum makan, setelah ke toilet, sebelum pulang kerja, saat datang pagi, dan saat rapat.'],
        ['C', 'Hanya ketika tangan terlihat kotor secara kasat mata oleh darah.'],
        ['D', 'Cukup sekali di awal shift menggunakan sarung tangan ganda sepanjang hari.'],
        ['E', 'Hanya berlaku untuk dokter bedah di kamar operasi.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      '5 Moments Hand Hygiene WHO (2 sebelum, 3 sesudah): (1) Sebelum kontak pasien, (2) Sebelum tindakan bersih/aseptik, (3) Setelah risiko terpapar cairan tubuh, (4) Setelah kontak pasien, (5) Setelah kontak lingkungan pasien.',
  },
  {
    code: 'SKB-KES-05',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'JKN / BPJS Kesehatan & Sistem Rujukan',
    difficulty: 'Mudah',
    question_text:
      'Dalam sistem Jaminan Kesehatan Nasional (JKN), sistem rujukan berjenjang mengharuskan peserta berobat pertama kali ke Fasilitas Kesehatan Tingkat Pertama (FKTP seperti Puskesmas/Klinik Pratama), KECUALI dalam kondisi...',
    options: mc(
      [
        ['A', 'Pasien ingin langsung konsultasi ke rumah sakit tipe A karena lebih dekat dari kantor.'],
        ['B', 'Kondisi gawat darurat medis (emergency) yang mengancam nyawa/kecacatan, di mana pasien dapat langsung menuju IGD rumah sakit terdekat.'],
        ['C', 'Pasien ingin melakukan medical check-up rutin tahunan atas permintaan sendiri.'],
        ['D', 'Pasien mengalami batuk pilek ringan selama 1 hari.'],
        ['E', 'Pasien ingin mengganti kacamata kosmetik.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Sistem rujukan berjenjang JKN dikecualikan pada keadaan gawat darurat medis (emergency), kekhususan permasalahan kesehatan tertentu, bencana, atau pertimbangan geografis.',
  },
  {
    code: 'SKB-KES-06',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'SDGs Bidang Kesehatan (Goal 3)',
    difficulty: 'Mudah',
    question_text:
      'Tujuan nomor 3 dalam Sustainable Development Goals (SDGs) yang menjadi rujukan indikator kesehatan global termasuk penurunan AKI, AKB, dan pengendalian penyakit menular (TB, HIV, Malaria) adalah...',
    options: mc(
      [
        ['A', 'Zero Hunger'],
        ['B', 'Good Health and Well-Being (Kehidupan Sehat dan Sejahtera)'],
        ['C', 'Quality Education'],
        ['D', 'Clean Water and Sanitation'],
        ['E', 'Affordable and Clean Energy'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'SDGs Goal 3 (Good Health and Well-Being) menargetkan kehidupan sehat dan mendukung kesejahteraan untuk semua usia (penurunan AKI < 70/100.000 KH, eliminasi TB/HIV/Malaria, serta Cakupan Kesehatan Semesta/UHC).',
  },
  {
    code: 'SKB-KES-07',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'Epidemiologi — Insidensi vs Prevalensi',
    difficulty: 'Menengah',
    question_text:
      'Perbedaan mendasar antara angka Insidensi (Incidence) dan Prevalensi (Prevalence) dalam epidemiologi penyakit adalah...',
    options: mc(
      [
        ['A', 'Insidensi mengukur jumlah KASUS BARU penyakit dalam populasi berisiko selama periode waktu tertentu, sedangkan Prevalensi mengukur TOTAL seluruh kasus (kasus baru + kasus lama) yang ada pada suatu titik/periode waktu.'],
        ['B', 'Prevalensi hanya menghitung kasus kematian, sedangkan Insidensi menghitung angka kesembuhan.'],
        ['C', 'Insidensi selalu lebih besar dari prevalensi pada penyakit kronis seperti diabetes.'],
        ['D', 'Prevalensi hanya berlaku untuk penyakit menular akut.'],
        ['E', 'Keduanya memiliki definisi dan rumus yang sama persis.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Insidensi = laju munculnya kasus baru (mengukur risiko penularan/kejadian baru). Prevalensi = beban total kasus lama + baru (penting untuk perencanaan kebutuhan fasilitas & obat).',
  },
  {
    code: 'SKB-KES-08',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'Komunikasi Efektif SBAR',
    difficulty: 'Mudah',
    question_text:
      'Dalam Sasaran Keselamatan Pasien (komunikasi efektif antar tenaga kesehatan saat serah terima/lapor kondisi pasien), singkatan SBAR berarti...',
    options: mc(
      [
        ['A', 'Situation, Background, Assessment, Recommendation'],
        ['B', 'Symptom, Blood, Antibiotic, Recovery'],
        ['C', 'Safety, Balance, Action, Report'],
        ['D', 'Screening, Biopsy, Analysis, Referral'],
        ['E', 'Standard, Budget, Audit, Review'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'SBAR (Situation, Background, Assessment, Recommendation) adalah standar komunikasi klinis terstruktur disertai teknik TBaK (Tulis, Baca ulang, Konfirmasi) untuk mencegah kesalahan instruksi medis.',
  },
  {
    code: 'SKB-KES-09',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'Program Imunisasi Dasar Lengkap',
    difficulty: 'Mudah',
    question_text:
      'Vaksin imunisasi yang diberikan pada bayi baru lahir (usia < 24 jam) untuk mencegah penularan infeksi hati kronis dari ibu ke bayi adalah...',
    options: mc(
      [
        ['A', 'Vaksin Hepatitis B (HB-0)'],
        ['B', 'Vaksin Campak-Rubella (MR)'],
        ['C', 'Vaksin HPV'],
        ['D', 'Vaksin Meningitis'],
        ['E', 'Vaksin Influenza Dewasa'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Imunisasi Hepatitis B dosis lahir (HB-0) wajib diberikan sedini mungkin (< 24 jam setelah lahir) diikuti BCG, Polio, DPT-HB-Hib, PCV, Rotavirus, dan MR sesuai jadwal imunisasi rutin Kemenkes.',
  },
  {
    code: 'SKB-KES-10',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'Rekam Medis Elektronik & SATUSEHAT',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan Permenkes No. 24 Tahun 2022 tentang Rekam Medis, seluruh fasilitas pelayanan kesehatan wajib menyelenggarakan Rekam Medis Elektronik (RME) yang terintegrasi dengan platform interoperabilitas nasional Kemenkes bernama...',
    options: mc(
      [
        ['A', 'SATUSEHAT'],
        ['B', 'SSCASN'],
        ['C', 'SPAN-APBN'],
        ['D', 'OSS-RBA'],
        ['E', 'SIPD'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Platform SATUSEHAT (berbasis standar internasional HL7 FHIR) mengintegrasikan data rekam medis elektronik lintas faskes secara aman untuk kesinambungan pelayanan pasien.',
  },
  {
    code: 'SKB-KES-11',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'GERMAS & Promosi Kesehatan',
    difficulty: 'Mudah',
    question_text:
      'Upaya promotif-preventif pemerintah melalui GERMAS (Gerakan Masyarakat Hidup Sehat) berfokus pada perubahan perilaku harian, antara lain...',
    options: mc(
      [
        ['A', 'Melakukan aktivitas fisik minimal 30 menit/hari, konsumsi buah & sayur, tidak merokok/konsumsi alkohol, memeriksa kesehatan berkala, menjaga kebersihan lingkungan, dan menggunakan jamban sehat.'],
        ['B', 'Mengkonsumsi antibiotik setiap minggu meskipun tidak sakit.'],
        ['C', 'Menghindari seluruh pemeriksaan kesehatan sampai muncul gejala berat.'],
        ['D', 'Mengganti seluruh makanan pokok dengan suplemen kimia.'],
        ['E', 'Hanya berlaku bagi pasien rawat inap di rumah sakit rujukan.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Inpres No. 1 Tahun 2017 tentang GERMAS menekankan pencegahan penyakit tidak menular (hipertensi, diabetes, jantung, stroke) melalui gaya hidup sehat dan deteksi dini rutin.',
  },
  {
    code: 'SKB-KES-12',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'Informed Consent & Bioetika Kedokteran',
    difficulty: 'Menengah',
    question_text:
      'Empat kaidah dasar bioetika dalam pelayanan kesehatan meliputi Autonomy, Beneficence, Non-Maleficence, dan Justice. Kewajiban meminta persetujuan tindakan medis (Informed Consent) setelah memberi penjelasan lengkap kepada pasien paling mencerminkan kaidah...',
    options: mc(
      [
        ['A', 'Autonomy (menghormati hak pasien untuk menentukan keputusan atas tubuh dan kesehatannya sendiri)'],
        ['B', 'Non-Maleficence saja'],
        ['C', 'Paternalism mutlak'],
        ['D', 'Commercialism'],
        ['E', 'Confidentiality semata'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Autonomy menghormati hak penentuan nasib sendiri pasien yang kompeten melalui Informed Consent. Beneficence = berbuat baik, Non-Maleficence = tidak merugikan (primum non nocere), Justice = keadilan.',
  },
  {
    code: 'SKB-KES-13',
    exam_type: 'SKB',
    category: 'KESEHATAN_UMUM',
    subtopic: 'Kependudukan & Program Bangga Kencana (BKKBN)',
    difficulty: 'Mudah',
    question_text:
      'Program "1.000 Hari Pertama Kehidupan (1.000 HPK)" yang menjadi fokus percepatan penurunan stunting di Indonesia dihitung sejak...',
    options: mc(
      [
        ['A', 'Anak masuk sekolah dasar hingga kelas 3 SD.'],
        ['B', 'Masa kehamilan (270 hari di dalam kandungan) hingga anak berusia 2 tahun (730 hari pasca-lahir).'],
        ['C', 'Anak berusia 2 tahun hingga 5 tahun.'],
        ['D', 'Masa remaja putri lulus SMA.'],
        ['E', 'Usia 6 bulan hingga 3 tahun.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Periode emas 1.000 HPK = 270 hari kehamilan + 730 hari (usia 0–24 bulan). Intervensi gizi spesifik (TTD ibu hamil, ASI eksklusif 6 bulan, MPASI protein hewani) pada periode ini paling menentukan pencegahan stunting.',
  },

  // ===================== KLINIS DASAR, GIZI, FARMASI & RADIASI (12 SOAL) =====================
  {
    code: 'SKB-KLN-01',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Triage Gawat Darurat (IGD)',
    difficulty: 'Mudah',
    question_text:
      'Dalam sistem Triage warna di IGD/bencana massal (START Triage), pasien yang mengalami sumbatan jalan napas berat atau perdarahan masif namun masih memiliki harapan hidup tinggi jika segera ditangani diberi label warna...',
    options: mc(
      [
        ['A', 'Hijau (Minor / Delayed)'],
        ['B', 'Kuning (Urgent / Delayed)'],
        ['C', 'Merah (Immediate / Prioritas 1 — mengancam nyawa segera)'],
        ['D', 'Hitam (Expectant / Meninggal)'],
        ['E', 'Biru (Administrasi)'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Triage warna: Merah = prioritas 1 (gawat darurat mengancam nyawa, perlu tindakan segera); Kuning = darurat tapi dapat ditunda sebentar; Hijau = luka ringan (walking wounded); Hitam = meninggal/tidak ada harapan selamat.',
  },
  {
    code: 'SKB-KLN-02',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Penanganan Syok Anafilaktik',
    difficulty: 'Menengah',
    question_text:
      'Obat lini pertama (drug of choice) yang harus segera diberikan secara intramuskular (IM) pada pasien yang mengalami syok anafilaktik berat adalah...',
    options: mc(
      [
        ['A', 'Parasetamol oral'],
        ['B', 'Epinefrin (Adrenalin) 1:1000 intramuskular di otot vastus lateralis (paha anterolateral)'],
        ['C', 'Amoksisilin oral'],
        ['D', 'Vitamin C dosis tinggi'],
        ['E', 'Antasida sirup'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Epinefrin (Adrenalin) IM adalah terapi lini pertama wajib pada syok anafilaktik untuk segera membalikkan bronkospasme dan vasodilatasi/hipotensi berat.',
  },
  {
    code: 'SKB-KLN-03',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Bantuan Hidup Dasar (RJP / CPR)',
    difficulty: 'Mudah',
    question_text:
      'Sesuai pedoman American Heart Association (AHA) untuk Resusitasi Jantung Paru (RJP) dewasa oleh penolong terlatih, rasio kompresi dada terhadap ventilasi (bantuan napas) serta kedalaman kompresi yang direkomendasikan adalah...',
    options: mc(
      [
        ['A', '15 : 2 dengan kedalaman 2 cm'],
        ['B', '30 : 2 dengan kecepatan 100–120 kali/menit dan kedalaman 5–6 cm'],
        ['C', '50 : 5 dengan kecepatan 60 kali/menit'],
        ['D', '5 : 1 dengan kedalaman 10 cm'],
        ['E', '10 : 2 tanpa memperhitungkan recoil dada'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'High-quality CPR dewasa (AHA): rasio 30 kompresi : 2 ventilasi, frekuensi 100–120×/menit, kedalaman 5–6 cm, full chest recoil, dan minimalkan interupsi.',
  },
  {
    code: 'SKB-KLN-04',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Proteksi Radiasi (Radiografer — ALARA)',
    difficulty: 'Menengah',
    question_text:
      'Dalam pelayanan radiologi diagnostik, prinsip proteksi radiasi "ALARA" (As Low As Reasonably Achievable) diterapkan melalui tiga faktor utama pengendalian paparan radiasi eksterna, yaitu...',
    options: mc(
      [
        ['A', 'Waktu (meminimalkan durasi paparan), Jarak (memaksimalkan jarak dari sumber), dan Perisai/Shielding (menggunakan apron timbal/dinding Pb).'],
        ['B', 'Meningkatkan dosis kVp setinggi mungkin agar foto cepat selesai.'],
        ['C', 'Mematikan lampu ruangan dan membuka pintu kamar rontgen saat eksposi.'],
        ['D', 'Menghindari penggunaan dosimeter pribadi (TLD/film badge).'],
        ['E', 'Mengulang foto rontgen minimal tiga kali pada setiap pasien.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Tiga pilar proteksi radiasi eksterna (ALARA): Time (sesingkat mungkin), Distance (sejauh mungkin — hukum kuadrat terbalik), dan Shielding (pelindung timbal/Pb).',
  },
  {
    code: 'SKB-KLN-05',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Farmasi — Obat High Alert & LASA',
    difficulty: 'Menengah',
    question_text:
      'Dalam keselamatan penggunaan obat di rumah sakit (SKP 3), singkatan "LASA" (atau NORUM) yang memerlukan pelabelan khusus dan penulisan Tall Man Lettering merujuk pada...',
    options: mc(
      [
        ['A', 'Look-Alike, Sound-Alike (obat dengan rupa kemasan mirip dan/atau ucapan nama mirip sehingga rawan tertukar)'],
        ['B', 'Low-Active Safe Antibiotics'],
        ['C', 'List of Approved Supplement Agents'],
        ['D', 'Long-Acting Steroid Analgesics'],
        ['E', 'Local Anesthesia Standard Administration'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Obat LASA/NORUM (Nama Obat, Rupa, dan Ucapan Mirip — mis. dopAMIN vs doBUTamin) tidak boleh diletakkan bersebelahan dan diberi label LASA serta Tall Man Lettering untuk mencegah medication error.',
  },
  {
    code: 'SKB-KLN-06',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Pengendalian Resistensi Antimikroba (AMR)',
    difficulty: 'Mudah',
    question_text:
      'Praktik penggunaan antibiotik yang paling tepat untuk mencegah Resistensi Antimikroba (AMR) adalah...',
    options: mc(
      [
        ['A', 'Memberikan antibiotik spektrum luas pada setiap pasien flu biasa (common cold) akibat virus.'],
        ['B', 'Menggunakan antibiotik secara rasional hanya atas indikasi infeksi bakteri yang tepat, dosis tepat, dan dihabiskan sesuai lama terapi yang diresepkan.'],
        ['C', 'Menghentikan minum antibiotik segera setelah demam turun di hari kedua.'],
        ['D', 'Membeli antibiotik bebas tanpa resep dokter untuk pencegahan harian.'],
        ['E', 'Berbagi sisa antibiotik dengan anggota keluarga yang sedang batuk.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Antibiotik hanya efektif terhadap bakteri (bukan virus flu/ISPA viral). Penggunaan irasional atau berhenti sebelum tuntas memicu seleksi bakteri resisten (MDR/AMR).',
  },
  {
    code: 'SKB-KLN-07',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Gizi — Pedoman "Isi Piringku" & Stunting',
    difficulty: 'Mudah',
    question_text:
      'Menurut pedoman gizi seimbang Kemenkes ("Isi Piringku") untuk sekali makan, proporsi pembagian isi piring yang dianjurkan adalah...',
    options: mc(
      [
        ['A', '90% nasi putih dan 10% lauk pauk tanpa sayur/buah.'],
        ['B', '50% piring terdiri dari sayur (2/3) dan buah (1/3), serta 50% piring terdiri dari makanan pokok (2/3) dan lauk pauk sumber protein (1/3).'],
        ['C', '100% daging olahan dan minuman manis.'],
        ['D', '75% lemak jenuh dan 25% karbohidrat sederhana.'],
        ['E', 'Hanya buah-buahan sepanjang hari tanpa protein.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Isi Piringku menggantikan "4 Sehat 5 Sempurna": setengah piring sayur & buah (dominan sayur) dan setengah piring makanan pokok & lauk berprotein, disertai minum air cukup dan batasi GGL (Gula, Garam, Lemak).',
  },
  {
    code: 'SKB-KLN-08',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Antropometri Gizi Balita (Stunting vs Wasting)',
    difficulty: 'Menengah',
    question_text:
      'Indeks antropometri standar WHO yang digunakan untuk menentukan status **Stunting** (balita pendek/sangat pendek akibat kekurangan gizi kronis) adalah...',
    options: mc(
      [
        ['A', 'BB/U (Berat Badan menurut Umur) < -2 SD'],
        ['B', 'PB/U atau TB/U (Panjang/Tinggi Badan menurut Umur) < -2 SD'],
        ['C', 'BB/TB (Berat Badan menurut Tinggi Badan) < -2 SD'],
        ['D', 'Lingkar Kepala menurut Umur > +2 SD'],
        ['E', 'Indeks Massa Tubuh > 30 kg/m²'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'TB/U atau PB/U < -2 SD = Stunting (gizi kronis). BB/TB < -2 SD = Wasting/gizi kurang-buruk (akut). BB/U < -2 SD = Underweight (berat badan kurang).',
  },
  {
    code: 'SKB-KLN-09',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Asuhan Keperawatan (5 Tahap Proses Keperawatan)',
    difficulty: 'Mudah',
    question_text:
      'Urutan lima tahapan standar dalam Proses Asuhan Keperawatan profesional (ADPIE) yang benar adalah...',
    options: mc(
      [
        ['A', 'Pengkajian (Assessment) → Diagnosis Keperawatan → Perencanaan (Planning) → Implementasi → Evaluasi'],
        ['B', 'Implementasi → Diagnosis → Evaluasi → Pengkajian → Perencanaan'],
        ['C', 'Diagnosis → Pengkajian → Evaluasi → Implementasi → Perencanaan'],
        ['D', 'Perencanaan → Evaluasi → Pengkajian → Diagnosis → Implementasi'],
        ['E', 'Evaluasi → Implementasi → Perencanaan → Diagnosis → Pengkajian'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Proses keperawatan (ADPIE): Assessment (Pengkajian), Diagnosis (SDKI), Planning/Outcome & Intervention (SLKI/SIKI), Implementation, dan Evaluation (SOAP).',
  },
  {
    code: 'SKB-KLN-10',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Prinsip 6 Benar Pemberian Obat',
    difficulty: 'Mudah',
    question_text:
      'Prinsip dasar "6 Benar" yang wajib diverifikasi perawat/tenaga kesehatan sebelum memberikan obat kepada pasien adalah...',
    options: mc(
      [
        ['A', 'Benar pasien, benar obat, benar dosis, benar rute/cara pemberian, benar waktu, dan benar dokumentasi.'],
        ['B', 'Benar harga, benar merek, benar warna kemasan, benar ruang, benar kasir, dan benar kuitansi.'],
        ['C', 'Benar alamat rumah, benar pekerjaan, benar tinggi badan, benar golongan darah, benar usia, dan benar suku.'],
        ['D', 'Cukup benar nama obat dan benar waktu saja.'],
        ['E', 'Hanya berlaku untuk obat sirup anak-anak.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Prinsip 6 Benar Pemberian Obat (Pasien, Obat, Dosis, Rute, Waktu, Dokumentasi — kini sering diperluas dengan Benar Informasi & Benar Kedaluwarsa) mencegah medication error fatal.',
  },
  {
    code: 'SKB-KLN-11',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Pengelolaan Limbah Medis Faskes',
    difficulty: 'Mudah',
    question_text:
      'Dalam pemilahan limbah medis di rumah sakit dan puskesmas, wadah/kantong berwarna KUNING dan kotak tahan tusuk (*safety box*) berturut-turut digunakan untuk...',
    options: mc(
      [
        ['A', 'Limbah infeksius/patologis (kuning) dan limbah benda tajam seperti jarum suntik/spuit (safety box).'],
        ['B', 'Limbah domestik sisa makanan (kuning) dan kertas kantor bekas (safety box).'],
        ['C', 'Limbah radioaktif nuklir (kuning) dan botol minuman plastik (safety box).'],
        ['D', 'Limbah elektronik rusak (kuning) dan baterai bekas (safety box).'],
        ['E', 'Keduanya digunakan untuk limbah non-medis umum.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Kode warna limbah faskes: Hitam = domestik non-medis; Kuning = limbah infeksius/patologis; Ungu = sitotoksik; Cokelat = kimia/farmasi; Merah = radioaktif; Safety box kuning tahan tusuk = benda tajam (jarum/ampul).',
  },
  {
    code: 'SKB-KLN-12',
    exam_type: 'SKB',
    category: 'KLINIS_GIZI',
    subtopic: 'Kesehatan Gigi & Mulut Preventif',
    difficulty: 'Mudah',
    question_text:
      'Waktu menyikat gigi yang paling efektif direkomendasikan secara klinis untuk mencegah karies gigi adalah...',
    options: mc(
      [
        ['A', 'Cukup sekali sehari pada sore hari saat mandi.'],
        ['B', 'Minimal dua kali sehari menggunakan pasta gigi berfluoride, yaitu pagi setelah sarapan dan malam sebelum tidur.'],
        ['C', 'Hanya berkumur air putih tanpa menyikat gigi.'],
        ['D', 'Menyikat gigi keras-keras setiap selesai minum air putih.'],
        ['E', 'Hanya menyikat gigi apabila sudah terasa ngilu.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Menyikat gigi pagi setelah sarapan dan malam sebelum tidur (saat aliran saliva menurun drastis saat tidur) dengan pasta gigi berfluoride adalah intervensi preventif utama pencegahan karies.',
  },
];
