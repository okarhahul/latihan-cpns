function mc(opts, correctKey) {
  return opts.map(([key, text]) => ({
    key,
    text,
    score: key === correctKey ? 5 : 0,
  }));
}

export const SKB_EXTRA_QUESTIONS = [
  // ===================== INFRASTRUKTUR & JARINGAN TAMBAHAN (10 SOAL) =====================
  {
    code: 'SKB-JAR-10',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Subnetting /28',
    difficulty: 'Menengah',
    question_text:
      'Sebuah subnet kecil untuk perangkat manajemen jaringan menggunakan prefix /28. Berapakah jumlah usable host dan subnet mask-nya?',
    options: mc(
      [
        ['A', '6 usable host; 255.255.255.248'],
        ['B', '14 usable host; 255.255.255.240'],
        ['C', '16 usable host; 255.255.255.240'],
        ['D', '30 usable host; 255.255.255.224'],
        ['E', '14 usable host; 255.255.255.224'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Prefix /28 menyisakan 4 bit host → usable host = 2^4 - 2 = 14. Oktet terakhir: 11110000₂ = 240 → 255.255.255.240.',
  },
  {
    code: 'SKB-JAR-11',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'DNS Record Types',
    difficulty: 'Mudah',
    question_text:
      'Pada konfigurasi DNS, jenis record yang berfungsi memetakan nama domain ke alamat IPv4 serta record yang menunjuk mail server domain berturut-turut adalah...',
    options: mc(
      [
        ['A', 'AAAA dan TXT'],
        ['B', 'A dan MX'],
        ['C', 'CNAME dan PTR'],
        ['D', 'NS dan SOA'],
        ['E', 'MX dan A'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'A record memetakan domain ke IPv4 (AAAA ke IPv6), sedangkan MX (Mail Exchange) menentukan server penerima email untuk domain tersebut.',
  },
  {
    code: 'SKB-JAR-12',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Port Protokol Standar',
    difficulty: 'Mudah',
    question_text:
      'Pasangan protokol jaringan dan nomor port default yang seluruhnya benar adalah...',
    options: mc(
      [
        ['A', 'SSH = 22, HTTP = 80, HTTPS = 443, DNS = 53'],
        ['B', 'SSH = 21, HTTP = 80, HTTPS = 8080, DNS = 25'],
        ['C', 'FTP = 22, SMTP = 53, HTTPS = 443, RDP = 3306'],
        ['D', 'SSH = 23, HTTP = 443, HTTPS = 80, DNS = 53'],
        ['E', 'SSH = 22, SMTP = 443, DNS = 80, PostgreSQL = 21'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Port standar: FTP (21), SSH (22), Telnet (23), SMTP (25), DNS (53), HTTP (80), HTTPS (443), MySQL (3306), RDP (3389), PostgreSQL (5432).',
  },
  {
    code: 'SKB-JAR-13',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'DMZ (Demilitarized Zone)',
    difficulty: 'Menengah',
    question_text:
      'Tujuan utama menempatkan web server publik di dalam zona DMZ (Demilitarized Zone) pada arsitektur jaringan instansi adalah...',
    options: mc(
      [
        ['A', 'Menghapus kebutuhan enkripsi TLS pada web server publik.'],
        ['B', 'Menyediakan lapisan isolasi keamanan antara internet publik dan jaringan internal (LAN/database) sehingga jika web server berhasil ditembus, penyerang tidak langsung bebas mengakses jaringan internal.'],
        ['C', 'Menggantikan fungsi DHCP server di seluruh lantai gedung.'],
        ['D', 'Membuat seluruh komputer pegawai dapat diakses langsung dari internet publik.'],
        ['E', 'Memperbesar kapasitas penyimpanan hard disk server.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'DMZ bertindak sebagai buffer zone antara jaringan eksternal tak terpercaya (internet) dan jaringan internal sensitif dengan aturan firewall ketat di kedua sisi.',
  },
  {
    code: 'SKB-JAR-14',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Load Balancer & High Availability',
    difficulty: 'Menengah',
    question_text:
      'Saat masa pendaftaran atau rilis data nasional dengan lonjakan trafik ratusan ribu pengguna bersamaan, fungsi utama Reverse Proxy / Load Balancer (seperti Nginx atau HAProxy) adalah...',
    options: mc(
      [
        ['A', 'Menyimpan seluruh tabel relasional menggantikan database server.'],
        ['B', 'Mendistribusikan permintaan klien ke beberapa server aplikasi secara merata serta melakukan health-check agar layanan tetap tersedia jika satu node gagal.'],
        ['C', 'Mengompilasi kode sumber aplikasi di browser pengguna.'],
        ['D', 'Menghapus seluruh sesi login setiap 10 detik.'],
        ['E', 'Menggantikan seluruh kabel jaringan menjadi koneksi nirkabel.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Load Balancer meningkatkan skalabilitas dan ketersediaan (High Availability) dengan menyebar trafik (round-robin, least-connections, dll.) dan mengalihkan trafik dari server yang sedang down.',
  },
  {
    code: 'SKB-JAR-15',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Routing Protokol (OSPF vs BGP)',
    difficulty: 'Sulit',
    question_text:
      'Perbedaan utama antara protokol routing OSPF dan BGP adalah...',
    options: mc(
      [
        ['A', 'OSPF adalah Interior Gateway Protocol (IGP) berbasis link-state yang digunakan di dalam satu Autonomous System (AS), sedangkan BGP adalah Exterior Gateway Protocol (EGP) yang digunakan untuk pertukaran rute antar-AS di internet.'],
        ['B', 'BGP hanya bekerja pada Layer 2 switch, sedangkan OSPF pada Layer 7.'],
        ['C', 'OSPF hanya mendukung maksimal 15 hop seperti RIP, sedangkan BGP tidak mendukung CIDR.'],
        ['D', 'BGP digunakan khusus untuk jaringan LAN rumah, sedangkan OSPF untuk backbone internet global.'],
        ['E', 'Keduanya adalah protokol routing statis yang seluruh rutenya harus diketik manual.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'OSPF (Open Shortest Path First) memakai algoritma Dijkstra (link-state) sebagai IGP internal organisasi, sedangkan BGP (Border Gateway Protocol) adalah path-vector EGP tulang punggung routing antar-ISP/AS di internet.',
  },
  {
    code: 'SKB-JAR-16',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'NAT (Network Address Translation)',
    difficulty: 'Mudah',
    question_text:
      'Fungsi utama PAT (Port Address Translation / NAT Overload) pada router gateway kantor adalah...',
    options: mc(
      [
        ['A', 'Memungkinkan banyak perangkat dengan alamat IP privat di jaringan lokal berbagi satu (atau beberapa) alamat IP publik untuk mengakses internet menggunakan pemetaan nomor port.'],
        ['B', 'Menerjemahkan nama domain menjadi alamat MAC address.'],
        ['C', 'Mengenkripsi seluruh isi hard disk komputer klien.'],
        ['D', 'Membagi bandwidth internet menjadi tepat 1 Mbps per website.'],
        ['E', 'Menggantikan fungsi sistem operasi server.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'PAT/NAT Overload mengatasi keterbatasan alamat IPv4 publik dengan memetakan banyak IP privat (RFC 1918 seperti 192.168.x.x / 10.x.x.x) ke satu IP publik dibedakan lewat nomor port sumber.',
  },
  {
    code: 'SKB-JAR-17',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Linux Server (Systemd & Troubleshooting)',
    difficulty: 'Menengah',
    question_text:
      'Pada server Linux modern berbasis systemd (Ubuntu/RHEL), perintah yang tepat untuk memeriksa status layanan `nginx` sekaligus melihat log kegagalannya adalah...',
    options: mc(
      [
        ['A', 'systemctl status nginx dan journalctl -u nginx'],
        ['B', 'chmod status nginx dan mkdir -u nginx'],
        ['C', 'ping nginx dan fdisk -l nginx'],
        ['D', 'apt remove nginx dan ls -la nginx'],
        ['E', 'ifconfig nginx dan tar -xvf nginx'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      '`systemctl status <service>` menampilkan status aktif/gagal layanan systemd, dan `journalctl -u <service>` menampilkan log detail unit layanan tersebut.',
  },
  {
    code: 'SKB-JAR-18',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Virtualisasi vs Kontainer (Docker)',
    difficulty: 'Menengah',
    question_text:
      'Keunggulan utama arsitektur kontainer (seperti Docker) dibandingkan Virtual Machine (VM) tradisional adalah...',
    options: mc(
      [
        ['A', 'Setiap kontainer membawa kernel sistem operasi sendiri secara terpisah sehingga lebih berat.'],
        ['B', 'Kontainer berbagi kernel OS host dan hanya mengisolasi ruang pengguna (process/filesystem/network), sehingga jauh lebih ringan, hemat RAM, dan cepat saat startup/scaling.'],
        ['C', 'Kontainer tidak membutuhkan sistem operasi host sama sekali.'],
        ['D', 'Kontainer tidak dapat dijalankan di atas server Linux.'],
        ['E', 'VM tidak bisa menjalankan lebih dari satu aplikasi dalam satu server fisik.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'VM memvirtualisasi perangkat keras lengkap beserta Guest OS masing-masing (via hypervisor). Kontainer berbagi kernel OS host menggunakan Linux namespaces dan cgroups sehingga ringan dan portabel.',
  },
  {
    code: 'SKB-JAR-19',
    exam_type: 'SKB',
    category: 'JARINGAN',
    subtopic: 'Disaster Recovery (RTO vs RPO)',
    difficulty: 'Menengah',
    question_text:
      'Dalam perencanaan Disaster Recovery Plan (DRP) pusat data, perbedaan antara RTO dan RPO adalah...',
    options: mc(
      [
        ['A', 'RTO adalah batas waktu maksimum yang dapat ditoleransi agar sistem kembali beroperasi setelah bencana, sedangkan RPO adalah batas maksimum kehilangan data yang dapat ditoleransi (diukur dari titik backup terakhir).'],
        ['B', 'RPO adalah kecepatan transfer kabel fiber optik, sedangkan RTO adalah kapasitas RAM server.'],
        ['C', 'RTO hanya berlaku untuk jaringan Wi-Fi, sedangkan RPO untuk perangkat cetak.'],
        ['D', 'RPO selalu lebih lama daripada masa garansi perangkat keras server.'],
        ['E', 'Keduanya merupakan protokol enkripsi jaringan VPN.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'RTO (Recovery Time Objective) = target seberapa cepat sistem pulih (mis. maks 2 jam). RPO (Recovery Point Objective) = seberapa banyak data yang boleh hilang (mis. backup tiap 15 menit → RPO 15 menit).',
  },

  // ===================== DATABASE & PEMROGRAMAN TAMBAHAN (10 SOAL) =====================
  {
    code: 'SKB-DB-11',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'SQL Kategori Perintah (DDL/DML/DCL)',
    difficulty: 'Mudah',
    question_text:
      'Manakah pengelompokan perintah SQL yang tepat ke dalam DDL, DML, dan DCL?',
    options: mc(
      [
        ['A', 'DDL: CREATE, ALTER, DROP | DML: INSERT, UPDATE, DELETE | DCL: GRANT, REVOKE'],
        ['B', 'DDL: SELECT, INSERT | DML: CREATE, DROP | DCL: COMMIT, ROLLBACK'],
        ['C', 'DDL: GRANT, REVOKE | DML: ALTER, TRUNCATE | DCL: SELECT, UPDATE'],
        ['D', 'DDL: COMMIT, SAVEPOINT | DML: CREATE, GRANT | DCL: DELETE, DROP'],
        ['E', 'DDL: UPDATE, DELETE | DML: CREATE, ALTER | DCL: INSERT, SELECT'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'DDL (Data Definition Language): CREATE, ALTER, DROP, TRUNCATE. DML (Data Manipulation Language): SELECT, INSERT, UPDATE, DELETE. DCL (Data Control Language): GRANT, REVOKE. TCL: COMMIT, ROLLBACK.',
  },
  {
    code: 'SKB-DB-12',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'SQL DELETE vs TRUNCATE vs DROP',
    difficulty: 'Menengah',
    question_text:
      'Perbedaan utama antara perintah `DELETE FROM sensus`, `TRUNCATE TABLE sensus`, dan `DROP TABLE sensus` adalah...',
    options: mc(
      [
        ['A', 'DELETE menghapus baris data (bisa memakai WHERE dan dicatat per baris di transaction log), TRUNCATE mengosongkan seluruh isi tabel dengan cepat sambil mempertahankan struktur tabel, sedangkan DROP menghapus data beserta struktur tabelnya sekaligus.'],
        ['B', 'TRUNCATE hanya menghapus satu baris berdasarkan klausa WHERE.'],
        ['C', 'DROP hanya mengosongkan data tanpa menghapus definisi kolom tabel.'],
        ['D', 'DELETE menghapus database secara keseluruhan termasuk seluruh tabel lain.'],
        ['E', 'Ketiga perintah tersebut menghasilkan efek dan kecepatan yang persis sama.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'DELETE = DML (bisa filter WHERE, memicu trigger per baris). TRUNCATE = DDL (hapus semua baris cepat, reset identity/auto-increment, struktur tetap ada). DROP = DDL (tabel lenyap beserta strukturnya).',
  },
  {
    code: 'SKB-DB-13',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Database Concurrency & Deadlock',
    difficulty: 'Menengah',
    question_text:
      'Kondisi di mana Transaksi A mengunci Baris 1 dan menunggu Baris 2, sementara pada saat bersamaan Transaksi B mengunci Baris 2 dan menunggu Baris 1 sehingga keduanya saling menunggu tanpa henti disebut...',
    options: mc(
      [
        ['A', 'Normalization'],
        ['B', 'Deadlock'],
        ['C', 'Sharding'],
        ['D', 'Indexing'],
        ['E', 'Replication'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Deadlock terjadi karena circular wait antar transaksi yang saling memegang lock resource yang dibutuhkan pihak lain. DBMS mengatasinya dengan deadlock detection (memilih satu victim untuk di-rollback) atau lock timeout.',
  },
  {
    code: 'SKB-DB-14',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'RDBMS vs NoSQL',
    difficulty: 'Mudah',
    question_text:
      'Kapan penggunaan database NoSQL (seperti Document Store MongoDB atau Key-Value Redis) lebih diunggulkan dibanding RDBMS tradisional?',
    options: mc(
      [
        ['A', 'Saat membutuhkan struktur skema fleksibel/semi-terstruktur, caching berlatensi sangat rendah (in-memory), atau skalabilitas horizontal masif pada data tidak terstruktur.'],
        ['B', 'Saat seluruh data wajib memiliki banyak relasi foreign key kompleks dan transaksi finansial ketat lintas puluhan tabel.'],
        ['C', 'Saat ukuran data hanya 50 baris statis di komputer pribadi.'],
        ['D', 'Karena NoSQL tidak pernah memerlukan memori RAM.'],
        ['E', 'Karena NoSQL otomatis memperbaiki bug kode frontend.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'NoSQL unggul untuk fleksibilitas skema (JSON dokumen), caching ultra-cepat (Redis), atau horizontal scaling masif. RDBMS (PostgreSQL/MySQL) tetap utama untuk integritas relasional dan transaksi ACID kompleks.',
  },
  {
    code: 'SKB-DB-15',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Prinsip SOLID (Software Engineering)',
    difficulty: 'Menengah',
    question_text:
      'Dalam prinsip desain berorientasi objek SOLID, huruf "S" (Single Responsibility Principle) menyatakan bahwa...',
    options: mc(
      [
        ['A', 'Seluruh kode aplikasi harus ditulis di dalam satu file tunggal.'],
        ['B', 'Setiap kelas atau modul sebaiknya hanya memiliki satu tanggung jawab utama (satu alasan untuk berubah) agar mudah dipelihara dan diuji.'],
        ['C', 'Satu aplikasi hanya boleh digunakan oleh satu pengguna dalam satu waktu.'],
        ['D', 'Setiap fungsi hanya boleh memiliki maksimal satu variabel lokal.'],
        ['E', 'Database hanya boleh memiliki satu tabel utama.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'SOLID: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion. SRP membuat kode modular, mudah dibaca, dan tidak rapuh saat ada perubahan fitur.',
  },
  {
    code: 'SKB-DB-16',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Struktur Data (Hash Table vs Linked List)',
    difficulty: 'Menengah',
    question_text:
      'Struktur data yang memberikan waktu pencarian (lookup) rata-rata O(1) berdasarkan pasangan kunci-nilai (key-value) menggunakan fungsi hash adalah...',
    options: mc(
      [
        ['A', 'Singly Linked List'],
        ['B', 'Hash Table / Hash Map'],
        ['C', 'Stack'],
        ['D', 'Queue'],
        ['E', 'Unsorted Array'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Hash Table memetakan key langsung ke indeks bucket lewat fungsi hash sehingga pencarian, penyisipan, dan penghapusan rata-rata O(1). Linked List membutuhkan O(n) untuk pencarian.',
  },
  {
    code: 'SKB-DB-17',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Algoritma Graph (BFS vs DFS)',
    difficulty: 'Menengah',
    question_text:
      'Untuk menemukan lintasan terpendek (jumlah langkah/edge paling sedikit) pada graf tak berbobot (unweighted graph), algoritma penelusuran yang tepat beserta struktur data bantunya adalah...',
    options: mc(
      [
        ['A', 'Breadth-First Search (BFS) menggunakan Queue'],
        ['B', 'Depth-First Search (DFS) menggunakan Queue'],
        ['C', 'Quick Sort menggunakan Stack'],
        ['D', 'Binary Search menggunakan Linked List'],
        ['E', 'Bubble Sort menggunakan Array'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'BFS menelusuri simpul lapis demi lapis (level-by-level) menggunakan Queue (FIFO), sehingga menjamin lintasan terpendek pada graf tak berbobot. DFS menggunakan Stack/rekursi.',
  },
  {
    code: 'SKB-DB-18',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'CI/CD (DevOps)',
    difficulty: 'Mudah',
    question_text:
      'Manfaat utama penerapan pipeline CI/CD (Continuous Integration / Continuous Delivery) pada pengembangan aplikasi pemerintahan adalah...',
    options: mc(
      [
        ['A', 'Menghilangkan kebutuhan pengujian perangkat lunak sebelum rilis.'],
        ['B', 'Mengotomatiskan proses build, pengujian otomatis (automated testing), dan deployment secara konsisten sehingga mempercepat rilis sekaligus mengurangi risiko human error.'],
        ['C', 'Membuat source code tidak perlu disimpan di version control seperti Git.'],
        ['D', 'Menggantikan seluruh fungsi server database dengan file teks biasa.'],
        ['E', 'Mewajibkan pembaruan sistem dilakukan manual lewat flashdisk setiap bulan.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'CI secara otomatis memvalidasi integrasi kode lewat build & automated test tiap commit/PR; CD mengotomatiskan proses rilis ke staging/produksi dengan cepat dan konsisten.',
  },
  {
    code: 'SKB-DB-19',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Arsitektur Monolith vs Microservices',
    difficulty: 'Menengah',
    question_text:
      'Kelebihan sekaligus tantangan utama arsitektur Microservices dibandingkan arsitektur Monolith adalah...',
    options: mc(
      [
        ['A', 'Kelebihan: setiap layanan dapat diskalakan dan di-deploy secara independen; Tantangan: kompleksitas jaringan terdistribusi, pemantauan (observability), dan konsistensi data antarlayanan lebih tinggi.'],
        ['B', 'Kelebihan: tidak memerlukan API atau komunikasi jaringan sama sekali; Tantangan: hanya bisa ditulis dalam satu bahasa pemrograman.'],
        ['C', 'Microservices selalu lebih sederhana dioperasikan untuk tim kecil beranggotakan 1 orang.'],
        ['D', 'Monolith tidak bisa dijalankan di server Linux.'],
        ['E', 'Microservices menghapus kebutuhan backup database.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Microservices memberi skalabilitas dan isolasi rilis per layanan, namun membawa trade-off kompleksitas operasional (network latency, distributed tracing, eventual consistency).',
  },
  {
    code: 'SKB-DB-20',
    exam_type: 'SKB',
    category: 'DATABASE_DEV',
    subtopic: 'Pengujian Perangkat Lunak (Testing)',
    difficulty: 'Mudah',
    question_text:
      'Jenis pengujian perangkat lunak yang dilakukan tanpa melihat kode sumber internal aplikasi (fokus memverifikasi kesesuaian input dan output terhadap spesifikasi pengguna) disebut...',
    options: mc(
      [
        ['A', 'White-box Testing'],
        ['B', 'Black-box Testing'],
        ['C', 'Code Refactoring'],
        ['D', 'Static Code Compilation'],
        ['E', 'Database Sharding'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Black-box testing menguji fungsionalitas berdasarkan spesifikasi input/output tanpa memeriksa struktur kode internal. White-box testing memeriksa alur logika dan cabang kode di dalam program.',
  },

  // ===================== KEAMANAN INFORMASI & SIBER TAMBAHAN (10 SOAL) =====================
  {
    code: 'SKB-SEC-09',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'IDS vs IPS',
    difficulty: 'Menengah',
    question_text:
      'Perbedaan mendasar antara IDS (Intrusion Detection System) dan IPS (Intrusion Prevention System) pada keamanan jaringan adalah...',
    options: mc(
      [
        ['A', 'IDS bersifat pasif—mendeteksi dan mengirim peringatan (alert) atas aktivitas mencurigakan, sedangkan IPS dipasang inline dan secara aktif dapat memblokir/menjatuhkan paket serangan secara real-time.'],
        ['B', 'IDS hanya melindungi laptop pribadi, sedangkan IPS hanya untuk ponsel pintar.'],
        ['C', 'IPS tidak dapat mendeteksi pola serangan siber sama sekali.'],
        ['D', 'IDS menggantikan seluruh fungsi antivirus dan firewall secara otomatis.'],
        ['E', 'Tidak ada perbedaan fungsi di antara keduanya.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'IDS memantau salinan trafik dan memberikan alert kepada tim SOC; IPS berada di jalur trafik (inline) sehingga bisa langsung memblokir koneksi berbahaya.',
  },
  {
    code: 'SKB-SEC-10',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'Zero Trust Architecture',
    difficulty: 'Menengah',
    question_text:
      'Prinsip inti dari model keamanan siber "Zero Trust Architecture" adalah...',
    options: mc(
      [
        ['A', 'Semua perangkat yang sudah berada di dalam jaringan LAN kantor otomatis dipercaya penuh tanpa verifikasi ulang.'],
        ['B', '"Never trust, always verify" — setiap permintaan akses (baik dari luar maupun dalam jaringan) harus selalu diautentikasi, diotorisasi, dan diverifikasi secara berkelanjutan dengan hak akses minimal.'],
        ['C', 'Memutuskan seluruh koneksi internet kantor agar tidak pernah diserang.'],
        ['D', 'Menghapus password dan menggantinya dengan akses tamu terbuka.'],
        ['E', 'Hanya memercayai sistem operasi buatan satu vendor tertentu.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Zero Trust mengasumsikan jaringan internal pun bisa terkompromi, sehingga verifikasi identitas (MFA), status perangkat, dan least privilege diberlakukan pada setiap akses.',
  },
  {
    code: 'SKB-SEC-11',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'Autentikasi (MFA / 2FA)',
    difficulty: 'Mudah',
    question_text:
      'Manakah contoh penerapan Multi-Factor Authentication (MFA) yang benar-benar menggabungkan dua faktor autentikasi BERBEDA?',
    options: mc(
      [
        ['A', 'Memasukkan password dan menjawab pertanyaan keamanan nama ibu kandung.'],
        ['B', 'Memasukkan password (something you know) ditambah kode OTP dari aplikasi authenticator/token fisik (something you have).'],
        ['C', 'Memasukkan password dua kali berturut-turut di halaman login.'],
        ['D', 'Menggunakan username huruf besar dan PIN 4 angka.'],
        ['E', 'Login memakai email kantor dan nomor induk pegawai.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Tiga kategori faktor autentikasi: Something you know (password/PIN), Something you have (hardware key/authenticator app), Something you are (biometrik). Password + pertanyaan keamanan sama-sama "something you know", bukan MFA sejati.',
  },
  {
    code: 'SKB-SEC-12',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'UU PDP - Data Pribadi Bersifat Spesifik',
    difficulty: 'Menengah',
    question_text:
      'Menurut Pasal 4 ayat (2) UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), manakah yang termasuk kategori Data Pribadi yang bersifat SPESIFIK?',
    options: mc(
      [
        ['A', 'Nama lengkap dan jenis kelamin saja.'],
        ['B', 'Data dan informasi kesehatan, data biometrik, data genetika, catatan kejahatan, data anak, dan data keuangan pribadi.'],
        ['C', 'Nama kota tempat tinggal dan kode pos publik.'],
        ['D', 'Judul publikasi ilmiah yang sudah terbit terbuka.'],
        ['E', 'Alamat situs web resmi instansi pemerintah.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'UU PDP membagi Data Pribadi menjadi: (1) Bersifat Umum (nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan) dan (2) Bersifat Spesifik (kesehatan, biometrik, genetika, catatan kejahatan, data anak, keuangan pribadi, dll.) yang berisiko dampak lebih besar jika bocor.',
  },
  {
    code: 'SKB-SEC-13',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'Tanda Tangan Digital & PKI',
    difficulty: 'Menengah',
    question_text:
      'Dalam infrastruktur kunci publik (PKI), bagaimana cara kerja verifikasi tanda tangan digital (digital signature) untuk menjamin keutuhan dan nir-sangkal (non-repudiation)?',
    options: mc(
      [
        ['A', 'Pengirim menandatangani hash dokumen menggunakan KUNCI PRIVAT miliknya, dan penerima memverifikasinya menggunakan KUNCI PUBLIK pengirim.'],
        ['B', 'Pengirim menandatangani dokumen dengan kunci publik penerima, lalu penerima membukanya dengan kunci publik pengirim.'],
        ['C', 'Pengirim menempelkan gambar pindaian tanda tangan PNG ke file PDF.'],
        ['D', 'Dokumen dikirim dalam bentuk plaintext tanpa hashing.'],
        ['E', 'Pengirim membagikan kunci privatnya kepada seluruh penerima agar bisa dicek.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Tanda tangan digital mengenkripsi nilai hash dokumen dengan kunci privat penanda tangan. Siapa pun dapat memverifikasi keaslian dan integritasnya dengan kunci publik yang tersertifikasi CA (mis. BSrE BSSN).',
  },
  {
    code: 'SKB-SEC-14',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'SIEM & SOC',
    difficulty: 'Mudah',
    question_text:
      'Fungsi utama sistem SIEM (Security Information and Event Management) di Security Operations Center (SOC) instansi adalah...',
    options: mc(
      [
        ['A', 'Mengumpulkan, memusatkan, dan mengorelasikan log keamanan dari berbagai server, firewall, dan aplikasi secara real-time untuk mendeteksi anomali serta membantu investigasi insiden.'],
        ['B', 'Mendesain antarmuka UI/UX situs web instansi.'],
        ['C', 'Menggantikan seluruh fungsi basis data relasional aplikasi.'],
        ['D', 'Mengompresi gambar beresolusi tinggi sebelum diunggah ke portal berita.'],
        ['E', 'Mengelola daftar kehadiran apel pagi pegawai.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'SIEM (seperti Wazuh, Elastic SIEM, Splunk) melakukan log aggregation, correlation, alerting, dan mendukung analisis forensik/compliance tim SOC.',
  },
  {
    code: 'SKB-SEC-15',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'JWT & Session Security',
    difficulty: 'Menengah',
    question_text:
      'Mengapa menyimpan token sesi login pada cookie dengan atribut `HttpOnly`, `Secure`, dan `SameSite=Lax/Strict` direkomendasikan pada aplikasi web modern?',
    options: mc(
      [
        ['A', 'HttpOnly mencegah pencurian cookie lewat JavaScript (XSS), Secure memastikan cookie hanya dikirim lewat HTTPS, dan SameSite membantu memitigasi serangan CSRF.'],
        ['B', 'Atribut HttpOnly membuat cookie bisa dibaca lebih cepat oleh skrip pihak ketiga.'],
        ['C', 'Atribut Secure mengizinkan pengiriman token melalui koneksi HTTP tak terenkripsi.'],
        ['D', 'Atribut SameSite menghapus kebutuhan autentikasi pengguna.'],
        ['E', 'Cookie dengan HttpOnly otomatis terenkripsi AES-256 di sisi browser.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Kombinasi `HttpOnly` (blokir akses `document.cookie`), `Secure` (wajib HTTPS), dan `SameSite` (batasi pengiriman cookie lintas situs) melindungi sesi pengguna dari XSS dan CSRF.',
  },
  {
    code: 'SKB-SEC-16',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'OWASP Top 10 - Broken Access Control (IDOR)',
    difficulty: 'Menengah',
    question_text:
      'Seorang pengguna yang login sebagai `user_id=105` mencoba mengubah URL API menjadi `/api/profil/106` dan ternyata berhasil melihat data pribadi milik pengguna lain. Kerentanan ini dikenal sebagai...',
    options: mc(
      [
        ['A', 'IDOR (Insecure Direct Object Reference) — bagian dari Broken Access Control'],
        ['B', 'Buffer Overflow'],
        ['C', 'DNS Cache Poisoning'],
        ['D', 'ARP Spoofing'],
        ['E', 'Man-in-the-Middle'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'IDOR terjadi ketika server gagal memverifikasi otorisasi kepemilikan objek pada sisi backend (seharusnya mengecek apakah resource milik `req.user.id` atau user memiliki peran admin).',
  },
  {
    code: 'SKB-SEC-17',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'Penanganan Insiden Ransomware',
    difficulty: 'Menengah',
    question_text:
      'Langkah pertama yang paling tepat (tahap Containment) ketika sebuah komputer server atau workstation terdeteksi terinfeksi ransomware aktif di jaringan kantor adalah...',
    options: mc(
      [
        ['A', 'Segera membayar tebusan kepada penyerang agar kunci dekripsi dikirimkan.'],
        ['B', 'Mengisolasi perangkat terinfeksi dari jaringan (cabut LAN / matikan Wi-Fi / isolasi VLAN) tanpa langsung memformat bukti log, lalu lapor ke tim CSIRT untuk investigasi dan pemulihan dari backup bersih.'],
        ['C', 'Memasang hard disk eksternal berisi seluruh backup kantor ke komputer terinfeksi untuk mengecek datanya.'],
        ['D', 'Membiarkannya tetap terhubung ke jaringan sambil menunggu jam pulang kantor.'],
        ['E', 'Mengirim file yang terenkripsi ke grup chat seluruh pegawai.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Tahap containment memutus penyebaran lateral ke perangkat/server lain dan menjaga backup offline tetap aman, sembari mempertahankan artefak untuk analisis insiden sebelum recovery dari backup bersih.',
  },
  {
    code: 'SKB-SEC-18',
    exam_type: 'SKB',
    category: 'CYBER_SECURITY',
    subtopic: 'BSSN & CSIRT Pemerintahan',
    difficulty: 'Mudah',
    question_text:
      'Tim khusus di lingkungan instansi pemerintah yang dibentuk untuk menerima, meninjau, dan menanggapi laporan serta insiden keamanan siber berkoordinasi dengan BSSN disebut...',
    options: mc(
      [
        ['A', 'CSIRT (Computer Security Incident Response Team)'],
        ['B', 'DBMS (Database Management System)'],
        ['C', 'ISP (Internet Service Provider)'],
        ['D', 'DNS (Domain Name System)'],
        ['E', 'CDN (Content Delivery Network)'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'CSIRT (Tim Tanggap Insiden Siber) dibentuk di kementerian/lembaga/pemda (termasuk BPS-CSIRT) dan diregistrasi bersama BSSN (Gov-CSIRT Indonesia) untuk penanganan insiden siber.',
  },

  // ===================== SPBE, SATU DATA & PRANKOM BPS TAMBAHAN (10 SOAL) =====================
  {
    code: 'SKB-GOV-09',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Satu Data Indonesia - Peran Walidata vs Produsen Data',
    difficulty: 'Menengah',
    question_text:
      'Dalam tata kelola Satu Data Indonesia (Perpres No. 39 Tahun 2019), perbedaan peran antara Produsen Data dan Walidata adalah...',
    options: mc(
      [
        ['A', 'Produsen Data adalah unit pada instansi pusat/daerah yang menghasilkan data sesuai kewenangannya, sedangkan Walidata adalah unit yang melaksanakan pengumpulan, pemeriksaan kesesuaian prinsip SDI, dan pengelolaan data dari Produsen Data untuk disebarluaskan.'],
        ['B', 'Walidata hanya bertugas membeli server fisik, sedangkan Produsen Data adalah masyarakat umum.'],
        ['C', 'Produsen Data selalu dijabat oleh Bappenas, sedangkan Walidata selalu dijabat oleh Kemenkeu.'],
        ['D', 'Walidata menghasilkan data mentah lapangan, sedangkan Produsen Data mempublikasikan portal web.'],
        ['E', 'Tidak ada perbedaan peran karena keduanya merupakan jabatan yang sama.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Perpres 39/2019 membagi peran secara jelas: Pembina Data (tetapkan standar & metadata — BPS untuk data statistik), Walidata (periksa kualitas, kelola, sebarluaskan data instansi), dan Produsen Data (unit penghasil data).',
  },
  {
    code: 'SKB-GOV-10',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'SPBE - Pusat Data Nasional & JIP',
    difficulty: 'Menengah',
    question_text:
      'Sesuai Perpres No. 95 Tahun 2018 tentang SPBE, tiga komponen utama Infrastruktur SPBE Nasional terdiri atas...',
    options: mc(
      [
        ['A', 'Pusat Data Nasional (PDN), Jaringan Intra Pemerintah (JIP), dan Sistem Penghubung Layanan Pemerintah (SPLP).'],
        ['B', 'Laptop Pegawai, Proyektor Rapat, dan Printer Kantor.'],
        ['C', 'Media Sosial Resmi, Siaran Televisi, dan Koran Nasional.'],
        ['D', 'Kabel Fiber Optik, Tower Seluler, dan Satelit Komersial Swasta.'],
        ['E', 'Website Berita, Email Pribadi, dan Aplikasi Pesan Instan.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pasal 27 Perpres No. 95 Tahun 2018 menetapkan Infrastruktur SPBE Nasional meliputi: (1) Pusat Data Nasional, (2) Jaringan Intra Pemerintah, dan (3) Sistem Penghubung Layanan Pemerintah (untuk integrasi API antarinstansi).',
  },
  {
    code: 'SKB-GOV-11',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Jabfung Pranata Komputer - Jenjang Kategori Keahlian',
    difficulty: 'Mudah',
    question_text:
      'Berdasarkan PermenPAN-RB No. 32 Tahun 2020, urutan jenjang Jabatan Fungsional Pranata Komputer kategori KEAHLIAN (untuk lulusan S-1/D-IV) dari yang paling awal hingga tertinggi adalah...',
    options: mc(
      [
        ['A', 'Terampil → Mahir → Penyelia'],
        ['B', 'Ahli Pertama → Ahli Muda → Ahli Madya → Ahli Utama'],
        ['C', 'Junior → Senior → Principal → Direktur'],
        ['D', 'Pelaksana → Pengawas → Administrator → Pimpinan Tinggi'],
        ['E', 'Ahli Pratama → Ahli Menengah → Ahli Puncak'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Kategori Keterampilan (D-III): Terampil, Mahir, Penyelia. Kategori Keahlian (S-1/D-IV): Ahli Pertama (Gol. III/a–III/b), Ahli Muda, Ahli Madya, dan Ahli Utama.',
  },
  {
    code: 'SKB-GOV-12',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Sistem Statistik Nasional & BPS',
    difficulty: 'Menengah',
    question_text:
      'Menurut UU No. 16 Tahun 1997 tentang Statistik, jenis statistik yang penyelenggaraannya menjadi tanggung jawab khusus Badan Pusat Statistik (BPS) dan bertujuan untuk keperluan luas pemerintah serta masyarakat disebut...',
    options: mc(
      [
        ['A', 'Statistik Dasar'],
        ['B', 'Statistik Sektoral'],
        ['C', 'Statistik Khusus'],
        ['D', 'Statistik Komersial'],
        ['E', 'Statistik Internal'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'UU No. 16 Tahun 1997 membagi 3 jenis statistik: Statistik Dasar (diselenggarakan BPS, mis. Sensus Penduduk, inflasi, PDB), Statistik Sektoral (instansi pemerintah untuk tugas masing-masing), dan Statistik Khusus (masyarakat/lembaga riset/swasta).',
  },
  {
    code: 'SKB-GOV-13',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'GSBPM (Proses Bisnis Statistik BPS)',
    difficulty: 'Sulit',
    question_text:
      'Model referensi internasional yang diadopsi BPS untuk menstandarkan tahapan proses bisnis produksi data statistik (Specify Needs, Design, Build, Collect, Process, Analyse, Disseminate, Evaluate) adalah...',
    options: mc(
      [
        ['A', 'GSBPM (Generic Statistical Business Process Model)'],
        ['B', 'OSI Layer Model'],
        ['C', 'Waterfall Hardware Model'],
        ['D', 'TCP/IP Suite'],
        ['E', 'CAP Theorem'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'GSBPM (dikembangkan UNECE) memiliki 8 fase utama produksi statistik yang menjadi acuan modernisasi proses bisnis dan pengembangan sistem informasi statistik di BPS.',
  },
  {
    code: 'SKB-GOV-14',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Metadata & Interoperabilitas',
    difficulty: 'Mudah',
    question_text:
      'Dalam konteks Satu Data Indonesia dan pengolahan data BPS, yang dimaksud dengan "Metadata" adalah...',
    options: mc(
      [
        ['A', 'Data yang berukuran lebih dari 1 terabyte.'],
        ['B', 'Informasi terstruktur yang mendeskripsikan, menjelaskan, dan memudahkan pencarian, penggunaan, maupun pengelolaan suatu data ("data tentang data").'],
        ['C', 'Salinan cadangan database yang disimpan di luar negeri.'],
        ['D', 'Data mentah yang belum dibersihkan dari duplikasi.'],
        ['E', 'Perangkat lunak antivirus khusus server statistik.'],
      ],
      'B'
    ),
    correct_key: 'B',
    explanation:
      'Metadata adalah informasi dalam bentuk struktur dan format baku untuk menggambarkan data, menjelaskan data, serta memudahkan pencarian, penggunaan, dan pengelolaan informasi data (mis. definisi variabel, metodologi, sumber, periode).',
  },
  {
    code: 'SKB-GOV-15',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'ITIL - SLA vs OLA',
    difficulty: 'Menengah',
    question_text:
      'Dalam manajemen layanan TI (ITIL), perbedaan antara SLA (Service Level Agreement) dan OLA (Operational Level Agreement) adalah...',
    options: mc(
      [
        ['A', 'SLA adalah kesepakatan tingkat layanan antara penyedia layanan TI dengan pelanggan/pengguna layanan, sedangkan OLA adalah kesepakatan kerja internal antar-tim di dalam organisasi TI guna mendukung tercapainya SLA.'],
        ['B', 'SLA hanya berlaku untuk perangkat keras, sedangkan OLA hanya untuk perangkat lunak open-source.'],
        ['C', 'OLA dibuat bersama vendor eksternal, sedangkan SLA dibuat bersama auditor pajak.'],
        ['D', 'SLA tidak mencantumkan target waktu pemulihan atau uptime layanan.'],
        ['E', 'Keduanya tidak berhubungan dengan kualitas layanan TI.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'SLA = perjanjian dengan pelanggan/unit bisnis; OLA = perjanjian internal antar-tim TI (mis. Helpdesk & Tim Jaringan); UC (Underpinning Contract) = perjanjian dengan vendor/pihak ketiga eksternal.',
  },
  {
    code: 'SKB-GOV-16',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Manajemen Risiko SPBE',
    difficulty: 'Menengah',
    question_text:
      'Berdasarkan Pedoman Manajemen Risiko SPBE (PermenPAN-RB No. 5 Tahun 2020), urutan tahapan utama dalam proses manajemen risiko SPBE yang benar adalah...',
    options: mc(
      [
        ['A', 'Penetapan Konteks → Penilaian Risiko (Identifikasi, Analisis, Evaluasi) → Penanganan Risiko → Pemantauan dan Reviu'],
        ['B', 'Penghapusan Server → Pengadaan Baru → Penilaian Risiko'],
        ['C', 'Penanganan Risiko → Pemantauan → Penetapan Konteks → Identifikasi'],
        ['D', 'Audit Eksternal → Rilis Aplikasi → Perencanaan Anggaran'],
        ['E', 'Pengkodean → Pengujian → Penetapan Konteks'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Mengacu pada ISO 31000 & PermenPAN-RB No. 5/2020: Penetapan Konteks → Penilaian Risiko (Identifikasi, Analisis, Evaluasi) → Penanganan/Mitigasi Risiko → Pemantauan dan Reviu, disertai Komunikasi & Konsultasi.',
  },
  {
    code: 'SKB-GOV-17',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'Audit TIK SPBE',
    difficulty: 'Menengah',
    question_text:
      'Sesuai Perpres No. 95 Tahun 2018 tentang SPBE, ruang lingkup Audit Teknologi Informasi dan Komunikasi (Audit TIK) meliputi tiga aspek utama, yaitu...',
    options: mc(
      [
        ['A', 'Audit Infrastruktur SPBE, Audit Aplikasi SPBE, dan Audit Keamanan SPBE.'],
        ['B', 'Audit Keuangan Daerah, Audit Pajak, dan Audit Bea Cukai.'],
        ['C', 'Audit Bangunan Gedung, Audit Kendaraan Dinas, dan Audit Gudang.'],
        ['D', 'Audit Media Sosial, Audit Kehumasan, dan Audit Protokoler.'],
        ['E', 'Audit Presensi, Audit Cuti, dan Audit Pensiun.'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'Pasal 55 Perpres No. 95 Tahun 2018 menetapkan Audit TIK SPBE terdiri dari: (1) Audit Infrastruktur SPBE, (2) Audit Aplikasi SPBE, dan (3) Audit Keamanan SPBE (yang dikoordinasikan BSSN untuk keamanan dan BRIN/lembaga terakreditasi untuk infrastruktur & aplikasi).',
  },
  {
    code: 'SKB-GOV-18',
    exam_type: 'SKB',
    category: 'SPBE_PRANKOM',
    subtopic: 'ITIL - Change Management',
    difficulty: 'Mudah',
    question_text:
      'Dalam manajemen perubahan TI (Change Management ITIL), perubahan besar pada sistem produksi yang berdampak tinggi (misal migrasi database inti) harus ditinjau dan disetujui terlebih dahulu oleh...',
    options: mc(
      [
        ['A', 'CAB (Change Advisory Board)'],
        ['B', 'Pengguna akhir secara acak'],
        ['C', 'Satu orang developer tanpa dokumentasi rollback'],
        ['D', 'Vendor penyedia listrik gedung'],
        ['E', 'Tim humas media sosial'],
      ],
      'A'
    ),
    correct_key: 'A',
    explanation:
      'CAB (Change Advisory Board) mengevaluasi dampak bisnis, risiko teknis, jadwal jendela pemeliharaan, dan rencana rollback sebelum menyetujui Normal/Major Change pada sistem produksi.',
  },
];
