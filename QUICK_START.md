# ⚡ Quick Start Guide

## 🚀 Cara Menjalankan Aplikasi (3 Langkah)

### 1️⃣ Install Dependencies (Pertama Kali Saja)
```bash
npm install
```

### 2️⃣ Jalankan Development Server
```bash
npm run dev
```

### 3️⃣ Buka Browser
```
http://localhost:5173
```

---

## ✏️ Cara Edit Data Anda (Super Mudah!)

### Langkah 1: Buka File Data
Buka file: **`src/data.js`**

### Langkah 2: Edit Data Pribadi
```javascript
export const PERSONAL_INFO = {
  name: "Nama Lengkap Anda",     // 👈 Ganti ini
  nickname: "Nickname",          // 👈 Ganti ini
  role: "Siswa Kelas XI",        // 👈 Ganti ini
  school: "SMA Negeri 1",        // 👈 Ganti ini
  email: "email@example.com",    // 👈 Ganti ini
  phone: "+62 812 3456 7890",    // 👈 Ganti ini
  location: "Jakarta, Indonesia", // 👈 Ganti ini
  bio: "Cerita singkat tentang diri Anda...",
  vision: "Visi karir Anda...",
  
  // Foto Profil
  avatarUrl: "",  // 👈 Kosongkan untuk inisial, atau isi "/foto.jpg"
  
  // Social Media
  socialMedia: {
    instagram: "https://instagram.com/username",  // 👈 Ganti
    github: "https://github.com/username",        // 👈 Ganti
    linkedin: "https://linkedin.com/in/username", // 👈 Ganti
    twitter: "https://twitter.com/username"       // 👈 Ganti
  }
};
```

### Langkah 3: Edit Proyek Anda
```javascript
export const PROJECTS = [
  {
    id: 1,
    title: "Judul Proyek Anda",           // 👈 Ganti
    semester: "Semester 1",               // 👈 Semester 1 atau 2
    description: "Deskripsi proyek...",   // 👈 Ganti
    role: "Frontend Developer",           // 👈 Ganti
    technologies: ["HTML", "CSS", "JS"],  // 👈 Ganti
    projectImage: "",                     // 👈 "/gambar.jpg" atau kosong
    year: "2025"                          // 👈 Ganti
  },
  // Tambah proyek lain...
];
```

### Langkah 4: Simpan & Lihat Hasilnya!
- Simpan file (`Ctrl + S`)
- Aplikasi otomatis reload
- Lihat perubahan di browser! 🎉

---

## 📷 Cara Menambahkan Foto

### Untuk Foto Profil:
1. Simpan foto Anda ke folder **`public/`**
   - Contoh: `public/foto_saya.jpg`

2. Edit `src/data.js`:
   ```javascript
   avatarUrl: "/foto_saya.jpg"
   ```

### Untuk Gambar Proyek:
1. Simpan gambar ke folder **`public/`**
   - Contoh: `public/project1.jpg`

2. Edit proyek di `src/data.js`:
   ```javascript
   projectImage: "/project1.jpg"
   ```

---

## 🎯 Tips Cepat

### Jika Foto Tidak Muncul:
- ✅ Pastikan file ada di folder `public/`
- ✅ Pastikan nama file benar (case-sensitive)
- ✅ Pakai `/` di depan nama file
- ✅ Contoh benar: `"/foto.jpg"`
- ❌ Contoh salah: `"foto.jpg"` atau `"public/foto.jpg"`

### Jika Ingin Tampilkan Inisial Nama:
```javascript
avatarUrl: ""  // Kosongkan saja!
```

### Tambah Proyek Baru:
Copy-paste format proyek yang ada, lalu:
1. Ubah `id` jadi angka berikutnya (4, 5, 6...)
2. Ganti semua isinya
3. Simpan!

---

## 📁 Struktur File Penting

```
keseleo/
├── public/              👈 Simpan SEMUA gambar di sini
│   ├── foto_saya.jpg
│   ├── project1.jpg
│   └── project2.jpg
├── src/
│   └── data.js         👈 EDIT FILE INI untuk ubah konten
├── README.md           👈 Dokumentasi lengkap
├── CARA_EDIT.md        👈 Panduan edit detail
└── QUICK_START.md      👈 File ini (panduan cepat)
```

---

## 🆘 Troubleshooting

### Error: "npm command not found"
- Install Node.js: https://nodejs.org

### Error: "Cannot find module"
- Jalankan: `npm install`

### Halaman Blank
- Cek console browser (F12)
- Pastikan tidak ada error di `src/data.js`

### Foto Tidak Muncul
- Cek nama file di folder `public/`
- Pastikan path benar: `"/foto.jpg"`

---

## 🎉 Selesai!

Aplikasi sudah siap digunakan! 

**Next Steps:**
1. ✏️ Edit `src/data.js` dengan data Anda
2. 📷 Upload foto ke `public/`
3. 🚀 Deploy ke Vercel/Netlify
4. 🌍 Share link portfolio Anda!

---

## 📚 Dokumentasi Lengkap

- **README.md** - Overview & panduan utama
- **CARA_EDIT.md** - Tutorial edit data lengkap dengan contoh
- **FITUR_DAN_STRUKTUR.md** - Dokumentasi teknis & fitur
- **STATUS_SELESAI.md** - Checklist fitur yang sudah selesai
- **QUICK_START.md** - File ini (quick start guide)

---

**Happy Coding! 🚀**
