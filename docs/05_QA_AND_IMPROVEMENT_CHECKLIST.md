# QA, Polish & Recruiter-Readiness Checklist

Gunakan daftar pemeriksaan ini di Fase 4 (sebelum deploy ke Vercel / Netlify) untuk memperbaiki seluruh detail yang sering terlewat pada versi prototipe awal.

## 1. Audit Visual & Tipografi

- [ ] Seluruh 9 huruf headline `PORTFOLIO` tampil utuh dari kiri ke kanan di layar `375px` (HP), `768px` (tablet), `1280px` (laptop), dan `1920px` (monitor besar) tanpa terpotong atau memicu _horizontal scroll_.
- [ ] Foto asli (`haikal_cutout.png`) tidak memiliki sisa latar belakang hitam/putih di sekitar rambut atau bahu, dan tepi bawah jaket memudar halus ke latar `#06070B`.
- [ ] Rasio kontras seluruh teks isi memenuhi standar WCAG minimal `4.5:1` baik di bagian obsidian gelap maupun pita Warm Ivory `#F2EFE9`.
- [ ] Warna ketiga (`#E8A849` Champagne Amber) hanya dipakai di <= 10% area layar (CTA, nomor indeks, cincin fokus 3D, dan aksen aktif) agar nuansa tetap eksklusif.

## 2. Audit Panggung 3D & Animasi

- [ ] Kecepatan render stabil di kisaran 60fps pada laptop standar dengan `dpr` dibatasi maksimal `2`.
- [ ] Geometri, tekstur, dan material Three.js dibersihkan (`dispose()`) saat komponen _unmount_ sehingga tidak ada kebocoran memori WebGL.
- [ ] Animasi WebGL berhenti sementara (_pause_) saat panggung 3D tidak terlihat di viewport untuk menghemat GPU/baterai.
- [ ] Setiap klik tombol domain (`React / 3D`, `Laravel / API`, `Python / AI`, `Spring / SQL`) memutar cincin 3D dengan mulus tanpa lonjakan kamera.
- [ ] Mode `prefers-reduced-motion: reduce` dihormati (animasi berat dan paralaks otomatis dimatikan).

## 3. Audit Kesiapan Rekruter & Fungsionalitas

- [ ] Rekruter dapat melihat nama, peran, 3 proyek utama, tautan GitHub/Live Demo, dan tombol unduh CV dalam waktu kurang dari 30 detik.
- [ ] Semua slot placeholder `[...]` pada `04_CONTENT_AND_COPY.md` sudah diganti dengan tautan aktif dan diuji satu per satu.
- [ ] Form kontak terhubung ke layanan nyata (misalnya Formspree, EmailJS, atau Resend API) dan menampilkan notifikasi _toast_ yang jelas saat terkirim atau gagal.
- [ ] Tombol "Salin Kontak" bekerja di browser modern dengan fallback yang aman.

## 4. Audit Teknis & SEO Sebelum Deploy

- [ ] `npm run build` berjalan bersih tanpa error TypeScript (`tsc --noEmit`) maupun peringatan _unused imports_.
- [ ] Meta tag `<title>`, `<meta name="description">`, `og:title`, `og:description`, dan `og:image` sudah diisi agar tautan portofolio terlihat profesional saat dibagikan di LinkedIn atau WhatsApp.
- [ ] Skor Lighthouse (Mobile & Desktop) untuk Performance, Accessibility, Best Practices, dan SEO sudah diperiksa pada build produksi.
