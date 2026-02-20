import React from 'react'

export default function AmortizationTable({ rows }: { rows: any[] }) {
  return (
    <div className="bg-slate-800/30 shadow-lg rounded-xl p-4 overflow-auto border border-slate-800/50">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-400">
            <th className="pb-3">Month</th>
            <th className="pb-3">Payment</th>
            <th className="pb-3">Principal</th>
            <th className="pb-3">Interest</th>
            <th className="pb-3">Balance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.month} className="border-t border-slate-800/50 hover:bg-slate-800/20 transition-colors">
              <td className="py-2 text-slate-300">{r.month}</td>
              <td className="text-slate-200">£{Number(r.payment).toFixed(2)}</td>
              <td className="text-slate-200">£{Number(r.principal).toFixed(2)}</td>
              <td className="text-slate-200">£{Number(r.interest).toFixed(2)}</td>
              <td className="text-slate-200">£{Number(r.balance).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
