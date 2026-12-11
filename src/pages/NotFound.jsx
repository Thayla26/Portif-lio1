import Button from '../components/Button.jsx'

export default function NotFound() {
  return (
    <section className="py-16 text-center">
      <p className="text-6xl font-extrabold text-brand-500">404</p>
      <h1 className="mt-3 text-2xl font-bold">Página não encontrada</h1>
      <p className="mt-2 text-slate-600 dark:text-violet-200/80">O endereço que você tentou abrir não existe.</p>
      <Button to="/" className="mt-6">
        Voltar para o início
      </Button>
    </section>
  )
}
