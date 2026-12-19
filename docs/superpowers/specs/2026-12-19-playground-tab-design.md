# Desain: tab Playground

## Tujuan
Menampilkan UI pilihan dari file Figma "Playground SlowStudio" (page `Playground`) di halaman utama portfolio.

## Pendekatan
| Pendekatan | Kelebihan | Kekurangan |
|---|---|---|
| **A. Dikelompokkan per kategori (dipilih)** | Semua karya langsung terlihat beserta konteksnya | Halaman panjang |
| B. Satu grid dengan filter | Mudah disaring | Filter belum diperlukan untuk 16 gambar |
| C. Satu kartu per kategori | Paling ringkas | Sebagian besar karya tersembunyi sampai diklik |

## Isi
16 frame `Preview` dari section yang diseleksi. Urutan dari yang terbaru.

| Judul kategori | Keterangan | Node ID |
|---|---|---|
| Logistic Tech | 09 Nov 2026 | `911:15255`, `911:15257` |
| Fashion Tech | 07 Nov 2026 | `911:952`, `911:954` |
| E-Commerce: Grocery Mart | 07 Nov 2026 | `916:605`, `916:608` |
| Platform Courses (EdTech) | 30 Okt 2026 | `308:2905`, `460:1330`, `453:1304`, `377:1507` |
| E-Commerce (Property Technology) | 26 Okt 2026 | `139:5534`, `522:2943`, `522:2926` |
| Messages Dashboard (SaaS) | 23 Okt 2026 | `377:402`, `481:258`, `480:236` |

## Perubahan 19 Des 2026
Label menjadi `UI Design`, alamatnya `?tab=work&role=ui-design`, dan tanggal pembuatan tidak ditampilkan. Urutan tetap dari yang terbaru.

## Yang dibangun
- Pilihan ketiga `Playground` di dalam tab `Work`, setelah `Product Designer` dan `Asst. Project Manager`, bisa dibuka lewat `?tab=work&role=playground` (diubah 19 Des 2026, sebelumnya tab sendiri).
- Per kategori: judul, lalu grid 2 kolom (1 kolom di mobile), rasio gambar 4:3.
- Klik gambar membukanya dalam ukuran besar memakai komponen `dialog` yang sudah ada.
- Komponen baru `src/components/PlaygroundTab.tsx`, dipanggil dari `src/pages/Intro.tsx`.
- Gambar diekspor dari Figma, disimpan sebagai WebP selebar 1600 px di `src/assets/playground/`, dimuat secara lazy.

## Batasan
- Bukan tujuan: filter, halaman case study, sinkronisasi otomatis dengan Figma.
- Harus dihindari: halaman utama menjadi lambat karena gambar ikut dimuat sebelum tab dibuka.
- Teks antarmuka berbahasa Inggris, mengikuti situs yang sekarang.

## Keputusan yang saya ambil sendiri
Nama tab, urutan terbaru dulu, tanggal sebagai keterangan, tampilan perbesar saat klik, dan format WebP 1600 px.

## Verifikasi
`npm run build` berhasil, lalu tab dicek di tampilan desktop dan mobile.
