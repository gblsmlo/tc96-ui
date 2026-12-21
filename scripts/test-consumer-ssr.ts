import { join } from 'node:path'
import { build } from 'esbuild'
import { createConsumer, run, saveReport } from './consumer'

// Server rendering in the example consumer of patterns imported from the
// packed @tc96/ui/web.
const consumer = await createConsumer('consumer-ssr')
const outfile = join(consumer.root, 'dist/ssr.cjs')
await build({
  entryPoints: [join(consumer.root, 'src/ssr.tsx')],
  absWorkingDir: consumer.root,
  tsconfig: join(consumer.root, 'tsconfig.json'),
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile,
  logLevel: 'error',
})
const html = run(['node', outfile], consumer.root, true)
for (const expected of ['Arquivar', 'Rendered on server'])
  if (!html.includes(expected))
    throw new Error(`Server markup is missing "${expected}"`)
await saveReport('consumer-ssr', {
  passed: true,
  patterns: ['ActionBar', 'TextProperty'],
  entry: '@tc96/ui/web',
})
console.log('SSR rendered patterns from @tc96/ui/web.')
