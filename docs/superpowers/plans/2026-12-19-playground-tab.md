# Playground Tab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tab `Playground` di halaman utama yang menampilkan 16 UI pilihan, dikelompokkan per kategori.

**Architecture:** Frame Figma diekspor sekali menjadi WebP statis di repo. Satu komponen `PlaygroundTab` membaca gambar itu dan dipasang sebagai tab keempat di `Intro.tsx`.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind, framer-motion, `@/components/ui/dialog`, Vitest dengan Testing Library, `cwebp`.

**Spec:** `docs/superpowers/specs/2026-12-19-playground-tab-design.md`

## Global Constraints

- Tidak menambah dependency.
- Teks antarmuka berbahasa Inggris.
- Gambar WebP, lebar 1600 px, di `src/assets/playground/`.
- Tidak ada filter, halaman case study, atau sinkronisasi otomatis dengan Figma.
- Tidak commit atau push tanpa diminta.

## Review Focus

1. Layar 320–375 px: empat tab muat tanpa scroll horizontal (Task 3, Step 4).
2. Membuka `/?tab=playground` langsung menampilkan tabnya (Task 3, Step 1).
3. Halaman utama tanpa query tidak memuat gambar Playground (Task 3, Step 1).
4. Ada gambar yang gagal diekspor: jumlah per kategori harus tepat (Task 2, Step 1).
5. Pengguna keyboard: thumbnail bisa difokus, `Escape` menutup tampilan besar (Task 2, Step 1).

---

### Task 1: Ekspor gambar

**Files:**
- Create: `src/assets/playground/<slug>-<n>.webp` (16 file)

**Interfaces:**
- Produces: file bernama `<slug>-<n>.webp`, `n` mulai dari 1 mengikuti urutan node ID di bawah.

| slug | Node ID |
|---|---|
| `logistic-tech` | `911:15255`, `911:15257` |
| `fashion-tech` | `911:952`, `911:954` |
| `grocery-mart` | `916:605`, `916:608` |
| `platform-courses` | `308:2905`, `460:1330`, `453:1304`, `377:1507` |
| `property-ecommerce` | `139:5534`, `522:2943`, `522:2926` |
| `messages-dashboard` | `377:402`, `481:258`, `480:236` |

- [ ] **Step 1:** Ekspor dengan `figma_export_assets`: `format: "PNG"`, `width: 1600`, `fileName: "{id}"`, `outputDir` di folder scratchpad. Ekspor per kategori agar tidak timeout.
- [ ] **Step 2:** Konversi tiap PNG: `cwebp -q 82 <input>.png -o src/assets/playground/<slug>-<n>.webp`.
- [ ] **Step 3:** Verifikasi: `ls src/assets/playground/*.webp | wc -l` menghasilkan `16`, total `du -sh src/assets/playground` di bawah 4 MB, dan buka satu gambar per kategori untuk memastikan isinya benar.

### Task 2: Komponen PlaygroundTab

**Files:**
- Create: `src/components/PlaygroundTab.tsx`
- Test: `src/components/PlaygroundTab.test.tsx`

**Interfaces:**
- Consumes: file dari Task 1.
- Produces: `export default function PlaygroundTab(): JSX.Element` (tanpa props).

Data kategori, sesuai urutan tampil:

| slug | title | date |
|---|---|---|
| `logistic-tech` | `Logistic Tech` | `09 Nov 2026` |
| `fashion-tech` | `Fashion Tech` | `07 Nov 2026` |
| `grocery-mart` | `E-Commerce: Grocery Mart` | `07 Nov 2026` |
| `platform-courses` | `Platform Courses (EdTech)` | `30 Oct 2026` |
| `property-ecommerce` | `E-Commerce (Property Technology)` | `26 Oct 2026` |
| `messages-dashboard` | `Messages Dashboard (SaaS)` | `23 Oct 2026` |

- [ ] **Step 1: Tulis test yang gagal**
  - `renders categories in order`: teks semua heading level 3 sama dengan kolom `title` di atas.
  - `renders every preview`: jumlah `img` per kategori adalah `2, 2, 2, 4, 3, 3`, semuanya punya `src` dan `loading="lazy"`, dengan `alt` berpola `<title> preview <n>`.
  - `opens and closes the large view`: klik tombol `Enlarge Logistic Tech preview 1` memunculkan `dialog` berisi gambar dengan `src` yang sama, lalu `Escape` menghilangkannya.
- [ ] **Step 2:** `npm test` gagal karena modul belum ada.
- [ ] **Step 3: Implementasi**
  - Muat gambar dengan `import.meta.glob("../assets/playground/*.webp", { eager: true, query: "?url", import: "default" })`.
  - Tiap kategori: `h3`, tanggal, grid `grid-cols-1 sm:grid-cols-2`.
  - Thumbnail berupa `button` dengan `aria-label` `Enlarge <title> preview <n>`, gambar `aspect-[4/3] object-cover`.
  - Satu `Dialog` untuk tampilan besar: `DialogContent` `max-w-[95vw] lg:max-w-6xl p-2`, dengan `DialogTitle` `sr-only`.
- [ ] **Step 4:** `npm test` lulus.

### Task 3: Pasang tab di halaman utama

**Files:**
- Modify: `src/pages/Intro.tsx` (tipe `Tab`, array `tabs`, tab bar, tab content)
- Test: `src/pages/Intro.test.tsx`

**Interfaces:**
- Consumes: `PlaygroundTab` dari Task 2.
- Produces: `Tab = "about" | "resume" | "work" | "playground"`.

- [ ] **Step 1: Tulis test yang gagal** (render `Intro` di dalam `MemoryRouter`)
  - `opens playground from the query string`: di `/?tab=playground` ada heading `Logistic Tech`.
  - `does not render playground images by default`: di `/` tidak ada `img` dengan `alt` yang memuat `preview`.
- [ ] **Step 2:** `npm test`: test pertama gagal.
- [ ] **Step 3: Implementasi**
  - Tambah `{ id: "playground", label: "Playground" }` setelah `work`.
  - Render `PlaygroundTab` di dalam `motion.div` dengan `tabVariants` seperti tab lain.
  - Padding tombol tab menjadi `px-3 sm:px-4` supaya muat di layar sempit.
- [ ] **Step 4: Verifikasi**
  - `npm test` dan `npm run build` lulus, `npx eslint src/components/PlaygroundTab.tsx src/pages/Intro.tsx` tanpa error baru.
  - Jalankan `npm run dev`, buka `http://localhost:8080/?tab=playground` pada lebar 1280, 375, dan 320 px. Tidak boleh ada scroll horizontal dan tampilan besar harus bisa dibuka serta ditutup.
