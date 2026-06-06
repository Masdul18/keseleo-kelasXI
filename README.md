# 🎓 Portfolio Sekolah - Premium SPA

Aplikasi Single Page Application (SPA) Portfolio Sekolah dengan desain premium ala Apple/iOS yang minimalis, modern, dan profesional.

## ✨ Fitur

- 🏠 **Home Page**: Hero section dengan foto profil, bio singkat, dan quick info
- 📝 **About Page**: Profil lengkap, riwayat pendidikan timeline, dan daftar keahlian
- 💼 **Project Page**: Showcase proyek Kelas XI (Semester 1 & 2) dengan card design yang elegan
- 📮 **Contact Page**: Form kontak dan buku tamu dengan localStorage
- 🌙 **Dark Mode**: Mode malam premium dengan toggle smooth dan auto-persist
- ✨ **Page Transitions**: Perpindahan halaman yang smooth dengan fade, slide, dan loading bar

## 🚀 Cara Menjalankan

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Build untuk production:
```bash
npm run build
```

## 📝 Cara Edit Data Portfolio

### 1. Edit Data Pribadi

Buka file `src/data.js` dan edit bagian `PERSONAL_INFO`:

```javascript
export const PERSONAL_INFO = {
  name: "Nama Lengkap Anda",           // Ganti dengan nama Anda
  nickname: "Nama Panggilan",          // Nama panggilan untuk logo
  role: "Siswa Kelas XI",              // Role Anda
  school: "SMA Negeri 1 Example",      // Nama sekolah
  email: "email@example.com",          // Email Anda
  phone: "+62 812 3456 7890",          // Nomor telepon
  location: "Jakarta, Indonesia",       // Lokasi
  bio: "Deskripsi singkat tentang diri Anda...",
  vision: "Visi karir Anda...",
  
  // Avatar - Isi dengan URL atau kosongkan untuk inisial
  avatarUrl: "/foto_profil.jpg",  // atau "" untuk tampilkan inisial
  
  // Social Media
  socialMedia: {
    instagram: "https://instagram.com/username",
    github: "https://github.com/username",
    linkedin: "https://linkedin.com/in/username",
    twitter: "https://twitter.com/username"
  }
};
```

### 2. Edit Riwayat Pendidikan

Edit bagian `EDUCATION_TIMELINE` di `src/data.js`:

```javascript
export const EDUCATION_TIMELINE = [
  {
    id: 1,
    year: "2016 - 2022",
    institution: "SD Negeri 1 Example",
    location: "Jakarta",
    description: "Deskripsi singkat"
  },
  // Tambah atau hapus sesuai kebutuhan
];
```

### 3. Edit Keahlian/Skills

Edit bagian `SKILLS` di `src/data.js`:

```javascript
export const SKILLS = [
  {
    id: 1,
    category: "Frontend Development",
    items: ["HTML", "CSS", "JavaScript", "React"]
  },
  // Tambah kategori skill baru
];
```

### 4. Edit Daftar Proyek

Edit bagian `PROJECTS` di `src/data.js`:

```javascript
export const PROJECTS = [
  {
    id: 1,
    title: "Judul Proyek",
    semester: "Semester 1",
    description: "Deskripsi proyek...",
    role: "Frontend Developer",
    technologies: ["HTML", "CSS", "JavaScript"],
    projectImage: "/project1.jpg",  // atau "" jika tidak ada gambar
    year: "2025"
  },
  // Tambah proyek baru
];
```

### 5. Menambahkan Gambar

Untuk menambahkan foto profil atau gambar proyek:

1. Simpan gambar di folder `public/`
2. Referensikan di data dengan path `/nama_file.jpg`
3. Contoh:
   - Simpan foto di: `public/foto_saya.jpg`
   - Di data.js tulis: `avatarUrl: "/foto_saya.jpg"`

## 🎨 Teknologi yang Digunakan

- ⚛️ **React 19** - UI Library
- 🎯 **React Router DOM** - Routing
- 🎨 **CSS Murni** - Styling (tanpa framework)
- 📦 **Vite** - Build Tool
- 💾 **localStorage** - Penyimpanan lokal untuk buku tamu

## 📁 Struktur Folder

```
src/
├── components/         # Komponen reusable
│   ├── Avatar.jsx     # Komponen avatar dengan fallback inisial
│   └── Navbar.jsx     # Navigation bar
├── pages/             # Halaman-halaman aplikasi
│   ├── Home.jsx       # Halaman beranda
│   ├── About.jsx      # Halaman tentang
│   ├── Project.jsx    # Halaman proyek
│   └── Contact.jsx    # Halaman kontak & buku tamu
├── data.js            # ⭐ File data yang perlu Anda edit
├── index.css          # Global styles
├── App.jsx            # Root component dengan routing
└── main.jsx           # Entry point
```

## 🎯 Fitur Unggulan

✅ Desain premium ala Apple/iOS  
✅ Responsive untuk semua ukuran layar  
✅ Animasi hover yang smooth  
✅ Avatar dengan fallback inisial otomatis  
✅ Buku tamu dengan localStorage  
✅ Auto-save form sebelum submit  
✅ Timeline pendidikan interaktif  
✅ Card proyek dengan gambar opsional  
✅ **Dark Mode** dengan toggle dan auto-persist  
✅ **Smooth Page Transitions** dengan fade, slide, dan loading bar  

## 📖 Catatan Penting

1. **SEMUA data di-hardcode** di `src/data.js` (tidak ada fetch API)
2. **Styling 100% CSS murni** tanpa framework (Tailwind, Bootstrap, dll)
3. **Routing menggunakan React Router DOM** untuk navigasi SPA
4. **localStorage** digunakan untuk buku tamu dan auto-save form
5. **Gambar opsional**: Jika URL gambar kosong, akan tampil inisial nama
6. **Dark Mode**: Klik toggle 🌙 di navbar untuk ganti tema, pilihan tersimpan otomatis
7. **Smooth Transitions**: Perpindahan halaman dengan fade in up, loading bar, dan auto scroll to top

📖 **Lihat juga:** 
- `DARK_MODE_GUIDE.md` untuk panduan lengkap dark mode
- `PAGE_TRANSITIONS_GUIDE.md` untuk panduan lengkap page transitions

## 🤝 Support

Jika ada pertanyaan atau butuh bantuan, silakan hubungi developer melalui halaman Contact di aplikasi!

---

Made with ❤️ using React & Pure CSS
