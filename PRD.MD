# PRD — Website Nadhifa Beauty Clinic

## 1. Overview Proyek

* **Nama Klien**: Nadhifa Beauty Clinic
* **Jenis Bisnis**: Klinik Kecantikan & Estetika Mandiri
* **Tujuan Website**: Meningkatkan kredibilitas online, menampilkan layanan unggulan, memamerkan ulasan positif Google Maps, dan mengarahkan calon pasien untuk melakukan booking langsung via WhatsApp.
* **Tech Stack**: React.js + shadcn/ui + Tailwind CSS
* **Deadline**: [TBD]

---

## 2. Struktur Folder & Halaman

Struktur folder komponen dirancang modular untuk mempermudah proses *vibe coding*:

```text
src/
└── components/
    ├── Hero.jsx          → Sapaan utama, nama bisnis, visual awal, dan CTA WhatsApp
    ├── About.jsx         → Informasi latar belakang klinik [TBD / Placeholder]
    ├── Services.jsx      → Katalog perawatan berdasarkan data ulasan riil
    ├── Gallery.jsx       → Grid foto suasana klinik dan tindakan (menggunakan gambar dummy)
    ├── Testimonial.jsx   → Kompilasi ulasan bintang 5 dari pasien asli
    ├── CTA.jsx           → Ajakan bertindak intensif sebelum footer
    └── Footer.jsx        → Informasi alamat lengkap, jam operasional, sosmed, dan peta embed

```

---

## 3. Detail Konten Per Section

### Hero/

* **Nama Bisnis**: Nadhifa Beauty Clinic
* **Tagline**: [Belum Ada / Gunakan Placeholder: *"Pancarkan Pesona Alami Kulitmu Bersama Kami"*]
* **CTA Button**: "Hubungi Kami via WhatsApp" $\rightarrow$ `[https://wa.me/6282116880002](https://wa.me/6282116880002)`
* **Visual**: Menggunakan ilustrasi/image placeholder yang bersih (*clean*) dengan latar belakang warna pastel lembut yang menenangkan.

### About/

* **Konten**: Menggunakan teks *placeholder* profesional yang menceritakan Nadhifa Beauty Clinic sebagai klinik kecantikan terpercaya di Bandung yang berfokus pada kesehatan kulit, kenyamanan *ambience*, dan pelayanan yang ramah serta informatif oleh dokter ahli (seperti dr. Ardeliana).

### Services/

Diambil langsung berdasarkan data ulasan riil pelanggan. Format disajikan dalam bentuk komponen *Card* shadcn/ui:

1. **Peeling Acne / Rejuve**
*Deskripsi*: Perawatan pengelupasan kulit aman untuk mengatasi jerawat meradang dan meremajakan sel kulit mati.
2. **Treatment Newbie Paket**
*Deskripsi*: Paket perawatan wajah lengkap yang ramah di kantong, dirancang khusus untuk pertama kali kunjungan.
3. **I2PL (Intense Pulsed Light)**
*Deskripsi*: Terapi berbasis cahaya untuk mencerahkan, meratakan warna kulit, dan memudarkan noda hitam.
4. **Inject Acne**
*Deskripsi*: Tindakan penyuntikan langsung pada titik jerawat aktif untuk meredakan peradangan secara cepat.
5. **Inject Vitamin C**
*Deskripsi*: Injeksi nutrisi vitamin C murni untuk meningkatkan daya tahan tubuh sekaligus mencerahkan kulit dari dalam.

### Gallery/

* **Status Foto**: Menyusul (menggunakan data *dummy* terlebih dahulu).
* **Layout**: Grid responsif (3 kolom pada desktop, 1 kolom pada mobile) berisi minimal 6 frame placeholder visual ruangan tindakan yang estetik, area resepsionis, dan peralatan steril.

### Testimonial/

Diambil dari ulasan asli Google Maps (Rating 4.9 dari 731 ulasan):

