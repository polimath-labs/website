// Loanstack's loan screen, as the app renders it: a complete window inside the card.
// The loan is 15,000,000 RWF, reducing balance at 2% a month over 12 months.
export function LoanstackPreview(): React.JSX.Element {
  return (
    <div
      aria-hidden="true"
      className="mt-[clamp(1.25rem,3.5vh,2rem)] rounded-lg border border-ls-border bg-ls-background p-5 text-sm text-ls-foreground shadow-xl shadow-black/50 max-sm:p-3.5 lg:flex lg:grow lg:flex-col"
    >
      <div className="flex items-center gap-3">
        <strong className="text-xl font-bold tracking-tight">Daniel Reyes</strong>
        <span className="inline-flex h-5.5 items-center rounded-md bg-ls-success-fill px-2 text-xs font-medium text-ls-success-ink">
          Active
        </span>
      </div>
      <p className="mt-1 text-ls-muted max-sm:text-xs">Reducing Balance · 12 months · Registered Jan 12, 2026</p>

      <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-ls-border bg-ls-border *:grid *:gap-3 *:bg-ls-card *:px-4 *:py-3 max-sm:grid-cols-2 max-sm:*:gap-2 max-sm:*:px-3 max-sm:*:py-2.5">
        <div>
          <span className="text-xs leading-4 font-medium text-ls-muted">Outstanding principal</span>
          <p className="text-xl leading-6.5 font-semibold tracking-tight whitespace-nowrap tabular-nums max-sm:text-sm max-sm:leading-5">
            11,577,267
            <small className="ml-1 text-xs font-medium tracking-normal text-ls-faint max-sm:ml-0.5">RWF</small>
          </p>
        </div>
        <div className="max-sm:hidden">
          <span className="text-xs leading-4 font-medium text-ls-muted">Arrears</span>
          <p className="text-xl leading-6.5 font-semibold tracking-tight whitespace-nowrap tabular-nums max-sm:text-sm max-sm:leading-5">
            0<small className="ml-1 text-xs font-medium tracking-normal text-ls-faint max-sm:ml-0.5">RWF</small>
          </p>
        </div>
        <div>
          <span className="text-xs leading-4 font-medium text-ls-muted">Next installment</span>
          <p className="text-xl leading-6.5 font-semibold tracking-tight whitespace-nowrap tabular-nums max-sm:text-sm max-sm:leading-5">
            1,418,394
            <small className="ml-1 text-xs font-medium tracking-normal text-ls-faint max-sm:ml-0.5">RWF</small>
          </p>
        </div>
      </div>

      {/* On wide screens the schedule fills the card, showing the rows that fit and fading out below them. */}
      <div className="mt-4 overflow-hidden rounded-lg border border-ls-border lg:min-h-36 lg:grow lg:basis-0 lg:mask-b-from-75%">
        <table className="w-full border-collapse text-ls-muted tabular-nums max-sm:text-xs">
          <thead>
            <tr className="border-b border-ls-border bg-ls-surface-alt text-left text-xs font-medium whitespace-nowrap *:px-3 *:py-2 max-sm:*:px-2 max-sm:*:first:hidden max-sm:*:nth-4:hidden">
              <th>#</th>
              <th>Due date</th>
              <th>Installment</th>
              <th>Interest</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody className="*:border-b *:border-ls-border *:whitespace-nowrap *:last:border-0 *:*:px-3 *:*:py-2.25 max-sm:*:*:px-2 max-sm:*:*:py-2 max-sm:*:*:first:hidden max-sm:*:*:nth-4:hidden max-lg:*:nth-[n+5]:hidden">
            <tr>
              <td>1</td>
              <td>Feb 12, 2026</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">300,000</td>
              <td className="text-ls-success-ink">Paid</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Mar 12, 2026</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">277,632</td>
              <td className="text-ls-success-ink">Paid</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Apr 12, 2026</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">254,817</td>
              <td className="text-ls-success-ink">Paid</td>
            </tr>
            <tr>
              <td>4</td>
              <td>May 12, 2026</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">231,545</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>5</td>
              <td>Jun 12, 2026</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">207,808</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>6</td>
              <td>Jul 12, 2026</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">183,597</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>7</td>
              <td>Aug 12, 2026</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">158,901</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>8</td>
              <td>Sep 12, 2026</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">133,711</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>9</td>
              <td>Oct 12, 2026</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">108,017</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>10</td>
              <td>Nov 12, 2026</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">81,810</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>11</td>
              <td>Dec 12, 2026</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">55,078</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>12</td>
              <td>Jan 12, 2027</td>
              <td className="font-bold text-ls-foreground">1,418,394</td>
              <td className="font-medium text-ls-warning-ink">27,812</td>
              <td>Pending</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
