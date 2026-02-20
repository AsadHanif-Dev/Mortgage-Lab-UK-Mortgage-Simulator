import { useState } from 'react'

type Props = { onResult: (data: any) => void }

export default function InputForm({ onResult }: Props) {
  const [salary, setSalary] = useState('50000')
  const [deposit, setDeposit] = useState('20000')
  const [interestRate, setInterestRate] = useState('3.5')
  const [termYears, setTermYears] = useState('25')
  const [overpayment, setOverpayment] = useState('0')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const payload = {
        salary: Number(salary),
        deposit: Number(deposit),
        interestRate: Number(interestRate),
        termYears: Number(termYears),
        overpayment: Number(overpayment),
      }
      const res = await fetch('/api/calculate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Calculation failed')
      onResult(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card relative max-h-[calc(100vh-220px)] overflow-y-auto sm:max-h-none">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="card-title">Enter your details</h2>
          <p className="mt-1 text-sm text-slate-400">We'll estimate affordability and repayment options.</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 pb-20 sm:grid-cols-2 sm:pb-0">
        <label className="flex flex-col">
          <span className="label">Annual Salary (£)</span>
          <input
            className="input"
            type="number"
            min="0"
            step="100"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="50000"
          />
          <span className="mt-1 text-xs text-slate-500">Before tax, yearly income.</span>
        </label>
        <label className="flex flex-col">
          <span className="label">Deposit (£)</span>
          <input
            className="input"
            type="number"
            min="0"
            step="100"
            value={deposit}
            onChange={(e) => setDeposit(e.target.value)}
            placeholder="20000"
          />
          <span className="mt-1 text-xs text-slate-500">Cash you can put down.</span>
        </label>
        <label className="flex flex-col">
          <span className="label">Interest Rate (%)</span>
          <input
            className="input"
            type="number"
            min="0"
            step="0.01"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
            placeholder="3.5"
          />
          <span className="mt-1 text-xs text-slate-500">Average mortgage rate.</span>
        </label>
        <label className="flex flex-col">
          <span className="label">Term (years)</span>
          <input
            className="input"
            type="number"
            min="1"
            step="1"
            value={termYears}
            onChange={(e) => setTermYears(e.target.value)}
            placeholder="25"
          />
          <span className="mt-1 text-xs text-slate-500">Typical range 15–35 years.</span>
        </label>
        <label className="flex flex-col sm:col-span-2">
          <span className="label">Optional Monthly Overpayment (£)</span>
          <input
            className="input"
            type="number"
            min="0"
            step="1"
            value={overpayment}
            onChange={(e) => setOverpayment(e.target.value)}
            placeholder="0"
          />
          <span className="mt-1 text-xs text-slate-500">Add extra payments to reduce interest.</span>
        </label>
      </div>

      {error && <div className="mt-4 rounded-lg bg-red-500/10 border border-red-500/20 px-3 py-2 text-sm text-red-400">{error}</div>}
      <div className="mt-6 flex items-center justify-between text-xs text-slate-500 sm:mt-4">
        <span>Your data stays in your browser.</span>
        <span className="hidden sm:inline">Instant results.</span>
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-800/70 bg-slate-900/90 px-4 py-3 shadow-lg backdrop-blur sm:static sm:border-0 sm:bg-transparent sm:px-0 sm:py-4 sm:shadow-none">
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <span className="text-xs text-slate-500 sm:hidden">Ready to calculate?</span>
          <button disabled={loading} className="btn-primary w-full sm:w-auto">{loading ? 'Calculating...' : 'Calculate'}</button>
        </div>
      </div>
    </form>
  )
}
