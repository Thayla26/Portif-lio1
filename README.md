Portfólio · Thayla Lavinia

Portfólio pessoal feito com React, Tailwind CSS e React Router. Este repositório é a entrega parcial do projeto final: estrutura de pastas definida, componentes base, rotas funcionando, tema claro/escuro e uma rota de API conectada.

Parte 1 · Planejamento do escopo

Objetivo: apresentar quem sou, minhas áreas de estudo, meus projetos reais e formas de contato.

Páginas planejadas

Rota	Página	Conteúdo
/	Início	Apresentação e áreas de estudo
/sobre	Sobre	Resumo pessoal, objetivo e ferramentas
/projetos	Projetos	Repositórios carregados da API do GitHub
/contato	Contato	E-mail, LinkedIn e Github

Entregue nesta etapa: navegação, layout, componentes base, tema claro/escuro e chamada de API.
Próximas etapas: formulário de contato, filtros nos projetos, página de detalhe de cada projeto e deploy.

Estrutura de pastas
src/
├── components/   # Peças reutilizáveis (Button, Card, Header, Footer, Layout, ThemeToggle)
├── pages/        # Uma página por rota (Home, About, Projects, Contact, NotFound)
├── services/     # Comunicação com APIs (api.js)
├── contexts/     # Estado global com Context API (ThemeContext)
├── hooks/        # Hooks personalizados (useFetch, useTheme)
├── App.jsx       # Definição das rotas
├── main.jsx      # Ponto de entrada (BrowserRouter + ThemeProvider)
└── index.css     # Diretivas do Tailwind
Funcionalidades
React Router com Layout principal (Header, Footer e Outlet) e 5 rotas, incluindo 404.
Componentes base Button e Card, estilizados com Tailwind e reaproveitados em várias páginas.
Serviço de API (services/api.js) com a função fetchJson e a chamada getRepos, que busca os repositórios públicos do GitHub.
Estados de tela na página de Projetos: carregando, erro (com mensagens para falha de rede, 403 e 404) e sucesso.
Tema claro/escuro com Context API (ThemeContext), aplicado em todo o app e salvo no localStorage.
Tecnologias
React 19
React Router
Tailwind CSS 3 (com darkMode: 'class')
Vite
API REST do GitHub
Como rodar

Pré-requisito: Node.js instalado.

bash
git clone https://github.com/Thayla26/portfolio-react.git
cd portfolio-react
npm install
npm run dev

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

Comando	O que faz
npm run dev	Servidor de desenvolvimento
npm run build	Gera a versão de produção na pasta dist/
npm run preview	Mostra localmente a versão de produção
Como o tema funciona
O ThemeProvider (em contexts/ThemeContext.jsx) guarda o tema no estado (light ou dark).
A cada mudança, ele adiciona ou remove a classe dark no <html> e salva a escolha no localStorage.
O Tailwind aplica as classes dark: com base nessa classe.
Ao abrir o site de novo, o tema salvo é lido. Sem preferência salva, o padrão é o escuro.
Qualquer componente muda o tema com o hook useTheme() (veja ThemeToggle.jsx).
Deploy

O projeto usa BrowserRouter. Em hospedagens como Vercel ou Netlify, é preciso redirecionar todas as rotas para o index.html para que o endereço /projetos funcione ao recarregar a página.

Parte 4 · Reflexão

Qual a importância de separar as páginas (pages) dos componentes reutilizáveis (components) e da lógica de API (services) em um projeto React que está crescendo?

Cada pasta tem uma responsabilidade, e isso torna o projeto mais fácil de entender e de manter. As pages montam a tela de uma rota. Os components são peças genéricas, como Button e Card, que podem ser usadas em qualquer página. Os services concentram a comunicação com a API.

Separar os componentes evita repetição: o Button é escrito uma vez e, se o visual precisar mudar, a alteração é feita em um único lugar e vale para todo o site. Separar a lógica de API ajuda porque o endereço, o tratamento de erros e o formato dos dados ficam em um só arquivo. Se a API mudar, só o services/api.js precisa ser editado, e as páginas continuam iguais. Isso também deixa os componentes mais simples, porque eles apenas mostram dados e não precisam saber como buscá-los.

Com o projeto crescendo, essa organização facilita o trabalho em equipe, a localização de erros e a criação de testes, já que cada parte pode ser verificada isoladamente. Sem ela, páginas enormes misturariam visual, regras e chamadas de API, e qualquer mudança poderia quebrar partes que não tinham relação com ela.
