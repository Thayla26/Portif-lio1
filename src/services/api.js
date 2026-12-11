// Toda a comunicação com APIs fica aqui, fora dos componentes.
const GITHUB_API = 'https://api.github.com'
export const GITHUB_USER = 'Thayla26'

// Função genérica: faz o fetch e transforma erros HTTP em mensagens claras
export async function fetchJson(url) {
  let resposta
  try {
    resposta = await fetch(url)
  } catch {
    throw new Error('Sem conexão. Verifique sua internet e tente de novo.')
  }
  if (resposta.status === 404) throw new Error('Nada foi encontrado.')
  if (resposta.status === 403) throw new Error('Limite de requisições da API atingido. Tente mais tarde.')
  if (!resposta.ok) throw new Error(`Erro na requisição (${resposta.status}).`)
  return resposta.json()
}

// Lista os repositórios públicos do GitHub, do mais recente para o mais antigo
export function getRepos(usuario = GITHUB_USER) {
  return fetchJson(`${GITHUB_API}/users/${usuario}/repos?sort=updated&per_page=12`)
}
