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
