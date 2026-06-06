Tolong buatkan kode untuk aplikasi Single Page Application (SPA) Portofolio Sekolah menggunakan React dan JavaScript (JSX). Aplikasi ini harus dirancang sepenuhnya dengan estetika **Landing Page Premium ala peluncuran produk Apple/iOS** yang minimalis, modern, mewah, dan sangat profesional. Setiap elemen halaman harus mengalir secara dinamis seperti halaman penawaran produk flagship terbaru.

### BATASAN & KETENTUAN TEKNIS (SANGAT KETAT)
1. **DIBATASI: DILARANG MENGGUNAKAN TEKNOLOGI STYLING BERIKUT:**
   - Dilarang menggunakan Tailwind CSS, Bootstrap, Chakra UI, Ant Design, atau library styling/utility luar lainnya.
   - SEMUA styling harus ditulis menggunakan **CSS Murni (Vanilla CSS)** dalam satu file (biasanya `index.css`) atau menggunakan CSS Modules.
   
2. **TANPA FETCH DATA API:**
   - Dilarang melakukan pengambilan data dari API eksternal apa pun.
   - Semua data (identitas, riwayat pendidikan, keahlian, riwayat proyek) harus di-hardcode dalam bentuk Array of Objects JSON langsung di dalam file kode.
   
3. **STRUKTUR & PERUTEAN (ROUTING):**
   - Wajib menggunakan `react-router-dom` untuk sistem navigasi halaman.
   - Sediakan navigasi navbar yang dinamis tanpa me-refresh halaman.

---

### FITUR & HALAMAN YANG WAJIB ADA (DENGAN TAMPILAN LANDING PAGE)
Setiap halaman harus memiliki komentar kode yang jelas (misalnya: `/* EDIT DATA DIRIMU DI SINI */`) agar saya bisa memperbarui konten biodata dan proyek saya secara manual dengan mudah.

#### 1. Halaman Home (`/`) - iPhone Showcase Landing Page
- Tampilkan **Hero Section** premium ala rilis iPhone terbaru (tipografi elegan, teks slogan besar kontras tinggi, spasi luas, visual mewah).
- Tampilkan **Foto Profil Bundar** yang estetik di bagian atas atau samping hero. Sediakan opsi variabel string `avatarUrl` di file data; jika diisi, tampilkan gambar, jika kosong, tampilkan fallback berupa lingkaran inisial nama yang elegan khas Apple iCloud/iOS.
- Tata letak beralih rapi menggunakan sistem grid khas **Bento Grid** (kotak-kotak modular berujung melengkung lembut) untuk menyuguhkan ringkasan biodata, sosial media, dan sorotan proyek unggulan kelas XI secara interaktif.
- Sertakan tombol Call to Action (CTA) berwarna oranye jeruk mengarah ke Halaman Project atau Contact.

#### 2. Halaman About (`/about`) - Premium Profile Landing Page
- **Profil Lengkap dengan Foto Profil**: Tampilkan foto profil bundar yang bisa diganti secara manual melalui `avatarUrl` di bagian atas biodata.
- **Keterangan Biodata**: Deskripsi mendalam tentang minat, bakat, serta impian karier dengan tata paragraf yang lapang.
- **Latar Belakang Pendidikan**: Alur linimasa (timeline) sekolah yang didesain interaktif, estetik, dan rapi menyerupai rekam jejak pengembangan produk (roadmap).
- **Keahlian (Skills)**: Daftar keterampilan teknis & soft skills yang disusun dalam card kecil dengan sudut sangat membulat dan efek hover melayang yang halus.

