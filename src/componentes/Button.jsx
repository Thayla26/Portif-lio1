import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center rounded-xl px-5 py-2.5 font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-night-900'

const variants = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-night-900 dark:hover:bg-brand-400',
  outline:
    'border border-violet-300 hover:border-brand-500 hover:text-brand-600 dark:border-night-700 dark:hover:border-brand-500 dark:hover:text-brand-400',
}

// Botão reutilizável: vira <Link> (to), <a> (href) ou <button>
export default function Button({ variant = 'primary', to, href, className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    const externo = href.startsWith('http')
    return (
      <a
        href={href}
        className={classes}
        {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
