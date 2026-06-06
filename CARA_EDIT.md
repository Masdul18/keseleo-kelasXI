# 📝 Panduan Lengkap Edit Data Portfolio

## 🎯 File yang Perlu Anda Edit: `src/data.js`

File ini berisi **SEMUA** data yang ditampilkan di website portfolio Anda. Anda hanya perlu mengedit file ini untuk mengubah konten website.

---

## 1️⃣ EDIT DATA PRIBADI

Cari bagian `PERSONAL_INFO` di `src/data.js`:

```javascript
export const PERSONAL_INFO = {
  name: "Nama Lengkap Anda",              // ✏️ Ganti dengan nama lengkap
  nickname: "Nama Panggilan",             // ✏️ Nama untuk logo navbar
  role: "Siswa Kelas XI",                 // ✏️ Status/role saat ini
  school: "SMA Negeri 1 Example",         // ✏️ Nama sekolah
  email: "email@example.com",             // ✏️ Email aktif
  phone: "+62 812 3456 7890",             // ✏️ Nomor telepon
  location: "Jakarta, Indonesia",          // ✏️ Kota/lokasi
  
  // ✏️ Bio: cerita singkat tentang diri Anda (1-2 kalimat)
  bio: "Saya adalah siswa yang passionate dalam bidang teknologi...",
  
  // ✏️ Visi: tujuan karir masa depan (1-2 kalimat)
  vision: "Menjadi seorang Full Stack Developer yang profesional...",
  
  // 📷 FOTO PROFIL (PENTING!)
  // Cara 1: Pakai URL internet
  avatarUrl: "https://example.com/foto.jpg",
  
  // Cara 2: Pakai file lokal (simpan di folder public/)
  avatarUrl: "/foto_profil.jpg",
  
  // Cara 3: Kosongkan untuk tampilkan inisial nama
  avatarUrl: "",
  
  // 🔗 Social Media - Ganti dengan link profil Anda
  socialMedia: {
    instagram: "https://instagram.com/username_anda",
    github: "https://github.com/username_anda",
    linkedin: "https://linkedin.com/in/username_anda",
    twitter: "https://twitter.com/username_anda"
  }
};
```

---

## 2️⃣ EDIT RIWAYAT PENDIDIKAN

Cari bagian `EDUCATION_TIMELINE` di `src/data.js`:

```javascript
export const EDUCATION_TIMELINE = [
  {
    id: 1,                               // Nomor urut (jangan ubah)
    year: "2016 - 2022",                 // ✏️ Tahun masuk - lulus
    institution: "SD Negeri 1 Example",  // ✏️ Nama sekolah
    location: "Jakarta",                 // ✏️ Kota
    description: "Lulus dengan nilai memuaskan..."  // ✏️ Deskripsi singkat
  },
  {
    id: 2,
    year: "2022 - 2025",
    institution: "SMP Negeri 1 Example",
    location: "Jakarta",
    description: "Mulai tertarik dengan dunia teknologi..."
  },
  {
    id: 3,
    year: "2025 - Sekarang",
    institution: "SMA Negeri 1 Example",
    location: "Jakarta",
    description: "Mengambil jurusan IPA dan fokus pada web development"
  }
  // ✅ Tambah lebih banyak dengan copy-paste format di atas
  // ✅ Jangan lupa ubah id menjadi 4, 5, dst.
];
```

**Tips:**
- Urutkan dari yang paling lama ke yang terbaru
- ID harus unik (1, 2, 3, 4, ...)

---

## 3️⃣ EDIT KEAHLIAN & SKILLS

Cari bagian `SKILLS` di `src/data.js`:

```javascript
export const SKILLS = [
  {
    id: 1,                              // Nomor urut
    category: "Frontend Development",   // ✏️ Nama kategori skill
    items: ["HTML", "CSS", "JavaScript", "React"]  // ✏️ Daftar skill
  },
  {
    id: 2,
    category: "Design Tools",
    items: ["Figma", "Adobe Photoshop", "Canva"]
  },
  {
    id: 3,
    category: "Programming Languages",
    items: ["JavaScript", "Python", "PHP"]
  },
  {
    id: 4,
    category: "Soft Skills",
    items: ["Teamwork", "Problem Solving", "Communication"]
  }
  // ✅ Tambah kategori baru dengan format yang sama
];
```

**Cara Tambah Kategori Baru:**
```javascript
{
  id: 5,  // ID berikutnya
  category: "Nama Kategori Baru",
  items: ["Skill 1", "Skill 2", "Skill 3"]
}
```

---

## 4️⃣ EDIT DAFTAR PROYEK (PALING PENTING!)

Cari bagian `PROJECTS` di `src/data.js`:

