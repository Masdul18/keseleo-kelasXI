# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** Abdul Fattah 

**Kelas:** 11A

**Nama Proyek:** Web Portofolio kelas 11

**Link Vercel:** [https://keseleo-kelas-xi.vercel.app/]

---

## Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

- **Lingkungan Pengembangan:** ReactJS dengan Vite
- **Routing:** `react-router-dom`
- **Styling:**  CSS Modules
- **Manajemen State:** `useState` & `localStorage`
- **AI Code Editor / LLM Assistant:** kiro, google Ai studio

**Alasan Pemisahan Komponen:***Tuliskan alasan logismu mengapa kamu membagi komponen seperti Header, Footer, atau Card. Bagaimana struktur folder `src/components` milikmu?*

>   biar rapih
>   gampang di edit

---

## 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks (misalnya saat menyambungkan LocalStorage dengan form contact).*

**Prompt 1 (Fokus pada Logika / State) & Prompt 2 (Fokus pada UI / Routing):**:

> baiklah coba kau tolong buatkan prompt untuk AI lain untuk portofolio sekolah berupa file .md, yang mana
Batasan & Ketentuan Teknis
Framework CSS DILARANG
Tidak boleh menggunakan Tailwind CSS, Bootstrap, Chakra UI, atau library styling lainnya. Semua desain harus ditulis menggunakan CSS Murni (Vanilla CSS) atau CSS Modules.
Tanpa Fetch Data API
Jangan melakukan pengambilan data dari API eksternal. Semua data harus disediakan secara lokal (di-hardcode dalam bentuk Array/Object JSON di dalam file).

Fitur & Halaman yang Wajib Ada (diisi manual)
Aplikasi harus berupa Single Page Application (SPA) yang memiliki perutean (routing) menggunakan react-router-dom
1. Halaman Home (/)
Menampilkan hero section dan ringkasan informasi data diri secara profesional. Diisi manual
2. Halaman About (/about)
Menampilkan foto profil, profil lengkap, latar belakang pendidikan, dan keahlian (skills). (diisi manual)
3. Halaman Project (/project)
Wajib menggunakan teknik .map() untuk merender data (Array of Objects)
Berisi daftar card project yang sudah dikerjakan selama (Kelas XI (Semester 1 & 2) diisi manual)

4. Halaman Contact (/contact)
Memiliki form sederhana: Nama, Email, Pesan

Buatkan menjadi card untuk membuat input pengguna seperti fitur buku tamu
Wajib menggunakan useState untuk menangani input pengguna
Wajib menggunakan localStorage: Simpan data pesan ke localStorage agar teks tidak hilang
meskipun halaman di-refresh sebelum dikirim (atau buat fitur buku tamu/guestbook lokal)
buat style nya seperti landing page iphone yang profesional dengan mempertahankan UI/Ux dan tidak merusaknya, jangan meggunakan bayangan yang berlebih
Bentuk Elemen: Pastikan menggunakan sudut melengkung/bulat secara konsisten di semua desain (rounded-2xl, rounded-3xl, atau rounded-full untuk tombol, card, dan gambar). Hindari sudut lancip agar tidak kaku.

Warna Tema: biru laut sebagai warna utama, aksen oranye jerukuntuk tombol CTA, dengan latar belakang Off-White (bg-slate-50).

Efek: Hindari desain bergaya emboss atau bayangan yang terlalu berat/gelap. Gunakan gaya flat dengan soft drop shadow (bayangan sangat halus) atau glassmorphism (efek blur kaca) khusus pada area navbar.
lalu setelah prompt nya jadi tolong beri comment agar  saya bisa menaruh file file saya secara manual untuk fitur dan halaman yang wajib ada


**Hasil Evaluasi Prompt:***Apakah AI langsung memberikan kode yang benar? Atau kamu harus mengoreksi prompt tersebut? Jelaskan.*

> banyaak
> ada beberapa elemnt yang tidak penting yang saya hapus

---

##  3. Log Problem Solving

*Programmer sejati belajar dari error warna merah.*

- **Deskripsi Error / Bug:**
    
    > ketika masul ke link lalu halaman direfresh, desai isi halaman menjadi seperti yang awal
    > ketika direfersh malah muncul pesan merah 
- **Langkah Investigasi:** 
    
    > menginspeksi mana yang salah
    > membedah ulang satu persatu 
- **Kolaborasi dengan AI:**
    
    > nggak ada arena udah limit
    > 
- **Solusi Akhir:**
    
    > saya harus membedahnya secara mandiri dan menghapus beberapa element tidak penting yang mana itu sangat manggangu sekali
    > 

---

##  4. Refleksi Pribadi

*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*

> pusing euy zaman serba duit
>