import React, { useEffect, useState } from 'react'
import { MapPin, RefreshCw, Droplets, Wind } from 'lucide-react'
import { format } from 'date-fns'

const CONDITIONS = {
  'Sunny': { emoji: '☀️', gradient: 'from-amber-400 via-orange-300 to-yellow-300' },
  'Clear': { emoji: '🌙', gradient: 'from-indigo-600 via-purple-500 to-blue-500' },
  'Partly Cloudy': { emoji: '⛅', gradient: 'from-sky-400 via-blue-400 to-indigo-400' },
  'Cloudy': { emoji: '☁️', gradient: 'from-slate-400 via-blue-400 to-slate-500' },
  'Rainy': { emoji: '🌧️', gradient: 'from-blue-600 via-cyan-500 to-teal-500' },
  'Thunderstorm': { emoji: '⛈️', gradient: 'from-slate-700 via-indigo-600 to-purple-700' },
  'Drizzle': { emoji: '🌦️', gradient: 'from-cyan-400 via-sky-400 to-blue-400' },
  'Foggy': { emoji: '🌫️', gradient: 'from-slate-300 via-gray-400 to-slate-400' },
  'Default': { emoji: '🌤️', gradient: 'from-sky-400 via-blue-400 to-indigo-500' },
}

function AnimatedOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white opacity-10 blur-3xl animate-float" />
      <div className="absolute top-10 right-10 w-48 h-48 rounded-full bg-white opacity-10 blur-2xl" style={{ animationDelay: '2s', animation: 'float 8s ease-in-out infinite' }} />
      <div className="absolute bottom-0 left-1/3 w-56 h-56 rounded-full bg-white opacity-5 blur-3xl" style={{ animation: 'float 10s ease-in-out infinite 4s' }} />
    </div>
  )
}

function SkeletonHero() {
  return (
    <div className="hero-gradient rounded-4xl p-8 md:p-12 relative overflow-hidden min-h-[340px] flex flex-col justify-between">
      <AnimatedOrbs />
      <div className="relative z-10">
        <div className="skeleton h-5 w-40 mb-6 rounded-full bg-white/30" />
        <div className="skeleton h-28 w-48 mb-3 rounded-2xl bg-white/30" />
        <div className="skeleton h-8 w-36 mb-6 rounded-full bg-white/30" />
        <div className="flex gap-4">
          <div className="skeleton h-10 w-28 rounded-full bg-white/30" />
          <div className="skeleton h-10 w-28 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  )
}

export default function HeroSection({ data, loading, onRefresh }) {
  const [now, setNow] = useState(new Date())
  const [prevTemp, setPrevTemp] = useState(null)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (data?.temperature !== undefined && prevTemp !== null && data.temperature !== prevTemp) {
      setAnimating(true)
      setTimeout(() => setAnimating(false), 400)
    }
    if (data?.temperature !== undefined) setPrevTemp(data.temperature)
  }, [data?.temperature])

  if (loading) return <SkeletonHero />

  const cond = CONDITIONS[data?.condition] || CONDITIONS['Default']
  const rainfall = data?.rainfall ?? 0
  const rainfallLabel = rainfall === 0 ? 'No Rain' : `${rainfall.toFixed(1)} mm`
  const rainfallColor = rainfall === 0 ? 'bg-white/20 text-white' : 'bg-blue-200/40 text-blue-100'

  return (
    <div className={`bg-gradient-to-br ${cond.gradient} rounded-4xl p-7 md:p-12 relative overflow-hidden min-h-[340px] flex flex-col justify-between shadow-float`}
      style={{ backgroundSize: '300% 300%', animation: 'gradientShift 14s ease infinite' }}>
      <AnimatedOrbs />

      {/* Top Row */}
      <div className="relative z-10 flex justify-between items-start">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <MapPin size={14} className="text-white/80" />
            <span className="text-white/90 text-sm font-semibold font-body tracking-wide">
              {data?.location || 'Unknown Location'}
            </span>
          </div>
          <p className="text-white/70 text-xs font-body">
            {format(now, 'EEEE, d MMMM yyyy')} · {format(now, 'HH:mm:ss')}
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all duration-200 active:scale-95"
          title="Refresh"
        >
          <RefreshCw size={15} className="text-white" />
        </button>
      </div>

      {/* Main Temperature Display */}
      <div className="relative z-10 flex items-center gap-6 my-4">
        <div>
          <div className={`font-display font-black text-white leading-none transition-all duration-300 ${animating ? 'opacity-60 scale-95' : 'opacity-100 scale-100'}`}
            style={{ fontSize: 'clamp(72px, 15vw, 112px)' }}>
            {data?.temperature !== undefined ? `${data.temperature}°` : '--°'}
          </div>
          <div className="mt-2">
            <span className="text-white/90 text-2xl md:text-3xl font-display font-bold">
              {data?.condition || 'Loading...'}
            </span>
          </div>
          {data?.feels_like !== undefined && (
            <p className="text-white/70 text-sm font-body mt-1">
              Feels like {data.feels_like}°C
            </p>
          )}
        </div>
        <div className="text-6xl md:text-8xl animate-float select-none ml-auto">
          {cond.emoji}
        </div>
      </div>

      {/* Bottom Pills */}
      <div className="relative z-10 flex flex-wrap gap-2 mt-2">
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold font-body ${rainfallColor} backdrop-blur-sm`}>
          <Droplets size={13} />
          {rainfallLabel}
        </div>
        {data?.humidity !== undefined && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 text-white text-xs font-semibold font-body backdrop-blur-sm">
            💧 {data.humidity}% Humidity
          </div>
        )}
        {data?.wind_speed !== undefined && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 text-white text-xs font-semibold font-body backdrop-blur-sm">
            <Wind size={13} />
            {data.wind_speed} km/h
          </div>
        )}
        {data?.uv_index !== undefined && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 text-white text-xs font-semibold font-body backdrop-blur-sm">
            ☀️ UV {data.uv_index}
          </div>
        )}
      </div>
    </div>
  )
}
