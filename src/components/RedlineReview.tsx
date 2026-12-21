// A Redline review on a GitHub pull request: the summary, an inline finding and the passing check.
// The content is Redline's review of a Loanstack pull request.
export function RedlineReview(): React.JSX.Element {
  return (
    <div
      aria-hidden="true"
      className="relative grid gap-4 text-sm leading-normal *:relative *:grid *:grid-cols-[2rem_minmax(0,1fr)] *:gap-3 before:absolute before:top-8 before:bottom-6 before:left-3.75 before:w-0.5 before:bg-gh-line before:content-[''] md:*:grid-cols-[2.5rem_minmax(0,1fr)] md:*:gap-4 md:before:top-10 md:before:left-4.75"
    >
      <div>
        <img src="/logos/github.svg" alt="" className="relative size-8 rounded-full bg-redline-ink md:size-10" />
        <div className="overflow-hidden rounded-md border border-gh-line bg-gh-canvas">
          {/* The line stays on one row; on narrow screens the time is cut short. */}
          <div className="flex items-center gap-1 border-b border-gh-line bg-gh-subtle px-4 py-2 whitespace-nowrap text-muted">
            <strong className="font-semibold text-foreground">github-actions</strong>
            <span className="mx-1 rounded-full border border-gh-line px-1.5 text-xs font-medium">bot</span>
            <span className="truncate">reviewed 9 minutes ago</span>
            <span className="ml-auto pl-2 tracking-widest">···</span>
          </div>
          <div className="grid gap-4 p-4">
            <h2 className="border-b border-gh-line pb-2 text-xl font-semibold tracking-tight">
              Needs a decision before merging
            </h2>
            <p>
              <strong className="font-semibold">Medium merge risk.</strong> Three medium findings need a decision first:
              the duplicate-payment path, the penalized page's new crash mode, and the portfolio-wide penalty sweep.
            </p>
            <table className="w-fit border-collapse">
              <thead>
                <tr className="*:border *:border-gh-line *:px-3 *:py-1.5 *:text-left *:font-semibold max-md:*:last:hidden">
                  <th>Severity</th>
                  <th>Finding</th>
                  <th>Location</th>
                </tr>
              </thead>
              <tbody className="*:odd:bg-gh-subtle *:*:border *:*:border-gh-line *:*:px-3 *:*:py-1.5 max-md:*:*:last:hidden">
                <tr>
                  <td>Medium</td>
                  <td>Don't report a recorded payment as failed</td>
                  <td>
                    <code className="rounded-md bg-foreground/7 px-1.5 py-0.5 font-mono text-xs text-gh-blue">
                      payment-modal.tsx:83
                    </code>
                  </td>
                </tr>
                <tr>
                  <td>Medium</td>
                  <td>Keep the penalized ledger alive when snapshots fail</td>
                  <td>
                    <code className="rounded-md bg-foreground/7 px-1.5 py-0.5 font-mono text-xs text-gh-blue">
                      page.tsx:26
                    </code>
                  </td>
                </tr>
                <tr>
                  <td>Medium</td>
                  <td>Narrow penalizeOverdue back to overdue loans</td>
                  <td>
                    <code className="rounded-md bg-foreground/7 px-1.5 py-0.5 font-mono text-xs text-gh-blue">
                      management.ts:1
                    </code>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="grid gap-1 *:before:mr-2 *:before:inline-block *:before:border-y-4 *:before:border-l-6 *:before:border-y-transparent *:before:border-l-muted *:before:content-['']">
              <span>What I checked (4)</span>
              <span>Still to check (1)</span>
            </div>
            <p className="text-xs text-muted">
              Review of changes from{' '}
              <code className="rounded-md bg-foreground/7 px-1.5 py-0.5 font-mono text-xs text-gh-blue">db7c927</code>{' '}
              to{' '}
              <code className="rounded-md bg-foreground/7 px-1.5 py-0.5 font-mono text-xs text-gh-blue">7c2f791</code>{' '}
              via <span className="text-gh-blue">Redline</span>
            </p>
          </div>
        </div>
      </div>

      <div>
        <span />
        <div className="overflow-hidden rounded-md border border-gh-line bg-gh-canvas">
          <div className="truncate border-b border-gh-line bg-gh-subtle px-4 py-2 font-mono text-xs">
            apps/dashboard/components/payments/payment-modal.tsx
          </div>
          {/* Long lines scroll sideways, as on GitHub. */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-mono text-xs leading-5">
              {/* Each row: the old line number, the new line number, then the code. */}
              <tbody className="*:*:px-2 *:*:whitespace-pre *:*:not-last:w-px *:*:not-last:min-w-12 *:*:not-last:text-right *:*:not-last:text-muted *:*:not-last:select-none *:*:last:w-full max-md:*:*:first:hidden">
                <tr className="bg-gh-blue/10 text-muted *:not-last:bg-gh-blue/15">
                  <td>...</td>
                  <td>...</td>
                  <td>{'@@ -80,7 +80,7 @@ export function PaymentModal({ loan, variant, onClose, onSuccess }: PaymentModal'}</td>
                </tr>
                <tr>
                  <td>80</td>
                  <td>80</td>
                  <td>{'        penaltyAmount: penalty, interestAmount: interest, principalAmount: principal,'}</td>
                </tr>
                <tr>
                  <td>81</td>
                  <td>81</td>
                  <td>
                    {'        notes: notes || '}
                    <span className="text-gh-constant">undefined</span>
                    {', adjustmentBasis,'}
                  </td>
                </tr>
                <tr>
                  <td>82</td>
                  <td>82</td>
                  <td>{'      });'}</td>
                </tr>
                <tr className="bg-gh-red/10 *:not-last:bg-gh-red/25">
                  <td>83</td>
                  <td />
                  <td>
                    {'-     '}
                    <span className="text-gh-keyword">void</span> <span className="text-gh-constant">Promise</span>.
                    <span className="text-gh-function">all</span>([
                  </td>
                </tr>
                <tr className="bg-gh-green/12 *:not-last:bg-gh-green/25">
                  <td />
                  <td>83</td>
                  <td>
                    {'+     '}
                    <span className="text-gh-keyword">await</span> <span className="text-gh-constant">Promise</span>.
                    <span className="text-gh-function">all</span>([
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-2 border-t border-gh-line px-4 pt-4">
            <img src="/logos/github.svg" alt="" className="size-5" />
            <div>
              <div className="text-muted">
                <strong className="font-semibold text-foreground">github-actions</strong>
                <span className="mx-1 rounded-full border border-gh-line px-1.5 text-xs font-medium">bot</span>
                <span>9 minutes ago</span>
              </div>
              <div className="grid gap-2.5 pt-1 pb-4">
                <p>
                  <strong className="font-semibold">Medium · Don't report a recorded payment as failed</strong>
                </p>
                <p>
                  The mutation has committed when the awaited refetchQueries rejects, but the shared catch still shows
                  "Failed to record payment" and skips onSuccess and onClose. The modal stays open with the amounts
                  intact, and recordPayment has no duplicate guard, so a retry records the payment twice.
                </p>
                <p>
                  <strong className="font-semibold">Fix.</strong> Give the Promise.all its own catch, or move onSuccess
                  and onClose ahead of the cache refresh, so a refresh failure cannot report a committed payment as
                  failed.
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-gh-line bg-gh-subtle px-4 py-3">
            <span className="block rounded-md border border-gh-line bg-redline-ink px-3 py-1 text-muted">Reply...</span>
          </div>
          <div className="border-t border-gh-line px-4 py-3">
            <span className="inline-block rounded-md border border-gh-line bg-gh-subtle px-3 py-0.5 font-medium">
              Resolve conversation
            </span>
          </div>
        </div>
      </div>

      <div>
        <img src="/icons/check.svg" alt="" className="relative size-8 rounded-full bg-redline-ink p-1.5 md:size-10 md:p-2" />
        <div className="flex items-center gap-2 overflow-hidden rounded-md border border-gh-line bg-gh-canvas px-4 py-3">
          <img src="/icons/check.svg" alt="" className="size-4 flex-none" />
          <img src="/logos/github.svg" alt="" className="size-5 rounded" />
          <span>
            <strong className="font-semibold text-foreground">redline / review</strong>{' '}
            <span className="text-muted">(pull_request)</span>
          </span>
          <span className="text-muted max-sm:hidden">Successful in 9m</span>
          <span className="ml-auto text-gh-blue">Details</span>
        </div>
      </div>
    </div>
  )
}
