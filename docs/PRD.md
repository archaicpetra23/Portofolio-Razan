# PRD – Website Portofolio Razan Rafi Akmaluzzuhair

Product Requirements Document · v1.1 · 29 November 2026 · Pemilik: Razan Rafi Akmaluzzuhair (@archaicpetra23)

**Perubahan v1.1:** tema diganti dari "Molten Relic" menjadi **"Gothic Requiem"** (gothic emo). Palet warna baru (Bagian 6.1), font final Bodoni Moda + Italiana dengan tautan resmi (Bagian 6.2), data GitHub dan CV digabung menjadi satu (Bagian 4), tabel pembeda dan elemen visual disesuaikan (Bagian 5, 7, 9, 12, 13). Ditambahkan spesifikasi responsif dan dukungan semua perangkat (Bagian 6.5).

## 1. Ringkasan

Website portofolio satu halaman (one-page) dengan pengalaman scroll sinematik, latar fluid / liquid gelap yang bereaksi terhadap kursor, dan tipografi tipis berkontras tinggi dengan nuansa gothic emo: melankolis, puitis, dramatis, tetapi tetap rapi dan terbaca. Situs ini menampilkan Razan sebagai mahasiswa Teknologi Informasi (Pradita University) yang fokus pada backend, full-stack, dan infrastruktur (DevOps), dengan studi kasus nyata di domain sistem informasi rumah sakit dan klaim BPJS Kesehatan.

Inspirasi utama datang dari gaya "dark editorial studio" (latar gelap, fluid blur, tipografi besar, scroll reveal). Identitas visual, struktur layout, dan interaksi di PRD ini sengaja dibuat berbeda supaya hasilnya orisinal (lihat Bagian 5).

Catatan penting: referensi hanya dianalisis dari screenshot dan teks halaman. Detail animasi persisnya belum diverifikasi langsung, jadi spesifikasi motion di bawah adalah desain baru, bukan salinan.

## 2. Tujuan dan Metrik Keberhasilan

**Tujuan produk**

1. Membuat kesan pertama yang kuat dan mudah diingat dalam 5 detik pertama.
2. Menunjukkan kedalaman teknis (arsitektur, testing, dokumentasi), bukan sekadar tampilan.
3. Mengarahkan recruiter dan dosen ke 3 aksi: lihat proyek, buka GitHub, hubungi via email.
4. Berfungsi sebagai proyek showcase frontend itu sendiri.

**Metrik (3 bulan setelah rilis)**

| Metrik | Target |
|---|---|
| Lighthouse Performance (mobile) | ≥ 85 |
| Lighthouse Accessibility | ≥ 95 |
| LCP | < 2,5 detik |
| Klik ke GitHub / repo proyek | ≥ 30% pengunjung |
| Klik email / kontak | ≥ 5% pengunjung |
| Rata-rata scroll depth | ≥ 70% |

## 3. Target Audiens

- Recruiter dan HR tech untuk magang atau junior DevOps, SysAdmin, cloud infrastructure, backend, dan full-stack. Butuh info cepat: stack, proyek, kontak.
- Engineer dan hiring manager yang ingin melihat arsitektur dan kualitas kode.
- Dosen, mentor, dan komunitas kampus untuk kolaborasi dan rekomendasi.
- Calon kolaborator proyek (hackathon, open source, freelance).

## 4. Profil Pemilik

- Nama: Razan Rafi Akmaluzzuhair · handle archaicpetra23
- Kampus: Pradita University, Tangerang, Indonesia
- Fokus: backend, aplikasi full-stack, arsitektur bersih, pengujian terstruktur, dokumentasi jelas
- Domain: sistem informasi rumah sakit, Casemix, klaim BPJS Kesehatan, RBAC, integritas data
- Kontak: rafirazanakmaluzzuhair@gmail.com

**Proyek yang akan ditampilkan**

| Proyek | Ringkasan | Stack |
|---|---|---|
| Nexa | Platform Casemix dan manajemen klaim BPJS untuk rumah sakit. Multi-peran, RBAC, audit log, diuji dengan dataset simulasi 47 ribu+ pasien, Docker Compose. | Go, Gin, GORM, PostgreSQL, Vue 3, Vite, Pinia, PrimeVue |
| Casemix-Website | HMIS untuk rekam medis dan klaim BPJS. ICD-10/ICD-9 CM, monitoring INA-CBGs, dashboard real-time, deploy via Cloudflare Tunnel. | Next.js 14, TypeScript, Prisma, MySQL, Docker |

### 4.1 Pengalaman, Pendidikan, dan Keahlian

Razan punya dua sisi: membangun aplikasi (backend, full-stack) dan menjalankan infrastrukturnya (Linux, DevOps, administrasi sistem). Website memosisikan keduanya sekaligus. Seluruh data di bagian ini sudah digabung menjadi satu sumber.

