import React from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend)

export default function BalanceChart({ normal, over }: { normal: any[]; over: any[] }) {
  const labels = normal.map((r) => r.month)
  const data = {
    labels,
    datasets: [
      { label: 'Balance (normal)', data: normal.map((r) => r.balance), borderColor: '#60a5fa', backgroundColor: 'rgba(96, 165, 250, 0.1)', tension: 0.2, borderWidth: 2 },
      { label: 'Balance (with overpayment)', data: over.length ? over.map((r) => r.balance) : [], borderColor: '#34d399', backgroundColor: 'rgba(52, 211, 153, 0.1)', tension: 0.2, borderWidth: 2 },
    ],
  }
  const options = {
    plugins: {
      legend: { labels: { color: '#cbd5e1' } }
    },
    scales: {
      x: { ticks: { color: '#94a3b8' }, grid: { color: '#334155' } },
      y: { ticks: { color: '#94a3b8' }, grid: { color: '#334155' } }
    }
  }
  return (
    <div className="bg-slate-800/30 shadow-lg rounded-xl p-4 border border-slate-800/50">
      <Line data={data} options={options} />
    </div>
  )
}
