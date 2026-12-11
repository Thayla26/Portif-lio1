import Card from '../components/Card.jsx'

export default function About() {
  return (
    <section>
      <h1 className="text-4xl font-extrabold">Sobre mim</h1>
      <div className="mt-6 grid gap-8 md:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4 text-lg">
          <p>
            Estudo desenvolvimento front-end, com foco em React e na experiência de quem usa a interface. Cada projeto
            parte de um esboço no Figma e segue para o código.
          </p>
          <p>Utilizo Python para automação de tarefas e análise de dados.</p>
        </div>
        <div className="grid gap-4">
          <Card title="Buscando">Estágio ou vaga júnior, com interesse em front-end.</Card>
          <Card title="Estudando agora">Hooks do React, acessibilidade e design systems.</Card>
          <Card title="Ferramentas">React, Vite, Tailwind, Figma e Python.</Card>
        </div>
      </div>
    </section>
  )
}