Profil dan tujuan karier: mahasiswa Informatika yang tertarik pada sistem Linux, virtualisasi, teknologi cloud, layanan self-hosted, otomasi sistem, dan AI, dengan belajar mandiri lewat proyek infrastruktur pribadi. Tujuan karier: DevOps, System Administration, atau Cloud Infrastructure.

**Pengalaman**

| Periode | Peran | Organisasi | Ringkasan |
|---|---|---|---|
| 2026 – sekarang | Research & Development | HIMTIKA Pradita University | Riset dan pengembangan teknologi, evaluasi solusi untuk mendukung proyek organisasi, kolaborasi tim. |
| 2026 – sekarang | IT Administrator | Argos Club, The IO Foundation | Mengelola sistem dan layanan IT, troubleshooting hardware, software, dan jaringan, serta dukungan teknis operasional. |

**Pendidikan**

| Periode | Program | Institusi |
|---|---|---|
| 2025 – sekarang | Bachelor of Informatics | Pradita University |
| 2022 – 2025 | Vocational High School in Computer and Network Engineering | SMK Islamic Village |

**Keahlian dan Stack (gabungan)**

| Kategori | Keahlian dan Stack |
|---|---|
| Bahasa | Go, Java, JavaScript, TypeScript, Python, HTML5, CSS3 |
| Framework & Library | Node.js, Express, Spring, FastAPI, Vue, React, Next.js, Bootstrap |
| Database & ORM | PostgreSQL, MySQL, SQLite, MongoDB, Firebase, Prisma |
| Operating Systems & Infrastruktur | Linux Administration (Arch), Proxmox VE, Virtualization, Docker & Containerization, Home Server Management, Self-Hosted Services, System Automation, Cloud Fundamentals, Cloudflare |
| Networking | Computer Networking, Cisco Networking Fundamentals, TCP/IP, Tailscale, Network Troubleshooting |
| DevOps & Tools | Git, GitHub, GitHub Actions, Figma, Vim/Neovim |
| Additional | AI API Integration, Hardware & Software Troubleshooting |

**Dampak ke website**

- Positioning dua sisi di hero dan section Tentang: pembangun aplikasi sekaligus pengelola infrastruktur.
- Dua section baru: Homelab dan Infrastruktur (7.5), Pengalaman dan Pendidikan (7.6).
- Lapisan baru "Infrastruktur dan Jaringan" di stack strata (7.4).
- Tombol Unduh CV (PDF) dan CTA yang relevan untuk recruiter DevOps.

## 5. Konsep dan Arah Desain

### 5.1 Konsep: "Gothic Requiem"

Nama archaicpetra bisa dibaca "batu kuno" (archaic + petra). Konsepnya: katedral batu tua di tengah malam, tempat arang, abu, dan darah kering mengalir pelan di antara reruntuhan. Latar charcoal pekat, fluid berwarna anggur (wine) dan merah darah (blood) yang bergerak mengikuti kursor seperti kabut berdarah, dengan abu-abu dingin sebagai debu dan batu.

Tipografi tipis berkontras tinggi (Bodoni Moda dan Italiana) memberi kesan prasasti dan puisi duka ala Victorian gothic, sementara label monospace memberi sentuhan terminal untuk identitas developer (Arch, Vim). Sisi "emo" muncul lewat nada tulisan yang sendu dan personal, ornamen minimal, serta ritme visual yang sepi dan dramatis.

Karakter: gelap, melankolis, puitis, sedikit misterius, tapi tetap rapi dan terbaca. Bukan "gothic kartun" atau penuh simbol, melainkan "engineer dengan estetika gothic elegan".

**Elemen visual khas**

- Lengkung lancet (pointed arch) sebagai bingkai foto potret dan panel proyek.
- Penomoran section dengan angka Romawi (I, II, III, IV) berfont Italiana.
- Garis tipis, ornamen belati (dari logo sayap dan pedang) sebagai pemisah section.
- Debu/abu halus yang melayang pelan di atas fluid (partikel minimal).
- Microcopy bernada sendu tetapi profesional, misalnya "Dibangun larut malam. Dijalankan tanpa henti."

### 5.2 Yang diambil dari inspirasi (umum, bukan hak cipta)

Tema gelap, fluid/blur di latar, scroll reveal, tipografi besar, one-page dengan anchor navigation. Ini adalah pola desain umum yang dipakai banyak situs.

### 5.3 Yang sengaja dibedakan

