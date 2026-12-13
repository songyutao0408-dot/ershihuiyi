import { writeFile } from 'node:fs/promises'
import { plan } from '../src/ui/plan.js'
await writeFile(new URL('../docs/plan.svg', import.meta.url), plan())
