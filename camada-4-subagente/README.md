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