| Aspek | Referensi | Desain Razan |
|---|---|---|
| Palet | Hitam + lavender/pink pastel + abu kehijauan | Charcoal + abu hangat + wine + blood (gelap, monokrom kemerahan) |
| Fluid | Bola blur statis yang melayang pelan | Shader WebGL interaktif: fluid mengalir dan beriak mengikuti kursor/sentuhan |
| Font utama | Display elegan high-contrast tipis + serif italic | Bodoni Moda (judul) + Italiana (aksen dan subjudul) + JetBrains Mono untuk label |
| Hero | Teks center | Nama raksasa rata kiri, bertumpuk dan terpotong oleh fluid |
| Navigasi | Bar atas horizontal | Command palette (Ctrl/⌘ + K) + indikator section vertikal di sisi kanan |
| Layanan | Daftar bernomor | Stack teknologi sebagai lapisan batuan/kripta (strata) bernomor Romawi |
| Proyek | Kartu grid | Horizontal scroll dengan panel berbingkai lengkung lancet + indeks vertikal |
| Marquee | Quote berjalan | Tidak dipakai. Diganti ticker status ala terminal (> building nexa...) |
| Tombol | Gradasi pastel | Outline tajam sudut terpotong (chamfer) + efek tinta merah menetes saat hover |
| Logo | Kupu-kupu holografik | Logo sayap dan pedang milik Razan, diwarnai ulang ke palet Gothic Requiem |
| Bahasa | Inggris | Dwibahasa ID/EN (toggle) |

## 6. Design System

### 6.1 Warna

| Token | Hex | RGB | Penggunaan |
|---|---|---|---|
| --ink | #1a1a1a | 26, 26, 26 | Latar utama |
| --ash | #857e7e | 133, 126, 126 | Border, ikon, garis, teks besar (≥ 18 px) |
| --fog | #c5c5c5 | 197, 197, 197 | Teks utama, judul |
| --wine | #470012 | 71, 0, 18 | Fluid dalam, bayangan, latar hover panel |
| --blood | #7a002b | 122, 0, 43 | Fluid utama, latar tombol CTA, aksen |
| --ink-2 (turunan) | #232222 | 35, 34, 34 | Panel dan kartu (sedikit lebih terang dari latar) |
| --smoke (turunan) | #a39c9c | 163, 156, 156 | Teks sekunder ukuran kecil |

**Aturan kontras (perkiraan hitungan WCAG, wajib diverifikasi di prototipe):**

- --fog di atas --ink ≈ 10:1 (memenuhi target ≥ 7:1).
- --fog di atas --blood (tombol CTA) ≈ 6,5:1, aman untuk teks tombol (target ≥ 4,5:1).
- --smoke di atas --ink ≈ 6,5:1, dipakai untuk teks sekunder kecil.
- --ash di atas --ink hanya ≈ 4,4:1, jadi jangan dipakai untuk teks kecil. Pakai untuk border, ikon, dan teks besar.
- --blood dan --wine di atas --ink kontrasnya rendah (sekitar 1,5:1 dan 1,1:1). Keduanya hanya untuk fluid, latar, dan dekorasi, bukan untuk teks atau indikator penting.
- Fokus keyboard memakai outline --fog 2 px (bukan blood) agar jelas terlihat.
- Status tidak boleh hanya mengandalkan warna: gunakan label teks dan simbol (● ok, ✕ gagal).

### 6.2 Tipografi

Font final (Google Fonts, lisensi OFL):

- Bodoni Moda: https://fonts.google.com/specimen/Bodoni+Moda
- Italiana: https://fonts.google.com/specimen/Italiana

Penggunaan:

- Display (judul besar, nama): Bodoni Moda, weight 400–500 dengan sumbu opsz maksimum (garis rambut tipis, kontras tinggi), tracking sempit. Untuk nama dan judul section.
- Aksen (kata penekanan, subjudul, kutipan, angka Romawi): Italiana. Hanya punya satu ketebalan tipis, jadi pakai di 24 px ke atas.
- Label, nav, metadata, kode: JetBrains Mono, uppercase, tracking lebar.
- Body: Inter atau Manrope, 16–18 px, line-height 1,6.
- Skala fluid dengan clamp(). Hero nama: clamp(4rem, 14vw, 13rem) dari 768 px ke atas; di layar lebih kecil ukurannya diperkecil agar muat (lihat 6.5).
- Semua font dari Google Fonts (self-host subset woff2) dengan font-display: swap dan fallback stack lengkap.

Keputusan: nuansa gothic datang dari kombinasi font berkontras tinggi, logo sayap dan pedang, palet wine dan blood di atas charcoal, lengkung lancet, dan angka Romawi, bukan dari font blackletter.

### 6.3 Layout dan Spacing

- Grid 12 kolom di desktop, max-width 1280 px, gutter 24 px. Grid dan gutter di layar kecil mengikuti 6.5.
- Skala spacing 4/8/16/24/48/96/160 px.
- Border 1 px --ash di opasitas rendah, sudut chamfer 8 px pada tombol dan kartu.
- Tekstur grain halus (noise overlay 3–4%) agar fluid tidak terlihat datar, ditambah vignette gelap di tepi layar.

### 6.4 Prinsip Motion

- Durasi 400–900 ms, easing cubic-bezier(0.22, 1, 0.36, 1).
- Animasi harus bermakna (mengarahkan perhatian), bukan dekorasi acak.
- Gerak lambat dan berat (kabut, tetesan), bukan cepat dan ceria.
- Wajib menghormati prefers-reduced-motion (lihat 9.3).

### 6.5 Responsif dan Dukungan Perangkat