1. **Riyan (⭐⭐⭐⭐⭐)**: *"Menurut aku treatment disini paling worth it, harganya affordable, pelayananya good, treatmentnya juga best dengan harga murah!✨. Thanks juga buat dr. Ardeliana yang sangat informatif..."*
2. **Renia (⭐⭐⭐⭐⭐)**: *"Seneng banget perawatan disini, affordable, ambience nya nyaman, aku juga pakai produk yang disarankan, Rangkaian acne dari Nadfaskin dan alhamdulillah cocok..."*
3. **Selly (⭐⭐⭐⭐⭐)**: *"First time treatment paket newbie disini worth it bgt, resepsionistnya ramah, terapisnya ramah banget... makasih ya tth terapis udh bantu treatment..."*
4. **NH Majuraya (⭐⭐⭐⭐⭐)**: *"New concept, lbh estetik dan calming banget suasananya.. udh dari 2020 sampe skrg ga pernah lewat sama bombastis promonya.. tetep konsisten yaa..."*

### CTA/

* **Teks**: "Siap Miliki Kulit Sehat, Cerah, dan Glowing? Hubungi Kami Sekarang dan Dapatkan Promo Menarik Bulan Ini!"
* **Button**: WhatsApp Button $\rightarrow$ `[https://wa.me/6282116880002](https://wa.me/6282116880002)`
* **Visual**: Desain seksi berlatar kontras lembut (misal: *soft rose gold background*) dengan efek *glow* halus pada tombol.

### Footer/

* **Alamat**: Jl. Anggrek Boulevard No.8, Pasirlayung, Kec. Cibeunying Kidul, Kota Bandung, Jawa Barat 40192.
* **Sosmed**: Instagram (`@nadifaclinicsurapati`), Google Maps Link.
* **Info Tambahan**: Jam Operasional (Buka pukul 10.00), Fasilitas (Toilet & Akses Kursi Roda).
* **Copyright**: © 2026 Nadhifa Beauty Clinic. All Rights Reserved.

---

## 4. Fitur Teknis

* [x] **Tombol WhatsApp Floating**: Tombol *sticky* melayang di pojok kanan bawah layar sepanjang halaman di-scroll.
* [x] **Responsive Mobile-First**: Layout wajib rapi, terutama pada perangkat seluler karena mayoritas trafik berasal dari Instagram *reels/ads*.
* [x] **SEO Basic**: Optimasi meta title (*Nadhifa Beauty Clinic Surapati - Klinik Kecantikan & Estetika Bandung*) beserta OG Tags untuk kebutuhan *sharing* link di media sosial.
* [x] **Google Maps Embed**: Terpasang kokoh pada bagian footer / kontak.
* [ ] **Form Kontak/Booking**: Tidak diperlukan (Murni direct ke WhatsApp).
* [ ] **Sistem CMS**: Tidak diperlukan (Hardcoded static web untuk efisiensi performa).
* [ ] **Section Tambahan**: Tidak ada.

---

## 5. Aset yang Dibutuhkan dari Klien

* [ ] Logo resmi Nadhifa Beauty Clinic (Format PNG transparan).
* [ ] Foto interior klinik terbaru, ruang tunggu, dan ruang perawatan (Minimal 6 foto resolusi tinggi untuk menggantikan dummy Gallery).
* [ ] Banner utama/Hero Image (Jika ada foto model/kegiatan klinik).

---

## 6. Panduan Desain

* **Referensi Website**: Tidak ada (Mengikuti standar UI/UX modern industri kecantikan global).
* **Warna Utama**: *Pink Pastel Feminin* ($\approx$ `#FFD1DC` / `#FBC5C5`), sentuhan aksen *Rose Gold* ($\approx$ `#B76E79` / `#C39B9B`), dan dominasi latar belakang *Clean White* (`#FFFFFF`).
* **Tone Desain**: **Elegan** (Menggunakan *whitespace* yang lega, sudut-sudut komponen melengkung halus/`rounded-2xl`, serta efek bayangan transparan tipis).
* **Font**: Kombinasi Serif untuk Heading (seperti *Playfair Display* atau *Cormorant Garamond*) untuk memunculkan kesan anggun/mewah, dipadukan dengan Sans-serif bersih (seperti *Inter* atau *Plus Jakarta Sans*) untuk teks isi agar mudah dibaca.

---

## 7. Catatan Tambahan

> **Catatan Validasi Lapangan**: Berdasarkan ulasan dari pengguna bernama "Nia", pastikan narasi pada website atau teks *frequently asked questions* implisit menekankan aspek kebersihan higienis (seperti: *"Peralatan steril & *one-time use gloves* untuk setiap pasien"*) guna mengeliminasi keraguan calon pasien baru secara psikologis.
