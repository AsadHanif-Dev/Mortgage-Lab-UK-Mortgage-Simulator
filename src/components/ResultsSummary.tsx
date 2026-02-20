import React from 'react'

export default function ResultsSummary({ data }: { data: any }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h2 className="card-title">Summary</h2>
        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400 ring-1 ring-blue-500/20">Estimate</span>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-slate-800/50 bg-slate-800/30 p-4 shadow-lg hover:bg-slate-800/50 transition-all hover:shadow-blue-500/10 group">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Max Affordable Price</div>
          <div className="mt-2 text-2xl font-semibold text-slate-100 group-hover:text-blue-400 transition-colors">£{data.maxAffordablePrice.toLocaleString()}</div>
        </div>
        <div className="rounded-xl border border-slate-800/50 bg-slate-800/30 p-4 shadow-lg hover:bg-slate-800/50 transition-all hover:shadow-indigo-500/10 group">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Loan Amount</div>
          <div className="mt-2 text-2xl font-semibold text-slate-100 group-hover:text-indigo-400 transition-colors">£{data.loanAmount.toLocaleString()}</div>
        </div>
        <div className="rounded-xl border border-slate-800/50 bg-slate-800/30 p-4 shadow-lg hover:bg-slate-800/50 transition-all hover:shadow-purple-500/10 group">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Monthly Payment</div>
          <div className="mt-2 text-2xl font-semibold text-slate-100 group-hover:text-purple-400 transition-colors">£{data.monthlyPayment.toLocaleString()}</div>
        </div>
        <div className="rounded-xl border border-slate-800/50 bg-slate-800/30 p-4 shadow-lg hover:bg-slate-800/50 transition-all hover:shadow-emerald-500/10 group">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Interest Saved</div>
          <div className="mt-2 text-2xl font-semibold text-slate-100 group-hover:text-emerald-400 transition-colors">£{data.interestSaved.toLocaleString()}</div>
        </div>
        <div className="rounded-xl border border-slate-800/50 bg-slate-800/30 p-4 shadow-lg hover:bg-slate-800/50 transition-all hover:shadow-cyan-500/10 group">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Months Saved</div>
          <div className="mt-2 text-2xl font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors">{data.monthsSaved}</div>
        </div>
      </div>
    </div>
  )
}
