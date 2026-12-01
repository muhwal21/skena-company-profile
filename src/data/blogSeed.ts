export type BlogPost = {
  objectId?: string; // id baris di tabel Posts Backendless
  ownerId?: string; // id user yang menulis
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date?: string; // format YYYY-MM-DD
  category: string;
  tags: string[];
  cover?: string; // gambar sampul khusus artikel, kalau kosong memakai ilustrasi kategori
};

export const blogCategories = [
  "Branding",
  "Digital Marketing",
  "Konten",
  "Iklan Digital",
  "Media Sosial",
  "UMKM",
];

// Artikel awal. Topiknya mengikuti blog skena.co.id, isinya ditulis ulang untuk website ini.
export const seedPosts: BlogPost[] = [
  {
    slug: "konten-rame-tapi-sepi-pembeli-ini-yang-sering-kelewatan-business-owner",
    cover: "/images/blog/konten-rame-sepi-pembeli.webp",
    title: "Konten Rame Tapi Sepi Pembeli? Ini yang Sering Kelewatan Business Owner",
    excerpt:
      "Engagement tinggi tapi penjualan stagnan? Kenali gap antara konten yang viral dan konten yang benar-benar jual.",
    content: `Banyak pemilik bisnis senang ketika kontennya ramai: like banyak, komentar ramai, bahkan sempat masuk FYP. Tapi saat dicek, penjualan tetap segitu-segitu saja. Masalahnya biasanya bukan di kontennya yang jelek, tapi di tujuan konten yang tidak jelas.

## Viral belum tentu menjual

Konten hiburan memang gampang ramai, tapi belum tentu menarik orang yang siap membeli. Penonton bisa tertawa, menekan like, lalu lanjut scroll tanpa ingat brand kamu.

## Yang sering kelewatan

- **Tidak ada ajakan yang jelas.** Penonton tidak tahu harus melakukan apa setelah menonton.
- **Produk hanya numpang lewat.** Konten terlalu fokus ke tren sampai produknya tenggelam.
- **Audiens yang salah.** Yang ramai menonton belum tentu target pembeli kamu.
- **Tidak ada jalur ke pembelian.** Link, katalog, atau kontak sulit ditemukan.

## Cara menyeimbangkan

Bagi konten menjadi beberapa peran: konten untuk dikenal, konten untuk membangun kepercayaan (testimoni, proses, edukasi), dan konten untuk menjual (promo, demo produk, ajakan langsung). Ukur masing-masing dengan indikator yang sesuai, bukan hanya jumlah like.

**Konten yang baik bukan cuma ramai, tapi membawa orang selangkah lebih dekat ke pembelian.**`,
    author: "Tim Skena",
    date: "2026-07-25",
    category: "Konten",
    tags: ["konten", "penjualan"],
  },
  {
    slug: "kenapa-iklan-kamu-boncos-padahal-budgetnya-udah-gede",
    cover: "/images/blog/iklan-boncos.webp",
    title: "Kenapa Iklan Kamu Boncos Padahal Budgetnya Udah Gede?",
    excerpt:
      "Udah keluar budget besar tapi iklan tetap boncos? Ini 5 alasan paling umum kenapa hal ini terjadi dan cara memperbaikinya.",
    content: `Menaikkan budget iklan sering dianggap jalan pintas untuk menaikkan penjualan. Kenyataannya, budget besar tanpa strategi justru mempercepat uang habis. Berikut lima penyebab yang paling sering terjadi.

## 1. Targeting yang terlalu luas

Menargetkan "semua orang" membuat iklan tampil ke banyak orang yang tidak butuh produkmu. Mulailah dari audiens yang paling mungkin membeli, lalu perluas perlahan.

## 2. Tidak ada tracking yang jelas

Tanpa pixel, UTM, atau pencatatan konversi, kamu tidak tahu iklan mana yang menghasilkan dan mana yang hanya menghabiskan biaya.

## 3. Materi iklan tidak sesuai audiens

Visual dan pesan yang cocok untuk anak muda belum tentu cocok untuk ibu rumah tangga. Sesuaikan bahasa, gaya visual, dan penawaran dengan siapa yang kamu sasar.

## 4. Landing page tidak meyakinkan

Iklan berhasil diklik, tapi halaman tujuannya lambat, membingungkan, atau tidak ada tombol yang jelas. Akhirnya pengunjung pergi sebelum membeli.

## 5. Tidak ada testing dan optimasi

Iklan dibiarkan berjalan berminggu-minggu tanpa dicek. Padahal menguji beberapa versi materi dan audiens adalah cara tercepat menemukan kombinasi terbaik.

**Budget besar bukan jaminan. Strategi yang jelas dan evaluasi rutin yang membuat iklan menguntungkan.**`,
    author: "Tim Skena",
    category: "Iklan Digital",
    tags: ["iklan", "ads", "optimasi"],
  },
  {
    slug: "berapa-budget-ideal-digital-marketing-untuk-umkm-ini-cara-hitungnya",
    cover: "/images/blog/budget-digital-marketing-umkm.webp",
    title: "Berapa Budget Ideal Digital Marketing untuk UMKM? Ini Cara Hitungnya",
    excerpt:
      "Bingung nentuin budget marketing? Ini cara hitung budget digital marketing yang realistis buat UMKM.",
    content: `Pertanyaan yang paling sering muncul dari pelaku UMKM: "Sebaiknya keluar berapa untuk marketing?" Tidak ada angka yang sama untuk semua bisnis, tapi ada cara menghitungnya agar tetap realistis.

## Mulai dari target, bukan dari sisa uang

Tentukan dulu target penjualan bulanan. Dari situ, hitung berapa pelanggan baru yang dibutuhkan dan berapa biaya yang wajar untuk mendapatkan satu pelanggan.

## Gunakan persentase omzet sebagai patokan awal

Banyak bisnis memakai sebagian kecil dari omzet sebagai budget marketing, lalu menyesuaikannya sesuai hasil. Bisnis yang baru mulai biasanya perlu porsi lebih besar untuk membangun awareness.

## Bagi budget sesuai fungsinya

- **Konten organik:** produksi foto, video, dan desain.
- **Iklan berbayar:** untuk menjangkau audiens baru dengan cepat.
- **Kolaborasi:** KOL atau influencer lokal yang relevan.
- **Cadangan:** untuk menguji ide baru.

## Evaluasi setiap bulan

Bandingkan biaya yang keluar dengan pelanggan yang didapat. Alihkan budget dari saluran yang lemah ke saluran yang paling menghasilkan.

**Budget yang ideal adalah budget yang bisa diukur hasilnya dan disesuaikan secara rutin.**`,
    author: "Tim Skena",
    date: "2026-07-17",
    category: "UMKM",
    tags: ["umkm", "budget"],
  },
  {
    slug: "5-tanda-bisnis-kamu-butuh-bantuan-digital-marketing-agency-sekarang",
    cover: "/images/blog/tanda-butuh-agency.webp",
    title: "5 Tanda Bisnis Kamu Butuh Bantuan Digital Marketing Agency Sekarang",
    excerpt:
      "Marketing jalan tapi hasil nggak jelas? Kenali 5 tanda bisnis kamu udah waktunya dapat bantuan digital marketing agency.",
    content: `Mengurus marketing sendiri memang hemat di awal. Tapi ada titik ketika bisnis butuh tim yang lebih fokus. Kalau tanda-tanda berikut terasa familiar, mungkin sudah saatnya mencari bantuan.

## 1. Postingan tidak konsisten

Akun media sosial aktif saat sempat saja. Kadang seminggu penuh, lalu menghilang berbulan-bulan.

## 2. Tidak tahu hasil marketing

Sudah posting dan beriklan, tapi tidak ada laporan yang menunjukkan apa yang berhasil dan apa yang tidak.

## 3. Tampilan brand berubah-ubah

Logo, warna, dan gaya desain berbeda di setiap materi. Akibatnya brand sulit dikenali dan diingat.

## 4. Waktu habis untuk urusan teknis

Pemilik bisnis lebih sibuk mengedit video dan membalas komentar daripada mengembangkan produk dan layanan.

## 5. Pertumbuhan mulai stagnan

Penjualan tidak naik walaupun usaha marketing terus dilakukan. Biasanya ini tanda strategi perlu ditinjau ulang.

## Apa yang didapat dari agency?

Agency membawa tim lengkap, mulai dari strategi, desain, konten, sampai analisis performa, sehingga kamu bisa kembali fokus ke bisnis.

**Kalau tiga atau lebih tanda di atas kamu alami, sekarang waktu yang tepat untuk mulai berdiskusi.**`,
    author: "Tim Skena",
    date: "2026-07-10",
    category: "Digital Marketing",
    tags: ["agency", "digital marketing"],
  },
  {
    slug: "branding-vs-marketing",
    cover: "/images/blog/branding-vs-marketing.webp",
    title: "Branding vs Marketing",
    excerpt:
      "Branding dan marketing sering disamakan padahal keduanya berbeda. Ini bedanya dan kenapa keduanya sama pentingnya.",
    content: `Branding dan marketing sering dipakai bergantian, seolah artinya sama. Padahal keduanya punya peran berbeda, dan bisnis butuh keduanya untuk tumbuh.

## Apa itu branding?

Branding adalah bagaimana bisnismu dikenal dan dirasakan orang: nilai, kepribadian, nama, logo, warna, sampai cara berbicara. Branding menjawab pertanyaan "siapa kamu?"

## Apa itu marketing?

Marketing adalah usaha aktif untuk menjangkau orang dan mendorong mereka membeli, misalnya iklan, promo, konten, dan kolaborasi. Marketing menjawab pertanyaan "kenapa harus beli sekarang?"

## Analogi sederhana

Branding adalah reputasi seseorang, sedangkan marketing adalah cara orang itu memperkenalkan diri. Perkenalan yang hebat akan sia-sia jika reputasinya tidak jelas.

## Mana yang dikerjakan duluan?

Idealnya branding lebih dulu. Dengan identitas yang jelas, setiap aktivitas marketing jadi lebih konsisten dan mudah diingat.

## Yang sering terjadi

Banyak bisnis langsung beriklan tanpa identitas yang kuat. Hasilnya, orang mungkin tertarik sesaat, tapi cepat lupa brand mana yang mereka lihat.

**Branding membuat orang ingat, marketing membuat orang bergerak. Keduanya saling melengkapi.**`,
    author: "Tim Skena",
    category: "Branding",
    tags: ["branding", "marketing"],
  },
  {
    slug: "kenapa-followers-gak-boleh-lagi-jadi-target-kpi-utama",
    cover: "/images/blog/followers-bukan-kpi-utama.webp",
    title: "Kenapa Followers Gak Boleh Lagi Jadi Target KPI Utama?",
    excerpt:
      "Banyak bisnis masih obsesi sama jumlah followers. Padahal followers tinggi belum tentu berarti bisnis kamu tumbuh.",
    content: `Jumlah followers sering dijadikan ukuran utama keberhasilan media sosial. Angkanya mudah dilihat dan terasa membanggakan. Tapi untuk bisnis, followers saja tidak cukup.

## Followers tidak sama dengan pelanggan

Akun dengan puluhan ribu followers bisa saja jarang mendapat pesanan, sementara akun kecil dengan audiens yang tepat justru rutin menjual.

## Algoritma sudah berubah

Platform sekarang lebih banyak menampilkan konten berdasarkan minat, bukan hanya siapa yang di-follow. Konten yang relevan bisa menjangkau banyak orang walaupun followers-nya sedikit.

## KPI yang lebih bermakna

- **Engagement rate:** seberapa banyak audiens benar-benar berinteraksi.
- **Jangkauan ke audiens baru:** apakah konten menjangkau orang di luar followers.
- **Klik dan pesan masuk:** berapa orang yang tertarik untuk tahu lebih lanjut.
- **Konversi:** berapa yang akhirnya membeli atau mendaftar.

## Tetap penting, tapi bukan yang utama

Followers tetap berguna sebagai gambaran besar komunitas. Namun keputusan strategi sebaiknya didasarkan pada angka yang berhubungan langsung dengan tujuan bisnis.

**Ukur yang benar-benar menggerakkan bisnis, bukan sekadar angka yang terlihat besar.**`,
    author: "Tim Skena",
    date: "2026-06-23",
    category: "Media Sosial",
    tags: ["media sosial", "kpi"],
  },
];
