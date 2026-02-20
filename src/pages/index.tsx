import Head from 'next/head'
import { useRouter } from 'next/router'
import InputForm from '../components/InputForm'

export default function Home() {
  const router = useRouter()

  function handleResult(data: any) {
    // store briefly and navigate to results
    try {
      sessionStorage.setItem('lastCalculation', JSON.stringify(data))
    } catch (e) {}
    router.push('/results')
  }

  return (
    <div className="relative min-h-full overflow-hidden bg-slate-950">
      <div className="glow" />
      <Head>
        <title>UK Mortgage Affordability & Overpayment Simulator</title>
      </Head>
      <div className="container py-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 px-4 py-1.5 text-xs font-semibold text-blue-400 shadow-lg ring-1 ring-blue-500/20 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Smart affordability tools
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              UK Mortgage Affordability
            </h1>
            <p className="mt-3 text-lg text-slate-400">Plan your budget, compare scenarios, and see the impact of overpayments in seconds.</p>
          </div>
          <div className="hidden items-center gap-2 text-xs text-slate-400 md:flex">
            <span className="rounded-full bg-slate-800/50 px-4 py-1.5 shadow-sm ring-1 ring-slate-700/50 backdrop-blur">Instant results</span>
            <span className="rounded-full bg-slate-800/50 px-4 py-1.5 shadow-sm ring-1 ring-slate-700/50 backdrop-blur">No sign-up</span>
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-6">
            <div className="card-accent">
              <h2 className="text-xl font-semibold">Get a clear affordability picture</h2>
              <p className="mt-3 text-sm text-white/90">
                Enter your salary, deposit, and target interest rate to estimate your maximum affordable property price.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-white/90">
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-white shadow-lg shadow-white/50 animate-pulse-glow" />
                  See monthly payment estimates and loan size instantly.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-emerald-300 shadow-lg shadow-emerald-300/50 animate-pulse-glow" />
                  Compare standard repayments vs. overpayment scenarios.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-fuchsia-300 shadow-lg shadow-fuchsia-300/50 animate-pulse-glow" />
                  Explore amortization and balance trends over time.
                </li>
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card group">
                <div className="text-xs font-semibold uppercase tracking-wide text-blue-400">Typical multiplier</div>
                <div className="mt-3 text-3xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">4.5×</div>
                <p className="mt-2 text-sm text-slate-400">Based on standard UK affordability rules.</p>
              </div>
              <div className="card group">
                <div className="text-xs font-semibold uppercase tracking-wide text-emerald-400">Overpayment impact</div>
                <div className="mt-3 text-3xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">Save years</div>
                <p className="mt-2 text-sm text-slate-400">Small monthly overpayments can reduce total interest.</p>
              </div>
            </div>
          </div>

          <InputForm onResult={handleResult} />
        </div>
      </div>
    </div>
  )
}
