import { useState, useEffect } from 'react'
import { client } from '../sanity/client'

export function useSanityQuery(query, initialData = null) {
  const [data, setData] = useState(initialData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!query) return
    setLoading(true)
    client
      .fetch(query)
      .then((result) => {
        setData(result)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Sanity fetch error:', err)
        setError(err)
        setLoading(false)
      })
  }, [query])

  return { data, loading, error }
}
