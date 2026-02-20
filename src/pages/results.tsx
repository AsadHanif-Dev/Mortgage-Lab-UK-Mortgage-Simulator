import { useEffect, useState } from 'react'
import ResultsSummary from '../components/ResultsSummary'
import BalanceChart from '../components/BalanceChart'
import InterestPrincipalChart from '../components/InterestPrincipalChart'
import OverpaymentComparison from '../components/OverpaymentComparison'
import AmortizationTable from '../components/AmortizationTable'

export default function ResultsPage() {
  const [data, setData] = useState<any | null>(null)

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('lastCalculation')
      if (raw) setData(JSON.parse(raw))
    } catch (e) {}
  }, [])

  if (!data) return <div className="container py-10">No calculation found. Use the calculator first.</div>

  return (
    <div className="relative min-h-full overflow-hidden bg-slate-950">
      <div className="glow" />
      <div className="container py-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500/10 to-blue-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400 shadow-lg ring-1 ring-emerald-500/20 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Calculation complete
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Results</h1>
            <p className="mt-2 text-sm text-slate-400">Based on your latest calculation.</p>
          </div>
          <a href="/" className="btn-secondary">New calculation</a>
        </div>

        <ResultsSummary data={data} />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card">
            <h2 className="card-title">Balance over time</h2>
            <p className="mt-1 text-sm text-slate-400">Track outstanding balance with and without overpayments.</p>
            <div className="mt-4">
              <BalanceChart normal={data.amortizationSchedule} over={data.overpaymentSchedule} />
            </div>
          </div>
          <div className="card">
            <h2 className="card-title">Interest vs principal</h2>
            <p className="mt-1 text-sm text-slate-400">See how your payments shift over the term.</p>
            <div className="mt-4">
              <InterestPrincipalChart normal={data.amortizationSchedule} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <h2 className="card-title">Overpayment comparison</h2>
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 ring-1 ring-emerald-500/20">Savings</span>
          </div>
          <p className="mt-1 text-sm text-slate-400">Compare timelines and interest saved.</p>
          <div className="mt-4">
            <OverpaymentComparison normal={data.amortizationSchedule} over={data.overpaymentSchedule} />
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Amortization schedule (normal)</h2>
          <div className="mt-4">
            <AmortizationTable rows={data.amortizationSchedule} />
          </div>
        </div>

        {data.overpaymentSchedule && data.overpaymentSchedule.length > 0 && (
          <div className="card">
            <h2 className="card-title">Amortization schedule (with overpayment)</h2>
            <div className="mt-4">
              <AmortizationTable rows={data.overpaymentSchedule} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
