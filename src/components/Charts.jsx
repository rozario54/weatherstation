import React, { useState } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  BarChart,
  Bar,
  ReferenceLine,
} from 'recharts'
import { format, parseISO } from 'date-fns'

function formatLabel(ts, range) {
  if (!ts) return ''
  try {
    const d = parseISO(ts)
    if (range === '7d' || range === '30d') return format(d, 'MMM d')
    return format(d, 'HH:mm')
  } catch {
    return ts
  }
}

function CustomTooltip({ active, payload, label, unit, range }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white rounded-2xl shadow-float px-4 py-3 border border-blue-50">
      <p className="text-xs text-slate-400 font-body mb-1">
        {label}
      </p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-bold font-display" style={{ color: p.color }}>
          {p.value?.toFixed(1)}{unit}
        </p>
      ))}
    </div>
  )
}

function ChartCard({ title, icon, children, loading }) {
  return (
    <div className="weather-card">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-xl">{icon}</span>
        <h3 className="section-title mb-0">{title}</h3>
      </div>
      {loading ? (
        <div className="skeleton h-44 w-full rounded-2xl" />
      ) : children}
    </div>
  )
}

export default function Charts({ data, loading, range }) {
  const chartData = (data || []).map(d => ({
    ...d,
    label: formatLabel(d.timestamp, range),
  }))

  // Show fewer ticks for large datasets
  const tickInterval = chartData.length > 48 ? Math.floor(chartData.length / 8) : chartData.length > 24 ? 3 : 'preserveStartEnd'

  return (
    <div className="flex flex-col gap-4">

      {/* Temperature Chart */}
      <ChartCard title="Temperature Trend" icon="🌡️" loading={loading}>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F97316" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEF2FF" />
            <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#94A3B8', fontFamily: 'DM Sans' }} interval={tickInterval} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94A3B8', fontFamily: 'DM Sans' }} tickLine={false} axisLine={false} unit="°" />
            <Tooltip content={<CustomTooltip unit="°C" />} />
            <Area type="monotone" dataKey="temperature" stroke="#F97316" strokeWidth={2.5} fill="url(#tempGrad)" dot={false} activeDot={{ r: 5, fill: '#F97316' }} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Humidity Chart */}
      <ChartCard title="Humidity Trend" icon="💧" loading={loading}>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="humGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEF2FF" />
            <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#94A3B8', fontFamily: 'DM Sans' }} interval={tickInterval} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94A3B8', fontFamily: 'DM Sans' }} tickLine={false} axisLine={false} unit="%" domain={[0, 100]} />
            <Tooltip content={<CustomTooltip unit="%" />} />
            <Area type="monotone" dataKey="humidity" stroke="#22D3EE" strokeWidth={2.5} fill="url(#humGrad)" dot={false} activeDot={{ r: 5, fill: '#22D3EE' }} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Rainfall Chart */}
      <ChartCard title="Rainfall" icon="🌧️" loading={loading}>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#A5B4FC" stopOpacity={0.5} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEF2FF" />
            <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#94A3B8', fontFamily: 'DM Sans' }} interval={tickInterval} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94A3B8', fontFamily: 'DM Sans' }} tickLine={false} axisLine={false} unit="mm" />
            <Tooltip content={<CustomTooltip unit=" mm" />} />
            <Bar dataKey="rainfall" fill="url(#rainGrad)" radius={[6, 6, 0, 0]} maxBarSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

    </div>
  )
}
