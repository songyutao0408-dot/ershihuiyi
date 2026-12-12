import { copyFile } from 'node:fs/promises'
await copyFile('offline/index.html', 'dist/laojia-yuanzi.html')
await copyFile('docs/plan.svg', 'dist/plan.svg')
