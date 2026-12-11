// Card reutilizável: título opcional, conteúdo e rodapé opcional
export default function Card({ title, footer, className = '', children }) {
  return (
    <article
      className={`rounded-2xl border border-violet-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-500 dark:border-night-700 dark:bg-night-800 ${className}`}
    >
      {title && <h3 className="text-xl font-bold">{title}</h3>}
      <div className="mt-2 text-slate-600 dark:text-violet-200/80">{children}</div>
      {footer && <div className="mt-4">{footer}</div>}
    </article>
  )
}
