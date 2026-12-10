import { useCallback, useEffect, useState } from 'react'
import { api } from '../api/client.js'

export function useFetch(url, { immediate = true } = {}) {
  const [data, setData] = useState(null)
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(immediate)
  const [error, setError] = useState('')

  const run = useCallback(async (overrideUrl) => {
    if (!url && !overrideUrl) return null
    setLoading(true)
    setError('')
    try {
      const response = await api.get(overrideUrl || url)
      setData(response.data)
      setMeta(response.meta || null)
      return response.data
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setLoading(false)
    }
  }, [url])

  useEffect(() => {
    if (immediate && url) run()
  }, [immediate, run, url])

  return { data, meta, loading, error, reload: run, setData }
}
