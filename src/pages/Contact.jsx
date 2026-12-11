import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'

export default function Contact() {
  return (
    <section>
      <h1 className="text-4xl font-extrabold">Contato</h1>
      <p className="mt-2 max-w-xl text-slate-600 dark:text-violet-200/80">
        Estou buscando estágio ou vaga júnior. Fale comigo por um dos canais abaixo.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Card title="E-mail" footer={<Button href="mailto:slaviniasantos8@gmail.com">Enviar e-mail</Button>}>
          slaviniasantos8@gmail.com
        </Card>
        <Card
          title="LinkedIn"
          footer={
            <Button href="https://www.linkedin.com/in/thayla-santos-0515933b6" variant="outline">
              Abrir perfil
            </Button>
          }
        >
          Experiência e formação.
        </Card>
        <Card
          title="GitHub"
          footer={
            <Button href="https://github.com/Thayla26" variant="outline">
              Abrir perfil
            </Button>
          }
        >
          Código dos meus projetos.
        </Card>
      </div>
    </section>
  )
}
