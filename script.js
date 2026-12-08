// Kamus 2 Bahasa (ID & EN)
const translations = {
  id: {
    nav_about: "Tentang Saya",
    nav_projects: "Proyek",
    nav_skills: "Keahlian",
    nav_certs: "Sertifikat",
    nav_contact: "Kontak",
    hero_welcome: "Selamat Datang di Portofolio Saya",
    hero_subtitle: "Pelajar SMKN 1 Blitar (TJKT) &amp; Atlet Pencak Silat",
    hero_btn_project: "Lihat Proyek",
    hero_btn_contact: "Hubungi Saya",
    about_title: "Tentang Saya",
    about_p1: "Halo! Saya <strong>Aurel Ayu Puspitasari</strong>, seorang pelajar di <strong>SMKN 1 Blitar</strong> jurusan <strong>Teknik Jaringan Komputer dan Telekomunikasi (TJKT)</strong> yang memiliki ketertarikan besar pada bidang infrastruktur jaringan, pengelolaan database, dan pengembangan sistem aplikasi.",
    about_p2: "Di luar bidang teknologi, saya juga aktif sebagai <strong>Atlet Pencak Silat</strong>. Latihan fisik dan mental di gelanggang mengajarkan saya arti disiplin tinggi, fokus, ketangguhan, dan sportivitas yang selalu saya terapkan dalam menyelesaikan setiap proyek teknologi.",
    about_school_label: "Pendidikan",
    about_sport_label: "Olahraga",
    about_sport_val: "Atlet Pencak Silat",
    proj_title: "Proyek Saya",
    zoom_text: "Klik untuk penuh",
    proj1_name: "Sistem Manajemen Database",
    proj1_desc: "Perancangan struktur basis data relasional, pembuatan tabel, relasi antar entitas, serta pengelolaan query SQL untuk penyimpanan data yang terstruktur dan efisien.",
    proj2_name: "Aplikasi Kasir",
    proj2_desc: "Aplikasi transaksi kasir untuk pencatatan penjualan, perhitungan total belanja otomatis, manajemen stok barang, dan laporan transaksi harian.",
    skill_title: "Keahlian",
    sk_1: "Konfigurasi Jaringan &amp; MikroTik",
    sk_2: "Perancangan &amp; Query Database",
    sk_3: "Administrasi Server &amp; Linux",
    sk_4: "Pengembangan Aplikasi Web &amp; Kasir",
    sk_5: "Troubleshooting Hardware &amp; Jaringan",
    sk_6: "Pencak Silat, Disiplin &amp; Kerja Tim",
    cert_title: "Sertifikat &amp; Prestasi",
    utk_badge: "Sertifikasi Kompetensi",
    utk_title: "Sertifikat UTK",
    utk_desc: "Sertifikat Uji Kompetensi (UTK) sebagai bukti pencapaian standar kompetensi keahlian teknis di bidang Teknik Jaringan Komputer dan Telekomunikasi (TJKT). Klik gambar di samping untuk melihat detail sertifikat secara penuh.",
    silat_subtitle: "7 Sertifikat Kejuaraan Pencak Silat",
    silat_1: "Kejuaraan Pencak Silat #1",
    silat_2: "Kejuaraan Pencak Silat #2",
    silat_3: "Kejuaraan Pencak Silat #3",
    silat_4: "Kejuaraan Pencak Silat #4",
    silat_5: "Kejuaraan Pencak Silat #5",
    silat_6: "Kejuaraan Pencak Silat #6",
    silat_7: "Kejuaraan Pencak Silat #7",
    contact_title: "Kontak",
    contact_email_btn: "Kirim Email",
    contact_ig_label: "Instagram Pribadi",
    contact_ig_btn: "Buka Instagram",
    footer_rights: "Hak Cipta Dilindungi."
  },
  en: {
    nav_about: "About Me",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_certs: "Certificates",
    nav_contact: "Contact",
    hero_welcome: "Welcome to My Portfolio",
    hero_subtitle: "Student at SMKN 1 Blitar (TJKT) &amp; Pencak Silat Athlete",
    hero_btn_project: "View Projects",
    hero_btn_contact: "Contact Me",
    about_title: "About Me",
    about_p1: "Hello! I am <strong>Aurel Ayu Puspitasari</strong>, a student at <strong>SMKN 1 Blitar</strong> majoring in <strong>Computer Network and Telecommunications Engineering (TJKT)</strong> with a strong passion for network infrastructure, database management, and application development.",
    about_p2: "Beyond technology, I am also an active <strong>Pencak Silat Athlete</strong>. Training both physically and mentally in the arena has taught me discipline, focus, resilience, and sportsmanship that I bring into every tech project.",
    about_school_label: "Education",
    about_sport_label: "Athletics",
    about_sport_val: "Pencak Silat Athlete",
    proj_title: "My Projects",
    zoom_text: "Click for full view",
    proj1_name: "Database Management System",
    proj1_desc: "Relational database schema design, table creation, entity relationships, and SQL query management for structured and efficient data storage.",
    proj2_name: "Cashier (POS) Application",
    proj2_desc: "Point-of-Sale cashier application for sales recording, automated checkout calculation, inventory tracking, and daily transaction reporting.",
    skill_title: "Skills",
    sk_1: "Network Configuration &amp; MikroTik",
    sk_2: "Database Design &amp; SQL Queries",
    sk_3: "Server Administration &amp; Linux",
    sk_4: "Web &amp; Cashier App Development",
    sk_5: "Hardware &amp; Network Troubleshooting",
    sk_6: "Pencak Silat, Discipline &amp; Teamwork",
    cert_title: "Certificates &amp; Achievements",
    utk_badge: "Competency Certification",
    utk_title: "UTK Certificate",
    utk_desc: "Technical Competency Test (UTK) certificate validating technical proficiency in Computer Network and Telecommunications Engineering (TJKT). Click the image to view the certificate in full size.",
    silat_subtitle: "7 Pencak Silat Championship Certificates",
    silat_1: "Pencak Silat Championship #1",
    silat_2: "Pencak Silat Championship #2",
    silat_3: "Pencak Silat Championship #3",
    silat_4: "Pencak Silat Championship #4",
    silat_5: "Pencak Silat Championship #5",
    silat_6: "Pencak Silat Championship #6",
    silat_7: "Pencak Silat Championship #7",
    contact_title: "Contact",
    contact_email_btn: "Send Email",
    contact_ig_label: "Personal Instagram",
    contact_ig_btn: "Open Instagram",
    footer_rights: "All Rights Reserved."
  }
};

