import { useEffect, useState } from 'react'

type Calc = {
  id: string
  salary: number
  deposit: number
  interestRate: number
  termYears: number
  overpayment: number
  propertyPrice: number
  loanAmount: number
  monthlyPayment: number
  interestSaved: number
  monthsSaved: number
  createdAt: string
}

export default function Dashboard() {
  const [rows, setRows] = useState<Calc[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const visibleRows = rows.filter((r) => r.loanAmount > 0)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/history')
        const data = await res.json()
        if (!res.ok) throw new Error(data?.error || 'Failed to load history')
        setRows(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div className="container py-10 text-slate-400">Loading...</div>
  if (error) return <div className="container py-10 text-red-400">{error}</div>

  if (visibleRows.length === 0) {
    return (
      <div className="relative min-h-full overflow-hidden bg-slate-950">
        <div className="glow" />
        <div className="container py-10">
          <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Calculation History</h1>
          <div className="card text-sm text-slate-400">No valid calculations found yet.</div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-full overflow-hidden bg-slate-950">
      <div className="glow" />
      <div className="container py-10">
        <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Calculation History</h1>
        <div className="bg-slate-900/60 shadow-2xl rounded-2xl p-6 overflow-auto border border-slate-800/50 ring-1 ring-slate-800/50 backdrop-blur-xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400">
                <th className="pb-3">Date</th>
                <th className="pb-3">Salary</th>
                <th className="pb-3">Deposit</th>
                <th className="pb-3">Rate</th>
                <th className="pb-3">Term</th>
                <th className="pb-3">Overpayment</th>
                <th className="pb-3">Loan</th>
                <th className="pb-3">Monthly</th>
                <th className="pb-3">Interest Saved</th>
                <th className="pb-3">Months Saved</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((r) => (
                <tr key={r.id} className="border-t border-slate-800/50 hover:bg-slate-800/20 transition-colors">
                  <td className="py-2 text-slate-300">{new Date(r.createdAt).toLocaleDateString()}</td>
                  <td className="text-slate-200">£{r.salary.toLocaleString()}</td>
                  <td className="text-slate-200">£{r.deposit.toLocaleString()}</td>
                  <td className="text-slate-200">{r.interestRate}%</td>
                  <td className="text-slate-200">{r.termYears}y</td>
                  <td className="text-slate-200">£{r.overpayment?.toLocaleString()}</td>
                  <td className="text-slate-200">£{r.loanAmount.toLocaleString()}</td>
                  <td className="text-slate-200">£{r.monthlyPayment.toLocaleString()}</td>
                  <td className="text-slate-200">£{r.interestSaved.toLocaleString()}</td>
                  <td className="text-slate-200">{r.monthsSaved}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
