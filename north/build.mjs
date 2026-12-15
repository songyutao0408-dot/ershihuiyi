import { build } from 'esbuild'
import { readFileSync as read, writeFileSync as write, copyFileSync as copy } from 'node:fs'
import { execFileSync } from 'node:child_process'
process.chdir(new URL('.', import.meta.url).pathname)
await build({
  entryPoints: ['viewer.js'],
  bundle: true,
  format: 'iife',
  minify: true,
  outfile: 'web/bundle.js',
  target: 'es2021',
})
copy('comparison/A.jpg', 'web/old.jpg')
execFileSync('convert', ['renders/02-sun.png', '-quality', '96', 'web/cycles.jpg'])
copy('page.html', 'web/index.html')
if (process.argv.includes('--offline')) {
  const embed = Object.fromEntries(
    ['old.jpg', 'cycles.jpg', 'flow.glb', 'detail.glb'].map((name) => [
      name,
      'data:' +
        (name.endsWith('jpg') ? 'image/jpeg' : 'model/gltf-binary') +
        ';base64,' +
        read('web/' + name).toString('base64'),
    ]),
  )
  write(
    'north-offline.html',
    read('page.html', 'utf8').replace(
      '<script type="module" src="bundle.js"></script>',
      () =>
        '<script>window.EMBED=' +
        JSON.stringify(embed) +
        ';<\/script><script>' +
        read('web/bundle.js', 'utf8').replaceAll('</script', '<\\/script') +
        '<\/script>',
    ),
  )
}
