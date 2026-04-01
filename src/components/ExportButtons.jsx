import React, { useState } from 'react'
import { Download } from 'lucide-react'
import { exportData } from '../services/api'

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export default function ExportButtons({ range, customFrom, customTo }) {
  const [loadingCsv, setLoadingCsv] = useState(false)
  const [loadingJson, setLoadingJson] = useState(false)

  async function handleExport(format) {
    const setLoading = format === 'csv' ? setLoadingCsv : setLoadingJson
    setLoading(true)
    try {
      const params = { format, range }
      if (range === 'custom' && customFrom && customTo) {
        params.from = customFrom
        params.to = customTo
      }
      const blob = await exportData(params)
      const ts = new Date().toISOString().slice(0, 10)
      downloadBlob(blob, `weather-data-${ts}.${format}`)
    } catch (e) {
      console.error('Export error:', e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="weather-card">
      <h3 className="section-title">Export Data</h3>
      <p className="text-sm text-slate-400 font-body mb-4">Download weather records for the selected time range.</p>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => handleExport('csv')}
          disabled={loadingCsv}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm font-body transition-all duration-200 active:scale-95
            ${loadingCsv
              ? 'bg-slate-100 text-slate-400 cursor-wait'
              : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm hover:shadow-md'
            }`}
        >
          {loadingCsv ? (
            <span className="w-4 h-4 border-2 border-slate-300 border-t-slate-500 rounded-full animate-spin" />
          ) : (
            <Download size={15} />
          )}
          {loadingCsv ? 'Exporting...' : 'Export CSV'}
        </button>

        <button
          onClick={() => handleExport('json')}
          disabled={loadingJson}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm font-body transition-all duration-200 active:scale-95
            ${loadingJson
              ? 'bg-slate-100 text-slate-400 cursor-wait'
              : 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-sm hover:shadow-md'
            }`}
        >
          {loadingJson ? (
            <span className="w-4 h-4 border-2 border-slate-300 border-t-slate-500 rounded-full animate-spin" />
          ) : (
            <Download size={15} />
          )}
          {loadingJson ? 'Exporting...' : 'Export JSON'}
        </button>
      </div>
    </div>
  )
}
