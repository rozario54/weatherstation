import React from 'react'
import HeroSection from '../components/HeroSection'
import InfoCards from '../components/InfoCard'
import HourlyScroll from '../components/HourlyScroll'
import Charts from '../components/Charts'
import Filters from '../components/Filters'
import ExportButtons from '../components/ExportButtons'
import { useWeather } from '../hooks/useWeather'
import { RefreshCw, Wifi, WifiOff } from 'lucide-react'

export default function Dashboard() {
  const {
    latest,
    history,
    aggregate,
    loading,
    error,
    range, setRange,
    period, setPeriod,
    customFrom, setCustomFrom,
    customTo, setCustomTo,
    refresh,
  } = useWeather()

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50">
      {/* Header Nav */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-blue-100/50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌤️</span>
            <div>
              <h1 className="text-base font-black font-display text-slate-800 leading-none">WeatherFlow</h1>
              <p className="text-[10px] text-slate-400 font-body">IoT Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {error ? (
              <div className="flex items-center gap-1.5 text-xs text-red-500 font-body font-semibold">
                <WifiOff size={14} />
                <span className="hidden sm:inline">Using mock data</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-body font-semibold">
                <Wifi size={14} />
                <span className="hidden sm:inline">Live</span>
              </div>
            )}
            <button
              onClick={refresh}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-600 text-xs font-semibold font-body transition-all duration-200 active:scale-95"
            >
              <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-5">

        {/* Hero */}
        <section className="animate-slide-up" style={{ animationDelay: '0ms' }}>
          <HeroSection data={latest} loading={loading} onRefresh={refresh} />
        </section>

        {/* Quick Info Cards */}
        <section className="animate-slide-up" style={{ animationDelay: '80ms' }}>
          <InfoCards data={latest} loading={loading} />
        </section>

        {/* Hourly Scroll */}
        <section className="weather-card animate-slide-up" style={{ animationDelay: '160ms' }}>
          <HourlyScroll data={history} loading={loading} />
        </section>

        {/* Filters */}
        <section className="animate-slide-up" style={{ animationDelay: '220ms' }}>
          <Filters
            range={range} setRange={setRange}
            period={period} setPeriod={setPeriod}
            customFrom={customFrom} setCustomFrom={setCustomFrom}
            customTo={customTo} setCustomTo={setCustomTo}
          />
        </section>

        {/* Charts */}
        <section className="animate-slide-up" style={{ animationDelay: '300ms' }}>
          <Charts data={aggregate.length ? aggregate : history} loading={loading} range={range} />
        </section>

        {/* Export */}
        <section className="animate-slide-up" style={{ animationDelay: '380ms' }}>
          <ExportButtons range={range} customFrom={customFrom} customTo={customTo} />
        </section>

        {/* Footer */}
        <footer className="text-center py-4">
          <p className="text-xs text-slate-400 font-body">
            WeatherFlow IoT Dashboard · Auto-refreshes every 60s
          </p>
        </footer>

      </main>
    </div>
  )
}
