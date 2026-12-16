# My Financial Universe V1.2 Alpha — Fase 2

Website mobile-first untuk GitHub Pages. **Alpha untuk pengujian, jangan mengganti V1.1 aktif.**

## Deploy
1. Buat repository GitHub baru `my-financial-universe-alpha` (Public untuk GitHub Pages gratis).
2. Unggah **isi ZIP** ke root repository, mempertahankan folder `css/`, `js/`, `tests/`.
3. Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save.
4. Buka URL GitHub Pages di Chrome Android dan buat shortcut melalui menu browser.

## Yang sudah berfungsi
- Bottom navigation lima tab, dashboard, Privacy Mode.
- Floating + dan bottom sheet untuk pemasukan, pengeluaran, transfer.
- Tambah rekening, saldo likuid/terkunci, riwayat transaksi, filter, pembatalan.
- Preview migrasi V1.1, rekonsiliasi saldo, impor JSON via file picker tanpa `accept`, atau paste JSON.
- Restore/Export Alpha JSON biasa, tanpa upload data ke server.
- Data disimpan pada Local Storage key `mfu_v12_alpha`.

## Batasan
- Belum ada UI pencairan/pembayaran pinjaman baru, budgeting, goals, simulasi, recurring rules, atau Safety Check 2.0.
- Backup terenkripsi V1.1 belum didukung langsung. Buka di V1.1 lalu ekspor JSON biasa.
- Pinjaman hasil migrasi perlu verifikasi saldo pokok vs kewajiban kontraktual.
- Jangan unggah JSON backup ke GitHub atau membagikannya. Hapus salinan JSON biasa setelah selesai.
- Jika sebelumnya menggunakan Fase 1 pada origin GitHub Pages yang sama, data Alpha pada key yang sama dapat terbaca. Gunakan repository terpisah dari V1.1.
- File modular perlu disajikan melalui HTTP(S), tidak bisa diandalkan jika dibuka langsung sebagai `file://`.

## Tests
`node --test tests/core.test.mjs`
