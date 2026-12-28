function mc(opts, correctKey) {
  return opts.map(([key, text]) => ({
    key,
    text,
    score: key === correctKey ? 5 : 0,
  }));
}

export const SKB_QUESTIONS = [
  // ===================== INFRASTRUKTUR & JARINGAN (9 SOAL) =====================
  {
    code: 'SKB-JAR-01',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Subnetting CIDR',
    difficulty: 'Menengah',
    question_text:
      'Berapakah jumlah alamat IP host yang dapat digunakan (usable host) serta subnet mask untuk blok jaringan dengan notasi CIDR /26?',
    options: mc(
      [
        ['A', '30 usable host; 255.255.255.224'],
        ['B', '62 usable host; 255.255.255.192'],
        ['C', '64 usable host; 255.255.255.192'],
        ['D', '126 usable host; 255.255.255.128'],
        ['E', '62 usable host; 255.255.255.240'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Prefix /26 menyisakan 32 - 26 = 6 bit host. Jumlah usable host = 2^6 - 2 = 64 - 2 = 62 (dikurangi 1 network ID dan 1 broadcast). Oktet terakhir subnet mask: 11000000₂ = 192 → 255.255.255.192.',
  },
  {
    code: 'SKB-JAR-02',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Subnetting Network & Broadcast',
    difficulty: 'Menengah',
    question_text:
      'Sebuah server aplikasi memiliki alamat IP 192.168.10.70/27. Alamat network dan alamat broadcast dari subnet tempat server tersebut berada berturut-turut adalah...',
    options: mc(
      [
        ['A', '192.168.10.0 dan 192.168.10.127'],
        ['B', '192.168.10.32 dan 192.168.10.63'],
        ['C', '192.168.10.64 dan 192.168.10.95'],
        ['D', '192.168.10.64 dan 192.168.10.127'],
        ['E', '192.168.10.68 dan 192.168.10.71'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Prefix /27 memiliki ukuran blok 2^(32-27) = 32. Blok subnetnya: 0–31, 32–63, 64–95, dst. Karena 70 berada pada rentang 64–95, maka Network ID = 192.168.10.64 dan Broadcast = 192.168.10.95.',
  },
  {
    code: 'SKB-JAR-03',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Model OSI 7 Layer',
    difficulty: 'Mudah',
    question_text:
      'Pada model referensi OSI 7 Layer, lapisan yang bertanggung jawab menentukan jalur pengiriman paket antarjaringan (routing) dan pengalamatan logis (IP Address) adalah...',
    options: mc(
      [
        ['A', 'Layer 2 — Data Link'],
        ['B', 'Layer 3 — Network'],
        ['C', 'Layer 4 — Transport'],
        ['D', 'Layer 5 — Session'],
        ['E', 'Layer 7 — Application'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Layer 3 (Network Layer) menangani pengalamatan logis (IPv4/IPv6) dan routing antarjaringan (perangkat: Router). Layer 2 menangani MAC Address/Switch, dan Layer 4 menangani port & reliabilitas (TCP/UDP).',
  },
  {
    code: 'SKB-JAR-04',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Protokol TCP vs UDP',
    difficulty: 'Mudah',
    question_text:
      'Manakah pasangan protokol lapisan Transport dan contoh penggunaannya yang paling tepat?',
    options: mc(
      [
        ['A', 'UDP bersifat connection-oriented dengan 3-way handshake, cocok untuk transfer file HTTPS.'],
        ['B', 'TCP menjamin pengiriman paket berurutan dan reliabel (3-way handshake), cocok untuk HTTP/HTTPS dan SSH; sedangkan UDP ber-overhead rendah untuk DNS query dan streaming real-time.'],
        ['C', 'TCP tidak melakukan pengecekan ulang paket hilang agar latensi minimal pada VoIP.'],
        ['D', 'UDP menjamin pengiriman ulang paket yang rusak secara otomatis pada layer Transport.'],
        ['E', 'ICMP merupakan protokol layer Transport utama untuk transfer basis data.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'TCP bersifat connection-oriented (SYN, SYN-ACK, ACK), menjamin urutan dan pengiriman ulang paket hilang (cocok untuk web/HTTPS, SSH, DB). UDP bersifat connectionless dan cepat (cocok untuk DNS, DHCP, VoIP, video streaming).',
  },
  {
    code: 'SKB-JAR-05',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'RAID Storage',
    difficulty: 'Menengah',
    question_text:
      'Sebuah server database instansi membutuhkan performa baca/tulis tinggi sekaligus toleransi kegagalan disk dengan efisiensi kapasitas yang baik menggunakan minimal 3 buah hard disk (tetap berjalan jika 1 disk rusak). Level RAID yang paling tepat adalah...',
    options: mc(
      [
        ['A', 'RAID 0 (Striping)'],
        ['B', 'RAID 1 (Mirroring)'],
        ['C', 'RAID 5 (Striping with Distributed Parity)'],
        ['D', 'JBOD (Just a Bunch of Disks)'],
        ['E', 'Single Disk tanpa RAID'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'RAID 5 membutuhkan minimal 3 disk, menggunakan striping dengan parity terdistribusi (kapasitas efektif N-1 disk), serta tahan terhadap kegagalan 1 disk. RAID 0 tidak punya redundansi; RAID 1 memakai 50% kapasitas untuk mirroring.',
  },
  {
    code: 'SKB-JAR-06',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Strategi Backup 3-2-1',
    difficulty: 'Mudah',
    question_text:
      'Dalam manajemen pusat data (data center), prinsip strategi pencadangan "Backup 3-2-1" berarti...',
    options: mc(
      [
        ['A', 'Backup dilakukan 3 kali sehari, disimpan 2 minggu, oleh 1 administrator.'],
        ['B', 'Memiliki 3 salinan data, pada 2 jenis media penyimpanan berbeda, dengan minimal 1 salinan disimpan di lokasi terpisah (offsite).'],
        ['C', 'Menggunakan 3 server produksi, 2 firewall, dan 1 router cadangan.'],
        ['D', 'Menyimpan 3 file log, 2 snapshot VM, dan 1 ISO sistem operasi pada hard disk yang sama.'],
        ['E', 'Melakukan full backup 3 bulan sekali, incremental 2 hari sekali, dan differential 1 jam sekali.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Aturan 3-2-1 Backup: minimal 3 salinan data (1 data utama + 2 backup), disimpan pada 2 tipe media berbeda (mis. NAS + tape/cloud), dan minimal 1 salinan berada di lokasi offsite untuk mitigasi bencana fisik/ransomware.',
  },
  {
    code: 'SKB-JAR-07',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Linux Server Administration',
    difficulty: 'Menengah',
    question_text:
      'Administrator server Linux menjalankan perintah `chmod 750 backup.sh`. Hak akses yang dihasilkan pada berkas `backup.sh` adalah...',
    options: mc(
      [
        ['A', 'Owner: rwx, Group: rwx, Others: r-x'],
        ['B', 'Owner: rwx, Group: r-x, Others: ---'],
        ['C', 'Owner: rw-, Group: r-x, Others: ---'],
        ['D', 'Owner: rwx, Group: r--, Others: ---'],
        ['E', 'Owner: r-x, Group: rwx, Others: ---'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Nilai oktal Linux: r=4, w=2, x=1. Maka 7 = 4+2+1 (rwx untuk Owner), 5 = 4+0+1 (r-x untuk Group), dan 0 = 0 (--- tanpa akses untuk Others).',
  },
  {
    code: 'SKB-JAR-08',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'DNS, DHCP, dan NAT',
    difficulty: 'Mudah',
    question_text:
      'Protokol jaringan yang berfungsi mendistribusikan konfigurasi IP Address, subnet mask, default gateway, dan DNS server secara otomatis kepada perangkat klien dalam LAN adalah...',
    options: mc(
      [
        ['A', 'SNMP'],
        ['B', 'SMTP'],
        ['C', 'DHCP'],
        ['D', 'ARP'],
        ['E', 'BGP'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'DHCP (Dynamic Host Configuration Protocol) bekerja dengan proses DORA (Discover, Offer, Request, Acknowledge) untuk memberikan alamat IP dan parameter jaringan secara otomatis kepada klien.',
  },
  {
    code: 'SKB-JAR-09',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'VLAN & Segmentasi Jaringan',
    difficulty: 'Menengah',
    question_text:
      'Manfaat utama penerapan VLAN (Virtual Local Area Network) pada switch jaringan kantor instansi pemerintah adalah...',
    options: mc(
      [
        ['A', 'Meningkatkan kecepatan maksimum kabel fisik Ethernet dari 1 Gbps menjadi 10 Gbps.'],
        ['B', 'Memecah broadcast domain secara logis untuk meningkatkan keamanan, isolasi trafik antarunit, dan efisiensi jaringan tanpa harus membeli switch fisik terpisah.'],
        ['C', 'Menghilangkan kebutuhan alamat IP pada seluruh komputer di dalam kantor.'],
        ['D', 'Menggantikan fungsi enkripsi HTTPS pada aplikasi web internal.'],
        ['E', 'Menghubungkan langsung LAN kantor ke internet tanpa memerlukan router atau NAT.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'VLAN (IEEE 802.1Q) memisahkan satu switch fisik menjadi beberapa broadcast domain secara logis (mis. VLAN Server, VLAN Pegawai, VLAN Tamu) untuk isolasi keamanan dan pengurangan trafik broadcast.',
  },

  // ===================== DATABASE & PEMROGRAMAN (10 SOAL) =====================
  {
    code: 'SKB-DB-01',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'SQL JOIN',
    difficulty: 'Mudah',
    question_text:
      'Terdapat tabel `pegawai` dan tabel `riwayat_diklat`. Jika Anda ingin menampilkan SELURUH pegawai beserta data diklatnya, termasuk pegawai yang BELUM PERNAH mengikuti diklat (nilai kolom diklat tampil NULL), klausa JOIN yang paling tepat adalah...',
    options: mc(
      [
        ['A', 'INNER JOIN'],
        ['B', 'LEFT JOIN (dari pegawai ke riwayat_diklat)'],
        ['C', 'RIGHT JOIN (dari pegawai ke riwayat_diklat)'],
        ['D', 'CROSS JOIN'],
        ['E', 'SELF JOIN'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'LEFT JOIN (LEFT OUTER JOIN) mengembalikan seluruh baris dari tabel kiri (`pegawai`) dan baris yang cocok dari tabel kanan (`riwayat_diklat`); jika tidak ada kecocokan, kolom tabel kanan diisi NULL.',
  },
  {
    code: 'SKB-DB-02',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'SQL WHERE vs HAVING',
    difficulty: 'Menengah',
    question_text:
      'Perbedaan utama antara klausa `WHERE` dan `HAVING` dalam kueri SQL adalah...',
    options: mc(
      [
        ['A', 'WHERE hanya dapat digunakan pada tipe data teks, sedangkan HAVING hanya untuk angka.'],
        ['B', 'WHERE menyaring baris data SEBELUM pengelompokan (GROUP BY), sedangkan HAVING menyaring hasil agregasi SETELAH pengelompokan (GROUP BY).'],
        ['C', 'HAVING selalu dieksekusi lebih awal daripada FROM dan JOIN.'],
        ['D', 'WHERE mendukung fungsi agregat seperti COUNT() dan SUM() secara langsung, sedangkan HAVING tidak.'],
        ['E', 'Keduanya identik dan selalu dapat dipertukarkan tanpa mengubah hasil kueri.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Urutan eksekusi SQL: FROM/JOIN → WHERE (filter baris individual) → GROUP BY → HAVING (filter grup/fungsi agregat seperti COUNT(*)>5) → SELECT → ORDER BY.',
  },
  {
    code: 'SKB-DB-03',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Normalisasi Basis Data (1NF–3NF)',
    difficulty: 'Menengah',
    question_text:
      'Sebuah tabel sudah memenuhi 2NF, namun memiliki kolom `kode_provinsi` (non-key) yang menentukan kolom `nama_provinsi` (non-key lainnya), padahal Primary Key tabel tersebut adalah `id_responden`. Anomali ketergantungan transitif ini diselesaikan dengan menormalisasi tabel ke tahap...',
    options: mc(
      [
        ['A', 'Unnormalized Form (UNF)'],
        ['B', 'First Normal Form (1NF)'],
        ['C', 'Second Normal Form (2NF)'],
        ['D', 'Third Normal Form (3NF)'],
        ['E', 'Denormalisasi Penuh'],
      ],
      'D'
    ),
    correct_key: 'D',
    explanation:
      'Third Normal Form (3NF) mengharuskan tabel sudah 2NF dan tidak memiliki ketergantungan transitif (atribut non-key tidak boleh bergantung pada atribut non-key lain). Solusinya memisahkan tabel referensi `provinsi(kode_provinsi, nama_provinsi)`.',
  },
  {
    code: 'SKB-DB-04',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Transaksi Basis Data (ACID)',
    difficulty: 'Mudah',
    question_text:
      'Dalam konsep transaksi basis data ACID, properti yang menjamin bahwa seluruh operasi dalam satu transaksi berhasil sepenuhnya (commit) atau dibatalkan seluruhnya (rollback) bila terjadi kegagalan di tengah proses adalah...',
    options: mc(
      [
        ['A', 'Atomicity'],
        ['B', 'Consistency'],
        ['C', 'Isolation'],
        ['D', 'Durability'],
        ['E', 'Availability'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Atomicity ("all or nothing") menjamin transaksi tidak pernah tereksekusi setengah jalan. Consistency menjaga integritas constraint, Isolation mencegah interferensi transaksi paralel, dan Durability memastikan data tetap tersimpan setelah commit meski listrik padam.',
  },
  {
    code: 'SKB-DB-05',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Database Indexing',
    difficulty: 'Menengah',
    question_text:
      'Pernyataan yang paling akurat mengenai penggunaan indeks (B-Tree Index) pada tabel relasional berukuran jutaan baris adalah...',
    options: mc(
      [
        ['A', 'Menambahkan indeks pada seluruh kolom tabel selalu mempercepat operasi INSERT, UPDATE, dan DELETE.'],
        ['B', 'Indeks mempercepat pencarian (SELECT/WHERE/JOIN) secara signifikan, namun menambah ruang penyimpanan dan sedikit overhead saat operasi tulis (INSERT/UPDATE/DELETE).'],
        ['C', 'Indeks menghapus kebutuhan Primary Key pada tabel.'],
        ['D', 'Indeks hanya berguna pada tabel dengan jumlah baris kurang dari 100.'],
        ['E', 'Indeks otomatis mengenkripsi isi kolom agar aman dari SQL Injection.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Indeks mempercepat kueri baca (dari full table scan O(n) menjadi O(log n) pada B-Tree), tetapi memiliki trade-off berupa tambahan storage dan waktu pembaruan struktur indeks saat data diubah.',
  },
  {
    code: 'SKB-DB-06',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Pemrograman Berorientasi Objek (OOP)',
    difficulty: 'Mudah',
    question_text:
      'Kemampuan suatu method dengan nama yang sama untuk memiliki perilaku implementasi berbeda pada kelas turunan (method overriding) dalam OOP disebut...',
    options: mc(
      [
        ['A', 'Encapsulation'],
        ['B', 'Polymorphism'],
        ['C', 'Composition'],
        ['D', 'Serialization'],
        ['E', 'Normalization'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Polymorphism memungkinkan satu antarmuka/nama method memiliki banyak bentuk perilaku berbeda (melalui overriding pada subclass atau overloading). Encapsulation menyembunyikan detail internal melalui access modifier.',
  },
  {
    code: 'SKB-DB-07',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Algoritma & Kompleksitas Big-O',
    difficulty: 'Menengah',
    question_text:
      'Manakah pernyataan yang benar mengenai struktur data dan kompleksitas waktu (Big-O) berikut?',
    options: mc(
      [
        ['A', 'Binary Search pada array terurut memiliki kompleksitas waktu terburuk O(log n).'],
        ['B', 'Stack menggunakan prinsip FIFO (First In, First Out), sedangkan Queue menggunakan LIFO.'],
        ['C', 'Linear Search pada array tak terurut selalu lebih cepat daripada Binary Search pada array terurut berukuran 1 juta elemen.'],
        ['D', 'Bubble Sort memiliki kompleksitas waktu rata-rata O(n log n).'],
        ['E', 'Akses elemen berdasarkan indeks pada array memiliki kompleksitas O(n).'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Binary Search membagi ruang pencarian menjadi dua di setiap langkah sehingga kompleksitas terburuknya O(log n). Stack = LIFO, Queue = FIFO, Bubble Sort rata-rata O(n²), dan akses indeks array = O(1).',
  },
  {
    code: 'SKB-DB-08',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'SDLC & Agile/Scrum',
    difficulty: 'Mudah',
    question_text:
      'Dalam kerangka kerja Scrum, peran yang bertanggung jawab memaksimalkan nilai produk serta mengelola dan memprioritaskan Product Backlog adalah...',
    options: mc(
      [
        ['A', 'Scrum Master'],
        ['B', 'Product Owner'],
        ['C', 'Database Administrator'],
        ['D', 'Quality Assurance Lead'],
        ['E', 'Network Engineer'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Product Owner mengelola visi produk dan prioritas Product Backlog. Scrum Master memfasilitasi proses Scrum dan menghilangkan hambatan tim, sedangkan Developers membangun increment produk.',
  },
  {
    code: 'SKB-DB-09',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'REST API & HTTP Methods',
    difficulty: 'Menengah',
    question_text:
      'Pada desain RESTful API, metode HTTP yang secara standar bersifat *idempotent* (pemanggilan berulang menghasilkan status resource yang sama) untuk mengganti keseluruhan resource serta kode status HTTP untuk "Unauthorized" berturut-turut adalah...',
    options: mc(
      [
        ['A', 'POST dan 403'],
        ['B', 'PUT dan 401'],
        ['C', 'POST dan 401'],
        ['D', 'PATCH dan 404'],
        ['E', 'GET dan 500'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'PUT bersifat idempotent dan dipakai mengganti keseluruhan resource (POST tidak idempotent). Kode 401 Unauthorized menandakan autentikasi belum/tidak valid, sedangkan 403 Forbidden menandakan sudah login tetapi tidak punya hak akses.',
  },
  {
    code: 'SKB-DB-10',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Version Control (Git)',
    difficulty: 'Mudah',
    question_text:
      'Dalam alur kerja Git, fungsi perintah `git pull` secara default setara dengan gabungan dua perintah berikut...',
    options: mc(
      [
        ['A', 'git add dan git commit'],
        ['B', 'git fetch dan git merge'],
        ['C', 'git clone dan git push'],
        ['D', 'git init dan git checkout'],
        ['E', 'git stash dan git reset'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      '`git pull` mengunduh perubahan terbaru dari remote repository (`git fetch`) lalu langsung menggabungkannya ke branch aktif lokal (`git merge`).',
  },

  // ===================== KEAMANAN INFORMASI & SIBER (8 SOAL) =====================
  {
    code: 'SKB-SEC-01',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'CIA Triad',
    difficulty: 'Mudah',
    question_text:
      'Serangan DDoS (Distributed Denial of Service) yang membanjiri server portal layanan data sehingga masyarakat tidak dapat mengakses situs tersebut terutama melanggar pilar CIA Triad bagian...',
    options: mc(
      [
        ['A', 'Confidentiality'],
        ['B', 'Integrity'],
        ['C', 'Availability'],
        ['D', 'Non-repudiation'],
        ['E', 'Authentication'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Availability (Ketersediaan) menjamin sistem dan data dapat diakses pengguna yang berhak kapan pun dibutuhkan. DDoS melumpuhkan ketersediaan layanan. (Confidentiality = kerahasiaan, Integrity = keutuhan data).',
  },
  {
    code: 'SKB-SEC-02',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'OWASP Top 10 - SQL Injection',
    difficulty: 'Menengah',
    question_text:
      'Cara mitigasi paling efektif di tingkat kode aplikasi untuk mencegah kerentanan SQL Injection (SQLi) adalah...',
    options: mc(
      [
        ['A', 'Menggabungkan string input pengguna langsung ke kueri SQL menggunakan operator `+` setelah menghapus tanda spasi.'],
        ['B', 'Menggunakan Prepared Statements / Parameterized Queries sehingga input pengguna selalu diperlakukan sebagai data, bukan bagian sintaks SQL.'],
        ['C', 'Menyembunyikan nama tabel database di dalam file JavaScript frontend.'],
        ['D', 'Mengubah metode form HTML dari GET menjadi POST saja.'],
        ['E', 'Mengaktifkan kompresi GZIP pada web server.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Prepared Statements / Parameterized Queries memisahkan struktur perintah SQL dari nilai parameter input sehingga karakter khusus seperti tanda kutip (`\' OR 1=1--`) tidak pernah dieksekusi sebagai kode SQL.',
  },
  {
    code: 'SKB-SEC-03',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'OWASP Top 10 - XSS & CSRF',
    difficulty: 'Menengah',
    question_text:
      'Perbedaan utama antara serangan XSS (Cross-Site Scripting) dan CSRF (Cross-Site Request Forgery) adalah...',
    options: mc(
      [
        ['A', 'XSS menyuntikkan skrip berbahaya yang dieksekusi di browser korban (memanfaatkan kepercayaan pengguna terhadap situs), sedangkan CSRF memaksa browser korban mengirim permintaan tidak sah ke situs tempat korban sudah login (memanfaatkan kepercayaan situs terhadap browser).'],
        ['B', 'XSS hanya menyerang server database, sedangkan CSRF hanya menyerang router jaringan.'],
        ['C', 'CSRF dicegah dengan output encoding HTML, sedangkan XSS hanya dicegah dengan SSL/TLS.'],
        ['D', 'Keduanya hanya dapat dicegah dengan memperbesar kapasitas RAM server.'],
        ['E', 'XSS selalu membutuhkan akses fisik ke komputer server.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'XSS mengeksekusi skrip (biasanya JS) di sisi klien untuk mencuri cookie/session atau memanipulasi DOM (mitigasi: output encoding, CSP, HttpOnly cookie). CSRF memanfaatkan sesi login aktif korban untuk mengirim aksi tanpa izin (mitigasi: anti-CSRF token & SameSite cookie).',
  },
  {
    code: 'SKB-SEC-04',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'Kriptografi & Password Storage',
    difficulty: 'Menengah',
    question_text:
      'Praktik keamanan terbaik (best practice) untuk menyimpan kata sandi (password) pengguna di dalam database aplikasi web adalah...',
    options: mc(
      [
        ['A', 'Menyimpannya dalam bentuk plaintext agar admin mudah membantu saat pengguna lupa password.'],
        ['B', 'Mengenkripsinya dengan Base64 agar tidak terbaca secara langsung.'],
        ['C', 'Melakukan hashing satu arah menggunakan algoritma khusus password yang lambat dan memiliki salt unik per pengguna (seperti Argon2, bcrypt, atau scrypt).'],
        ['D', 'Menggunakan MD5 tanpa salt karena ukuran outputnya paling hemat.'],
        ['E', 'Mengenkripsi seluruh password dengan satu kunci simetris hardcoded di source code.'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'Base64 hanyalah encoding (mudah didekode), dan MD5 tanpa salt rentan terhadap rainbow table & brute-force cepat. Algoritma hashing adaptif dengan salt unik (Argon2id, bcrypt, scrypt) tahan terhadap serangan tersebut.',
  },
  {
    code: 'SKB-SEC-05',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'Enkripsi Simetris vs Asimetris',
    difficulty: 'Mudah',
    question_text:
      'Manakah pernyataan yang benar mengenai enkripsi simetris (seperti AES) dan enkripsi asimetris (seperti RSA)?',
    options: mc(
      [
        ['A', 'AES menggunakan sepasang kunci publik dan privat, sedangkan RSA hanya memakai satu kunci rahasia bersama.'],
        ['B', 'AES memakai satu kunci yang sama untuk enkripsi dan dekripsi (sangat cepat untuk data besar), sedangkan RSA memakai pasangan kunci publik-privat (cocok untuk pertukaran kunci dan tanda tangan digital).'],
        ['C', 'RSA jauh lebih cepat daripada AES untuk mengenkripsi file backup berukuran terabyte.'],
        ['D', 'Enkripsi asimetris tidak digunakan sama sekali dalam protokol HTTPS/TLS.'],
        ['E', 'Hashing SHA-256 termasuk jenis enkripsi asimetris yang bisa didekripsi kembali dengan kunci privat.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'HTTPS/TLS menggunakan kombinasi keduanya: enkripsi asimetris (RSA/ECDHE) saat handshake untuk bertukar kunci sesi secara aman, lalu enkripsi simetris (AES-GCM) yang sangat cepat untuk mengenkripsi seluruh trafik data.',
  },
  {
    code: 'SKB-SEC-06',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'UU PDP (UU No. 27 Tahun 2022)',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), apabila terjadi kegagalan pelindungan data pribadi (kebocoran data), Pengendali Data Pribadi wajib menyampaikan pemberitahuan tertulis kepada Subjek Data Pribadi dan lembaga terkait paling lambat...',
    options: mc(
      [
        ['A', '1 × 24 jam'],
        ['B', '3 × 24 jam'],
        ['C', '7 × 24 jam'],
        ['D', '14 hari kerja'],
        ['E', '30 hari kalender'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Sesuai Pasal 46 ayat (1) UU No. 27 Tahun 2022 tentang PDP, dalam hal terjadi kegagalan pelindungan Data Pribadi, Pengendali Data Pribadi wajib menyampaikan pemberitahuan secara tertulis paling lambat 3 × 24 jam.',
  },
  {
    code: 'SKB-SEC-07',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'Access Control & Least Privilege',
    difficulty: 'Mudah',
    question_text:
      'Prinsip keamanan informasi "Principle of Least Privilege" berarti...',
    options: mc(
      [
        ['A', 'Seluruh pegawai diberi hak akses administrator penuh agar pekerjaan cepat selesai.'],
        ['B', 'Setiap pengguna, akun layanan, atau proses hanya diberikan hak akses seminimal mungkin yang benar-benar diperlukan untuk menjalankan tugasnya.'],
        ['C', 'Password pengguna harus sesingkat mungkin agar mudah diingat.'],
        ['D', 'Sistem tidak memerlukan autentikasi apabila diakses dari jaringan internal kantor.'],
        ['E', 'Hak akses hanya diberikan kepada pegawai dengan masa kerja paling sedikit.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Principle of Least Privilege membatasi ruang lingkup kerusakan (blast radius) apabila sebuah akun atau layanan berhasil diambil alih oleh penyerang.',
  },
  {
    code: 'SKB-SEC-08',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'Standar ISO/IEC 27001',
    difficulty: 'Mudah',
    question_text:
      'Standar internasional yang menjadi acuan utama penerapan Sistem Manajemen Keamanan Informasi (SMKI / ISMS) di instansi pemerintah dan organisasi adalah...',
    options: mc(
      [
        ['A', 'ISO 9001'],
        ['B', 'ISO 14001'],
        ['C', 'ISO/IEC 27001'],
        ['D', 'ISO 45001'],
        ['E', 'IEEE 802.11'],
      ],
      'C'
    ),
    correct_key: 'C',
    explanation:
      'ISO/IEC 27001 adalah standar internasional untuk Information Security Management System (ISMS/SMKI) yang juga menjadi rujukan keamanan SPBE. (ISO 9001 = Manajemen Mutu, IEEE 802.11 = Wi-Fi).',
  },

  // ===================== TATA KELOLA IT PEMERINTAHAN, SPBE & PRANKOM BPS (8 SOAL) =====================
  {
    code: 'SKB-GOV-01',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Perpres SPBE (Perpres No. 95/2018)',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan Perpres No. 95 Tahun 2018 tentang Sistem Pemerintahan Berbasis Elektronik (SPBE), manakah yang merupakan 6 domain dalam Arsitektur SPBE?',
    options: mc(
      [
        ['A', 'Proses Bisnis, Data dan Informasi, Infrastruktur SPBE, Aplikasi SPBE, Keamanan SPBE, dan Layanan SPBE.'],
        ['B', 'Perangkat Keras, Perangkat Lunak, Brainware, Jaringan, Internet, dan Anggaran.'],
        ['C', 'Perencanaan, Pengadaan, Pembangunan, Pengujian, Operasional, dan Penghapusan.'],
        ['D', 'Visi, Misi, Strategi, Kebijakan, Anggaran, dan Pelaporan Keuangan.'],
        ['E', 'Data Statistik, Data Geospasial, Data Keuangan, Data Kependudukan, Data Pendidikan, dan Data Kesehatan.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pasal 7 Perpres No. 95 Tahun 2018 menetapkan 6 domain Arsitektur SPBE: (1) Proses Bisnis, (2) Data dan Informasi, (3) Infrastruktur SPBE, (4) Aplikasi SPBE, (5) Keamanan SPBE, dan (6) Layanan SPBE.',
  },
  {
    code: 'SKB-GOV-02',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Satu Data Indonesia (Perpres 39/2019)',
    difficulty: 'Menengah',
    question_text:
      'Dalam tata kelola Satu Data Indonesia (Perpres No. 39 Tahun 2019), Badan Pusat Statistik (BPS) secara nasional memegang peran utama sebagai...',
    options: mc(
      [
        ['A', 'Pembina Data Statistik tingkat pusat yang menetapkan standar data dan metadata statistik.'],
        ['B', 'Pembina Data Geospasial tunggal menggantikan BIG.'],
        ['C', 'Satu-satunya Produsen Data untuk seluruh kementerian tanpa adanya Walidata.'],
        ['D', 'Pengelola tunggal Pusat Data Nasional (PDN) menggantikan kementerian bidang komunikasi.'],
        ['E', 'Auditor keuangan negara atas belanja TIK kementerian/lembaga.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Dalam Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia, BPS ditetapkan sebagai Pembina Data Statistik tingkat pusat (BIG = Pembina Data Geospasial, Kemenkeu = Pembina Data Keuangan Negara).',
  },
  {
    code: 'SKB-GOV-03',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Prinsip Satu Data Indonesia',
    difficulty: 'Mudah',
    question_text:
      'Empat prinsip utama agar data yang dihasilkan instansi pemerintah memenuhi syarat Satu Data Indonesia (Perpres No. 39 Tahun 2019) adalah...',
    options: mc(
      [
        ['A', 'Cepat, Murah, Rahasia, dan Terpusat.'],
        ['B', 'Memenuhi Standar Data, memiliki Metadata, memenuhi kaidah Interoperabilitas Data, serta menggunakan Kode Referensi dan/atau Data Induk.'],
        ['C', 'Berformat PDF, ditandatangani basah, dicetak, dan diarsipkan secara fisik.'],
        ['D', 'Terenkripsi RSA, disimpan di cloud publik asing, berbayar, dan terbatas untuk pejabat.'],
        ['E', 'Hanya bersumber dari sensus penduduk sepuluh tahunan.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Pasal 3 Perpres No. 39 Tahun 2019 menetapkan 4 prinsip Satu Data Indonesia: (1) Standar Data, (2) Metadata, (3) Interoperabilitas Data, dan (4) Kode Referensi dan/atau Data Induk.',
  },
  {
    code: 'SKB-GOV-04',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Jabfung Pranata Komputer (PermenPAN-RB 32/2020)',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan PermenPAN-RB No. 32 Tahun 2020 tentang Jabatan Fungsional Pranata Komputer, instansi pembina Jabatan Fungsional Pranata Komputer di seluruh Indonesia adalah...',
    options: mc(
      [
        ['A', 'Badan Kepegawaian Negara (BKN)'],
        ['B', 'Badan Pusat Statistik (BPS)'],
        ['C', 'Badan Siber dan Sandi Negara (BSSN)'],
        ['D', 'Kementerian Pendayagunaan Aparatur Negara dan RB'],
        ['E', 'Badan Riset dan Inovasi Nasional (BRIN)'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Badan Pusat Statistik (BPS) adalah Instansi Pembina Jabatan Fungsional Pranata Komputer di Indonesia! (Sangat sering keluar pada SKB Pranata Komputer, apalagi melamar langsung di BPS).',
  },
  {
    code: 'SKB-GOV-05',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Unsur Kegiatan Pranata Komputer',
    difficulty: 'Menengah',
    question_text:
      'Sesuai PermenPAN-RB No. 32 Tahun 2020, tiga unsur kegiatan utama tugas Jabatan Fungsional Pranata Komputer meliputi...',
    options: mc(
      [
        ['A', 'Tata Kelola dan Tata Laksana TI, Infrastruktur TI, serta Sistem Informasi dan Multimedia.'],
        ['B', 'Keuangan Negara, Pengadaan Barang/Jasa, serta Kehumasan.'],
        ['C', 'Pengumpulan Sensus, Pemetaan Geospasial, serta Audit Kinerja.'],
        ['D', 'Perancangan Perangkat Keras, Manufaktur Chip, serta Pemasaran Digital.'],
        ['E', 'Administrasi Kepegawaian, Kearsipan Fisik, serta Protokoler Pimpinan.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pasal 6 PermenPAN-RB No. 32 Tahun 2020 membagi unsur kegiatan JF Pranata Komputer menjadi 3 rumpun utama: (1) Tata Kelola dan Tata Laksana Teknologi Informasi, (2) Infrastruktur Teknologi Informasi, dan (3) Sistem Informasi dan Multimedia.',
  },
  {
    code: 'SKB-GOV-06',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'ITIL Service Management',
    difficulty: 'Menengah',
    question_text:
      'Dalam framework ITIL (IT Infrastructure Library), perbedaan mendasar antara Incident Management dan Problem Management adalah...',
    options: mc(
      [
        ['A', 'Incident Management berfokus memulihkan layanan normal secepat mungkin (mengurangi dampak gangguan), sedangkan Problem Management berfokus menginvestigasi dan menghilangkan akar penyebab (root cause) gangguan agar tidak terulang.'],
        ['B', 'Incident Management hanya menangani perangkat keras, sedangkan Problem Management hanya menangani perangkat lunak.'],
        ['C', 'Problem Management harus selalu selesai sebelum layanan dipulihkan kepada pengguna.'],
        ['D', 'Incident Management dilakukan setahun sekali, sedangkan Problem Management dilakukan oleh pengguna akhir.'],
        ['E', 'Tidak ada perbedaan karena incident dan problem adalah istilah yang sama dalam ITIL.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Incident Management mengejar pemulihan layanan (restore service) secepatnya sesuai SLA (bisa pakai workaround). Problem Management mencari akar masalah (root cause analysis) untuk mencegah insiden berulang di masa depan.',
  },
  {
    code: 'SKB-GOV-07',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'COBIT & Tata Kelola TI',
    difficulty: 'Mudah',
    question_text:
      'Kerangka kerja (framework) yang banyak digunakan untuk tata kelola dan manajemen TI perusahaan/instansi guna menyelaraskan strategi TI dengan tujuan organisasi serta memisahkan fungsi Governance (EDM) dan Management (APO, BAI, DSS, MEA) adalah...',
    options: mc(
      [
        ['A', 'COBIT'],
        ['B', 'OWASP'],
        ['C', 'Bootstrap'],
        ['D', 'TCP/IP'],
        ['E', 'SQL-92'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'COBIT (Control Objectives for Information and Related Technologies) dari ISACA secara tegas memisahkan Governance (Evaluate, Direct, Monitor / EDM) dari Management (APO, BAI, DSS, MEA).',
  },
  {
    code: 'SKB-GOV-08',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'SPBE - Aplikasi Umum vs Aplikasi Khusus',
    difficulty: 'Menengah',
    question_text:
      'Menurut Perpres No. 95 Tahun 2018 tentang SPBE, perbedaan antara Aplikasi Umum dan Aplikasi Khusus adalah...',
    options: mc(
      [
        ['A', 'Aplikasi Umum digunakan secara berbagi pakai oleh berbagai instansi pusat dan pemda untuk proses bisnis yang sama (mis. perencanaan, kepegawaian, kearsipan), sedangkan Aplikasi Khusus dibangun untuk kebutuhan spesifik suatu instansi tertentu.'],
        ['B', 'Aplikasi Umum hanya boleh berjalan di desktop Windows, sedangkan Aplikasi Khusus wajib berbasis mobile Android.'],
        ['C', 'Aplikasi Umum tidak perlu melalui audit keamanan siber, sedangkan Aplikasi Khusus wajib diaudit.'],
        ['D', 'Aplikasi Khusus wajib dipakai oleh seluruh kementerian secara bersamaan.'],
        ['E', 'Aplikasi Umum hanya digunakan oleh masyarakat umum, bukan oleh ASN.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'SPBE mendorong efisiensi dengan menggunakan Aplikasi Umum secara berbagi pakai (shared services) antarinstansi untuk fungsi generik pemerintahan, sehingga instansi hanya membangun Aplikasi Khusus jika memiliki mandat bisnis spesifik (mis. sistem pengolahan sensus BPS).',
  },
];
