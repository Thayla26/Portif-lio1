import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'

const areas = [
  { title: 'React', text: 'Componentes, estado, rotas e consumo de APIs.' },
  { title: 'Design', text: 'Cor, tipografia, espaçamento e consistência visual.' },
  { title: 'UX/UI', text: 'Hierarquia, fluxos de navegação e acessibilidade.' },
  { title: 'Python', text: 'Automação de tarefas e análise de dados.' },
]

export default function Home() {
  return (
    <>
      <section className="py-10">
        <p className="font-medium uppercase tracking-widest text-brand-600 dark:text-brand-400">Thayla Lavinia</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-6xl">
          Interfaces claras, <span className="text-brand-600 dark:text-brand-400">feitas com React.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-violet-200/80">
          Estou no começo da jornada em tecnologia, com mais interesse por front-end. Uno design e código para criar
          telas bonitas e fáceis de usar.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/projetos">Ver projetos</Button>
          <Button to="/contato" variant="outline">
            Entrar em contato
          </Button>
        </div>
      </section>

      <section className="py-8">
        <h2 className="mb-5 text-2xl font-bold">Áreas de estudo</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {areas.map((a) => (
            <Card key={a.title} title={a.title}>
              {a.text}
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}
