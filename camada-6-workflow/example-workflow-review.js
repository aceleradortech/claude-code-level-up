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
