import React from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)

export default function OverpaymentComparison({ normal, over }: { normal: any[]; over: any[] }) {
  const labels = ['Total Interest']
  const totalNormal = normal.reduce((s, r) => s + r.interest, 0)
  const totalOver = over.reduce((s, r) => s + r.interest, 0)
  const data = {
    labels,
    datasets: [
      { label: 'Normal', data: [totalNormal], backgroundColor: '#ef4444' },
      { label: 'With Overpayment', data: [totalOver], backgroundColor: '#10b981' },
    ],
  }
  return (
    <div className="bg-slate-800/30 shadow-lg rounded-xl p-4 border border-slate-800/50">
      <Bar data={data} options={{ plugins: { legend: { labels: { color: '#cbd5e1' } } }, scales: { x: { ticks: { color: '#94a3b8' }, grid: { color: '#334155' } }, y: { ticks: { color: '#94a3b8' }, grid: { color: '#334155' } } } }} />
    </div>
  )
}
