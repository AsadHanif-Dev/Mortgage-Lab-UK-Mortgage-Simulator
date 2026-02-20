import React from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend)

export default function InterestPrincipalChart({ normal }: { normal: any[] }) {
  const labels = normal.map((r) => r.month)
  const data = {
    labels,
    datasets: [
      { label: 'Interest', data: normal.map((r) => r.interest), borderColor: '#f87171', backgroundColor: 'rgba(248, 113, 113, 0.1)', tension: 0.2, borderWidth: 2 },
      { label: 'Principal', data: normal.map((r) => r.principal), borderColor: '#4ade80', backgroundColor: 'rgba(74, 222, 128, 0.1)', tension: 0.2, borderWidth: 2 },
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
