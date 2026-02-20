import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Link from 'next/link'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className="min-h-full">
      <header className="sticky top-0 z-30 border-b border-white/20 bg-white/70 backdrop-blur">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-sm font-semibold text-white shadow-lg">
              UK
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Mortgage Lab</div>
              <div className="text-lg font-semibold text-slate-900">UK Mortgage Simulator</div>
            </div>
          </div>
          <nav className="flex items-center gap-3 text-sm font-medium text-slate-600">
            <Link href="/" className="rounded-full px-3 py-1.5 text-indigo-700 ring-1 ring-indigo-100 hover:bg-indigo-50">Calculator</Link>
            <Link href="/results" className="rounded-full px-3 py-1.5 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50">Results</Link>
            <Link href="/dashboard" className="rounded-full px-3 py-1.5 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50">Dashboard</Link>
          </nav>
        </div>
      </header>
      <main>
        <Component {...pageProps} />
      </main>
      <footer className="relative mt-16 border-t border-white/30 bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 text-white">
        <div className="glow" />
        <div className="container py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/60">Futuristic finance</div>
              <div className="mt-2 text-lg font-semibold">Make smarter mortgage decisions.</div>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/70">
              <span className="rounded-full bg-white/10 px-3 py-1">AI-assisted insights</span>
              <span className="rounded-full bg-white/10 px-3 py-1">Secure & private</span>
              <span className="rounded-full bg-white/10 px-3 py-1">Updated Jan 2026</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
