# Camada 6 — Workflow

Na camada 5 você ainda orquestra à mão: decide o que cada sessão faz,
revisa cada uma. Na camada 6 um agente orquestrador roda o fluxo inteiro —
dispara vários agentes em fases, cada um isolado, e revisa os próprios
agentes antes de te entregar o resultado. Você sai da execução e entra só
na definição do fluxo e na revisão final.

Os três exemplos aqui cobrem os padrões mais comuns:

| Exemplo | Quando usar |
|---|---|
| `example-workflow-review.js` | Revisar um diff/PR: várias dimensões em paralelo, cada achado verificado antes de reportar. |
| `example-workflow-migration.js` | Migrar um padrão em massa: descobrir todos os pontos de uso, transformar cada um isolado, verificar. |
| `example-workflow-research.js` | Pesquisar um tópico: buscas independentes por ângulos diferentes, síntese final com fontes. |

Os arquivos `.js` usam a sintaxe do Workflow tool do Claude Code
(`export const meta`, `agent()`, `pipeline()`, `parallel()`, `log()` como
globals do runtime, e `phase` como opção de agrupamento) — não são scripts
Node.js standalone, não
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
