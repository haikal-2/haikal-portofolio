# Technical Architecture & 3D Interaction Specification

Dokumen ini merinci arsitektur proyek React + TypeScript, spesifikasi teknis panggung 3D, koreografi transisi antar-bagian, serta batas performa untuk desktop dan perangkat seluler.

## 1. Rekomendasi Tech Stack Produksi

| Lapisan                | Teknologi                                                                                                                                          | Alasan Pemilihan                                                                                                                                       |
| :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Core Framework         | React 18+ & TypeScript (Vite)                                                                                                                      | Selaras dengan keahlian utama Haikal, _hot reload_ cepat, dan _type safety_ penuh                                                                      |
| Styling                | Tailwind CSS v3/v4                                                                                                                                 | Implementasi cepat untuk grid arsitektural, token warna, dan desain responsif                                                                          |
| 3D Engine              | [Three.js](https://threejs.org/) + [React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction) + [Drei](https://drei.docs.pmnd.rs/) | Menulis scene 3D secara deklaratif dengan komponen JSX dan ekosistem helper siap pakai (opsional: aset tambahan dari [Spline](https://spline.design/)) |
| Motion & Smooth Scroll | Framer Motion + GSAP ScrollTrigger + Lenis                                                                                                         | Mengikat pergerakan kamera 3D dan _reveal_ tipografi ke posisi scroll secara mulus                                                                     |
| Icons                  | `lucide-react`                                                                                                                                     | Ikon garis tipis konsisten untuk navigasi, proses kerja, dan modal                                                                                     |

## 2. Struktur Direktori Proyek

```text
src/
├── assets/
│   └── haikal_cutout.png
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Sticky header + Quick Recruiter Mode toggle
│   │   └── SmoothScroll.tsx      # Wrapper Lenis + sinkronisasi ScrollTrigger
│   ├── three/
│   │   ├── OrbitalShowcase.tsx   # Canvas R3F + lighting + Environment
│   │   ├── TechTileRing.tsx      # 8 ubin 3D beveled metallic-glass mengorbit
│   │   ├── ObsidianCore.tsx      # Inti monolit kaca-obsidian + cincin amber
│   │   └── tileTexture.ts        # Generator tekstur Canvas/SVG resolusi tinggi
│   └── ui/
│       ├── ProjectModal.tsx      # Modal detail studi kasus proyek
│       └── Toast.tsx             # Notifikasi in-page (tanpa alert browser)
├── sections/
│   ├── HeroEditorial.tsx         # Giant PORTFOLIO + foto asli + metrik
│   ├── Craft3DSection.tsx        # Panggung 3D interaktif + pemilih domain
│   ├── SelectedWorksIvory.tsx    # Pita terang Warm Ivory + 3 kartu proyek
│   ├── ProcessBento.tsx          # Grid 3 kolom (Education/Tools, 01-05 Process, Quote)
│   └── FooterConnect.tsx         # CTA penutup + form pesan + salin kontak
├── data/
│   └── portfolio.ts              # Sumber data tunggal (dari 04_CONTENT_AND_COPY.md)
├── App.tsx
└── main.tsx
```

## 3. Spesifikasi Panggung 3D: Glossy Metallic-Glass Tech Tile Halo

Bagian `Craft3DSection` adalah panggung utama efek "wah" yang terinspirasi dari ubin 3D kaca-metalik mengorbit, tetapi dirancang khusus sebagai identitas _software engineer_:

- **Geometri Ubin (8 Unit):** Gunakan `<RoundedBox args={[0.92, 0.92, 0.14]} radius={0.14} smoothness={4}>` dari Drei agar setiap sudut ubin membulat mulus dan menangkap pantulan cahaya (_specular highlight_) di pinggirannya.
- **Material PBR Mewah:** Gunakan `MeshPhysicalMaterial` dengan `color="#0D101B"`, `metalness={0.88}`, `roughness={0.14}`, `clearcoat={1.0}`, dan `clearcoatRoughness={0.12}` agar permukaan terasa seperti kaca gelap dan krom premium.
- **Pencahayaan 3 Titik Studio:**
  - Lampu 1 (Kiri-Atas): `PointLight` Electric Cobalt (`#2D5BFF`, intensitas tinggi).
  - Lampu 2 (Kanan-Bawah): `PointLight` Royal Violet (`#7C3AED`).
  - Lampu 3 (Belakang-Atas / Rim): `PointLight` Champagne Amber (`#E8A849`) untuk menciptakan garis kilau keemasan di tepi ubin dan inti monolit.
- **Inti Monolit:** Oktahedron obsidian di pusat cincin yang berputar perlahan berlawanan arah dengan cincin ubin, dikelilingi satu cincin tipis bercahaya Champagne Amber.
- **Interaksi Pengguna:**
  - Pergerakan kursor memiringkan seluruh `masterGroup` secara halus (_damped lerp_ `0.05`).
  - Mengklik tombol domain (`React / 3D`, `Laravel / API`, `Python / AI`, `Spring / SQL`) memutar cincin orbit ke sudut ubin terkait dan memperbarui kartu deskripsi secara sinkron.

## 4. Koreografi Transisi Menyambung Antar-Bagian

Agar setiap bagian terasa saling terhubung dan bukan potongan blok terpisah:

1. **Hero -> 3D Craft:** Saat pengguna mulai menggulir keluar dari Hero, foto dan headline `PORTFOLIO` bergerak dengan kecepatan paralaks berbeda (`y: -40px` vs `y: -85px`), lalu panggung 3D muncul dengan _scale-in_ halus (`0.94 -> 1.0`).
2. **3D Craft -> Selected Works (Ivory Band):** Transisi kontras warna gelap ke terang (`#06070B` -> `#F2EFE9`) diikat dengan garis pemisah tipis dan _stagger reveal_ untuk kartu proyek `01`, `02`, `03`.
3. **Selected Works -> Process Bento:** Garis grid arsitektural `1px` muncul berurutan saat masuk viewport, dan langkah `01–05` terungkap bertahap dari atas ke bawah.

## 5. Anggaran Performa, Mobile Fallback & UX Rekruter

- **DPR Cap & Lazy Render:** Pasang `dpr={[1, 2]}` pada `<Canvas>` dan gunakan `IntersectionObserver` untuk menjeda loop render WebGL (`frameloop="demand"` atau pause animasi) ketika panggung 3D berada di luar viewport.
- **Mobile & Reduced Motion:** Di layar `< 768px` atau saat `prefers-reduced-motion: reduce` aktif, kurangi jumlah ubin/partikel dan nonaktifkan paralaks mouse agar baterai dan FPS ponsel tetap stabil di 60fps.
- **Pintasan Rekruter ("Mode Ringkas / CV"):** Sediakan tombol langsung di navbar kanan atas yang melompat ke ringkasan proyek + tombol unduh CV PDF agar HR/rekruter yang terburu-buru tetap mendapatkan semua informasi dalam 30 detik.
