type Installment = {
  number: number
  dueDate: string
  amount: string
  interest: string
  status: 'Paid' | 'Pending'
}

// A 15,000,000 RWF reducing-balance loan at 2% a month over 12 months.
const SCHEDULE: Installment[] = [
  { number: 1, dueDate: 'Feb 12, 2026', amount: '1,418,394', interest: '300,000', status: 'Paid' },
  { number: 2, dueDate: 'Mar 12, 2026', amount: '1,418,394', interest: '277,632', status: 'Paid' },
  { number: 3, dueDate: 'Apr 12, 2026', amount: '1,418,394', interest: '254,817', status: 'Paid' },
  { number: 4, dueDate: 'May 12, 2026', amount: '1,418,394', interest: '231,545', status: 'Pending' },
]

// Loanstack's loan screen, as the app renders it: a complete window inside the card.
export function LoanstackPreview() {
  return (
    <div aria-hidden="true" className="loanstack-preview">
      <div className="loanstack-client">
        <strong className="loanstack-client-name">Uwase Jean</strong>
        <span className="loanstack-badge">Active</span>
      </div>
      <p className="loanstack-meta">Reducing Balance · 12 months · Registered Jan 12, 2026</p>

      <div className="loanstack-stats">
        <div className="loanstack-stat">
          <span className="loanstack-stat-label">Outstanding principal</span>
          <p className="loanstack-stat-value">
            11,577,267<small className="loanstack-stat-unit">RWF</small>
          </p>
        </div>
        <div className="loanstack-stat loanstack-optional">
          <span className="loanstack-stat-label">Arrears</span>
          <p className="loanstack-stat-value">
            0<small className="loanstack-stat-unit">RWF</small>
          </p>
        </div>
        <div className="loanstack-stat">
          <span className="loanstack-stat-label">Next installment</span>
          <p className="loanstack-stat-value">
            1,418,394<small className="loanstack-stat-unit">RWF</small>
          </p>
        </div>
      </div>

      <div className="loanstack-schedule">
        <table>
          <thead>
            <tr>
              <th className="loanstack-optional">#</th>
              <th>Due date</th>
              <th>Installment</th>
              <th className="loanstack-optional">Interest</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULE.map((row) => (
              <tr key={row.number}>
                <td className="loanstack-optional">{row.number}</td>
                <td>{row.dueDate}</td>
                <td className="loanstack-amount">{row.amount}</td>
                <td className="loanstack-interest loanstack-optional">{row.interest}</td>
                <td className={row.status === 'Paid' ? 'loanstack-paid' : undefined}>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
