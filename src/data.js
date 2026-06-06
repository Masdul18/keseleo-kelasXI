/* ====== EDIT DATA ANDA DI SINI ====== */

// INFORMASI PRIBADI
export const PERSONAL_INFO = {
  name: "Abdul Fattah",
  nickname: "Masdull",
  role: "Siswa Kelas XI",
  school: "SMA HSI boarding school",
  email: "abedull365@gmail.com",
  phone: "+62 852 8253 6746",
  location: "sukabumi, Indonesia",
  bio: "ane adalah murid HSI yang jurusan IT, yee🤓🤓",
  
  // Avatar URL - Isi dengan URL gambar atau path file di folder public (contoh: "/foto_profil.jpg")
  // Jika dikosongkan, akan menampilkan inisial nama
  avatarUrl: "../public/Stiker patrik.jpg",
  
  // Social Media Links
  socialMedia: {
    instagram: "https://www.instagram.com/fattah_ijo/",
    github: "https://github.com/Masdul18",
  }
};

// RIWAYAT PENDIDIKAN
export const EDUCATION_TIMELINE = [
  {
    id: 1,
    year: "2013 - 2019",
    institution: "SDI plus alhanif",
    location: "bekasi",
  },
  {
    id: 2,
    year: "2020 - 2023",
    institution: "SMP alHufadz Boarding School",
    location: "Bekasi",
    description: "Fokus dalam menghafal Alquran"
  },
  {
    id: 3,
    year: "2024 - Sekarang",
    institution: "SMA HSI Boarding school",
    location: "Sukabumi",
    description: "Mengambil jurusan IT"
  }
];

// KEAHLIAN & SKILLS
export const SKILLS = [
  {
    id: 1,
    category: "Frontend Development",
    items: ["HTML", "CSS", "JavaScript", "React",]
  },
  {
    id: 2,
    category: "Aplikasi desain",
    items: ["Figma", "Canva"]
  },
  {
    id: 3,
    category: "Bahasa pemograman",
    items: ["JavaScript"]
  },
  {
    id: 4,
    category: "Tools & Technologies",
    items: ["Git", "VS Code", "npm", "Vite"]
  },
  {
    id:5,
    category: "Bahasa inggris",
    items: ["speaking", "grammer", "vocabularies", "setifikat GE"]
  },
  {
    id:6,
    category:"Hifdzul mutun",
    items:["jurumiah"]
  }
];

// DAFTAR PROYEK KELAS XI
export const PROJECTS = [
  {
    id: 1,
    title: "dashboard-css-modules",
    semester: "Semester 2",
    description: "membuat desain dashboard dengan css modules tanpa menggunakan API",
    link:"https://dashboard-css-modules.vercel.app/",
    technologies: ["HTML", "CSS", "JavaScript"],
    // Project Image - Isi dengan URL gambar atau path file di folder public (contoh: "/project1.jpg")
    projectImage: "/public/assets/Cuplikan layar 2026-06-04 210334.png",
    year: "2025"
  },
  {
    id: 2,
    title: "mini kasir",
    semester: "Semester 2",
    description: "membuat aplikasi kasir sederhana",
    link:"https://mini-kasir-kantin.vercel.app/",
    projectImage: "../public/assets/Cuplikan layar 2026-06-05 100723.png",
    year: "2025"
  },
  {
    id: 3,
    title: "aplikasi card",
    semester: "Semester 2",
    description: "membuat halaman card sederhana dan memodifikasinya",
    link: "",
    projectImage: "../public/assets/Cuplikan layar 2026-06-05 101458.png",
    year: "2025"
  },
  {
    id: 4,
    title: "tabel data ",
    semester: "Semester 2",
    description: "membuat halaman web berupa data siswa.",
    link:"",
    projectImage: "../public/assets/Cuplikan layar 2026-06-05 201451.png",
    year: "2026"
  },
  {
    id: 5,
    title: "ujian Tahfidz",
    semester: "kelas 10, 12",
    description: "ujian tahfidz yang wajib setiap semester sekali",
    link:"https://www.youtube.com/playlist?list=PLQdOcyZz3_KSEOloM0usYk3UcSpDK-I9f",
    projectImage: "../public/assets/tamnel bambang.png",
    year: "2026"
  },
  {
    id: 6,
    title: "simulasi lamtas",
    semester: "Semester 1",
    description: "membuat simulasi looping dengan vanila javascript berkedok lampu lalu lintas",
    link:"",
    projectImage: "../public/assets/Cuplikan layar 2026-06-06 090411.png",
    year: "2026"
  },
  {
    id: 7,
    title:"project bahasa inggris (speaking)",
    semester:"semester 1",
    description:"🫥🫥🫥",
    link:"https://www.youtube.com/playlist?list=PLQdOcyZz3_KSj3mJtkv8KI5E-yt_41yLi",
    projectImage: "../public/assets/perdi wadaw xp.png"
  }
];

// INFO SINGKAT UNTUK HOME PAGE
export const QUICK_INFO = [
  {
    id: 1,
    icon: "💻",  // Bisa ganti dengan URL: "/icon-projects.png" atau emoji
    iconType: "emoji",  // "emoji" atau "image" (otomatis detect jika dimulai dengan / atau http)
    title: "Proyek Selesai",
    value: "6+ Proyek"
  },
  {
    id: 2,
    icon: "⚡",  // Bisa ganti dengan URL: "/icon-skill.png" atau emoji
    iconType: "emoji",  // "emoji" atau "image"
    title: "Spesialisasi",
    value: "Web Development"
  }
];
