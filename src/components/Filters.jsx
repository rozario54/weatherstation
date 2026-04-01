import React from 'react'

const RANGES = [
  { value: '1h', label: '1 Hour' },
  { value: '24h', label: '24 Hours' },
  { value: '7d', label: '7 Days' },
  { value: '30d', label: '30 Days' },
  { value: 'custom', label: 'Custom' },
]

const PERIODS = [
  { value: 'hourly', label: 'Hourly' },
  { value: 'daily', label: 'Daily' },
  { value: 'monthly', label: 'Monthly' },
]

export default function Filters({
  range, setRange,
  period, setPeriod,
  customFrom, setCustomFrom,
  customTo, setCustomTo,
}) {
  return (
    <div className="weather-card flex flex-col gap-4">
      {/* Time Range */}
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-body">Time Range</p>
        <div className="flex flex-wrap gap-2">
          {RANGES.map(r => (
            <button
              key={r.value}
              onClick={() => setRange(r.value)}
              className={`pill-btn ${range === r.value ? 'pill-btn-active' : 'pill-btn-inactive'}`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Date Picker */}
      {range === 'custom' && (
        <div className="flex flex-wrap gap-3 items-center animate-fade-in">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-400 font-body">From</label>
            <input
              type="datetime-local"
              value={customFrom}
              onChange={e => setCustomFrom(e.target.value)}
              className="border border-slate-200 rounded-2xl px-3 py-2 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 font-body"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-400 font-body">To</label>
            <input
              type="datetime-local"
              value={customTo}
              onChange={e => setCustomTo(e.target.value)}
              className="border border-slate-200 rounded-2xl px-3 py-2 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 font-body"
            />
          </div>
        </div>
      )}

      {/* Aggregation */}
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-body">Aggregation</p>
        <div className="flex flex-wrap gap-2">
          {PERIODS.map(p => (
            <button
              key={p.value}
              onClick={() => setPeriod(p.value)}
              className={`pill-btn ${period === p.value ? 'bg-sky-500 text-white shadow-md' : 'bg-white text-slate-500 hover:bg-sky-50 hover:text-sky-600'}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