Website harus nyaman dibuka di semua perangkat: HP kecil sampai layar ultra-wide, sentuh maupun mouse/keyboard. Pendekatan: **mobile-first** (gaya dasar untuk layar kecil, lalu diperluas dengan breakpoint).

**Breakpoint dan grid**

| Kelas | Lebar | Perangkat khas | Grid | Gutter |
|---|---|---|---|---|
| base | 320–479 px | HP | 4 kolom | 16 px |
| sm | 480–767 px | HP besar, HP landscape | 4 kolom | 16 px |
| md | 768–1023 px | Tablet portrait | 8 kolom | 24 px |
| lg | 1024–1279 px | Tablet landscape, laptop kecil | 12 kolom | 24 px |
| xl | 1280–1535 px | Laptop, desktop | 12 kolom | 24 px |
| 2xl | ≥ 1536 px | Monitor besar, ultra-wide | 12 kolom, konten max 1280 px di tengah | 24 px |

Lebar minimum yang didukung penuh: 320 px. Di bawah itu (misalnya foldable terlipat) tampilan boleh disederhanakan, tetapi konten tetap terbaca dan tidak terpotong.

**Aturan umum**

- Tidak boleh ada scroll horizontal pada halaman di lebar 320 px sampai 2560 px (kecuali area yang memang scroll sendiri, seperti tabel atau blok kode dengan `overflow-x: auto`).
- Semua teks tetap terbaca saat zoom 200% dan saat ukuran font sistem dibesarkan (WCAG reflow).
- Gunakan satuan relatif (`rem`, `%`, `clamp()`, `vw`) dan `min-height` dengan `svh`/`dvh`, bukan `100vh`, supaya hero tidak terpotong oleh address bar HP.
- Dukungan area aman (notch, home indicator): `viewport-fit=cover` dan `env(safe-area-inset-*)` pada header, footer, dan elemen yang menempel di tepi layar.
- Orientasi portrait dan landscape sama-sama berfungsi. Hero memakai `min-height`, bukan tinggi tetap, agar tidak terpotong di landscape HP.
- Gambar, diagram, dan video responsif (`next/image`, `sizes`, `max-width: 100%`).

**Tipografi responsif**

- Hero nama di layar kecil harus muat tanpa terpotong: baris AKMALUZZUHAIR (13 huruf) wajib muat satu baris di 320 px. Titik awal: `clamp(1.75rem, 8.5vw, 4rem)` di bawah 768 px dan `clamp(4rem, 14vw, 13rem)` dari 768 px ke atas. Ukuran akhir diverifikasi di perangkat nyata.
- Judul section dan teks lain memakai skala `clamp()`. Body minimum 16 px (juga mencegah auto-zoom input di iOS).
- Italiana tetap hanya dipakai di 24 px ke atas, termasuk di mobile.

**Penyesuaian per jenis input dan perangkat**

| Fitur | Desktop (mouse/keyboard) | Tablet dan HP (sentuh) |
|---|---|---|
| Navigasi | Indikator section vertikal di kanan + command palette (Ctrl/⌘ + K) | Header ringkas dengan tombol menu layar penuh, tombol pencarian untuk membuka command palette, indikator section disederhanakan atau disembunyikan |
| Proyek (Strata II) | Horizontal scroll pinned | Di bawah 1024 px atau pointer kasar: panel ditumpuk vertikal tanpa pin (atau carousel dengan scroll-snap bawaan browser), tanpa membajak scroll |
| Hover (strata, tombol) | Efek hover | Setiap efek hover punya padanan tap/fokus; informasi penting tidak boleh hanya muncul saat hover |
| Cursor kustom | Aktif | Nonaktif (hanya `(hover: hover) and (pointer: fine)`) |
| Fluid hero | Resolusi 1×, reaksi ke kursor | Resolusi 0,5×, reaksi ke sentuhan/drag, DPR dibatasi, nonaktif saat mode hemat daya atau `Save-Data` |
| Smooth scroll (Lenis) | Aktif | Memakai scroll native di sentuh (tanpa sinkronisasi sentuh) agar terasa wajar |
| Form kontak | Layout 2 kolom jika muat | 1 kolom, field penuh lebar, tipe input yang tepat (`email`, `inputmode`) |

**Target sentuh dan keyboard**

- Area ketuk minimal 44 × 44 px untuk tombol, tautan penting, dan kontrol navigasi, dengan jarak antar-target yang cukup.
- Semua fungsi dapat dipakai tanpa mouse (keyboard) dan tanpa hover (sentuh).
- Command palette tidak boleh menjadi satu-satunya jalan ke suatu section; navigasi biasa selalu tersedia.

**Homelab, tabel, dan kode**

- Panel terminal dan ticker membungkus teks (wrap) di layar kecil, tidak memotongnya.
- Tabel dan blok kode yang lebar scroll di dalam wadahnya sendiri, bukan melebarkan halaman.
- Kartu homelab dan strata berubah dari grid ke tumpukan satu kolom di layar kecil.

