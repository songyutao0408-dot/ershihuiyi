import { copyFile, readFile } from 'node:fs/promises'
const track = await readFile('assets/audio/bgm.mp3', 'base64')
const html = await readFile('offline/index.html', 'utf8')
if (!html.includes('data:audio/mpeg;base64,' + track)) throw new Error('离线版缺少完整的背景音乐')
await copyFile('offline/index.html', 'dist/laojia-yuanzi.html')
await copyFile('docs/plan.svg', 'dist/plan.svg')
