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