**Dukungan browser**

- Dua versi terbaru Chrome, Edge, Firefox, dan Safari (desktop), Safari iOS 16+, Chrome Android, dan Samsung Internet.
- Browser tanpa WebGL2 atau perangkat lemah otomatis memakai fallback gradasi CSS (lihat 10.3).

**Matriks pengujian (minimal)**

| Kategori | Ukuran contoh (px) |
|---|---|
| HP kecil | 320 × 568, 360 × 800 |
| HP umum | 390 × 844, 412 × 915 |
| HP besar | 430 × 932 |
| Tablet portrait | 768 × 1024, 820 × 1180 |
| Tablet landscape / laptop kecil | 1024 × 768, 1366 × 768 |
| Desktop | 1440 × 900, 1920 × 1080 |
| Ultra-wide | 2560 × 1440 |

Pengujian dilakukan otomatis (Playwright dengan project Chromium, Firefox, WebKit, dan emulasi HP/tablet) dan manual di setidaknya satu perangkat iOS dan satu Android nyata.

**Kriteria lulus:** tidak ada overflow horizontal di semua ukuran matriks, semua fitur P0 berfungsi di sentuh dan keyboard, Lighthouse mobile memenuhi target Bagian 2, dan hero serta navigasi dapat dipakai di 320 px.

## 7. Struktur Halaman dan Konten

### 7.1 Hero

- Label kecil: ARCHAICPETRA23 · TANGERANG, ID
- Judul raksasa rata kiri: RAZAN / rafi / AKMALUZZUHAIR, bertumpuk, dengan fluid shader di belakang. Baris "rafi" memakai Italiana.
- Subjudul: "Membangun aplikasinya, lalu menjalankan infrastruktur di bawahnya." (draft, bisa diubah)
- CTA: Lihat proyek → (tombol blood) dan Hubungi saya (tombol outline).
- Indikator scroll vertikal + ticker terminal.

### 7.2 Tentang (Strata I)

- Paragraf pendek tentang fokus backend dan arsitektur bersih.
- Foto potret dalam bingkai lengkung lancet dengan efek distorsi fluid saat hover (opsional).
- 3 angka count-up: 47 rb+ pasien simulasi (Nexa), 2 sistem rumah sakit full-stack, 100% terdokumentasi (PRD, devlog, coding style).

### 7.3 Proyek Unggulan (Strata II)

- Horizontal scroll yang dipicu scroll vertikal (pinned section) di layar lebar. Di layar kecil dan perangkat sentuh panel ditumpuk vertikal (lihat 6.5).
- Panel besar untuk Nexa dan Casemix-Website: judul, masalah, solusi, peran, stack, hasil, tombol Repo dan Studi kasus.
- Panel lebih kecil untuk Algorithm-Challenge-Quiz-Apps dan IT-F-B-Collab-Website.
- Setiap proyek punya halaman studi kasus: konteks, arsitektur (diagram), keputusan teknis, tantangan, hasil.

### 7.4 Stack Teknologi (Strata III)

- Tampil sebagai lapisan batuan bertumpuk: Bahasa · Framework · Database · Infrastruktur & Jaringan · DevOps · Tools.
- Hover pada lapisan memunculkan ikon dan tingkat kenyamanan (bukan persentase palsu, pakai label: Daily / Comfortable / Learning).

### 7.5 Homelab dan Infrastruktur

- Menampilkan sisi DevOps/SysAdmin dari CV: Linux, Proxmox VE, Docker, Tailscale, layanan self-hosted, dan otomasi.
- Tampilan: panel bergaya terminal dengan ticker status (> proxmox: ok, > tailscale: connected) dan satu kartu per komponen. Status bersifat dekoratif, bukan data live.
- Tiap kartu berisi nama komponen, fungsinya, dan satu kalimat pelajaran teknis.
- Isi detail (layanan apa yang dijalankan) harus diberikan Razan. Jangan tampilkan IP, hostname internal, domain pribadi, atau konfigurasi sensitif.
- Latar section memakai grid garis tipis --ash dengan glow blood samar, bukan fluid hero, supaya terasa "infrastruktur".

### 7.6 Pengalaman dan Pendidikan

- Timeline vertikal dengan garis "retakan batu" untuk dua peran 2026 – sekarang: Research & Development (HIMTIKA Pradita University) dan IT Administrator (Argos Club, The IO Foundation).
- Blok pendidikan di bawahnya: Bachelor of Informatics (Pradita University, 2025 – sekarang) dan Computer and Network Engineering (SMK Islamic Village, 2022 – 2025).
- Tiap peran memuat judul, organisasi, periode, dan maksimal 3 poin ringkas, tanpa data internal organisasi.
- Tombol Unduh CV (PDF) di section ini dan di footer.

### 7.7 Cara Kerja (Strata IV)

- 4 langkah: Domain → Arsitektur → Uji → Dokumentasi, mencerminkan nilai di README.

