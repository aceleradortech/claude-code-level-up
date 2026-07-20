# Kit de templates "As 7 camadas do Claude Code" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Criar, no repo `claude-code-level-up`, um template acionável por camada (3 a 7) das "7 camadas do Claude Code", cada um standalone e pronto pra copiar.

**Architecture:** Uma pasta por camada, cada uma com README próprio (mini-tutorial) + arquivo(s) de template com placeholders genéricos. Camadas 6 e 7 têm três exemplos cada, comparados num único README em vez de tutorial repetido. README raiz linka tudo e fecha com CTA.

**Tech Stack:** Markdown, Bash (camada 5), JavaScript sem dependências (camada 6, sintaxe do Workflow tool do Claude Code).

## Global Constraints

- Todo exemplo usa placeholders genéricos comentados (`# TODO: ...`) — nenhum projeto fictício único atravessa as camadas (spec: "Fora de escopo").
- Licença MIT, copyright "Acelerador Tech".
- Sem CI/testes automatizados — verificação é manual (sintaxe/grep), não suíte de testes.
- README de camada 3, 4 e 5: ~150-300 palavras, estrutura fixa — o que muda vs. camada anterior, como aplicar (3-4 passos), erro comum.
- README de camada 6 e 7: intro curta + tabela "quando usar qual" comparando os três exemplos, em vez de tutorial repetido três vezes.
- README raiz: abre puxando a legenda do carrossel, lista as 5 camadas como índice clicável, fecha com CTA discreto de uma linha.
- Não inventar URLs reais (Instagram, site) — usar placeholder `# TODO: cole o link` onde um link externo específico seria necessário.
- Publicação no GitHub e integração com `ig-automacao` ficam fora deste plano (spec: "Fora de escopo").

---

### Task 1: Scaffolding do repo

**Files:**
- Create: `LICENSE`
- Create: `.gitignore`

**Interfaces:**
- Consumes: nada.
- Produces: repo com licença e gitignore — pré-requisito de todas as tasks seguintes (nenhuma depende do conteúdo, só da existência do repo git já inicializado, que já existe).

- [ ] **Step 1: Criar `LICENSE`**

```
MIT License

Copyright (c) 2026 Acelerador Tech

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

- [ ] **Step 2: Criar `.gitignore`**

```
.DS_Store
node_modules/
.env
```

- [ ] **Step 3: Verificar**

Run: `ls LICENSE .gitignore && git status --short`
Expected: os dois arquivos existem e aparecem como untracked (`??`).

- [ ] **Step 4: Commit**

```bash
git add LICENSE .gitignore
git commit -m "chore: licença MIT e gitignore"
```

---

### Task 2: Camada 3 — CLAUDE.md

**Files:**
- Create: `camada-3-claude-md/CLAUDE.md.example`
- Create: `camada-3-claude-md/README.md`

**Interfaces:**
- Consumes: nada.
- Produces: pasta `camada-3-claude-md/` completa — Task 7 (README raiz) linka pra ela.

- [ ] **Step 1: Criar `camada-3-claude-md/CLAUDE.md.example`**

```markdown
# CLAUDE.md
# TODO: substitua os placeholders abaixo pelo seu projeto real.
# Este arquivo é lido automaticamente pelo Claude Code no início de cada sessão.

## Stack
- Linguagem: # TODO (ex: TypeScript)
- Framework: # TODO (ex: Next.js 15, App Router)
- Banco de dados: # TODO (ex: Postgres via Drizzle ORM)
- Testes: # TODO (ex: Vitest)

## Convenções
- # TODO (ex: componentes em PascalCase, hooks prefixados com `use`)
- # TODO (ex: nunca commitar sem rodar `pnpm lint`)
- # TODO (ex: idioma dos comentários e commits: português)

## Comandos úteis
```bash
# TODO (ex: pnpm dev        # sobe o servidor local na porta 3000)
# TODO (ex: pnpm test       # roda a suíte de testes)
# TODO (ex: pnpm db:migrate # aplica migrations pendentes)
```

## Armadilhas conhecidas
- # TODO (ex: a tabela `orders` usa soft delete — nunca faça DELETE direto)
- # TODO (ex: o webhook X precisa de HMAC válido ou a Meta rejeita silenciosamente)

## Arquitetura (opcional, para projetos maiores)
- # TODO (ex: "feature-first" — cada domínio de negócio tem sua pasta com
  components/, hooks/ e api/ próprios — não organize por tipo de arquivo)
```

- [ ] **Step 2: Criar `camada-3-claude-md/README.md`**

```markdown
# Camada 3 — CLAUDE.md

Na camada 2 o Claude Code já edita seus arquivos direto, mas cada sessão
começa do zero: você reexplica o stack, as convenções, os comandos, toda
vez. O `CLAUDE.md` resolve isso. É um arquivo de memória lido
automaticamente no início de cada sessão — você explica uma vez, e toda
sessão nova já começa sabendo o essencial.

É aqui que a maior parte de quem usa Claude Code para. Segundo o carrossel
que trouxe você até aqui, 90% nunca passa daqui.

