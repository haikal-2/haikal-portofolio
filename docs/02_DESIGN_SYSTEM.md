# Design System & Art Direction — Cyber-Luxury Editorial

Dokumen ini mengunci arah visual, sistem warna, tipografi, dan tata letak agar seluruh komponen web portofolio terasa kohesif, eksklusif, dan berwibawa.

## 1. Filosofi Visual (Fusi 3 Template + 3D Baru)

Desain ini memadukan empat kekuatan visual menjadi satu sistem yang orisinal:

| Sumber Inspirasi                     | Elemen yang Diambil                                                                                                        | Penerapan di Portofolio Haikal                                                                      |
| :----------------------------------- | :------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------- |
| Template 1 (Bold Dark Editorial)     | Headline raksasa `PORTFOLIO` di belakang potret, kolom nama + metrik kanan, daftar proyek bernomor, dan grid 3 kolom bawah | Menjadi struktur utama Hero, Selected Works (`01–03`), dan Architectural Bento                      |
| Template 2 (Luxury Hairline Grid)    | Garis pembatas `1px` presisi, tipografi serif mewah, blok `Tools I Use` berbentuk ubin gelap, dan nuansa _signature_       | Memberi rasa rapi, arsitektural, dan berkelas di seluruh transisi blok                              |
| Template 3 (GAZU Editorial Contrast) | Kontras dramatis antara kanvas gelap pekat dan pita editorial terang hangat ala majalah                                    | Diterapkan pada pita `Selected Works` (`#F2EFE9`) agar proyek langsung menonjol saat di-scroll      |
| Referensi 3D (Glossy Floating Tiles) | Cincin 3D ubin kaca-metalik mengorbit dengan kilau spekular biru-ungu-hangat di studio gelap                               | Diubah menjadi panggung interaktif 8 ubin _tech stack_ mengorbit mengelilingi inti monolit obsidian |

## 2. Sistem Warna Teruji: Sovereign Cobalt-Amber (60-30-10)

Pemilihan warna didasarkan pada prinsip _split-complementary_ ([Webflow](https://webflow.com/blog/elegant-color-palettes)), aturan _color anchor_ serta proporsi 60-30-10 ([Orbix Studio](https://www.orbix.studio/blogs/color-palette-types-ui-design)), dan karakter mode gelap mewah ([Vev.design](https://www.vev.design/blog/dark-mode-website-color-palette/); [Media Studio Hong Kong](https://www.mediastudio.hk/blog-post/best-luxury-color-palettes-for-web-design)).

**Alasan kecocokan dengan foto asli:** Foto Haikal (`assets/haikal_cutout.png`) memakai jaket kulit cokelat-olive gelap dengan ritsleting kuningan hangat. Dua warna selaras dingin (**Electric Cobalt** + **Royal Violet**) memberi aura 3D futuristik tanpa terlihat murahan, sementara satu warna berbalik hangat (**Champagne Amber**) mengikat rona hangat jaket kulit dan menjadi ciri khas visual yang berwibawa.

| Peran Token                   | Nama Warna           | Kode Hex                 | Proporsi              | Penggunaan Wajib                                                              |
| :---------------------------- | :------------------- | :----------------------- | :-------------------- | :---------------------------------------------------------------------------- |
| `--bg-void`                   | Obsidian Void        | `#06070B`                | Kanvas Dasar          | Latar utama seluruh halaman gelap dan studio 3D                               |
| `--bg-surface`                | Deep Slate Surface   | `#0D1018`                | Permukaan Kartu       | Kartu bento, ubin tools, modal, dan form kontak                               |
| `--surface-ivory`             | Warm Editorial Ivory | `#F2EFE9`                | Pita Kontras          | Latar khusus bagian `Selected Works` ala majalah                              |
| `--ink-ivory`                 | Editorial Ink        | `#0B0D14`                | Teks Pita Terang      | Judul dan teks utama di atas pita Warm Ivory                                  |
| `--c1` (Selaras 1)            | Electric Cobalt      | `#2D5BFF`                | 60% Nuansa Cahaya     | Cahaya ambient 3D sisi kiri, rim glow, dan gradien halus                      |
| `--c2` (Selaras 2)            | Royal Violet         | `#7C3AED`                | 30% Cahaya Pendamping | Cahaya pantulan 3D sisi kanan dan kedalaman atmosfer                          |
| `--c3` (Berbalik / Ciri Khas) | Champagne Amber      | `#E8A849`                | 10% Aksen Fokus       | CTA utama, indikator aktif, nomor proyek, cincin inti 3D, dan highlight hover |
| `--border-hairline`           | Architectural Line   | `rgba(255,255,255,0.10)` | Struktur Grid         | Garis pemisah tipis `1px` antar-kolom dan antar-section                       |

### CSS Variables & Konfigurasi Tailwind

```css
:root {
  --bg-void: #06070b;
  --bg-surface: #0d1018;
  --surface-ivory: #f2efe9;
  --ink-ivory: #0b0d14;
  --c1: #2d5bff;
  --c2: #7c3aed;
  --c3: #e8a849;
  --border-hairline: rgba(255, 255, 255, 0.1);
}
```

## 3. Sistem Tipografi & Skala Responsif

| Peran                    | Font Family                        | Ukuran (`clamp`)                 | Gaya & Catatan                                                                                                  |
| :----------------------- | :--------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| Giant Hero Wordmark      | `Anton` (fallback `Space Grotesk`) | `clamp(3.3rem, 12.6vw, 12.2rem)` | Uppercase, `line-height: 0.88`, `letter-spacing: -0.02em`. Wajib muat penuh 9 huruf `PORTFOLIO` tanpa terpotong |
| Editorial Accent / Quote | `Cormorant Garamond`               | `clamp(1.5rem, 3vw, 2.5rem)`     | Italic untuk `"Hello, I'm"`, headline 3D `"feel alive"`, dan kartu kutipan                                      |
| Section Headings         | `Space Grotesk` / `Anton`          | `clamp(2rem, 4.5vw, 3.75rem)`    | Kontras tinggi, jarak huruf rapat                                                                               |
| Body Copy                | `Inter`                            | `14px` – `16px`                  | `line-height: 1.65`, warna `#D4D4D8` di latar gelap (kontras WCAG >= 4.5:1)                                     |
| Technical Metadata       | `JetBrains Mono`                   | `11px` – `12px`                  | Uppercase, `letter-spacing: 0.14em` untuk nomor section, tag proyek, dan status                                 |

## 4. Aturan Integrasi Foto Asli (`assets/haikal_cutout.png`)

- **Keaslian penuh:** Gunakan foto asli Haikal tanpa filter AI yang mengubah struktur wajah.
- **Transisi tepi halus:** Pastikan tepi bawah jaket memudar lembut (_alpha gradient fade_ pada 22% bagian bawah) dan sisi bahu kiri-kanan tidak membentuk potongan kotak kaku.
- **Pencahayaan menyatu:** Taruh _radial ambient glow_ Cobalt (`#2D5BFF`) dan Violet (`#7C3AED`) tepat di belakang bahu/kepala pada lapisan di antara teks `PORTFOLIO` dan foto agar siluet terasa berada di dalam ruang 3D yang sama.
- **Paralaks ringan:** Beri pergeseran `translate3d` maksimal `±10px` mengikuti kursor pada desktop; matikan paralaks di layar sentuh.
