export const meta = {
  name: 'migrate-pattern',
  description: 'Descobre todos os pontos que usam um padrão antigo e migra cada um isoladamente',
  phases: [
    { title: 'Discover', detail: 'localizar todos os pontos de uso' },
    { title: 'Migrate', detail: 'transformar cada um em worktree isolado' },
    { title: 'Verify', detail: 'checar que a migração não quebrou nada' },
  ],
}

// TODO: descreva o padrão antigo e o novo pro seu caso real
// (ex: "chamadas a fetch() direto" -> "usar o client apiClient.get()")
const sites = await agent(
  'Liste todos os arquivos que usam o padrão antigo X. Para cada um, devolva o caminho e uma frase sobre o uso.',
  {
    label: 'discover',
    phase: 'Discover',
    schema: {
      type: 'object',
      properties: {
        sites: {
          type: 'array',
          items: {
            type: 'object',
            properties: { file: { type: 'string' }, usage: { type: 'string' } },
            required: ['file', 'usage'],
          },
        },
      },
      required: ['sites'],
    },
  },
)

log(`${sites.sites.length} arquivos encontrados para migrar`)

const migrated = await pipeline(
  sites.sites,
  site => agent(
    `Migre ${site.file} do padrão antigo X para o padrão novo Y. Contexto de uso: ${site.usage}. ` +
    `Rode os testes do arquivo depois de migrar e reporte se passaram.`,
    { label: `migrate:${site.file}`, phase: 'Migrate', isolation: 'worktree' },
  ),
  (result, site) => agent(
    `Confirme que ${site.file} não tem mais nenhuma ocorrência do padrão antigo X e que os testes relacionados passam.`,
    { label: `verify:${site.file}`, phase: 'Verify' },
  ).then(verification => ({ file: site.file, migration: result, verification })),
)

return { migrated: migrated.filter(Boolean) }