### 7.8 Kontak

- Kalimat ajakan, tombol salin email, tautan GitHub dan LinkedIn (jika ada).
- Formulir sederhana opsional (nama, email, pesan) dengan validasi dan proteksi spam.

### 7.9 Footer

- Tagline, navigasi, tautan sosial, tahun, kredit font dan aset, tombol toggle bahasa dan kembali ke atas.

## 8. Kebutuhan Fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F-01 | Hero dengan fluid shader interaktif (kursor dan touch) | P0 |
| F-02 | Smooth scroll dan scroll-reveal per section | P0 |
| F-03 | Section proyek horizontal scroll (pinned) | P0 |
| F-04 | Halaman studi kasus per proyek (route dinamis) | P0 |
| F-05 | Tombol salin email + tautan GitHub | P0 |
| F-06 | Navigasi anchor + indikator section aktif | P0 |
| F-07 | Responsif penuh dan mobile-first di semua perangkat (320 px sampai 2560 px, sentuh dan mouse/keyboard), sesuai 6.5 | P0 |
| F-08 | Command palette Ctrl/⌘ + K untuk lompat section/proyek | P1 |
| F-09 | Toggle bahasa ID/EN | P1 |
| F-10 | Formulir kontak dengan validasi dan rate limit | P1 |
| F-11 | Count-up angka statistik | P1 |
| F-12 | Efek hover tombol "tinta merah menetes" | P2 |
| F-13 | Ambil data repo (bintang, bahasa) dari GitHub API dengan cache | P2 |
| F-14 | Easter egg: ketik :wq untuk animasi penutup | P2 |
| F-15 | Halaman 404 bertema nisan/relik pecah | P2 |

**Tambahan kebutuhan dari CV**

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F-16 | Section Pengalaman dan Pendidikan (timeline vertikal) | P0 |
| F-17 | Tombol unduh CV (PDF) di section pengalaman dan footer | P0 |
| F-18 | Stack strata dengan lapisan Infrastruktur dan Jaringan | P0 |
| F-19 | Section Homelab dan Infrastruktur (kartu komponen + ticker status) | P1 |
| F-20 | Toggle "Lihat sebagai": Developer / DevOps, menyorot proyek dan skill sesuai audiens | P2 |
| F-21 | Opsi deployment self-host (Docker) sebagai cadangan | P2 |

## 9. Spesifikasi Animasi

### 9.1 Fluid Hero

