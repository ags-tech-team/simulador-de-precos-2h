import { createRoot } from 'react-dom/client'
import '@fontsource-variable/instrument-sans/wght.css'
import '@fontsource/sofia-sans-condensed/800.css'
import './styles.css'
import App from './App.jsx'
import { lerRascunho, lerSims, pedirPersistencia } from './storage.js'
import { nativo } from './native.js'

Promise.all([lerRascunho(), lerSims()]).then(([rascunho, sims]) =>
  createRoot(document.getElementById('root')).render(<App rascunho={rascunho} simsIniciais={sims} />))

pedirPersistencia()
// Deixa o site funcionando sem internet (no app os arquivos já vão dentro do APK).
if (!nativo && import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))
}
