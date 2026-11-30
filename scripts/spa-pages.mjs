// After `vite build`: write a copy of index.html for every app route (e.g. dist/home.html,
// dist/learn/listening/l1-1.html). GitHub Pages serves /home from home.html with HTTP 200,
// so deep links and link previews work without going through the 404 page.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { dirname } from 'node:path'

const html = readFileSync('dist/index.html', 'utf8')
const outline = JSON.parse(readFileSync('src/content/outline.json', 'utf8'))

const routes = ['home', 'courses', 'profile', 'admin', 'login', 'signup', 'forgot', 'pending', 'reset-password']
for (const c of outline) {
  routes.push(`courses/${c.id}`)
  for (const u of c.units) for (const l of u.lessons) routes.push(`learn/${c.id}/${l.id}`)
}

for (const r of routes) {
  const file = `dist/${r}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}
// Routes that are also folders (e.g. /courses next to /courses/listening) get an index.html
// too, in case the host redirects /courses to /courses/.
for (const r of routes) {
  if (routes.some((x) => x.startsWith(`${r}/`))) writeFileSync(`dist/${r}/index.html`, html)
}
// Anything else (old links, typos) still reaches the app through the 404 page.
copyFileSync('dist/index.html', 'dist/404.html')
console.log(`wrote ${routes.length} route pages`)
