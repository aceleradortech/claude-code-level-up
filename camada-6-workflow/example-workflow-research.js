export const meta = {
  name: 'research-topic',
  description: 'Busca um tópico por múltiplos ângulos em paralelo e sintetiza um relatório com fontes',
  phases: [
    { title: 'Search', detail: 'buscas independentes, cada uma por um ângulo diferente' },
    { title: 'Synthesize', detail: 'consolidar achados com fontes citadas' },
  ],
}

// TODO: troque os ângulos abaixo pelos relevantes pro seu tópico
const ANGLES = [
  { key: 'docs-oficiais', prompt: 'Pesquise TÓPICO na documentação oficial. Resuma o que encontrou com link da fonte.' },
  { key: 'issues-conhecidos', prompt: 'Pesquise problemas e limitações conhecidas de TÓPICO. Resuma com link da fonte.' },
  { key: 'alternativas', prompt: 'Pesquise alternativas a TÓPICO e como se comparam. Resuma com link da fonte.' },
]

const findings = await parallel(
  ANGLES.map(a => () => agent(a.prompt, { label: a.key, phase: 'Search' }).then(result => ({ angle: a, result }))),
)

const sections = findings.filter(Boolean).filter(f => f.result).map(f => `## ${f.angle.key}\n${f.result}`)

const report = await agent(
  `Sintetize os achados abaixo num relatório curto, com uma seção por ângulo e as fontes citadas inline. ` +
  `Não repita informação entre seções.\n\n${sections.join('\n\n')}`,
  { label: 'synthesize', phase: 'Synthesize' },
)

return { report }
