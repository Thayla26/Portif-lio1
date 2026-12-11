import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { to: '/', label: 'Início' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/projetos', label: 'Projetos' },
  { to: '/contato', label: 'Contato' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-violet-200 bg-violet-50/90 backdrop-blur dark:border-night-700 dark:bg-night-900/90">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="text-xl font-extrabold">
          Thayla<span className="text-brand-500">.</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-1" aria-label="Principal">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-1.5 font-medium transition ${
                  isActive
                    ? 'bg-brand-600 text-white dark:bg-brand-500 dark:text-night-900'
                    : 'text-slate-600 hover:text-night-900 dark:text-violet-200/70 dark:hover:text-violet-50'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