```javascript
export const PROJECTS = [
  {
    id: 1,                                        // Nomor urut
    title: "Website Landing Page Sekolah",       // ✏️ Judul proyek
    semester: "Semester 1",                      // ✏️ Semester 1 atau 2
    description: "Membuat landing page modern...", // ✏️ Deskripsi (2-3 kalimat)
    role: "Frontend Developer",                  // ✏️ Peran dalam proyek
    technologies: ["HTML", "CSS", "JavaScript"], // ✏️ Teknologi yang dipakai
    year: "2025",                                // ✏️ Tahun pengerjaan
    
    // 📷 GAMBAR PROYEK (OPSIONAL)
    // Cara 1: Pakai file lokal (simpan di folder public/)
    projectImage: "/project1.jpg",
    
    // Cara 2: Pakai URL internet
    projectImage: "https://example.com/project.jpg",
    
    // Cara 3: Kosongkan jika tidak ada gambar
    projectImage: ""
  },
  {
    id: 2,
    title: "Aplikasi To-Do List",
    semester: "Semester 1",
    description: "Membangun aplikasi to-do list dengan fitur CRUD...",
    role: "Full Stack Developer",
    technologies: ["JavaScript", "HTML", "CSS", "LocalStorage"],
    projectImage: "",
    year: "2025"
  }
  // ✅ Tambah proyek baru dengan copy-paste format di atas
];
```

**Tips Proyek:**
- Urutkan dari yang terbaru
- ID harus unik (1, 2, 3, ...)
- Semester: "Semester 1" atau "Semester 2"
- Technologies: minimal 2-3 teknologi

---

## 5️⃣ EDIT INFO CEPAT (HOME PAGE)

Cari bagian `QUICK_INFO` di `src/data.js`:

```javascript
export const QUICK_INFO = [
  {
    id: 1,
    icon: "🎓",                    // ✏️ Emoji icon
    title: "Pendidikan",           // ✏️ Label
    value: "Kelas XI IPA"          // ✏️ Nilai/info
  },
  {
    id: 2,
    icon: "💻",
    title: "Proyek Selesai",
    value: "6+ Proyek"             // ✏️ Sesuaikan dengan jumlah proyek
  },
  {
    id: 3,
    icon: "⚡",
    title: "Spesialisasi",
    value: "Web Development"
  }
];
```

---

## 📷 CARA MENAMBAHKAN GAMBAR

### Untuk Foto Profil & Gambar Proyek:

**Opsi 1: File Lokal (Recommended)**

1. Simpan gambar di folder `public/`
   ```
   public/
   ├── foto_profil.jpg
   ├── project1.jpg
   ├── project2.png
   └── ...
   ```

2. Referensikan di `data.js` dengan `/nama_file.jpg`:
   ```javascript
   avatarUrl: "/foto_profil.jpg"
   projectImage: "/project1.jpg"
   ```

**Opsi 2: URL Internet**
```javascript
avatarUrl: "https://i.imgur.com/abcd123.jpg"
projectImage: "https://example.com/image.png"
```

**Opsi 3: Tanpa Gambar**
```javascript
avatarUrl: ""          // Akan tampil inisial nama
projectImage: ""       // Card tanpa gambar
```

---

## ✅ CHECKLIST EDIT DATA

Sebelum menjalankan aplikasi, pastikan Anda sudah edit:

- [ ] ✏️ Nama lengkap & nickname di `PERSONAL_INFO`
- [ ] ✏️ Email, telepon, lokasi di `PERSONAL_INFO`
- [ ] ✏️ Bio & visi karir di `PERSONAL_INFO`
- [ ] 📷 Foto profil (upload ke `public/` dan set `avatarUrl`)
- [ ] 🔗 Link social media di `socialMedia`
- [ ] 🎓 Riwayat pendidikan di `EDUCATION_TIMELINE`
- [ ] 💪 Daftar keahlian di `SKILLS`
- [ ] 💼 Minimal 4-6 proyek di `PROJECTS`
- [ ] 📷 Gambar untuk proyek (opsional)
- [ ] 📊 Update info cepat di `QUICK_INFO`

---

## 🚀 Setelah Edit, Apa Selanjutnya?

1. **Simpan file** `src/data.js`
2. **Jalankan aplikasi**:
   ```bash
   npm run dev
   ```
3. **Buka browser** ke `http://localhost:5173`
4. **Cek hasilnya!** 🎉

---

## ❓ FAQ

**Q: Kenapa foto saya tidak muncul?**  
A: Pastikan file gambar ada di folder `public/` dan path-nya benar (pakai `/` di depan)

**Q: Bagaimana cara tambah proyek?**  
A: Copy-paste satu objek proyek, ubah id-nya, dan edit isinya

**Q: Bisa pakai gambar dari Google?**  
A: Bisa, tapi lebih baik upload ke folder `public/` atau pakai hosting gambar seperti Imgur

**Q: Apa yang terjadi jika avatarUrl kosong?**  
A: Akan tampil inisial nama Anda dalam lingkaran biru yang elegan

**Q: Berapa maksimal jumlah proyek?**  
A: Tidak ada batas! Tambah sebanyak yang Anda mau

---

## 💡 Tips

1. **Format tanggal** konsisten: "2025 - 2026" atau "2025 - Sekarang"
2. **Deskripsi proyek** 2-3 kalimat, jelas dan menarik
3. **Teknologi** tulis nama resmi: "JavaScript" bukan "js"
4. **Foto** ukuran ideal: 
   - Foto profil: 500x500px
   - Gambar proyek: 800x600px

---

Selamat mengedit! 🎨✨
