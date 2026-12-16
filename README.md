# My Financial Universe V1.2 Alpha - Fase 3

Website statis mobile-first, siap upload ke GitHub Pages. Ini versi **Alpha**, bukan pengganti V1.1.

## Deploy
Upload isi ZIP ke root repository Alpha GitHub Pages, dengan folder `css/`, `js/`, `tests/` tetap utuh. Untuk GitHub Free gunakan repository Public. Jangan upload backup pribadi.

## Fitur baru Fase 3
- Pinjaman lama aktif dengan saldo awal pokok dan total kewajiban terpisah.
- Pengajuan baru: Draft -> Diajukan -> Disetujui -> Dicairkan/Aktif; pengajuan dapat ditolak.
- Pencairan mencatat dana bersih setelah biaya potong ke rekening dan menambah pokok/total kewajiban dalam transaksi yang sama.
- Jadwal cicilan bulanan manual dari tanggal pertama dan nominal referensi.
- Pembayaran cicilan dengan bagian pokok dan pengurangan kewajiban kontraktual, terhubung ke rekening dan jadwal.
- Pembatalan pembayaran memulihkan saldo, kewajiban, dan status jadwal.
- Dashboard menampilkan saldo likuid, aset, utang pokok, dan tagihan tercatat.
- Migrasi V1.1 melalui file picker tanpa filter atau paste JSON biasa.

## Batasan penting
- Nominal pokok, bunga, biaya, dan total kewajiban harus diverifikasi dari kontrak atau aplikasi penyedia pinjaman. Tidak ada perhitungan otomatis bunga flat/efektif pada Fase 3.
- Jadwal cicilan hanya dibuat sekali per pinjaman; belum bisa diedit. Pembayaran berbeda dari nominal jadwal bisa dicatat manual tanpa menandai jadwal lunas.
- Pinjaman lama hasil migrasi V1.1 **belum dapat dibedakan otomatis antara pokok dan kewajiban kontraktual**. Harus diverifikasi sebelum transaksi aktual.
- Pengajuan baru tidak menambah saldo sampai status disetujui dan pencairan dikonfirmasi.
- Simulasi konsolidasi utang belum ada (Fase 5).
- Data Alpha menggunakan `localStorage` key `mfu_v12_alpha`, sama dengan Fase 2 pada origin yang sama. Buat backup Alpha sebelum memperbarui website.
- Export Alpha JSON **tidak terenkripsi**. Jangan mengunggah file backup ke repository GitHub.
- Pengujian otomatis: `node --test tests/*.test.mjs`. Belum diuji langsung pada perangkat Android pengguna.
