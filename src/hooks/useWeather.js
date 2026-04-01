import { useState, useEffect, useCallback, useRef } from 'react'
import { fetchLatest, fetchHistory, fetchAggregate } from '../services/api'

export function useWeather() {
  const [latest, setLatest] = useState(null)
  const [history, setHistory] = useState([])
  const [aggregate, setAggregate] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [range, setRange] = useState('24h')
  const [period, setPeriod] = useState('hourly')
  const [customFrom, setCustomFrom] = useState('')
  const [customTo, setCustomTo] = useState('')
  const intervalRef = useRef(null)

  const loadLatest = useCallback(async () => {
    try {
      const data = await fetchLatest()
      setLatest(data)
    } catch (e) {
      setError(e.message)
    }
  }, [])

  const loadHistory = useCallback(async () => {
    try {
      const params = { range }
      if (range === 'custom' && customFrom && customTo) {
        params.from = customFrom
        params.to = customTo
        delete params.range
      }
      const data = await fetchHistory(params)
      setHistory(data)
    } catch (e) {
      setError(e.message)
    }
  }, [range, customFrom, customTo])

  const loadAggregate = useCallback(async () => {
    try {
      const data = await fetchAggregate({ period, range })
      setAggregate(data)
    } catch (e) {
      setError(e.message)
    }
  }, [period, range])

  const loadAll = useCallback(async () => {
    setLoading(true)
    setError(null)
    await Promise.all([loadLatest(), loadHistory(), loadAggregate()])
    setLoading(false)
  }, [loadLatest, loadHistory, loadAggregate])

  useEffect(() => {
    loadAll()
    // Auto-refresh every 60 seconds
    intervalRef.current = setInterval(loadLatest, 60000)
    return () => clearInterval(intervalRef.current)
  }, [loadAll])

  useEffect(() => {
    if (!loading) {
      loadHistory()
      loadAggregate()
    }
  }, [range, period, customFrom, customTo])

  return {
    latest,
    history,
    aggregate,
    loading,
    error,
    range,
    setRange,
    period,
    setPeriod,
    customFrom,
    setCustomFrom,
    customTo,
    setCustomTo,
    refresh: loadAll,
  }
}
