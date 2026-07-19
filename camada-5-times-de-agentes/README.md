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
