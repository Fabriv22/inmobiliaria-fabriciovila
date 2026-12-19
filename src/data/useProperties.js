import { useCallback, useEffect, useState } from 'react'
import { getProperty, listPublic } from './propertiesService.js'

// Propiedades visibles para el sitio público. Para el panel están los hooks de admin/useAdminProperties.js.
export function useProperties() {
  const [state, setState] = useState({ properties: [], loading: true, error: null })

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      setState({ properties: await listPublic(), loading: false, error: null })
    } catch (error) {
      setState({ properties: [], loading: false, error })
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { ...state, reload: load }
}

export function useProperty(id) {
  const [state, setState] = useState({ property: null, loading: true, error: null })

  useEffect(() => {
    let cancelled = false
    setState({ property: null, loading: true, error: null })
    getProperty(id)
      .then((property) => !cancelled && setState({ property, loading: false, error: null }))
      .catch((error) => !cancelled && setState({ property: null, loading: false, error }))
    return () => {
      cancelled = true
    }
  }, [id])

  return state
}
