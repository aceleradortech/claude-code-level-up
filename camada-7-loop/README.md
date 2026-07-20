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
