import React from 'react'

const CARDS = [
  {
    key: 'humidity',
    label: 'Humidity',
    icon: '💧',
    unit: '%',
    color: 'from-cyan-100 to-blue-100',
    iconBg: 'bg-cyan-200',
    textColor: 'text-cyan-700',
  },
  {
    key: 'pressure',
    label: 'Pressure',
    icon: '🌡️',
    unit: ' hPa',
    color: 'from-violet-100 to-purple-100',
    iconBg: 'bg-violet-200',
    textColor: 'text-violet-700',
  },
  {
    key: 'rainfall',
    label: 'Rainfall',
    icon: '🌧️',
    unit: ' mm',
    color: 'from-sky-100 to-indigo-100',
    iconBg: 'bg-sky-200',
    textColor: 'text-sky-700',
    special: true,
  },
  {
    key: 'feels_like',
    label: 'Feels Like',
    icon: '🌡️',
    unit: '°C',
    color: 'from-orange-100 to-amber-100',
    iconBg: 'bg-orange-200',
    textColor: 'text-orange-700',
  },
]

function SkeletonCard() {
  return (
    <div className="weather-card min-w-[130px] flex-1">
      <div className="skeleton h-10 w-10 rounded-full mb-3" />
      <div className="skeleton h-3 w-16 mb-2 rounded" />
      <div className="skeleton h-7 w-20 rounded" />
    </div>
  )
}

export default function InfoCards({ data, loading }) {
  if (loading) {
    return (
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
        {CARDS.map(c => <SkeletonCard key={c.key} />)}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {CARDS.map(card => {
        const val = data?.[card.key]
        const isRain = card.key === 'rainfall'
        const displayVal = isRain
          ? (val === 0 || val === undefined)
            ? 'No Rain'
            : `${parseFloat(val).toFixed(1)}${card.unit}`
          : val !== undefined
          ? `${val}${card.unit}`
          : '--'

        const rainHighlight = isRain && val > 0

        return (
          <div
            key={card.key}
            className={`bg-gradient-to-br ${card.color} rounded-3xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-soft cursor-default`}
          >
            <div className={`w-10 h-10 ${card.iconBg} rounded-2xl flex items-center justify-center text-xl mb-3`}>
              {card.icon}
            </div>
            <p className="text-slate-500 text-xs font-semibold font-body uppercase tracking-wider mb-1">
              {card.label}
            </p>
            <p className={`text-xl font-black font-display ${rainHighlight ? 'text-blue-600' : card.textColor}`}>
              {displayVal}
            </p>
            {rainHighlight && (
              <span className="inline-block mt-1 text-xs bg-blue-200 text-blue-700 rounded-full px-2 py-0.5 font-semibold">
                Active
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
