# My Financial Universe V1.2 Alpha Revision 1

Mobile-first website for GitHub Pages. **Alpha, not a production replacement.**

## Deploy
Upload the extracted contents (not the ZIP itself) to the root of your GitHub Pages Alpha repository. Keep `css/`, `js/`, and `tests/` directories intact. Back up the current Alpha data before replacing files. Use Chrome Android and refresh after deployment.

## Revision 1
- Formatted rupiah inputs with Indonesian thousands separators, while storing integer rupiah values.
- Different income and expense categories, including Gaji, Bonus/THR, Insentif, Side Hustle/Freelance, and Groceries.
- Credit card accounts in **Lainnya → Tambah kartu kredit**: limit, opening balance, statement day, due day.
- `+ → Kartu kredit` records a purchase as a category expense and increases card debt without reducing bank balance.
- `+ → Bayar kartu` reduces bank balance and card debt without creating a second category expense.
- Card debt is included in net worth. Card limit checks and reversal safety checks.
- Continues Phase 3 loan applications, disbursements, installments, and cancellation.
- Preserves the `mfu_v12_alpha` Local Storage key and reads Phase 3 records without `creditCards`.

## Known limitations
- The income category **Pembayaran Piutang** is a label only; a receivables ledger is not yet implemented. Do not use it to count repayment of an already-recorded receivable as new income.
- Card statement generation, interest, fees, minimum payments, installment conversion, refunds, and billing-cycle projections are not yet implemented. Statement/due days are reference fields only.
- No encrypted Alpha backup yet. Exported JSON contains personal financial information.
- The UI is not yet tested on the user's Android device. Unit tests: `node --test tests/*.test.mjs`.
- Do not upload backup JSON or real financial data to a public GitHub repository.
