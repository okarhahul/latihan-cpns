function mc(opts, correctKey) {
  return opts.map(([key, text]) => ({
    key,
    text,
    score: key === correctKey ? 5 : 0,
  }));
}

export const SKB_LAPANGAN_QUESTIONS = [
  // ===================== KEHUTANAN, PERTANIAN & PERIKANAN (15 SOAL) =====================
  {
    code: 'SKB-HUT-01',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'UU Kehutanan (UU No. 41/1999) - Fungsi Pokok Hutan',
    difficulty: 'Mudah',
    question_text:
      'Berdasarkan UU No. 41 Tahun 1999 tentang Kehutanan, tiga fungsi pokok hutan yang ditetapkan pemerintah adalah...',
    options: mc(
      [
        ['A', 'Hutan Konservasi, Hutan Lindung, dan Hutan Produksi.'],
        ['B', 'Hutan Kota, Hutan Wisata, dan Hutan Industri.'],
        ['C', 'Hutan Negara, Hutan Adat, dan Hutan Swasta.'],
        ['D', 'Hutan Tropis, Hutan Bakau, dan Hutan Sabana.'],
        ['E', 'Hutan Primer, Hutan Sekunder, dan Hutan Tanaman.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pasal 6 UU 41/1999 menetapkan 3 fungsi pokok hutan: Konservasi (pengawetan keanekaragaman hayati), Lindung (sistem penyangga kehidupan/tata air/cegah erosi), dan Produksi (menghasilkan hasil hutan secara lestari).',
  },
  {
    code: 'SKB-HUT-02',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Polisi Kehutanan & UU P3H (UU No. 18/2013)',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan UU No. 18 Tahun 2013 tentang Pencegahan dan Pemberantasan Perusakan Hutan (UU P3H), pendekatan utama tugas Polisi Kehutanan (Polhut) dalam melindungi kawasan hutan meliputi...',
    options: mc(
      [
        ['A', 'Preemtif (sosialisasi/edukasi masyarakat), Preventif (patroli pengamanan & pencegahan), dan Represif (penindakan/pengamanan barang bukti & pelaku sesuai kewenangan hukum).'],
        ['B', 'Hanya menebang pohon tua di dalam Taman Nasional untuk dijual.'],
        ['C', 'Hanya melakukan penangkapan bersenjata tanpa patroli pencegahan maupun edukasi masyarakat.'],
        ['D', 'Memberikan izin alih fungsi hutan lindung menjadi perkebunan secara lisan.'],
        ['E', 'Hanya bertugas di kantor pusat tanpa pernah melakukan patroli lapangan.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pengamanan hutan oleh Polhut dilakukan secara terpadu melalui upaya preemtif (pembinaan/penyuluhan), preventif (patroli rutin & deteksi dini), dan represif (operasi penindakan hukum bersama PPNS/Polri).',
  },
  {
    code: 'SKB-HUT-03',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Pengendalian Karhutla (Manggala Agni)',
    difficulty: 'Menengah',
    question_text:
      'Dalam pengendalian kebakaran hutan dan lahan (Karhutla) oleh Manggala Agni, tiga unsur "Segitiga Api" yang harus diputus salah satunya agar api padam adalah...',
    options: mc(
      [
        ['A', 'Bahan bakar (fuel), Oksigen (O₂), dan Panas (heat).'],
        ['B', 'Air, Angin, dan Tanah liat.'],
        ['C', 'Karbon dioksida, Nitrogen, dan Kelembapan tinggi.'],
        ['D', 'Hujan, Kabut asap, dan Pohon basah.'],
        ['E', 'Sinar bulan, Suhu dingin, dan Sungai.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pemadaman Karhutla memutus Segitiga Api: menghilangkan bahan bakar (membuat sekat bakar/ilaran api), menurunkan panas (pendinginan dengan air/mopping up), atau mengisolasi oksigen (penutupan/tanah).',
  },
  {
    code: 'SKB-HUT-04',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Pemadaman Karhutla Gambut (Mopping Up)',
    difficulty: 'Menengah',
    question_text:
      'Mengapa tahap "Mopping Up" (pendinginan menyeluruh bara api di bawah permukaan) sangat krusial pada kebakaran lahan gambut?',
    options: mc(
      [
        ['A', 'Karena kebakaran gambut bersifat membara di bawah permukaan tanah (ground fire / smoldering) sehingga api dapat menyala kembali beberapa hari kemudian meski api permukaan tampak sudah padam.'],
        ['B', 'Karena lahan gambut tidak mudah terbakar sama sekali.'],
        ['C', 'Karena mopping up hanya bertujuan membersihkan daun kering di jalan aspal.'],
        ['D', 'Karena kebakaran gambut hanya membakar tajuk pohon tertinggi.'],
        ['E', 'Agar asap dapat diarahkan ke pemukiman terdekat.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Gambut kaya bahan organik kering hingga kedalaman beberapa meter. Api bawah permukaan (ground fire) terus membara menghasilkan asap pekat dan mudah menyala ulang jika mopping up dan pembasahan (suntik gambut) tidak tuntas.',
  },
  {
    code: 'SKB-HUT-05',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Konservasi — Cagar Alam vs Taman Nasional',
    difficulty: 'Menengah',
    question_text:
      'Perbedaan utama pemanfaatan antara Cagar Alam dan Taman Nasional dalam kawasan pelestarian/suaka alam di Indonesia adalah...',
    options: mc(
      [
        ['A', 'Taman Nasional dikelola dengan sistem zonasi (inti, rimba, pemanfaatan, dll.) sehingga dapat dimanfaatkan untuk wisata alam terbatas, penelitian, dan pendidikan; sedangkan Cagar Alam memiliki perlindungan ketat (tidak untuk wisata massal) agar ekosistem berkembang alami.'],
        ['B', 'Cagar Alam dibuka bebas untuk pembangunan hotel dan mal wisata.'],
        ['C', 'Taman Nasional boleh ditebang habis kayunya untuk pabrik kertas.'],
        ['D', 'Cagar Alam hanya berada di tengah kota besar.'],
        ['E', 'Tidak ada perbedaan status hukum maupun pemanfaatan antara keduanya.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Sesuai UU Konservasi SDA Hayati dan Ekosistemnya: Cagar Alam (KSA) berfokus pada perlindungan alami ketat & penelitian terbatas, sedangkan Taman Nasional (KPA) memakai sistem zonasi yang memungkinkan ekowisata di zona pemanfaatan.',
  },
  {
    code: 'SKB-HUT-06',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Perhutanan Sosial',
    difficulty: 'Mudah',
    question_text:
      'Tujuan strategis program Perhutanan Sosial (Hutan Desa, Hutan Kemasyarakatan, Hutan Tanaman Rakyat, Kemitraan Kehutanan, Hutan Adat) adalah...',
    options: mc(
      [
        ['A', 'Memberikan akses legal pengelolaan hutan secara lestari kepada masyarakat sekitar hutan guna meningkatkan kesejahteraan ekonomi sekaligus menjaga kelestarian hutan dan mengurangi konflik tenurial.'],
        ['B', 'Menjual seluruh tanah kawasan hutan lindung menjadi hak milik pribadi perusahaan properti.'],
        ['C', 'Melarang seluruh masyarakat adat berinteraksi dengan hutan selamanya.'],
        ['D', 'Mengubah seluruh taman nasional menjadi lahan pertambangan terbuka.'],
        ['E', 'Menghapus kewajiban rehabilitasi lahan kritis.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Perhutanan Sosial memadukan kelestarian ekologi dengan pemberdayaan ekonomi masyarakat setempat melalui pemanfaatan hasil hutan bukan kayu (HHBK), agroforestri, dan jasa lingkungan secara legal dan berkelanjutan.',
  },
  {
    code: 'SKB-HUT-07',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Pertanian — Pengendalian Hama Terpadu (PHT / OPT)',
    difficulty: 'Menengah',
    question_text:
      'Dalam sistem Pengendalian Hama Terpadu (PHT) untuk mengendalikan Organisme Pengganggu Tumbuhan (OPT), posisi penggunaan pestisida kimia sintetik adalah...',
    options: mc(
      [
        ['A', 'Sebagai pilihan PERTAMA yang disemprotkan setiap hari secara rutin meski tidak ada hama.'],
        ['B', 'Sebagai alternatif TERAKHIR secara bijaksana (tepat jenis, dosis, waktu, sasaran) apabila populasi OPT telah melampaui Ambang Pengendalian/Ekonomi setelah cara budidaya sehat, pengendalian hayati, dan mekanis diterapkan.'],
        ['C', 'Digunakan dengan mencampur sebanyak mungkin jenis racun sekaligus agar lebih ampuh.'],
        ['D', 'Disemprotkan tepat satu jam sebelum panen agar buah terlihat mengilap.'],
        ['E', 'PHT melarang pemanfaatan musuh alami hama seperti predator dan parasitoid.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Empat prinsip PHT: (1) Budidaya tanaman sehat, (2) Pelestarian musuh alami, (3) Pengamatan rutin mingguan, dan (4) Petani sebagai ahli PHT. Pestisida kimia adalah langkah terakhir saat populasi melewati ambang ekonomi.',
  },
  {
    code: 'SKB-HUT-08',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Penyuluhan Pertanian (Anjangsana & Demplot)',
    difficulty: 'Mudah',
    question_text:
      'Metode penyuluhan pertanian berupa pembuatan petak percontohan budidaya varietas unggul langsung di lahan petani agar petani lain melihat bukti nyata hasilnya disebut...',
    options: mc(
      [
        ['A', 'Demplot (Demonstration Plot)'],
        ['B', 'Karantina Pelabuhan'],
        ['C', 'Sensus Agraria'],
        ['D', 'Inspeksi Mendadak'],
        ['E', 'Embargo Pangan'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Demplot (petak percontohan) sangat efektif mempercepat adopsi inovasi pertanian karena petani percaya pada bukti konkret ("seeing is believing") di kondisi lahan nyata mereka.',
  },
  {
    code: 'SKB-HUT-09',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Medik Veteriner — Zoonosis & One Health',
    difficulty: 'Menengah',
    question_text:
      'Pendekatan kolaboratif lintas sektor antara kesehatan manusia, kesehatan hewan, dan kesehatan lingkungan untuk mencegah penyakit zoonosis (seperti Rabies, Antraks, dan Flu Burung) disebut...',
    options: mc(
      [
        ['A', 'One Health'],
        ['B', 'Monokultur'],
        ['C', 'Deforestasi'],
        ['D', 'Eutrofikasi'],
        ['E', 'Bioakumulasi'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Konsep One Health mengakui keterkaitan erat kesehatan manusia, hewan (ternak/satwa liar), dan ekosistem dalam pengendalian zoonosis dan resistensi antimikroba.',
  },
  {
    code: 'SKB-HUT-10',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Kelautan & Perikanan — WPPNRI',
    difficulty: 'Menengah',
    question_text:
      'Untuk pengelolaan sumber daya ikan secara terukur dan berkelanjutan, perairan Indonesia dibagi oleh Kementerian Kelautan dan Perikanan (KKP) menjadi berapa Wilayah Pengelolaan Perikanan Negara Republik Indonesia (WPPNRI)?',
    options: mc(
      [
        ['A', '3 WPPNRI'],
        ['B', '5 WPPNRI'],
        ['C', '11 WPPNRI (WPPNRI 571–573 dan 711–718)'],
        ['D', '20 WPPNRI'],
        ['E', '38 WPPNRI'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Perairan laut Indonesia terbagi atas 11 WPPNRI (571 Selat Malaka, 572, 573 Samudra Hindia, serta 711–718 dari Laut Natuna Utara hingga Laut Arafura) sebagai basis kebijakan Penangkapan Ikan Terukur (PIT).',
  },
  {
    code: 'SKB-HUT-11',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Pengawasan Perikanan — IUU Fishing',
    difficulty: 'Mudah',
    question_text:
      'Dalam pengawasan sumber daya kelautan dan perikanan, istilah "IUU Fishing" merujuk pada praktik penangkapan ikan yang bersifat...',
    options: mc(
      [
        ['A', 'Illegal (melanggar hukum/tanpa izin), Unreported (tidak dilaporkan/dipalsukan), dan Unregulated (tidak diatur/melanggar kaidah konservasi).'],
        ['B', 'International, Unified, and Unlimited Fishing.'],
        ['C', 'Penangkapan ikan tradisional ramah lingkungan di bawah 5 GT.'],
        ['D', 'Budidaya ikan air tawar menggunakan kolam bioflok.'],
        ['E', 'Ekspor produk perikanan bersertifikat mutu HACCP.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'IUU Fishing (Illegal, Unreported, and Unregulated Fishing) mengancam stok ikan lestari dan kedaulatan maritim, sehingga diawasi ketat menggunakan kapal pengawas, VMS (Vessel Monitoring System), dan patroli udara.',
  },
  {
    code: 'SKB-HUT-12',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Akuakultur — Kualitas Air & Biosekuriti',
    difficulty: 'Menengah',
    question_text:
      'Parameter kualitas air kritis dalam budidaya perikanan intensif (seperti udang vaname atau ikan nila) yang jika kadarnya terlalu rendah (< 3 mg/L) dapat menyebabkan stres massal hingga kematian ikan adalah...',
    options: mc(
      [
        ['A', 'DO (Dissolved Oxygen / Oksigen Terlarut)'],
        ['B', 'Kadar amonia bebas (NH₃) yang tinggi'],
        ['C', 'Kekeruhan lumpur pekat'],
        ['D', 'Kadar logam berat merkuri'],
        ['E', 'Sampah plastik mikro'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Dissolved Oxygen (DO) ideal umumnya ≥ 4–5 mg/L untuk mendukung respirasi ikan/udang dan bakteri pengurai amonia. Sebaliknya, amonia bebas (NH₃) bersifat toksik dan harus dijaga serendah mungkin.',
  },
  {
    code: 'SKB-HUT-13',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Konservasi — CITES (Perdagangan Satwa Liar)',
    difficulty: 'Menengah',
    question_text:
      'Dalam konvensi internasional CITES terkait perdagangan tumbuhan dan satwa liar, spesies yang sangat terancam punah (seperti Harimau Sumatera dan Badak Jawa) dan dilarang keras untuk diperdagangkan secara komersial masuk dalam kategori...',
    options: mc(
      [
        ['A', 'Appendix I'],
        ['B', 'Appendix II'],
        ['C', 'Appendix III'],
        ['D', 'Non-Appendix'],
        ['E', 'Domesticated List'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'CITES Appendix I = spesies terancam punah, perdagangan komersial internasional dilarang (kecuali kondisi sangat khusus non-komersial/riset). Appendix II = perdagangan dikontrol ketat dengan kuota/izin agar tidak punah.',
  },
  {
    code: 'SKB-HUT-14',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Pertanian Berkelanjutan — Pemupukan Berimbang',
    difficulty: 'Mudah',
    question_text:
      'Tiga unsur hara makro primer utama (NPK) yang paling dibutuhkan tanaman pangan untuk pertumbuhan vegetatif, perakaran/pembungaan, serta pengisian buah/biji adalah...',
    options: mc(
      [
        ['A', 'Nitrogen (N), Fosfor (P), dan Kalium (K)'],
        ['B', 'Natrium (Na), Perak (Ag), dan Karbon monoksida (CO)'],
        ['C', 'Nikel (Ni), Plumbum (Pb), dan Klorin (Cl)'],
        ['D', 'Neon (Ne), Platinum (Pt), dan Kripton (Kr)'],
        ['E', 'Merkuri (Hg), Arsenik (As), dan Kadmium (Cd)'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'N (Nitrogen) untuk pertumbuhan daun/vegetatif, P (Fosfor) untuk perkembangan akar, pembungaan & energi (ATP), dan K (Kalium) untuk ketahanan penyakit serta kualitas buah/biji.',
  },
  {
    code: 'SKB-HUT-15',
    exam_type: 'SKB',
    category: 'KEHUTANAN_PANGAN',
    subtopic: 'Mutu Produk Perikanan — HACCP',
    difficulty: 'Menengah',
    question_text:
      'Sistem manajemen keamanan pangan berbasis pencegahan risiko biologis, kimia, dan fisik pada titik kendali kritis dalam pengolahan hasil perikanan ekspor disebut...',
    options: mc(
      [
        ['A', 'HACCP (Hazard Analysis and Critical Control Points)'],
        ['B', 'FIFO Logistik'],
        ['C', 'GDP Makro'],
        ['D', 'GPS Navigasi'],
        ['E', 'PUEBI'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'HACCP adalah standar internasional pengendalian mutu & keamanan pangan perikanan (rantai dingin/cold chain, sanitasi, batas kritis mikroba/histamin) yang wajib dipenuhi Unit Pengolahan Ikan (UPI).',
  },

  // ===================== KEIMIGRASIAN & PEMASYARAKATAN (15 SOAL) =====================
  {
    code: 'SKB-IMP-01',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'UU Pemasyarakatan Baru (UU No. 22/2022)',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan UU No. 22 Tahun 2022 tentang Pemasyarakatan, tujuan utama penyelenggaraan sistem pemasyarakatan modern di Indonesia adalah...',
    options: mc(
      [
        ['A', 'Memberikan hukuman fisik seberat mungkin sebagai bentuk balas dendam negara.'],
        ['B', 'Memberikan jaminan perlindungan terhadap hak Tahanan dan Anak, meningkatkan kualitas kepribadian dan kemandirian Warga Binaan agar menyadari kesalahan, memperbaiki diri, dan tidak mengulangi tindak pidana sehingga dapat diterima kembali oleh masyarakat (reintegrasi sosial).'],
        ['C', 'Mengisolasi narapidana selamanya tanpa hak kunjungan maupun pembinaan.'],
        ['D', 'Menggantikan tugas kepolisian dalam melakukan penyidikan tindak pidana di luar lapas.'],
        ['E', 'Mewajibkan seluruh narapidana bekerja tanpa hak remisi.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Sistem Pemasyarakatan Indonesia menganut filosofi reintegrasi sosial dan penghormatan HAM (UU No. 22 Tahun 2022), bukan sistem kepenjaraan balas dendam.',
  },
  {
    code: 'SKB-IMP-02',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Perbedaan Lapas, Rutan, dan Bapas',
    difficulty: 'Mudah',
    question_text:
      'Perbedaan fungsi utama antara Rutan, Lapas, dan Bapas dalam sistem pemasyarakatan adalah...',
    options: mc(
      [
        ['A', 'Rutan (Rumah Tahanan Negara) adalah tempat tersangka/terdakwa ditahan selama proses penyidikan/penuntutan/persidangan; Lapas adalah tempat pembinaan narapidana yang putusannya sudah inkracht; Bapas (Balai Pemasyarakatan) melaksanakan pembimbingan kemasyarakatan dan penelitian kemasyarakatan (Litmas).'],
        ['B', 'Lapas khusus untuk tamu asing, sedangkan Rutan khusus untuk pegawai kantor.'],
        ['C', 'Bapas adalah pengadilan khusus kasus narkotika.'],
        ['D', 'Rutan hanya menampung narapidana seumur hidup yang sudah berkekuatan hukum tetap.'],
        ['E', 'Ketiganya memiliki tugas dan penghuni yang persis sama.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Rutan = pelayanan tahanan (belum inkracht); Lapas = pembinaan narapidana (sudah inkracht); Bapas = Litmas, pendampingan, pembimbingan, dan pengawasan klien pemasyarakatan (mis. PB/CB).',
  },
  {
    code: 'SKB-IMP-03',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Pengamanan Lapas/Rutan — Deteksi Dini Kamtib',
    difficulty: 'Menengah',
    question_text:
      'Tiga kunci Pemasyarakatan Maju (+ Back to Basics) dalam menjaga keamanan dan ketertiban (Kamtib) di Lapas dan Rutan adalah...',
    options: mc(
      [
        ['A', 'Deteksi dini gangguan keamanan dan ketertiban, pemberantasan peredaran narkoba, serta sinergi dengan aparat penegak hukum lainnya.'],
        ['B', 'Membiarkan pengunjung masuk tanpa pemeriksaan badan dan barang.'],
        ['C', 'Mengizinkan penggunaan ponsel pribadi secara bebas di dalam blok hunian.'],
        ['D', 'Menghapus jadwal penggeledahan rutin blok hunian agar penghuni nyaman.'],
        ['E', 'Menutup seluruh komunikasi dengan kepolisian dan BNN setempat.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      '3+1 Kunci Pemasyarakatan Maju: (1) Deteksi dini gangguan kamtib, (2) Berantas narkoba (Halinar — HP, Pungli, Narkoba), (3) Sinergi dengan APH, ditambah (+1) Back to Basics (kepatuhan SOP).',
  },
  {
    code: 'SKB-IMP-04',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Hak Bersyarat Narapidana (Remisi, PB, CB)',
    difficulty: 'Menengah',
    question_text:
      'Syarat dasar yang wajib dipenuhi oleh Narapidana menurut UU No. 22 Tahun 2022 untuk memperoleh hak bersyarat seperti Remisi, Asimilasi, atau Pembebasan Bersyarat (PB) adalah...',
    options: mc(
      [
        ['A', 'Membayar sejumlah uang pelicin kepada petugas jaga.'],
        ['B', 'Berkelakuan baik, aktif mengikuti program pembinaan, dan telah menunjukkan penurunan tingkat risiko (sesuai hasil asesmen) serta memenuhi syarat administratif/substantif masa pidana.'],
        ['C', 'Memiliki surat rekomendasi dari tokoh publik meskipun sering melanggar tata tertib lapas.'],
        ['D', 'Baru menjalani 1 minggu masa pidana untuk seluruh jenis kejahatan.'],
        ['E', 'Tidak perlu mengikuti program pembinaan apa pun.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Pasal 10 UU 22/2022 menetapkan syarat hak bersyarat narapidana secara objektif dan transparan: berkelakuan baik (tidak tercatat di Register F), aktif ikut pembinaan, dan menunjukkan penurunan tingkat risiko.',
  },
  {
    code: 'SKB-IMP-05',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Penggeledahan & Pencegahan Barang Terlarang',
    difficulty: 'Mudah',
    question_text:
      'Saat bertugas di pintu utama (P2U) Rutan/Lapas, seorang pengunjung menolak tas dan makanannya diperiksa dengan alasan ia adalah kerabat pejabat setempat. Sikap Pengaman Pemasyarakatan yang paling profesional sesuai SOP adalah...',
    options: mc(
      [
        ['A', 'Meloloskannya tanpa pemeriksaan demi menghormati relasinya dengan pejabat.'],
        ['B', 'Tetap tegas namun sopan menjelaskan bahwa pemeriksaan badan dan barang di P2U berlaku wajib bagi seluruh pengunjung tanpa pengecualian demi keselamatan dan keamanan bersama di dalam Lapas/Rutan.'],
        ['C', 'Memarahinya dengan suara keras lalu merusak barang bawaannya.'],
        ['D', 'Meminta uang imbalan agar tasnya tidak perlu dibuka.'],
        ['E', 'Meninggalkan pos P2U dan membiarkan pengunjung masuk sendiri.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Pintu Utama (P2U) adalah benteng pertahanan pertama Lapas/Rutan. Pemeriksaan wajib dilaksanakan konsisten, humanis, dan tanpa diskriminasi demi mencegah penyelundupan narkoba, sajam, atau alat komunikasi ilegal.',
  },
  {
    code: 'SKB-IMP-06',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Pembinaan Narapidana (Kepribadian vs Kemandirian)',
    difficulty: 'Mudah',
    question_text:
      'Pelatihan keterampilan kerja seperti pertukangan, menjahit, pertanian, dan tata boga di dalam Lapas agar Warga Binaan mampu hidup mandiri secara ekonomi setelah bebas termasuk program...',
    options: mc(
      [
        ['A', 'Pembinaan Kemandirian'],
        ['B', 'Pengasingan Disiplin'],
        ['C', 'Penyelidikan Kriminal'],
        ['D', 'Pemeriksaan Keimigrasian'],
        ['E', 'Deportasi'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pembinaan di Lapas terbagi dua: Pembinaan Kepribadian (mental, kerohanian, kesadaran berbangsa & hukum) dan Pembinaan Kemandirian (keterampilan kerja & kewirausahaan untuk bekal reintegrasi).',
  },
  {
    code: 'SKB-IMP-07',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'UU Keimigrasian (UU No. 6/2011) - 4 Fungsi Keimigrasian',
    difficulty: 'Mudah',
    question_text:
      'Menurut UU No. 6 Tahun 2011 tentang Keimigrasian, empat fungsi utama Keimigrasian (Catur Fungsi Imigrasi) adalah...',
    options: mc(
      [
        ['A', 'Pelayanan masyarakat, penegakan hukum, keamanan negara, dan fasilitator pembangunan kesejahteraan masyarakat.'],
        ['B', 'Pemungutan pajak bumi, penangkapan ikan, pemadaman kebakaran, dan pengadilan agama.'],
        ['C', 'Hanya menerbitkan paspor wisata saja tanpa fungsi pengawasan orang asing.'],
        ['D', 'Pengelolaan bandara, penjualan tiket pesawat, dan perhotelan.'],
        ['E', 'Pengawasan lalu lintas darat, pembangunan pelabuhan, dan bea cukai.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Empat fungsi Keimigrasian: (1) Pelayanan Masyarakat, (2) Penegakan Hukum, (3) Keamanan Negara, dan (4) Fasilitator Pembangunan Kesejahteraan Masyarakat (kebijakan selective policy).',
  },
  {
    code: 'SKB-IMP-08',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Kebijakan Selektif Keimigrasian (Selective Policy)',
    difficulty: 'Menengah',
    question_text:
      'Makna prinsip "Selective Policy" dalam penyelenggaraan keimigrasian Indonesia terhadap masuk dan tinggalnya Warga Negara Asing (WNA) adalah...',
    options: mc(
      [
        ['A', 'Menutup total pintu masuk Indonesia bagi seluruh warga negara asing tanpa pengecualian.'],
        ['B', 'Hanya orang asing yang memberikan manfaat (ekonomi, investasi, pariwisata, iptek) serta tidak membahayakan keamanan dan ketertiban umum yang diizinkan masuk dan berada di wilayah Indonesia.'],
        ['C', 'Mengizinkan seluruh orang asing masuk tanpa paspor dan tanpa pemeriksaan TPI.'],
        ['D', 'Hanya mengizinkan warga negara dari satu benua tertentu masuk ke Indonesia.'],
        ['E', 'Memberikan kewarganegaraan otomatis kepada setiap wisatawan yang tiba di bandara.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Selective Policy menyeimbangkan fungsi fasilitator pembangunan (membuka pintu bagi WNA bermanfaat/investor/turis) dengan fungsi keamanan negara (menolak WNA yang mengancam ketertiban/kedaulatan).',
  },
  {
    code: 'SKB-IMP-09',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Izin Tinggal Keimigrasian (ITK, ITAS, ITAP)',
    difficulty: 'Mudah',
    question_text:
      'Jenis izin tinggal keimigrasian yang diberikan kepada Orang Asing untuk tinggal dan berada di wilayah Indonesia untuk jangka waktu terbatas (misalnya tenaga kerja asing, pelajar, investor, atau penyatuan keluarga) disebut...',
    options: mc(
      [
        ['A', 'ITK (Izin Tinggal Kunjungan)'],
        ['B', 'ITAS / KITAS (Izin Tinggal Terbatas)'],
        ['C', 'ITAP / KITAP (Izin Tinggal Tetap)'],
        ['D', 'SPLP (Surat Perjalanan Laksana Paspor)'],
        ['E', 'SIM Internasional'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Tiga jenis izin tinggal WNA di Indonesia: ITK (kunjungan singkat/wisata/bisnis singkat), ITAS (tinggal terbatas — kerja/studi/keluarga/investor), dan ITAP (tinggal tetap jangka panjang).',
  },
  {
    code: 'SKB-IMP-10',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Tindakan Administratif Keimigrasian (TAK)',
    difficulty: 'Menengah',
    question_text:
      'Tindakan paksa oleh Pejabat Imigrasi untuk mengeluarkan Orang Asing dari wilayah Indonesia karena melakukan pelanggaran keimigrasian (seperti overstay melebihi batas atau menyalahgunakan izin tinggal) tanpa harus melalui proses peradilan pidana disebut...',
    options: mc(
      [
        ['A', 'Deportasi (bagian dari Tindakan Administratif Keimigrasian)'],
        ['B', 'Ekstradisi Pidana Internasional'],
        ['C', 'Naturalisasi'],
        ['D', 'Remisi'],
        ['E', 'Grasi'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Tindakan Administratif Keimigrasian (Pasal 75 UU 6/2011) mencakup pencantuman dalam daftar pencegahan/penangkalan, pembatasan/pembatalan izin tinggal, denda, pendetensian di Rudenim, hingga Deportasi.',
  },
  {
    code: 'SKB-IMP-11',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Pencegahan vs Penangkalan Keimigrasian',
    difficulty: 'Menengah',
    question_text:
      'Perbedaan tepat antara "Pencegahan" dan "Penangkalan" dalam hukum keimigrasian Indonesia adalah...',
    options: mc(
      [
        ['A', 'Pencegahan adalah larangan bersifat sementara terhadap orang-orang tertentu untuk KELUAR dari wilayah Indonesia (bisa WNI atau WNA), sedangkan Penangkalan adalah larangan terhadap Orang Asing untuk MASUK ke wilayah Indonesia.'],
        ['B', 'Penangkalan berlaku bagi WNI yang hendak pulang ke tanah air.'],
        ['C', 'Pencegahan adalah larangan masuk bagi WNA di bandara.'],
        ['D', 'Keduanya hanya berlaku untuk pengiriman paket logistik barang.'],
        ['E', 'Tidak ada perbedaan antara pencegahan dan penangkalan.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Cegah = dilarang KELUAR wilayah RI (mis. tersangka kasus hukum/pajak). Tangkal = WNA dilarang MASUK wilayah RI (ingat: WNI tidak boleh ditangkal masuk ke negaranya sendiri!).',
  },
  {
    code: 'SKB-IMP-12',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Pencegahan TPPO saat Wawancara Paspor & TPI',
    difficulty: 'Menengah',
    question_text:
      'Saat wawancara pembuatan paspor atau pemeriksaan keberangkatan di Tempat Pemeriksaan Imigrasi (TPI), pemohon mengaku hendak berwisata namun tidak mengetahui rencana perjalanan, tidak memiliki biaya sendiri, dan mengaku dijanjikan pekerjaan bergaji besar di luar negeri tanpa prosedur resmi. Langkah tepat Petugas Imigrasi adalah...',
    options: mc(
      [
        ['A', 'Langsung menyetujui dan menerbitkan paspor secepatnya demi target layanan harian.'],
        ['B', 'Melakukan pendalaman wawancara secara humanis, menunda/menolak permohonan atau keberangkatan apabila terindikasi kuat TPPO/PMI non-prosedural sesuai SOP, dan berkoordinasi dengan instansi terkait (BP2MI/Polri) demi melindungi WNI.'],
        ['C', 'Meminta pemohon menghafal nama hotel dulu lalu kembali besok.'],
        ['D', 'Menyita KTP pemohon secara permanen tanpa berita acara.'],
        ['E', 'Membiarkannya berangkat karena itu pilihan pribadi pemohon.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Petugas Imigrasi berperan vital sebagai garda depan pencegahan Tindak Pidana Perdagangan Orang (TPPO) dan penempatan Pekerja Migran Indonesia (PMI) non-prosedural melalui verifikasi wawancara dan profiling di kantor imigrasi & TPI.',
  },
  {
    code: 'SKB-IMP-13',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'TIMPORA (Tim Pengawasan Orang Asing)',
    difficulty: 'Mudah',
    question_text:
      'Wadah koordinasi lintas instansi (Imigrasi, Polri, TNI, Kejaksaan, BIN, Pemda, dll.) yang dibentuk untuk melakukan pengawasan terpadu terhadap keberadaan dan kegiatan Orang Asing di Indonesia disebut...',
    options: mc(
      [
        ['A', 'TIMPORA (Tim Pengawasan Orang Asing)'],
        ['B', 'P2U (Pengamanan Pintu Utama)'],
        ['C', 'Bapas'],
        ['D', 'CSIRT'],
        ['E', 'PPID'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'TIMPORA dibentuk dari tingkat pusat hingga kecamatan berdasarkan Pasal 69 UU Keimigrasian untuk sinergi pengawasan dan pertukaran informasi keberadaan/aktivitas WNA.',
  },
  {
    code: 'SKB-IMP-14',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Rudenim (Rumah Detensi Imigrasi)',
    difficulty: 'Mudah',
    question_text:
      'Unit Pelaksana Teknis keimigrasian yang berfungsi sebagai tempat penampungan sementara bagi Orang Asing yang dikenai Tindakan Administratif Keimigrasian sebelum dideportasi adalah...',
    options: mc(
      [
        ['A', 'Rudenim (Rumah Detensi Imigrasi)'],
        ['B', 'Lapas Narkotika'],
        ['C', 'Kantor Urusan Agama'],
        ['D', 'Balai Karantina Pertanian'],
        ['E', 'Pengadilan Tinggi'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Rudenim menampung sementara deteni (Orang Asing pelanggar keimigrasian) hingga proses pemulangan/deportasi ke negara asalnya terlaksana.',
  },
  {
    code: 'SKB-IMP-15',
    exam_type: 'SKB',
    category: 'IMIGRASI_PAS',
    subtopic: 'Dokumen Perjalanan — Paspor Biasa vs SPLP',
    difficulty: 'Mudah',
    question_text:
      'Dokumen pengganti paspor yang diterbitkan Perwakilan RI di luar negeri bagi WNI yang kehilangan paspornya di luar negeri atau dalam kondisi tertentu agar dapat pulang ke Indonesia disebut...',
    options: mc(
      [
        ['A', 'SPLP (Surat Perjalanan Laksana Paspor)'],
        ['B', 'KITAS'],
        ['C', 'Visa Kunjungan Saat Kedatangan (VoA)'],
        ['D', 'Kartu Keluarga'],
        ['E', 'Surat Izin Praktik'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'SPLP adalah dokumen pengganti paspor yang berlaku untuk waktu terbatas (umumnya satu kali perjalanan pulang ke Indonesia) bagi WNI yang paspornya hilang/rusak di luar negeri.',
  },
];
