import { useCallback, useEffect, useState } from 'react'
import { getProperty, listAll, listPublic } from './propertiesService.js'

// Lista de propiedades. `all: true` (solo administración) incluye las ocultas.
export function useProperties({ all = false } = {}) {
  const [state, setState] = useState({ properties: [], loading: true, error: null })

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const properties = await (all ? listAll() : listPublic())
      setState({ properties, loading: false, error: null })
    } catch (error) {
      setState({ properties: [], loading: false, error })
    }
  }, [all])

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
