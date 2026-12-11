import useTheme from '../hooks/useTheme.js'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const escuro = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      aria-label={escuro ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'}
      className="rounded-xl border border-violet-300 px-3 py-2 text-sm font-medium transition hover:border-brand-500 dark:border-night-700"
    >
      {escuro ? '☀️ Claro' : '🌙 Escuro'}
    </button>
  )
}
