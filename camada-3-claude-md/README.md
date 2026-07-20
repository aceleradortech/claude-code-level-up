# Camada 3 — CLAUDE.md

Na camada 2 o Claude Code já edita seus arquivos direto, mas cada sessão
começa do zero: você reexplica o stack, as convenções, os comandos, toda
vez. O `CLAUDE.md` resolve isso. É um arquivo de memória lido
automaticamente no início de cada sessão — você explica uma vez, e toda
sessão nova já começa sabendo o essencial.

A maioria nunca chega até aqui — segundo o carrossel que trouxe você até
aqui, 90% para na camada 2, sem nunca criar um CLAUDE.md.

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
