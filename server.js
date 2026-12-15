// Servidor do site: só entrega os arquivos de dist/. Nenhum dado dos usuários passa por aqui.
import express from 'express'
import compression from 'compression'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const dist = fileURLToPath(new URL('./dist', import.meta.url))
const app = express()
app.disable('x-powered-by')
app.use(compression())
app.get('/health', (req, res) => res.type('text').send('ok'))
// Arquivos de assets/ têm hash no nome e podem ficar em cache; o resto é sempre revalidado.
app.use('/assets', express.static(join(dist, 'assets'), { immutable: true, maxAge: '1y', fallthrough: false }))
app.use(express.static(dist, { cacheControl: false, setHeaders: res => res.setHeader('Cache-Control', 'no-cache') }))

const port = process.env.PORT || 3000
const server = app.listen(port, '0.0.0.0', () => console.log(`Simulador de preços na porta ${port}`))
process.on('SIGTERM', () => server.close(() => process.exit(0)))
