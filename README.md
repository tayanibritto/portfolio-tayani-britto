# Portfólio Profissional - Tayani Britto

Portfólio profissional desenvolvido para apresentar experiências, projetos, formação e competências técnicas relacionadas ao desenvolvimento Front-End, Back-End Python e automação de processos.

## Sobre o Projeto

Este projeto foi desenvolvido para consolidar conhecimentos em React, Next.js e TypeScript, além de apresentar projetos reais de automação de processos aplicados à área da educação pública.

## Funcionalidades

- Tema claro e escuro
- Navegação por âncoras
- Páginas 404 e de erro inesperado personalizadas
- SEO com Metadata API
- Open Graph
- Sitemap XML e configuração de robots.txt
- Robots.txt
- Testes automatizados
- Deploy automatizado

## Tecnologias

- Next.js 16.5.3
- React 19
- TypeScript
- Bootstrap 5
- Jest
- React Testing Library
- ESLint
- Prettier
- Husky
- Commitlint
- GitHub Actions
- Vercel
- Resend
- Zod
- React Form Hook

## Projetos Apresentados

### SisPlanBlueMonitor

Sistema desenvolvido em Python para automatizar a comparação de inventários de equipamentos escolares com dados do sistema BlueMonitor.
Tecnologias: Python, OpenPyXL e Pandas.

### Diário de Bordo

Aplicativo Web Progressivo (PWA) para registro de atividades diárias com funcionamento offline e persistência local.
Tecnologias: HTML5, CSS3, JavaScript, Service Worker e PWA.

### SisPlanDataMob

Sistema desenvolvido em Python para automatizar a comparação de inventários de tablets e smartphones escolares com dados da plataforma DataMob.
Tecnologias: Python, OpenPyXL e Pandas.

### Portfólio Profissional

Este mesmo portfólio! Além de apresentar minha experiência profissional, projetos, formação e competências técnicas, também foi desenvolvido como projeto final do curso de Front-End da EBAC (Escola Britânica de Artes Criativas e Tecnologia).
Tecnologias: Next.js, React, TypeScript, Bootstrap e Jest.

### SisScholarInv

Sistema em Python para análise visual de inventários escolares da SEDUC/SP. Ele permite identificar rapidamente a situação dos equipamentos de uma unidade escolar.
Tecnologias: Python, Tkinter, Pandas, OpenPyXL e Matplotlib.

## Pré-requisitos

Antes de executar o projeto, certifique-se de possuir:

- Node.js 24.x
- npm 11.x

Verifique as versões instaladas:

```bash
node -v
```

```bash
npm -v
```

## Passos para clonar e rodar

```bash
git clone https://github.com/tayanibritto/portfolio-tayani-britto.git
```

```shell
cd portfolio-tayani-britto
```

Para instalar as dependências conforme as versões registradas no package-lock.json, execute:

```shell
npm ci
```

Para adicionar ou atualizar dependências, execute `npm install` com os pacotes desejados.

```shell
npm run dev
```

## Testes e Validações

O projeto utiliza Jest e React Testing Library para realização de testes automatizados dos componentes e da API.

Para executar os testes:

```shell
npm test
```

Para verificar o ESLint:

```shell
npm run lint
```

Para verificar a formatação:

```shell
npm run format:check
```

Para gerar o build de produção:

```shell
npm run build
```

## Segurança do formulário

O formulário de contato utiliza React Hook Form e Zod para validação dos dados. A API realiza uma segunda validação no servidor, implementa proteção um campo honeypot para reduzir envios automatizados, escape de HTML para tratar conteúdo não confiável e tratamento de erros na integração com o Resend..

## Auditoria de dependências

As dependências são verificadas utilizando `npm audit`. O projeto passou por atualizações de segurança, incluindo a atualização do Next.js e a correção de inconsistências no lockfile para garantir instalações reproduzíveis no Windows e no Linux.

## Integração Contínua e Deploy

O projeto utiliza GitHub Actions para executar automaticamente verificações de formatação, ESLint, testes automatizados e build durante as Pull Requests. O deploy é realizado pela Vercel após a integração das alterações à branch principal, conforme a configuração do projeto.

Projeto publicado na Vercel: [Portfólio Online](https://tayanibritto-dev.vercel.app/)

## Licença

Este projeto está licenciado sob a licença MIT.
