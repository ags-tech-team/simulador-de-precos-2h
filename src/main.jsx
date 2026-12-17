import { createRoot } from 'react-dom/client'
import '@fontsource-variable/instrument-sans/wght.css'
import '@fontsource/sofia-sans-condensed/700.css'
import '@fontsource/sofia-sans-condensed/800.css'
import './app/estilos.css'
import './celular.css'
import App from './App.jsx'
import { adaptarArquivos, nativo, trazerDadosAntigos } from './nativo.js'

window.APP_LOCAL = true // dados só neste aparelho, sem login e sem servidor

adaptarArquivos()
trazerDadosAntigos()
  .catch(e => console.warn('Dados antigos não trazidos', e))
  .then(() => createRoot(document.getElementById('root')).render(<App />))

navigator.storage?.persist?.().catch(() => {})
// Deixa o site funcionando sem internet (no APK os arquivos já vão dentro do app).
if (!nativo && import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))
}
