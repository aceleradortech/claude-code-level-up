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