// Fungsi Ganti Bahasa (ID / EN)
function setLanguage(lang) {
  document.documentElement.lang = lang;

  document.getElementById("btn-id").classList.toggle("active", lang === "id");
  document.getElementById("btn-en").classList.toggle("active", lang === "en");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
}

// Fungsi Buka Foto Full-Screen saat diklik
let lightboxModalInstance = null;

function openFullImage(imgElement) {
  if (!lightboxModalInstance) {
    const modalEl = document.getElementById("imageLightboxModal");
    lightboxModalInstance = new bootstrap.Modal(modalEl);
  }

  const lightboxImg = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");

  lightboxImg.src = imgElement.src;
  lightboxCaption.textContent = imgElement.getAttribute("data-caption") || imgElement.alt || "Preview";
  lightboxModalInstance.show();
}

// Fallback rapi jika file .jpeg lokal belum diletakkan di folder
function handleImgFallback(img, fileName) {
  img.onerror = null;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <rect width="600" height="400" fill="#ffe4ee"/>
      <rect x="20" y="20" width="560" height="360" rx="20" fill="none" stroke="#f472b6" stroke-width="3" stroke-dasharray="10 8"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="bold" fill="#be185d">${fileName}</text>
      <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#7a5263">Letakkan file ${fileName} di folder yang sama</text>
    </svg>`;
  img.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}