- Fragment shader dengan simplex noise dan domain warping, 3 warna: wine (#470012) sebagai dasar, blood (#7a002b) sebagai gerak utama, ash (#857e7e) samar sebagai kabut/debu di atas latar --ink.
- Kursor menambahkan gaya/dorongan pada medan fluid (kecepatan dihaluskan).
- Resolusi render adaptif: 0,5× di mobile, 1× di desktop.
- Pause render saat tab tidak aktif atau hero keluar dari viewport.

### 9.2 Interaksi lain

- Teks hero: karakter muncul dari bawah (stagger 30 ms) dengan masking.
- Section proyek: pinned, progres scroll diterjemahkan ke geser horizontal.
- Strata stack: tiap lapisan bergeser sedikit dengan parallax berbeda.
- Cursor kustom: lingkaran kecil yang membesar di atas elemen interaktif (hanya perangkat pointer halus).
- Transisi halaman: tirai fluid merah gelap menutup lalu membuka saat pindah ke studi kasus.

### 9.3 Aksesibilitas Motion

- prefers-reduced-motion: fluid menjadi gradasi statis, tanpa pin horizontal (proyek jadi daftar vertikal), tanpa transisi tirai.
- Tombol Jeda animasi terlihat di pojok.

## 10. Kebutuhan Teknis

### 10.1 Rekomendasi Stack

| Lapisan | Pilihan | Alasan |
|---|---|---|
| Framework | Next.js 14+ (App Router) + TypeScript | Sudah dikuasai (Casemix-Website), SSG/SEO bagus |
| Styling | Tailwind CSS + CSS variables | Token desain konsisten |
| Animasi | GSAP + ScrollTrigger | Kontrol penuh untuk pin dan scrub |
| Smooth scroll | Lenis | Ringan, kompatibel dengan GSAP |
| WebGL | OGL atau Three.js (shader kustom) | OGL lebih kecil untuk satu shader |
| Konten | MDX atau file JSON per proyek | Mudah menambah studi kasus |
| i18n | next-intl atau dictionary sederhana | Toggle ID/EN |
| Form | Route handler + Resend/Formspree + Turnstile | Anti-spam, tanpa server sendiri |
| Deploy | Cloudflare Pages atau Vercel | Gratis, CDN global, sejalan dengan pengalaman Cloudflare |
| CI | GitHub Actions (lint, type-check, build, Lighthouse CI) | Sejalan dengan workflow di profil |

### 10.2 Struktur Folder dan Repository

```
portfolio-archaicpetra/
├── .github/workflows/
│   ├── ci.yml                 # lint, type-check, build
│   └── lighthouse.yml         # Lighthouse CI
├── docs/
│   ├── PRD.md
│   ├── DESIGN-SYSTEM.md
│   └── DEVLOG.md
├── infra/
│   ├── Dockerfile             # image standalone Next.js
│   ├── docker-compose.yml     # opsional: self-host di homelab
│   └── cloudflared/config.example.yml
├── public/
│   ├── fonts/                 # Bodoni Moda, Italiana, JetBrains Mono (woff2 subset)
│   ├── images/{portrait,projects,textures/grain.png}
│   ├── og/                    # gambar Open Graph
│   ├── cv/Razan-Rafi-CV.pdf
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── [locale]/          # id | en
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx       # home one-page
│   │   │   ├── work/page.tsx  # semua proyek
│   │   │   ├── work/[slug]/page.tsx  # studi kasus
│   │   │   └── not-found.tsx
│   │   ├── api/{contact,github}/route.ts
│   │   ├── sitemap.ts
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/            # Button, ChamferCard, ArchFrame, Cursor, Ticker, CommandPalette, LangToggle
│   │   ├── layout/        # Header, SectionIndicator, Footer, PageTransition
│   │   ├── sections/      # Hero, About, Projects, Strata, Homelab, Experience, Process, Contact
│   │   └── webgl/         # FluidCanvas.tsx, useFluid.ts, shaders/fluid.{vert,frag}.glsl
│   ├── content/
│   │   ├── projects/      # nexa.mdx, casemix-website.mdx, algorithm-challenge.mdx, it-f-b-collab.mdx
│   │   ├── data/          # experience.ts, education.ts, skills.ts, homelab.ts
│   │   └── copy/          # id.json, en.json
│   ├── hooks/             # useReducedMotion, useLenis, useMediaQuery
│   ├── lib/               # motion/{gsap,scrolltrigger}.ts, i18n.ts, github.ts, mdx.ts, seo.ts
│   ├── styles/tokens.css      # warna, tipografi, spacing
│   └── types/
├── tests/{unit,e2e}/          # e2e: Playwright
├── .env.example
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

| Folder | Isi | Alasan |
|---|---|---|
| src/app | Route, layout, API handler | Konvensi App Router, satu tempat untuk halaman |
| src/components/webgl | Canvas dan shader fluid | Dimuat lazy supaya JS awal tetap kecil |
| src/content | Proyek (MDX), data CV, teks ID/EN | Konten terpisah dari kode, mudah diubah tanpa menyentuh komponen |
| src/lib/motion | Registrasi GSAP dan helper scroll | Satu titik konfigurasi animasi |
| src/styles/tokens.css | Variabel warna, font, spacing | Sumber tunggal design system |
| infra | Dockerfile, compose, contoh config tunnel | Mendukung deploy self-host dan menunjukkan skill DevOps |
| docs | PRD, design system, devlog | Sejalan dengan kebiasaan dokumentasi di proyek Nexa |
| tests | Unit dan e2e | Menjaga navigasi, form, dan i18n tidak rusak |

Contoh token warna di `src/styles/tokens.css`:

```css
:root {
  --ink: #1a1a1a;
  --ink-2: #232222;
  --ash: #857e7e;
  --smoke: #a39c9c;
  --fog: #c5c5c5;
  --wine: #470012;
  --blood: #7a002b;
}
```

Deployment ganda: utama di Cloudflare Pages atau Vercel. Cadangan self-host lewat Docker (mode output: 'standalone') di homelab, diekspos dengan Cloudflare Tunnel atau Tailscale. Cara ini sekaligus menjadi bukti kemampuan DevOps yang ada di CV.

### 10.3 Performa

- Budget JS awal ≤ 200 KB gzip (di luar chunk WebGL yang dimuat lazy).
- Gambar WebP/AVIF, next/image, ukuran responsif.
- Font subset (Latin saja) dan preload hanya untuk Bodoni Moda dan Italiana; JetBrains Mono dimuat setelahnya.
- Fallback tanpa WebGL (gradasi CSS wine ke blood di atas ink) untuk perangkat lemah atau tanpa dukungan.

### 10.4 Aksesibilitas

- Kontras sesuai WCAG 2.2 AA, fokus keyboard terlihat jelas (outline --fog), urutan tab logis.
- Semua animasi dapat dihentikan; konten tidak bergantung pada animasi untuk dibaca.
- Teks alternatif untuk gambar dan diagram, label ARIA pada command palette.
- Target sentuh minimal 44 × 44 px dan tanpa scroll horizontal di 320 px (lihat 6.5).
- Warna blood/wine tidak dipakai untuk teks atau penanda status penting (lihat 6.1).

### 10.5 SEO dan Sharing

- Meta title/description per halaman, Open Graph image kustom, JSON-LD Person.
- Sitemap, robots, URL studi kasus yang bersih (/work/nexa).
- Analitik ringan tanpa cookie (Plausible atau Umami).

### 10.6 Keamanan dan Privasi

- Header keamanan (CSP, HSTS, Referrer-Policy).
- Email di halaman bisa diobfuskasi untuk mengurangi scraping.
- Tidak memuat data pasien atau data nyata dari Nexa/Casemix. Semua tampilan dan angka berasal dari data simulasi, dan ini dinyatakan jelas di studi kasus.

## 11. Di Luar Cakupan (v1)

- CMS/admin panel, blog, sistem komentar, autentikasi pengunjung, e-commerce.
- Mode terang (light mode). Bisa dipertimbangkan di v2.

## 12. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Shader WebGL berat di HP kelas bawah | FPS rendah, baterai boros | Resolusi adaptif, deteksi perangkat, fallback CSS |
| Terlalu banyak animasi menutupi konten | Recruiter tidak menemukan info | Info kunci (stack, proyek, kontak) selalu terlihat di 2 scroll pertama |
| Gothic emo terlalu dominan, sulit dibaca | Keterbacaan buruk, terkesan tidak profesional | Gothic hanya untuk judul, ornamen, dan fluid; body tetap sans-serif; microcopy sendu tapi profesional |
| Palet gelap berkontras rendah (blood/wine di atas ink) | Teks dan tombol sulit dibaca | Blood/wine hanya untuk dekorasi dan latar tombol; teks memakai fog/smoke; verifikasi kontras di prototipe |
| Layout atau animasi rusak di perangkat tertentu (HP kecil, Safari iOS, ultra-wide) | Pengunjung tidak bisa memakai situs | Mobile-first, matriks pengujian di 6.5, uji di perangkat iOS dan Android nyata, fallback tanpa WebGL |
| Kemiripan dengan referensi | Tuduhan menjiplak | Ikuti checklist orisinalitas (Bagian 13) |
| Data sensitif rumah sakit bocor di studi kasus | Masalah etika/hukum | Hanya data simulasi dan mock screenshot |
| Konten proyek kurang lengkap | Portofolio terasa tipis | Isi minimal masalah-solusi-hasil per proyek sebelum rilis |

## 13. Checklist Orisinalitas

- [ ] Tidak memakai logo, ilustrasi, foto, teks, atau copywriting dari referensi.
- [ ] Palet, font, dan layout hero berbeda nyata (lihat tabel 5.3).
- [ ] Aset (font, ikon, tekstur) berlisensi bebas (Google Fonts OFL, ikon open source) dan kredit dicantumkan di footer.
- [ ] Kode ditulis sendiri, bukan menyalin source situs lain.
- [ ] Konsep "Gothic Requiem", angka Romawi, lengkung lancet, dan elemen strata terlihat konsisten di seluruh situs.

## 14. Pertanyaan Terbuka

1. ~~Arti "gothic"~~ **Sudah diputuskan:** gothic emo elegan tanpa blackletter. Font Bodoni Moda + Italiana, palet charcoal + wine + blood, lengkung lancet, angka Romawi. Apakah ornamen (belati, debu, microcopy sendu) sudah pas, atau mau lebih halus?
   **Jawaban:** Sudah pas.
2. Nama dan branding: pakai nama lengkap, atau nama panggilan/handle archaicpetra?
   **Jawaban:** Pakai keduanya.
3. Foto: akan pakai foto sendiri, ilustrasi, atau tanpa foto?
   **Jawaban:** Tanpa foto dulu saja.
4. Proyek lain: apa deskripsi, peran, dan hasil dari Algorithm-Challenge-Quiz-Apps dan IT-F-B-Collab-Website?
   **Jawaban:** Dua proyek ini jangan dimasukkan.
5. Tautan live: apakah Nexa dan Casemix punya demo online yang aman ditampilkan?
   **Jawaban:** Belum ada.
6. Tujuan utama: fokus mencari magang, freelance, atau keduanya? Ini memengaruhi CTA.
   **Jawaban:** Keduanya, dibuat untuk keperluan profesional.
7. Domain: sudah punya domain sendiri, atau pakai subdomain gratis dulu?
   **Jawaban:** Sudah ada.

**Tambahan setelah membaca CV**

- Posisi utama yang ingin ditonjolkan: DevOps/SysAdmin, backend/full-stack, atau keduanya setara?
  **Jawaban:** Setara.
- Apakah kedua peran 2026 masih aktif, dan boleh menyebut HIMTIKA, Argos Club, dan The IO Foundation secara publik?
  **Jawaban:** Masih aktif.
- Layanan homelab apa yang boleh dipamerkan, dan adakah diagram atau screenshot yang aman dipublikasikan?
  **Jawaban:** Belum ada.
- Apakah CV boleh dipakai sebagai file unduhan PDF di website?
  **Jawaban:** Tidak.

## 15. Langkah Berikutnya

1. Setujui arah desain "Gothic Requiem" atau minta variasi (misalnya lebih minimalis, atau lebih banyak ornamen).
   **Jawaban:** Belum bisa memutuskan, buat saja dulu.
