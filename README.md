# My Financial Universe V1.2 Alpha — Fase 1

**Status:** prototype Fase 1, bukan pengganti V1.1.

## Menjalankan
Upload seluruh isi folder ini ke hosting statis HTTPS seperti GitHub Pages, atau jalankan server lokal untuk pengujian. Jangan buka `index.html` langsung lewat `file://` karena modul ES dapat diblokir browser.

## Fitur yang berfungsi
- Data model v2 dan penyimpanan Alpha terpisah: `mfu_v12_alpha`.
- Transaksi terpusat: pemasukan, pengeluaran, transfer, pencairan dan pembayaran pinjaman (engine), void.
- Rekening likuid/terkunci, saldo dan sisa pokok/kontraktual.
- Pratinjau dan impor backup JSON V1.1, rekonsiliasi saldo, laporan peringatan.
- Ekspor JSON Alpha (belum terenkripsi).
- Uji unit: `node --test tests/core.test.mjs`.

## Batasan penting
- Antarmuka Fase 1 hanya menyediakan rekening, pemasukan, pengeluaran, transfer, pembatalan, pratinjau migrasi. Antarmuka pinjaman baru dan cicilan akan ditambahkan pada Fase 3.
- **Jangan upload backup ke repository publik.** Migrasi terjadi lokal di browser.
- Migrasi V1.1 mengasumsikan saldo kewajiban lama sebagai saldo pokok sekaligus kewajiban kontraktual, untuk sementara. Semua pinjaman hasil migrasi ditandai perlu verifikasi.
- Jika ada transaksi transfer yang tidak lengkap, migrasi memberi peringatan dan saldo mungkin berbeda. Jangan gunakan hasil migrasi sebelum selisih diselesaikan.
- Backup terenkripsi V1.1 perlu dibuka melalui V1.1 dan diekspor sebagai JSON biasa sebelum dimigrasikan. Hapus file JSON biasa setelah selesai.
- Tidak ada enkripsi data Local Storage. Jangan gunakan data sensitif nyata untuk uji Alpha.
- Tidak ada sinkronisasi antar perangkat.
