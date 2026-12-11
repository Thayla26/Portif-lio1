export default function Footer() {
  return (
    <footer className="border-t border-violet-200 py-6 text-center text-sm text-slate-500 dark:border-night-700 dark:text-violet-200/60">
      © {new Date().getFullYear()} Thayla Lavinia. Feito com React e Tailwind CSS.
    </footer>
  )
}
