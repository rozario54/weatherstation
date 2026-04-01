import React from 'react'
import { format, parseISO } from 'date-fns'

const HOUR_ICONS = ['🌙', '🌙', '🌙', '🌙', '🌙', '🌙', '🌅', '🌤️', '⛅', '☀️', '☀️', '☀️', '☀️', '🌤️', '⛅', '⛅', '🌤️', '☀️', '🌇', '🌆', '🌃', '🌙', '🌙', '🌙']

function SkeletonHour() {
  return (
    <div className="flex-shrink-0 w-20 bg-white rounded-3xl p-3 flex flex-col items-center gap-2">
      <div className="skeleton h-3 w-10 rounded" />
      <div className="skeleton h-8 w-8 rounded-full" />
      <div className="skeleton h-5 w-12 rounded" />
      <div className="skeleton h-3 w-8 rounded" />
    </div>
  )
}

export default function HourlyScroll({ data, loading }) {
  if (loading) {
    return (
      <div>
        <h3 className="section-title">Hourly Forecast</h3>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {Array.from({ length: 10 }).map((_, i) => <SkeletonHour key={i} />)}
        </div>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div>
        <h3 className="section-title">Hourly Forecast</h3>
        <p className="text-slate-400 text-sm">No data available.</p>
      </div>
    )
  }

  // Show last 24 entries or all if fewer
  const slice = data.slice(-24)

  return (
    <div>
      <h3 className="section-title">Hourly Forecast</h3>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        {slice.map((item, i) => {
          const time = item.timestamp ? parseISO(item.timestamp) : new Date()
          const hour = time.getHours()
          const icon = HOUR_ICONS[hour] || '🌤️'
          const isNow = i === slice.length - 1
          const rain = item.rainfall ?? 0
          const hasRain = rain > 0

          return (
            <div
              key={i}
              className={`flex-shrink-0 w-[72px] rounded-3xl p-3 flex flex-col items-center gap-1.5 transition-all duration-200 hover:scale-105 cursor-default
                ${isNow
                  ? 'bg-gradient-to-b from-indigo-500 to-blue-500 shadow-float text-white'
                  : 'bg-white shadow-card text-slate-700'
                }`}
            >
              <p className={`text-[10px] font-bold font-body ${isNow ? 'text-white/80' : 'text-slate-400'}`}>
                {isNow ? 'Now' : format(time, 'h a')}
              </p>
              <span className="text-2xl">{icon}</span>
              <p className={`text-sm font-black font-display ${isNow ? 'text-white' : 'text-slate-700'}`}>
                {item.temperature !== undefined ? `${item.temperature}°` : '--°'}
              </p>
              {hasRain ? (
                <div className={`text-[10px] font-semibold flex items-center gap-0.5 ${isNow ? 'text-blue-200' : 'text-blue-500'}`}>
                  💧{rain.toFixed(1)}
                </div>
              ) : (
                <div className={`text-[10px] font-semibold ${isNow ? 'text-white/50' : 'text-slate-300'}`}>—</div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
