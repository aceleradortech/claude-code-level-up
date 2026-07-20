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
