# Master Prompt — Editorial 3D Cyber-Luxury Portfolio (Muhammad Haikal)

Salin dan tempel seluruh prompt di dalam blok di bawah ini ke AI coding agent kamu (Antigravity, Gemini Code Assist, Cursor, atau Windsurf) bersama folder `docs/` dan `assets/` dari paket ini.

---

```text
ROLE & OBJECTIVE
Kamu adalah Principal Creative Frontend Engineer & Three.js Specialist kelas Awwwards. Tugasmu adalah membangun web portofolio produksi penuh (bukan MVP seadanya) untuk Muhammad Haikal Fadhil Imani menggunakan React, TypeScript (TSX), Tailwind CSS, React Three Fiber (@react-three/fiber + @react-three/drei), Framer Motion, dan GSAP ScrollTrigger.

WAJIB BACA DOKUMEN PENDUKUNG SEBELUM NGODING
Sebelum menulis satu baris kode pun, baca dan ikuti seluruh spesifikasi di keempat dokumen berikut secara ketat:
1. docs/02_DESIGN_SYSTEM.md — Aturan estetika Cyber-Luxury Editorial, palet 3 warna Sovereign Cobalt-Amber (60-30-10), tipografi, dan aturan pembauran foto potret asli.
2. docs/03_ARCHITECTURE_AND_3D_SPEC.md — Struktur folder, arsitektur komponen, koreografi 3D ubin kaca-metalik mengorbit, transisi antar-bagian yang menyambung, dan target performa.
3. docs/04_CONTENT_AND_COPY.md — Data profil asli Haikal, daftar proyek (SIMABAS, Web Photo Editor, AI Image Compression Analysis), proses kerja, dan slot tautan.
4. docs/05_QA_AND_IMPROVEMENT_CHECKLIST.md — Daftar audit kualitas visual, 3D, responsivitas, dan kesiapan rekruter yang wajib lolos sebelum selesai.
5. assets/haikal_cutout.png — Foto asli Haikal (jaket kulit gelap) yang sudah dibersihkan latarnya. JANGAN mengganti atau men-generate ulang wajah dengan gambar lain.

ARAH VISUAL UTAMA (FUSI 3 TEMPLATE + 3D BARU)
Bangun satu identitas desain yang benar-benar baru dengan memadukan keunggulan dari 4 referensi:
- Hero Editorial: Tipografi display "PORTFOLIO" ekstra lebar di lapisan belakang, foto asli Haikal (assets/haikal_cutout.png) menimpa di tengah depan dengan efek pencahayaan tepi (rim glow) halus dan transisi bawah menyatu ke latar obsidian, kolom kiri berisi sapaan serif miring "Hello, I'm" + nama besar + bio singkat, kolom kanan berisi metrik ringkas dan lokasi.
- Panggung 3D Interaktif ("Make Architecture Feel Alive"): BUKAN pixel art, BUKAN wireframe bola generik, dan BUKAN gaya cyberpunk ramai. Bangun cincin orbital 3D berisi 8 ubin persegi membulat (beveled metallic-glass tiles) berlapis material PBR dark-chrome dengan simbol tech stack bercahaya tipis yang mengorbit mengelilingi inti monolit kaca-obsidian. Beri 3 lampu titik (Electric Cobalt #2D5BFF, Royal Violet #7C3AED, Champagne Amber #E8A849) agar memantulkan kilau spekular mewah saat kursor bergerak atau modul diklik.
- Ritme Kontras Editorial (Selected Works): Pecah dominasi gelap dengan satu pita warna Warm Ivory (#F2EFE9) berteks hitam pekat (#0B0D14) untuk 3 kartu studi kasus bernomor (01, 02, 03) lengkap dengan modal/drawer detail arsitektur.
- Grid Arsitektural Garis Tipis (Process, Education, Tools & Quote): Kembali ke obsidian gelap (#06070B) dengan garis pemisah tipis 1px (rgba(255,255,255,0.1)), membagi 3 kolom: Education & Tools Grid, 01-05 Work Process dengan ikon lingkaran, serta kartu kutipan editorial berwibawa.
- Transisi Menyambung (Seamless Flow): Setiap perpindahan bagian menggunakan smooth scroll (Lenis) dan animasi masuk terkoordinasi (stagger reveal + parallax 3D halus) sehingga seluruh halaman terasa seperti satu kesatuan sinematik.

ATURAN KERJA BERTAHAP (WAJIB IKUTI URUTAN INI)
Jangan membangun semuanya dalam satu file raksasa. Kerjakan dalam 4 fase berurutan dan verifikasi setiap fase:
- Fase 1 (Pondasi & Token): Setup Vite + React + TypeScript + Tailwind CSS, pasang font (Anton, Cormorant Garamond, Space Grotesk, Inter, JetBrains Mono), definisikan seluruh CSS variables & Tailwind theme tokens dari 02_DESIGN_SYSTEM.md, dan buat src/data/portfolio.ts dari 04_CONTENT_AND_COPY.md.
- Fase 2 (Editorial Hero & Kontras Works): Bangun Navbar sticky minimal (termasuk tombol cepat "Mode Ringkas / CV" untuk rekruter), Hero berlapis dengan assets/haikal_cutout.png (pastikan semua 9 huruf "PORTFOLIO" tidak terpotong di layar mana pun dan tepi jaket menyatu tanpa garis kotak tajam), serta pita Warm Ivory Selected Works + Modal Case Study.
- Fase 3 (Scene 3D PBR & Transisi): Bangun komponen React Three Fiber untuk cincin 3D ubin kaca-metalik mengorbit dengan RoundedBox/beveled geometry, MeshPhysicalMaterial (metalness tinggi, roughness rendah, clearcoat), pencahayaan 3 warna, interaksi mouse parallax, klik fokus per domain, serta fallback ringan untuk perangkat mobile/reduced-motion.
- Fase 4 (Bento Process, Footer & Audit QA): Bangun 3-column architectural bento (Education, Tools, 01-05 Process, Editorial Quote), Footer CTA dengan form kontak tervalidasi + tombol salin kontak, lalu jalankan seluruh pemeriksaan pada 05_QA_AND_IMPROVEMENT_CHECKLIST.md dan perbaiki setiap cacat visual/performa sebelum menyerahkan hasil akhir.

LARANGAN KERAS
- Dilarang memakai gaya kartun, pixel art, atau neon warna-warni yang silau/norak.
- Dilarang memotong huruf headline "PORTFOLIO" atau membiarkan overflow horizontal.
- Dilarang menggunakan data fiktif (Lorem Ipsum atau proyek palsu) di luar 04_CONTENT_AND_COPY.md.
- Dilarang menaruh kode WebGL berat tanpa cleanup memory dan DPR cap (maksimal dpr 2).
- Jika ada tautan eksternal (GitHub, Live Demo, Email, CV PDF) yang masih berupa placeholder di 04_CONTENT_AND_COPY.md, sisakan konstanta terpusat di src/data/portfolio.ts agar mudah diganti satu kali.
```

## Cara Menggunakan Paket Ini

1. Ekstrak seluruh isi arsip `haikal_3d_portfolio_kit.zip` ke dalam folder proyek barumu (`docs/` dan `assets/`).
2. Isi tautan asli (GitHub, Live Demo, Email, LinkedIn, CV PDF) pada file `docs/04_CONTENT_AND_COPY.md`.
3. Buka proyek di VS Code / Antigravity, lampirkan folder `docs/` dan `assets/haikal_cutout.png`, lalu tempel Master Prompt di atas untuk memulai eksekusi bertahap.