#### 3. Halaman Project (`/project`) - Product Portfolio Landing Page
- Menampilkan daftar card proyek yang telah dikerjakan selama masa sekolah (**Kelas XI Semester 1 & Semester 2**).
- **WAJIB** menggunakan fungsi `.map()` di dalam React untuk merender data dari Array of Objects proyek tersebut.
- Setiap card proyek berisi: Judul Proyek, Gambar/Foto Proyek (jika properti `projectImage` diisi, tampilkan di bagian atas isi card secara rapi), Deskripsi Singkat, Semester Terkait, Peran, serta Tag Teknologi (misalnya: React, HTML, CSS). Desain kartu harus bergaya minimalis, dengan border transparan dan bayangan sangat tipis khas Apple Card.

#### 4. Halaman Contact & Buku Tamu (`/contact`) - Interactive Feedback Landing Page
- **Formulir Kontak**: Sederhana dengan input Nama, Email, dan Pesan yang didesain minimalis dengan outline tipis yang elegan saat fokus.
- **Fitur Buku Tamu (Guestbook) Lokal**:
  - Pengguna dapat mengetik pesan, lalu mengirimkannya.
  - Pesan yang terkirim akan langsung ditampilkan sebagai daftar "Testimoni / Buku Tamu" di bawah form dalam bentuk card melengkung yang cantik.
  - **WAJIB** menggunakan `useState` untuk menyimpan data status form & daftar pesan baru.
  - **WAJIB** menggunakan `localStorage` untuk menyimpan pesan secara lokal. Input pesan pengguna harus otomatis tersimpan di localStorage agar data pesan tidak hilang meskipun halaman di-refresh/dimuat ulang sebelum dikirim.

---

### PANDUAN ESTETIKA & UI/UX (GAYA LANDING PAGE iPHONE)
- **Warna Tema**: 
  - **Latar Belakang**: Off-White bersih dan menyejukkan mata (`#f5f5f7` atau `#f8fafc`).
  - **Warna Utama (Primary)**: Biru Laut yang elegan dan premium (`#0071e3` atau `#007aff`).
  - **Aksen CTA & Navbar**: Oranye Jeruk yang cerah dan memikat (`#ff9500` atau `#ff9f0a`).
  - **Warna Teks**: Abu-abu gelap khas Apple (`#1d1d1f`) dan teks sekunder `#86868b`.
- **Bentuk & Sudut (Consistency)**:
  - Gunakan sudut bulat/melengkung besar secara konsisten di semua area (radius `16px` sampai `24px` atau `rounded-2xl` / `rounded-3xl` di CSS murni) untuk card, input form, gambar, dan tombol.
- **Efek Visual**:
  - **DILARANG** menggunakan bayangan (box-shadow) berwarna gelap atau tebal. Gunakan bayangan super halus (`0 4px 30px rgba(0, 0, 0, 0.03)`).
  - Terapkan efek **Glassmorphic Navbar** bernuansa warna oranye jeruk premium dengan efek blur (`backdrop-filter: blur(15px)`), semi-transparan oranye cerah, dan border bawah yang tipis transparan berwarna oranye lembut.
- **Tipografi**:
  - Font modern yang anggun (Inter atau San Francisco fallback) dengan pengaturan ketebalan font dan spasi baris yang longgar (generous negative space).

---

### STRUKTUR KODE YANG DIHARAPKAN
Berikan saya struktur kode React yang terbagi secara modular guna menjaga kerapian berkas:
1. `App.jsx` - File utama dengan Router dan Layouting.
2. `index.css` - Segala desain layout murni tanpa framework CSS luar.
3. `data.js` - Tempat menyimpan data statis (Array of Objects & PERSONAL_INFO) yang memiliki properti `avatarUrl` untuk menyimpan tautan foto profil (bisa berupa URL internet atau path file yang disimpan di folder `public`, misalnya `"/foto_profil.jpg"`) dan properti `projectImage` pada tiap objek proyek untuk menyimpan tautan gambar proyek.
4. Berikan komentar `/* ====== EDIT DATA ANDA DI SINI ====== */` pada daftar data Array sehingga saya dapat langsung mengenali bagian yang harus saya sesuaikan secara manual.
```