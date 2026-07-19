# Kit de templates copiáveis — "As 7 camadas do Claude Code"

## Contexto

Lead magnet para o carrossel `2026-07-18-7-camadas-claude-code`: quem comenta
"CAMADAS" no post recebe, via automação de DM (`ig-automacao`), o link para
este repo. O carrossel descreve 7 camadas de maturidade no uso do Claude
Code, das quais as camadas 1-2 são só "chat sem configuração" (nada para
templatizar) e as camadas 3-7 têm um artefato acionável cada.

Objetivo: alguém que nunca passou da camada 2 abre o repo, entende em minutos
o que muda em cada camada seguinte, copia o template e aplica no próprio
projeto.

## Repositório

Novo repo público: `github.com/aceleradortech/claude-code-level-up`.
Licença MIT. Sem CI/testes automatizados — é conteúdo, não software.

## Estrutura

```
claude-code-level-up/
├── README.md
├── camada-3-claude-md/
│   ├── README.md
│   └── CLAUDE.md.example
├── camada-4-subagente/
│   ├── README.md
│   └── example-agent.md
├── camada-5-times-de-agentes/
│   ├── README.md
│   ├── setup-worktrees.sh
│   └── checklist-revisao.md
├── camada-6-workflow/
│   ├── README.md
│   ├── example-workflow-review.js
│   ├── example-workflow-migration.js
│   └── example-workflow-research.js
└── camada-7-loop/
    ├── README.md
    ├── loop-prompt-bugfix.md
    ├── loop-prompt-code-review.md
    └── loop-prompt-monitoramento.md
```

## Conteúdo por camada

Todo exemplo usa placeholders genéricos comentados (ex: `# TODO: substitua
pelo seu stack`) — nenhum projeto fictício único atravessa as camadas.

### Camada 3 — CLAUDE.md
- `CLAUDE.md.example`: template com seções stack, convenções, comandos
  úteis, armadilhas conhecidas.
- README (mini-tutorial, ~150-300 palavras): o que muda vs. camada 2, como
  aplicar em 3-4 passos, erro comum (CLAUDE.md genérico demais / nunca
  atualizado).

### Camada 4 — Subagente
- `example-agent.md`: subagente exemplo com frontmatter (`tools:`, `model:`,
  `description:`) e prompt de escopo restrito.
- README: o que muda vs. camada 3, como aplicar, erro comum (esquecer de
  restringir `tools:`, agente com escopo amplo demais).

### Camada 5 — Times de agentes
- `setup-worktrees.sh`: script para criar N git worktrees isolados, um por
  sessão paralela.
- `checklist-revisao.md`: checklist para revisar/mesclar o que cada sessão
  produziu antes de integrar.
- README: como rodar várias sessões sem se perder, erro comum (revisar tudo
  no fim em vez de por sessão).

### Camada 6 — Workflow
Três exemplos de orquestração multi-fase, cada um um padrão diferente:
- `example-workflow-review.js`: revisão de código — dimensões em paralelo,
  cada finding verificado adversarialmente antes de reportar.
- `example-workflow-migration.js`: migração em massa — descobre pontos de
  mudança, transforma cada um isolado (worktree), verifica.
- `example-workflow-research.js`: pesquisa — busca multi-modal em paralelo,
  leitura profunda, síntese com fontes citadas.
- README: uma seção "quando usar qual" comparando os três, em vez de
  tutorial repetido três vezes. Erro comum (barreira desnecessária entre
  fases quando um pipeline resolveria).

### Camada 7 — Loop
Três cenários de autonomia:
- `loop-prompt-bugfix.md`: issue detectada → corrigida → testada → PR
  aberto, sem supervisão.
- `loop-prompt-code-review.md`: varre PRs abertos periodicamente e comenta
  achados, sem tocar em código.
- `loop-prompt-monitoramento.md`: observa logs/métricas e escala (ou
  corrige) ao detectar anomalia.
- README: "quando usar qual", erro comum (loop sem guard-rail de escopo
  rodando ações irreversíveis sem supervisão).

## README raiz

Abre puxando a legenda do carrossel ("90% para na camada 2..."), lista as 5
camadas como índice clicável (camada 3 a 7), fecha com CTA discreto:
`feito por @danielnascimento.dev — mais conteúdo em [link]`.

## Fora de escopo

- Testes automatizados / CI.
- Exemplo fictício único atravessando todas as camadas.
- Camadas 1 e 2 (sem artefato para templatizar).
- Publicação do repo no GitHub e configuração da entrega via `ig-automacao`
  (ficam para depois da implementação do conteúdo).
