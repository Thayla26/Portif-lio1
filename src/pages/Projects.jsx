import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import useFetch from '../hooks/useFetch.js'
import { GITHUB_USER, getRepos } from '../services/api.js'

export default function Projects() {
  // Dados reais: repositórios públicos do GitHub, via services/api.js
  const { data: repos, loading, error } = useFetch(getRepos)

  return (
    <section>
      <h1 className="text-4xl font-extrabold">Projetos</h1>
      <p className="mt-2 text-slate-600 dark:text-violet-200/80">
        Repositórios públicos carregados da API do GitHub (@{GITHUB_USER}).
      </p>

      <div className="mt-8">
        {loading && (
          <div className="flex items-center gap-3" role="status">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-violet-200 border-t-brand-500 dark:border-night-700"></div>
            <p>Carregando projetos…</p>
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-red-300 bg-red-50 p-5 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300" role="alert">
            <p className="font-semibold">Não foi possível carregar os projetos.</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {repos && repos.length === 0 && <p>Nenhum repositório público encontrado ainda.</p>}

        {repos && repos.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {repos.map((repo) => (
              <Card
                key={repo.id}
                title={repo.name}
                footer={
                  <Button href={repo.html_url} variant="outline">
                    Ver no GitHub →
                  </Button>
                }
              >
                <p>{repo.description || 'Sem descrição.'}</p>
                {repo.language && (
                  <p className="mt-3 inline-block rounded-full border border-brand-500 px-3 py-0.5 text-sm">
                    {repo.language}
                  </p>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
