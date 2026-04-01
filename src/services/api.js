import axios from 'axios'

const BASE_URL = '/api/weather'

// ─── Mock Data Generator ──────────────────────────────────────────────────────
function generateMockHistory(hours = 24) {
  const now = new Date()
  return Array.from({ length: hours }, (_, i) => {
    const time = new Date(now - (hours - 1 - i) * 60 * 60 * 1000)
    const baseTemp = 28 + Math.sin((i / hours) * Math.PI * 2) * 6
    return {
      timestamp: time.toISOString(),
      temperature: parseFloat((baseTemp + (Math.random() - 0.5) * 2).toFixed(1)),
      humidity: parseFloat((60 + Math.sin(i * 0.4) * 15 + Math.random() * 5).toFixed(1)),
      pressure: parseFloat((1012 + Math.sin(i * 0.2) * 4 + Math.random() * 2).toFixed(1)),
      rainfall: parseFloat((Math.random() < 0.2 ? Math.random() * 4 : 0).toFixed(2)),
      feels_like: parseFloat((baseTemp - 2 + Math.random()).toFixed(1)),
    }
  })
}

const MOCK_LATEST = {
  temperature: 29.4,
  condition: 'Partly Cloudy',
  location: 'Kozhikode, Kerala',
  humidity: 72,
  pressure: 1013,
  rainfall: 0.8,
  feels_like: 32,
  wind_speed: 14,
  uv_index: 5,
  timestamp: new Date().toISOString(),
}

// ─── API Calls ────────────────────────────────────────────────────────────────
export async function fetchLatest() {
  try {
    const { data } = await axios.get(`${BASE_URL}/latest`, { timeout: 5000 })
    return data
  } catch {
    return MOCK_LATEST
  }
}

export async function fetchHistory({ range = '24h', from, to } = {}) {
  try {
    const params = { range }
    if (from) params.from = from
    if (to) params.to = to
    const { data } = await axios.get(`${BASE_URL}/history`, { params, timeout: 5000 })
    return data
  } catch {
    const hoursMap = { '1h': 1, '24h': 24, '7d': 168, '30d': 720 }
    const hours = hoursMap[range] || 24
    return generateMockHistory(Math.min(hours, 720))
  }
}

export async function fetchAggregate({ period = 'hourly', range = '24h' } = {}) {
  try {
    const { data } = await axios.get(`${BASE_URL}/aggregate`, {
      params: { period, range },
      timeout: 5000,
    })
    return data
  } catch {
    const count = period === 'monthly' ? 12 : period === 'daily' ? 30 : 24
    return generateMockHistory(count)
  }
}

export async function exportData({ format = 'csv', range = '24h', from, to } = {}) {
  try {
    const params = { format, range }
    if (from) params.from = from
    if (to) params.to = to
    const { data } = await axios.get(`${BASE_URL}/export`, {
      params,
      responseType: 'blob',
      timeout: 10000,
    })
    return data
  } catch {
    // Generate mock export
    const history = generateMockHistory(24)
    if (format === 'csv') {
      const header = 'timestamp,temperature,humidity,pressure,rainfall,feels_like\n'
      const rows = history
        .map(r => `${r.timestamp},${r.temperature},${r.humidity},${r.pressure},${r.rainfall},${r.feels_like}`)
        .join('\n')
      return new Blob([header + rows], { type: 'text/csv' })
    } else {
      return new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' })
    }
  }
}