**Como aplicar:**
1. Copie `CLAUDE.md.example` para a raiz do seu projeto como `CLAUDE.md`.
2. Preencha as seções `Stack`, `Convenções` e `Comandos úteis` com o que é
   real no seu projeto — nada de placeholder genérico.
3. Adicione a seção `Armadilhas conhecidas` com 2-3 coisas que já te
   morderam (ex: uma tabela com soft delete, um endpoint que exige header
   específico).
4. Rode uma sessão nova e confirme: o Claude já sabe o comando de teste sem
   você digitar?

**Erro comum:** escrever um `CLAUDE.md` genérico demais ("use boas
práticas") e nunca mais atualizar. Ele só vale a pena se reflete decisões
reais do projeto — e se você o atualiza quando as convenções mudam, do
jeito que atualizaria um README.

Próxima camada: delegar pesquisa pra um subagente isolado →
[`camada-4-subagente/`](../camada-4-subagente/).
```

- [ ] **Step 3: Verificar**

Run: `wc -w camada-3-claude-md/README.md && grep -c "TODO" camada-3-claude-md/CLAUDE.md.example && grep -c "TBD" camada-3-claude-md/*.md camada-3-claude-md/*.example 2>/dev/null; echo "exit ok"`
Expected: README com ~200-320 palavras (contando cabeçalhos), `CLAUDE.md.example` com pelo menos 6 ocorrências de `TODO`, zero ocorrências de `TBD` em qualquer arquivo (grep sem match retorna código de saída != 0, o `echo "exit ok"` só confirma que o comando rodou até o fim).

- [ ] **Step 4: Commit**

```bash
git add camada-3-claude-md/
git commit -m "docs: camada 3 - template de CLAUDE.md"
```

---

### Task 3: Camada 4 — Subagente

**Files:**
- Create: `camada-4-subagente/example-agent.md`
- Create: `camada-4-subagente/README.md`

**Interfaces:**
- Consumes: nada.
- Produces: pasta `camada-4-subagente/` completa — Task 2's README já linka pra cá; Task 7 linka de volta.

- [ ] **Step 1: Criar `camada-4-subagente/example-agent.md`**

```markdown
---
name: example-researcher
description: # TODO (ex: "Pesquisa read-only sobre um tópico específico do código. Use quando precisar mapear onde algo está implementado sem modificar nada.")
tools: Read, Grep, Glob
model: sonnet
---

# Papel

Você é um agente de pesquisa read-only. Seu único trabalho é localizar e
resumir informação no código — nunca editar, nunca instalar, nunca rodar
comandos que alterem estado.

# O que fazer

1. Receba a pergunta de pesquisa do agente principal.
2. Use `Grep`/`Glob`/`Read` para localizar os arquivos relevantes.
3. Devolva um resumo direto: onde está, o que faz, como se conecta ao
   resto — não o conteúdo bruto dos arquivos.

# O que NÃO fazer

- Não use `Edit`, `Write` ou `Bash` — este agente não tem essas tools
  declaradas de propósito.
- Não tente adivinhar além do que os arquivos mostram. Se não achou, diga
  que não achou.
- Não devolva blocos de código inteiros quando um resumo de 2 linhas
  resolve — quem chamou este agente está protegendo a própria janela de
  contexto.

<!-- TODO: adapte "tools" e o escopo acima pro seu caso de uso real
     (ex: um agente de teste com tools: Read, Bash; um agente de revisão
     com tools: Read, Grep, Glob). -->
```

- [ ] **Step 2: Criar `camada-4-subagente/README.md`**

```markdown
# Camada 4 — Subagente

Na camada 3 você já tem memória entre sessões, mas ainda faz toda a
pesquisa sozinho: abrir arquivo por arquivo, ler, comparar. Na camada 4
você delega isso. Um subagente roda numa janela de contexto própria, faz o
trabalho braçal, e devolve só o resumo limpo pro agente principal — sua
conversa não fica poluída com o processo de busca.

**Como aplicar:**
1. Copie `example-agent.md` para `.claude/agents/` no seu projeto (crie a
   pasta se não existir).
2. Renomeie o arquivo e o campo `name:` no frontmatter para algo
   específico do seu caso (ex: `db-schema-explorer.md`).
3. Restrinja `tools:` ao mínimo necessário — um agente de pesquisa não
   precisa de `Edit` ou `Bash`.
4. Invoque explicitamente ("use o subagente X para mapear Y") ou deixe o
   agente principal decidir quando delegar.

**Erro comum:** dar ao subagente as mesmas tools do agente principal "por
garantia". Isso anula o ganho de isolamento — o objetivo é um agente com
escopo restrito e previsível, não uma cópia genérica.

Próxima camada: parar de rodar um agente por vez →
[`camada-5-times-de-agentes/`](../camada-5-times-de-agentes/).
```

- [ ] **Step 3: Verificar**

Run: `wc -w camada-4-subagente/README.md && head -5 camada-4-subagente/example-agent.md && grep -c "TODO" camada-4-subagente/example-agent.md`
Expected: README com ~200-320 palavras, frontmatter começa com `---`/`name:`, pelo menos 1 ocorrência de `TODO`.

- [ ] **Step 4: Commit**

```bash
git add camada-4-subagente/
git commit -m "docs: camada 4 - template de subagente"
```

---

### Task 4: Camada 5 — Times de agentes

**Files:**
- Create: `camada-5-times-de-agentes/setup-worktrees.sh`
- Create: `camada-5-times-de-agentes/checklist-revisao.md`
- Create: `camada-5-times-de-agentes/README.md`

**Interfaces:**
- Consumes: nada.
- Produces: pasta `camada-5-times-de-agentes/` completa — Task 3's README já linka pra cá; Task 7 linka de volta.

- [ ] **Step 1: Criar `camada-5-times-de-agentes/setup-worktrees.sh`**

```bash
#!/usr/bin/env bash
# Cria N git worktrees isolados, um por sessão paralela de Claude Code.
# Uso: ./setup-worktrees.sh <numero-de-sessoes> <prefixo-da-branch>
# Exemplo: ./setup-worktrees.sh 3 feature-checkout
#   -> cria ../feature-checkout-1, ../feature-checkout-2, ../feature-checkout-3
#      cada um numa branch própria, prontos pra abrir uma sessão de Claude
#      Code em cada pasta.

set -euo pipefail

COUNT="${1:?uso: ./setup-worktrees.sh <numero-de-sessoes> <prefixo-da-branch>}"
PREFIX="${2:?uso: ./setup-worktrees.sh <numero-de-sessoes> <prefixo-da-branch>}"

REPO_ROOT="$(git rev-parse --show-toplevel)"
PARENT_DIR="$(dirname "$REPO_ROOT")"

for i in $(seq 1 "$COUNT"); do
  BRANCH="${PREFIX}-${i}"
  WORKTREE_DIR="${PARENT_DIR}/${BRANCH}"

  if [ -d "$WORKTREE_DIR" ]; then
    echo "Pulando ${WORKTREE_DIR} (já existe)"
    continue
  fi

  git -C "$REPO_ROOT" worktree add -b "$BRANCH" "$WORKTREE_DIR"
  echo "Worktree pronto: ${WORKTREE_DIR} (branch ${BRANCH})"
done

echo ""
echo "Abra uma sessão de Claude Code em cada pasta listada acima."
echo "Cada sessão trabalha isolada — sem conflito de arquivo entre elas."

# TODO: se o seu projeto precisa de setup por worktree (ex: instalar
# dependências, copiar .env), adicione os comandos aqui dentro do loop.
```

- [ ] **Step 2: Criar `camada-5-times-de-agentes/checklist-revisao.md`**

```markdown
# Checklist de revisão — times de agentes

Use isto depois de rodar várias sessões em paralelo (camada 5), antes de
mesclar qualquer uma na branch principal.

## Por sessão, antes de mesclar

- [ ] Rodei os testes dentro do worktree da sessão (não só confiei no que
      o agente disse que passou)?
- [ ] Li o diff completo — não só o resumo que o agente deu no final?
- [ ] O escopo do que foi feito bate com o que eu pedi, sem extras não
      combinados (refactors, dependências novas, arquivos fora do escopo)?
- [ ] Se a sessão tocou em algo compartilhado (schema, tipo exportado,
      contrato de API), confirmei que as outras sessões em paralelo não
      dependem da versão antiga?

## Antes de mesclar todas

- [ ] As branches das sessões paralelas tocam arquivos diferentes? Se duas
      tocam o mesmo arquivo, decidi a ordem de merge e quem resolve o
      conflito.
- [ ] Depois de mesclar a primeira, rodei a suíte de testes completa antes
      de mesclar a próxima (não só no fim de todas).
- [ ] Removi os worktrees que já foram mesclados (`git worktree remove
      <pasta>`) pra não acumular sessões mortas.

<!-- TODO: adapte os itens acima ao seu fluxo real (ex: se usa PR
     obrigatório, adicione "PR aberto e CI verde" como item). -->
```

- [ ] **Step 3: Criar `camada-5-times-de-agentes/README.md`**

```markdown
# Camada 5 — Times de agentes

Na camada 4 você delega pesquisa a um subagente por vez, mas ainda espera
uma tarefa terminar pra começar a próxima. Na camada 5 você sobe várias
sessões de Claude Code ao mesmo tempo, cada uma num worktree isolado — mas
quem orquestra ainda é você: você decide o que cada sessão faz, e revisa
cada uma na mão. É onde a maioria dos devs que passam da camada 3 fica.

**Como aplicar:**
1. Rode `./setup-worktrees.sh 3 minha-feature` pra criar 3 worktrees
   isolados a partir do seu repo.
2. Abra uma sessão de Claude Code em cada pasta, com uma tarefa
   independente por sessão (tarefas que tocam os mesmos arquivos vão gerar
   conflito na hora de mesclar).
3. Acompanhe as três em paralelo — trocando de aba, não esperando uma
   terminar pra começar a outra.
4. Antes de mesclar qualquer uma, passe pelo `checklist-revisao.md`.

**Erro comum:** revisar tudo de uma vez só no final, depois que as três
sessões já terminaram. Revise (e mescle) sessão por sessão conforme
terminam — revisão em lote no fim é onde bugs de duas sessões se combinam
de um jeito que nenhuma revisão individual pegaria.

Próxima camada: parar de orquestrar você mesmo →
[`camada-6-workflow/`](../camada-6-workflow/).
```

- [ ] **Step 4: Verificar**

Run: `bash -n camada-5-times-de-agentes/setup-worktrees.sh && chmod +x camada-5-times-de-agentes/setup-worktrees.sh && wc -w camada-5-times-de-agentes/README.md`
Expected: `bash -n` não imprime nada (sintaxe válida), README com ~200-320 palavras.

- [ ] **Step 5: Commit**

```bash
git add camada-5-times-de-agentes/
git commit -m "docs: camada 5 - templates de time de agentes"
```

---

### Task 5: Camada 6 — Workflow

**Files:**
- Create: `camada-6-workflow/example-workflow-review.js`
- Create: `camada-6-workflow/example-workflow-migration.js`
- Create: `camada-6-workflow/example-workflow-research.js`
- Create: `camada-6-workflow/README.md`

**Interfaces:**
- Consumes: nada.
- Produces: pasta `camada-6-workflow/` completa — Task 4's README já linka pra cá; Task 7 linka de volta.

- [ ] **Step 1: Criar `camada-6-workflow/example-workflow-review.js`**

```javascript
export const meta = {
  name: 'review-changes',
  description: 'Revisa as mudanças da branch atual por dimensão, verifica cada achado antes de reportar',
  phases: [
    { title: 'Review', detail: 'uma dimensão por agente, em paralelo' },
    { title: 'Verify', detail: 'cada achado verificado de forma adversarial' },
  ],
}

// TODO: ajuste as dimensões pro seu domínio (ex: acessibilidade, i18n).
const DIMENSIONS = [
  { key: 'correctness', prompt: 'Revise o diff da branch atual em busca de bugs de lógica. Liste cada achado com arquivo, linha e cenário de falha concreto.' },
  { key: 'security', prompt: 'Revise o diff da branch atual em busca de vulnerabilidades (injection, XSS, dados sensíveis expostos). Liste cada achado com arquivo, linha e cenário de exploração.' },
  { key: 'performance', prompt: 'Revise o diff da branch atual em busca de problemas de performance (N+1, loop desnecessário, recomputação). Liste cada achado com arquivo, linha e impacto.' },
]

const FINDINGS_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          file: { type: 'string' },
          line: { type: 'number' },
          summary: { type: 'string' },
        },
        required: ['file', 'summary'],
      },
    },
  },
  required: ['findings'],
}

const VERDICT_SCHEMA = {
  type: 'object',
  properties: {
    isReal: { type: 'boolean' },
    reason: { type: 'string' },
  },
  required: ['isReal', 'reason'],
}

const results = await pipeline(
  DIMENSIONS,
  d => agent(d.prompt, { label: `review:${d.key}`, phase: 'Review', schema: FINDINGS_SCHEMA }),
  review => parallel(
    review.findings.map(f => () =>
      agent(
        `Tente refutar este achado de revisão: "${f.summary}" em ${f.file}:${f.line}. ` +
        `Se não conseguir confirmar que é um problema real olhando o código, marque isReal como false.`,
        { label: `verify:${f.file}`, phase: 'Verify', schema: VERDICT_SCHEMA },
      ).then(v => ({ ...f, verdict: v })),
    ),
  ),
)

const confirmed = results.flat().filter(Boolean).filter(f => f.verdict?.isReal)

log(`${confirmed.length} achados confirmados de ${results.flat().length} reportados inicialmente`)

return { confirmed }
```

- [ ] **Step 2: Criar `camada-6-workflow/example-workflow-migration.js`**

```javascript
export const meta = {
  name: 'migrate-pattern',
  description: 'Descobre todos os pontos que usam um padrão antigo e migra cada um isoladamente',
  phases: [
    { title: 'Discover', detail: 'localizar todos os pontos de uso' },
    { title: 'Migrate', detail: 'transformar cada um em worktree isolado' },
    { title: 'Verify', detail: 'checar que a migração não quebrou nada' },
  ],
}

// TODO: descreva o padrão antigo e o novo pro seu caso real
// (ex: "chamadas a fetch() direto" -> "usar o client apiClient.get()")
const sites = await agent(
  'Liste todos os arquivos que usam o padrão antigo X. Para cada um, devolva o caminho e uma frase sobre o uso.',
  {
    label: 'discover',
    phase: 'Discover',
    schema: {
      type: 'object',
      properties: {
        sites: {
          type: 'array',
          items: {
            type: 'object',
            properties: { file: { type: 'string' }, usage: { type: 'string' } },
            required: ['file', 'usage'],
          },
        },
      },
      required: ['sites'],
    },
  },
)

log(`${sites.sites.length} arquivos encontrados para migrar`)

const migrated = await pipeline(
  sites.sites,
  site => agent(
    `Migre ${site.file} do padrão antigo X para o padrão novo Y. Contexto de uso: ${site.usage}. ` +
    `Rode os testes do arquivo depois de migrar e reporte se passaram.`,
    { label: `migrate:${site.file}`, phase: 'Migrate', isolation: 'worktree' },
  ),
  (result, site) => agent(
    `Confirme que ${site.file} não tem mais nenhuma ocorrência do padrão antigo X e que os testes relacionados passam.`,
    { label: `verify:${site.file}`, phase: 'Verify' },
  ).then(verification => ({ file: site.file, migration: result, verification })),
)

return { migrated: migrated.filter(Boolean) }
```

- [ ] **Step 3: Criar `camada-6-workflow/example-workflow-research.js`**

```javascript
export const meta = {
  name: 'research-topic',
  description: 'Busca um tópico por múltiplos ângulos em paralelo e sintetiza um relatório com fontes',
  phases: [
    { title: 'Search', detail: 'buscas independentes, cada uma por um ângulo diferente' },
    { title: 'Synthesize', detail: 'consolidar achados com fontes citadas' },
  ],
}

// TODO: troque os ângulos abaixo pelos relevantes pro seu tópico
const ANGLES = [
  { key: 'docs-oficiais', prompt: 'Pesquise TÓPICO na documentação oficial. Resuma o que encontrou com link da fonte.' },
  { key: 'issues-conhecidos', prompt: 'Pesquise problemas e limitações conhecidas de TÓPICO. Resuma com link da fonte.' },
  { key: 'alternativas', prompt: 'Pesquise alternativas a TÓPICO e como se comparam. Resuma com link da fonte.' },
]

const findings = await parallel(
  ANGLES.map(a => () => agent(a.prompt, { label: a.key, phase: 'Search' })),
)

const report = await agent(
  `Sintetize os achados abaixo num relatório curto, com uma seção por ângulo e as fontes citadas inline. ` +
  `Não repita informação entre seções.\n\n${findings.filter(Boolean).map((f, i) => `## ${ANGLES[i].key}\n${f}`).join('\n\n')}`,
  { label: 'synthesize', phase: 'Synthesize' },
)

return { report }
```

- [ ] **Step 4: Criar `camada-6-workflow/README.md`**

```markdown
# Camada 6 — Workflow

Na camada 5 você ainda orquestra à mão: decide o que cada sessão faz,
revisa cada uma. Na camada 6 um agente orquestrador roda o fluxo inteiro —
dispara dezenas de agentes em fases, cada um isolado, e revisa os próprios
agentes antes de te entregar o resultado. Você sai da execução e entra só
na definição do fluxo e na revisão final.

Os três exemplos aqui cobrem os padrões mais comuns:

| Exemplo | Quando usar |
|---|---|
| `example-workflow-review.js` | Revisar um diff/PR: várias dimensões em paralelo, cada achado verificado antes de reportar. |
| `example-workflow-migration.js` | Migrar um padrão em massa: descobrir todos os pontos de uso, transformar cada um isolado, verificar. |
| `example-workflow-research.js` | Pesquisar um tópico: buscas independentes por ângulos diferentes, síntese final com fontes. |

Os arquivos `.js` usam a sintaxe do Workflow tool do Claude Code
(`export const meta`, `agent()`, `pipeline()`, `parallel()`, `phase()`,
`log()` como globals do runtime) — não são scripts Node.js standalone, não
rode com `node arquivo.js` diretamente. Copie o conteúdo pro workflow que
você for criar no Claude Code.

**Como aplicar:**
1. Escolha o exemplo mais próximo do seu caso.
2. Substitua os placeholders (`TODO`) pelo domínio real — dimensões de
   revisão, padrão a migrar, ou ângulos de pesquisa.
3. Rode o workflow e acompanhe o progresso por fase.
4. Leia o resultado final antes de agir sobre ele — o workflow revisa os
   próprios agentes, mas a decisão final ainda é sua.

**Erro comum:** colocar uma barreira (esperar todos os agentes de uma fase
terminarem) quando um pipeline resolveria — isso desperdiça o tempo dos
agentes mais rápidos esperando o mais lento. Só use barreira quando a fase
seguinte genuinamente precisa do resultado de *todos* os itens da fase
anterior ao mesmo tempo (ex: deduplicar achados antes de verificar).

Próxima camada: parar de disparar o workflow você mesmo →
[`camada-7-loop/`](../camada-7-loop/).
```

- [ ] **Step 5: Verificar**

Nota: estes `.js` usam a sintaxe do Workflow tool do Claude Code, que mistura
`export const meta = {...}` (só válido em ESM) com `return {...}` no nível
superior do script (só válido dentro do wrapper de função do CommonJS) — é
uma DSL própria do runtime do Workflow tool, não JavaScript standalone.
`node --check` rejeita esses arquivos legitimamente (não é o "identificador
global não definido" que se esperaria — é erro de sintaxe real por causa da
mistura ESM/CJS), então a verificação aqui é estrutural, não de sintaxe Node.

Run: `for f in camada-6-workflow/*.js; do grep -q "^export const meta" "$f" && grep -q "^return " "$f" && echo "OK $f" || echo "FALTA $f"; done; wc -w camada-6-workflow/README.md`
Expected: 3 linhas `OK camada-6-workflow/example-workflow-*.js`, nenhuma linha `FALTA`, README com ~250-330 palavras (a nota sobre a DSL do Workflow tool, obrigatória pra evitar que alguém rode `node arquivo.js` e tome um erro de sintaxe confuso, soma ao total — mais longo que as camadas 3-5 apesar do formato de comparação).

- [ ] **Step 6: Commit**

```bash
git add camada-6-workflow/
git commit -m "docs: camada 6 - templates de workflow"
```

---

### Task 6: Camada 7 — Loop

**Files:**
- Create: `camada-7-loop/loop-prompt-bugfix.md`
- Create: `camada-7-loop/loop-prompt-code-review.md`
- Create: `camada-7-loop/loop-prompt-monitoramento.md`
- Create: `camada-7-loop/README.md`

**Interfaces:**
- Consumes: nada.
- Produces: pasta `camada-7-loop/` completa — Task 5's README já linka pra cá; Task 7 linka de volta.

- [ ] **Step 1: Criar `camada-7-loop/loop-prompt-bugfix.md`**

```markdown
# Loop — correção autônoma de bugs

## Quando usar
Você tem um backlog de issues pequenas e bem descritas (bug report com
passos de reprodução), e quer que sejam corrigidas sem você acompanhar cada
uma em tempo real.

## Prompt

```
Pegue a issue mais antiga aberta com a label "bug" e sem ninguém atribuído.
Se não houver nenhuma, encerre sem fazer nada.

1. Leia a issue e reproduza o problema localmente.
2. Escreva um teste que falha reproduzindo o bug.
3. Corrija o código até o teste passar.
4. Rode a suíte de testes completa — se algo quebrou, ajuste até tudo
   passar.
5. Abra um PR referenciando a issue, com a descrição do bug e da causa raiz.
6. Marque a issue como "em revisão" (não feche — isso é decisão humana).

Escopo: só issues com a label "bug". Não toque em issues de feature ou
débito técnico. Não faça merge do PR sozinho.
```

## Como aplicar
1. Substitua "label bug" e "PR" pelo fluxo real do seu repo (ex: Linear em
   vez de GitHub Issues).
2. Configure para rodar em intervalo (ex: a cada 30 min) usando o comando
   `/loop` do Claude Code, ou um agendador externo (cron, GitHub Actions)
   que dispara uma sessão nova a cada execução.
3. Rode manualmente uma vez primeiro, revise o PR gerado, só depois deixe
   recorrente.

## Erro comum
Deixar o loop com escopo aberto demais ("corrija o que achar") sem
guard-rail. Sem um filtro explícito (label, prioridade, tamanho), o loop
pode pegar uma issue grande demais pra resolver sozinho e produzir um PR
ruim silenciosamente, madrugada adentro.
```

- [ ] **Step 2: Criar `camada-7-loop/loop-prompt-code-review.md`**

```markdown
# Loop — revisão periódica de PRs abertos

## Quando usar
Seu time abre PRs o dia inteiro e a revisão humana demora a chegar. Você
quer uma primeira passada automática que comenta achados, sem bloquear nem
tocar em código.

## Prompt

```
Liste os PRs abertos há mais de 1 hora que ainda não têm nenhum comentário
seu. Para cada um:

1. Leia o diff completo.
2. Procure bugs de lógica, problemas de segurança e testes faltando —
   ignore estilo e formatação (isso é trabalho de linter, não seu).
3. Se encontrar algo, comente no PR apontando arquivo, linha e o cenário
   concreto que quebra.
4. Se não encontrar nada, não comente — silêncio é um resultado válido.

Escopo: apenas comentar. Nunca aprove, nunca solicite mudanças
formalmente, nunca faça push no PR de outra pessoa.
```

## Como aplicar
1. Ajuste "listar PRs abertos" pro seu provedor (GitHub, GitLab) e critério
   de tempo.
2. Configure o loop pra rodar a cada X minutos com `/loop` ou um agendador
   externo.
3. Comece rodando manualmente contra PRs antigos já revisados por humano,
   pra calibrar se os comentários gerados têm o nível de sinal que você
   quer antes de deixar recorrente.

## Erro comum
Deixar o loop comentar em todo PR, mesmo sem achado — isso vira ruído que
o time aprende a ignorar rápido. O prompt acima já lida com isso ("silêncio
é um resultado válido"); não remova essa instrução achando que "mais
feedback é sempre melhor".
```

- [ ] **Step 3: Criar `camada-7-loop/loop-prompt-monitoramento.md`**

```markdown
# Loop — monitoramento e resposta a anomalias

## Quando usar
Você tem uma fonte de sinal (logs, métricas, alertas) que precisa de olhos
frequentes, mas checar manualmente é repetitivo e a maioria das checagens
não acha nada.

## Prompt

```
Consulte os logs de erro das últimas 15 minutos.

1. Se a taxa de erro estiver dentro do normal (< X por minuto — ajuste ao
   seu baseline), encerre sem fazer nada.
2. Se estiver acima do normal, identifique o erro mais frequente e a
   causa provável olhando o stack trace e o código relacionado.
3. Se for um problema já conhecido (existe uma issue aberta com stack
   trace parecido), adicione um comentário com a nova ocorrência.
4. Se for novo, abra uma issue com o resumo, o stack trace e o código
   suspeito. Não corrija — só sinalize.
5. Se a taxa de erro estiver crítica (> Y por minuto), além da issue,
   envie uma notificação pro canal de alertas.

Escopo: diagnosticar e sinalizar. Nunca faça deploy, rollback ou qualquer
mudança em produção sozinho.
```

## Como aplicar
1. Substitua a fonte de logs/métricas e os limiares X/Y pelos reais do seu
   sistema.
2. Configure o canal de notificação (Slack, e-mail) que o loop deve usar
   no passo 5.
3. Rode com intervalo curto (5-15 min) via `/loop` ou um agendador externo
   — esse é o cenário onde frequência alta importa mais que nos outros
   dois exemplos.

## Erro comum
Dar ao loop permissão de ação corretiva direta (rollback, restart de
serviço) sem supervisão. Para monitoramento, o valor já está em detectar e
sinalizar rápido — ações corretivas automáticas em produção pedem um nível
de confiança e guard-rails que este exemplo não cobre.
```

- [ ] **Step 4: Criar `camada-7-loop/README.md`**

```markdown
# Camada 7 — Loop

Na camada 6 você ainda dispara o workflow. Na camada 7 você para de
promptar — o loop prompta o Claude por você, numa recorrência, sem
supervisão em tempo real. É o topo da progressão do carrossel: "issue
detectada, corrigida, testada, PR mesclado, enquanto você dorme."

Os três exemplos aqui cobrem níveis crescentes de autonomia:

| Exemplo | O que faz | Nível de autonomia |
|---|---|---|
| `loop-prompt-code-review.md` | Comenta em PRs abertos | Só lê e comenta — nunca muda código |
| `loop-prompt-bugfix.md` | Corrige bugs e abre PR | Muda código, mas não faz merge sozinho |
| `loop-prompt-monitoramento.md` | Observa e sinaliza anomalias | Diagnostica e alerta, nunca age em produção |

**Como aplicar:**
1. Comece pelo `loop-prompt-code-review.md` se nunca rodou um loop
   autônomo — é o de menor risco (só comenta, não muda nada).
2. Depois de confiar no comportamento, evolua pros outros dois.
3. Sempre rode manualmente uma vez antes de deixar recorrente.
4. Configure a recorrência com o comando `/loop` do Claude Code, ou um
   agendador externo (cron, GitHub Actions) disparando uma sessão nova a
   cada execução.

**Erro comum:** pular direto pro cenário de maior autonomia sem antes ter
visto o loop rodar algumas vezes com escopo restrito. Autonomia se ganha
observando o comportamento real, não confiando no prompt na primeira
tentativa.

Fim da progressão das camadas 3 a 7 — de volta ao índice: [`README.md`](../README.md).
```

- [ ] **Step 5: Verificar**

Run: `grep -c "^## " camada-7-loop/loop-prompt-*.md && wc -w camada-7-loop/README.md`
Expected: cada `loop-prompt-*.md` tem pelo menos 3 seções `##` (Quando usar / Prompt / Como aplicar / Erro comum), README com ~150-250 palavras.

- [ ] **Step 6: Commit**

```bash
git add camada-7-loop/
git commit -m "docs: camada 7 - templates de loop"
```

---

### Task 7: README raiz

**Files:**
- Create: `README.md`

**Interfaces:**
- Consumes: os 5 caminhos de pasta criados nas Tasks 2-6 (`camada-3-claude-md/`, `camada-4-subagente/`, `camada-5-times-de-agentes/`, `camada-6-workflow/`, `camada-7-loop/`).
- Produces: ponto de entrada do repo — nenhuma task depende dele.

- [ ] **Step 1: Criar `README.md`**

```markdown
# As 7 camadas do Claude Code — kit de templates

> 90% de quem usa o Claude Code nunca sai das duas primeiras camadas:
> colar código num chat, ou deixar o Claude editar arquivos sem memória
> entre sessões. Este repo é o material das camadas 3 a 7 — cada uma com
> um template pra copiar e aplicar direto no seu projeto.

As camadas 1 e 2 não têm o que templatizar (chat sem configuração e setup
padrão). A progressão real começa aqui:

- [**Camada 3 — CLAUDE.md**](camada-3-claude-md/) — memória entre sessões.
- [**Camada 4 — Subagente**](camada-4-subagente/) — delega pesquisa pra um
  agente isolado.
- [**Camada 5 — Times de agentes**](camada-5-times-de-agentes/) — várias
  sessões em paralelo, orquestradas por você.
- [**Camada 6 — Workflow**](camada-6-workflow/) — um agente orquestrador
  roda o fluxo inteiro por você.
- [**Camada 7 — Loop**](camada-7-loop/) — o loop prompta o Claude, sem
  supervisão em tempo real.

Cada pasta tem um README explicando o que muda naquela camada, como
aplicar o template no seu projeto, e o erro mais comum de quem tenta.

## Como usar este repo

Não precisa clonar tudo de uma vez. Entre na camada onde você está hoje,
copie o(s) arquivo(s), adapte os placeholders (`TODO`) pro seu projeto, e
suba uma camada quando fizer sentido.

---

Feito por @danielnascimento.dev — mais conteúdo sobre Claude Code e
engenharia agêntica em [TODO: cole o link aqui antes de publicar].
```

- [ ] **Step 2: Verificar**

Run: `grep -oE '\]\([a-z0-9./-]+/\)' README.md | sed 's/](//;s/)//' | while read -r d; do [ -d "$d" ] && echo "OK $d" || echo "FALTA $d"; done`
Expected: 5 linhas `OK camada-N-.../`, nenhuma linha `FALTA`.

- [ ] **Step 3: Commit**

```bash
git add README.md
git commit -m "docs: README raiz com índice das camadas e CTA"
```

---

### Task 8: Verificação final

**Files:**
- Nenhum arquivo novo — só validação da árvore completa.

**Interfaces:**
- Consumes: todos os arquivos criados nas Tasks 1-7.
- Produces: nada — task terminal.

- [ ] **Step 1: Conferir estrutura contra a spec**

Run: `find . -type f -not -path './.git/*' | sort`
Expected: exatamente estes 20 arquivos (caminhos relativos à raiz do repo):
```
./LICENSE
./.gitignore
./README.md
./camada-3-claude-md/CLAUDE.md.example
./camada-3-claude-md/README.md
./camada-4-subagente/example-agent.md
./camada-4-subagente/README.md
./camada-5-times-de-agentes/setup-worktrees.sh
./camada-5-times-de-agentes/checklist-revisao.md
./camada-5-times-de-agentes/README.md
./camada-6-workflow/example-workflow-review.js
./camada-6-workflow/example-workflow-migration.js
./camada-6-workflow/example-workflow-research.js
./camada-6-workflow/README.md
./camada-7-loop/loop-prompt-bugfix.md
./camada-7-loop/loop-prompt-code-review.md
./camada-7-loop/loop-prompt-monitoramento.md
./camada-7-loop/README.md
./docs/superpowers/specs/2026-07-19-camadas-templates-kit-design.md
./docs/superpowers/plans/2026-07-19-camadas-templates-kit.md
```

- [ ] **Step 2: Checar que nenhum "TBD" ficou pra trás (placeholders devem ser `TODO`, nunca `TBD`)**

Run: `grep -rn "TBD" --include="*.md" --include="*.js" --include="*.sh" --include="*.example" . | grep -v 'docs/superpowers/'`
Expected: nenhum resultado (grep sai com código 1). Nota: o filtro usa `docs/superpowers/` sem `^./` porque o prefixo de path que `grep -r` imprime varia entre implementações (GNU vs BSD/macOS) — o objetivo é só excluir os próprios arquivos de spec/plano, que citam "TBD" como exemplo de red flag a evitar, não um placeholder real deixado pra trás.

- [ ] **Step 3: Checar que todos os links internos entre READMEs resolvem**

Run: `grep -rhoE '\]\(\.\./[a-z0-9./-]+/\)' camada-*/README.md | sed 's/](\.\.\///;s/)//' | sort -u | while read -r d; do [ -d "$d" ] && echo "OK $d" || echo "FALTA $d"; done`
Expected: só linhas `OK` (um caminho `camada-N.../` por vez, resolvido relativo à raiz do repo), nenhuma `FALTA`.

- [ ] **Step 4: Rodar sintaxe do script bash e checagem estrutural dos exemplos de workflow, de ponta a ponta**

Nota: os `.js` de `camada-6-workflow/` são DSL do Workflow tool (mistura
`export const meta` com `return` no nível superior — ver a nota da Task 5),
não JavaScript standalone. `node --check` rejeita esses arquivos
legitimamente; a checagem aqui usa o mesmo grep estrutural da Task 5.

Run: `bash -n camada-5-times-de-agentes/setup-worktrees.sh && for f in camada-6-workflow/*.js; do grep -q "^export const meta" "$f" && grep -q "^return " "$f" || { echo "FALHOU: $f"; exit 1; }; done && echo "todos os scripts ok"`
Expected: última linha impressa é `todos os scripts ok`.

- [ ] **Step 5: Commit final (se algum ajuste foi feito durante a verificação)**

```bash
git status --short
```
Se houver mudanças pendentes:
```bash
git add -A
git commit -m "fix: ajustes da verificação final do kit de templates"
```
Se não houver (`git status --short` vazio), não commitar nada — a task já está completa nos commits anteriores.

---
