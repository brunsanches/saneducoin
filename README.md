<div align="center">

<img src="docs/assets/header.gif" alt="Saneducoin: do vermelho ao investidor, jogando" width="100%">

# Saneducoin

**Educação financeira gamificada para quem está começando.**<br>
Aulas de 2 minutos, quizzes, XP e simuladores com exemplos reais do Brasil.

<a href="https://saneducoin.lovable.app"><img src="https://img.shields.io/badge/Abrir_o_app-saneducoin.lovable.app-0FBD59?style=for-the-badge" alt="Abrir o app"></a>

<img src="https://img.shields.io/badge/Status-MVP_funcional-0FBD59?style=flat-square" alt="Status: MVP funcional">
<img src="https://img.shields.io/badge/Top_3_nacional-Carreira_de_Excel%C3%AAncia-F7BE2B?style=flat-square" alt="Top 3 nacional no Carreira de Excelência">
<img src="https://img.shields.io/badge/React-19-6445DF?style=flat-square&logo=react&logoColor=white" alt="React 19">
<img src="https://img.shields.io/badge/TypeScript-5-6445DF?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5">
<img src="https://img.shields.io/badge/Tailwind_CSS-4-6445DF?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
<img src="https://img.shields.io/badge/TanStack_Start-Vite-6445DF?style=flat-square" alt="TanStack Start e Vite">
<img src="https://img.shields.io/badge/Testes-Vitest-6445DF?style=flat-square&logo=vitest&logoColor=white" alt="Testes com Vitest">

</div>

## Veja em ação

<div align="center">
<img src="docs/assets/demo.gif" alt="Demonstração do Saneducoin: trilhas, missões, simuladores, comparador de renda fixa, Raio X Financeiro e comunidade" width="88%">
</div>

## Por que o Saneducoin existe

Comecei a investir aos 16 anos e percebi como é difícil encontrar material simples, acessível e sem "economês" para quem está dando os primeiros passos. O Saneducoin nasceu para resolver isso: ensinar finanças do jeito que um jogo ensina, em passos curtos, com recompensa imediata e prática logo depois da teoria.

A ideia virou produto aos 18 anos, no programa **Carreira de Excelência**, do **Na Prática**, onde o MVP foi reconhecido no **Top 3 nacional** entre mais de 960 alunos.

## O que você encontra no app

|     | Recurso                          | O que faz                                                                               |
| :-: | -------------------------------- | --------------------------------------------------------------------------------------- |
| 🧭  | **Trilha em 5 níveis**           | 16 aulas curtas que levam de "Sobrevivência" (sair das dívidas) até "Mestre do Capital" |
| ⚡  | **XP, ofensiva e conquistas**    | +10 XP por aula, +50 por quiz certo e +100 por simulador, com missões diárias           |
| 📈  | **Simulador de juros compostos** | Mostra o efeito bola de neve dos aportes mensais ao longo do tempo                      |
| 🏦  | **Comparador de renda fixa**     | Poupança, Tesouro Selic e CDB lado a lado, com valores líquidos de Imposto de Renda     |
| 🎯  | **Independência financeira**     | Calcula o patrimônio necessário para a renda mensal desejada, em juro real              |
| 🔎  | **Raio X Financeiro**            | Gastos do mês por categoria, limite de orçamento e desafio de economia                  |
| 🤝  | **Comunidade e Desafios**        | Fórum e desafios de economia entre amigos (dados ilustrativos no MVP)                   |
| 🤖  | **EduIA**                        | Assistente que guia a navegação até a ferramenta certa (fluxo demonstrativo no MVP)     |

<div align="center">
<img src="docs/assets/tela-trilha.png" alt="Tela da trilha de aprendizado" width="22%">
<img src="docs/assets/tela-juros.png" alt="Tela do simulador de juros compostos" width="22%">
<img src="docs/assets/tela-raio-x.png" alt="Tela do Raio X Financeiro" width="22%">
<img src="docs/assets/tela-comunidade.png" alt="Tela da comunidade e desafios" width="22%">
</div>

## A jornada do usuário

```mermaid
flowchart LR
    A[🧹 Sobrevivência] --> B[🐷 Poupador] --> C[🏦 Investidor de Renda Fixa] --> D[📈 Sócio] --> E[👑 Mestre do Capital]
```

Cada nível combina aula, quiz e simulador. O progresso fica salvo no próprio aparelho, sem cadastro.

## Como foi construído

O MVP foi criado com **desenvolvimento assistido por IA** no [Lovable](https://lovable.dev), usando engenharia de prompt com contexto detalhado e exemplos, em ciclos curtos de teste com usuários reais.

| Camada           | Tecnologia                                                  |
| ---------------- | ----------------------------------------------------------- |
| Interface        | React 19, TypeScript, Tailwind CSS 4, componentes Radix     |
| Rotas e servidor | TanStack Start e TanStack Router sobre Vite                 |
| Gráficos         | Recharts                                                    |
| Estado do jogo   | Armazenamento local do navegador com `useSyncExternalStore` |
| Qualidade        | Vitest, Testing Library, ESLint e Prettier                  |

```text
src/
  data/lessons.ts     níveis, aulas e glossário (fonte única do conteúdo)
  lib/game.ts         XP, ofensiva e conquistas
  components/         AppShell, Raio X, comunidade e assistente EduIA
  routes/             telas do app: trilhas, aula, ferramentas, comunidade, perfil
  test/               testes de rotas, conteúdo e ferramentas
```

## Como rodar localmente

Você precisa do [Node.js](https://nodejs.org) instalado.

```bash
git clone https://github.com/brunsanches/saneducoin.git
cd saneducoin
npm install
npm run dev
```

Para rodar os testes:

```bash
npm test
```

## Próximos passos

- [ ] Simulador de financiamento e amortização, mostrando o custo total dos juros e a economia de antecipar parcelas
- [ ] EduIA com respostas personalizadas e análises preditivas
- [ ] Contas e progresso sincronizado entre aparelhos
- [ ] Comunidade com dados reais e desafios compartilhados

## Autor

Criado por **Bruno Sanches**, estudante de Engenharia de Software com foco em Dados, BI e Automação.

[LinkedIn](https://www.linkedin.com/in/bruno-dos-santos-sanches/) · [GitHub](https://github.com/brunsanches) · [brunosanches0816@gmail.com](mailto:brunosanches0816@gmail.com)

<sub>Conteúdo educativo. Não é recomendação de investimento.</sub>
