import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'

// Preserve the production tag verbatim in dist. Local servers exercise the
// very same dataLayer queue without loading Google or sending test traffic.
function offline(html:string) {
  return html.replace(/<script async src="https:\/\/www\.googletagmanager\.com\/gtag\/js[^"]+"><\/script>/, '')
}
export default defineConfig({
  appType: 'mpa',
  build: { rollupOptions: { input: ['index.html','es/index.html'] } },
  plugins: [{
    name: 'local-only-no-analytics',
    apply: 'serve',
    transformIndexHtml: offline,
    configurePreviewServer(server) {
      server.middlewares.use((req,res,next)=>{
        const path = req.url?.split('?')[0] ?? ''
        if (!/^\/(es\/)?(index\.html)?$/.test(path)) return next()
        res.setHeader('Content-Type','text/html; charset=utf-8')
        res.end(offline(readFileSync(path.startsWith('/es/') ? 'dist/es/index.html':'dist/index.html','utf8')))
      })
    }
  }]
})
