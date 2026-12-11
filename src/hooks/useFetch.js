import { useEffect, useState } from 'react'

// Executa uma função assíncrona (ex.: do services/api.js) e devolve os 3 estados da tela.
// A função recebida deve ser estável (definida fora do componente) para não repetir a chamada.
export default function useFetch(fetcher) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelado = false
    fetcher()
      .then((resultado) => {
        if (!cancelado) setData(resultado)
      })
      .catch((erro) => {
        if (!cancelado) setError(erro.message)
      })
      .finally(() => {
        if (!cancelado) setLoading(false)
      })
    // Evita atualizar o estado se o componente já saiu da tela
    return () => {
      cancelado = true
    }
  }, [fetcher])

  return { data, loading, error }
}
