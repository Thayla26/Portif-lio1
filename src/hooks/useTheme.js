import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext.jsx'

// Atalho para consumir o ThemeContext em qualquer componente
export default function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme deve ser usado dentro de um ThemeProvider')
  return context
}
