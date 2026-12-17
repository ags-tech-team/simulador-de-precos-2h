// Guarda a calculadora a cada mudança. Ao fechar e abrir, volta tudo como estava, mesmo sem salvar.
const CHAVE = 'simuladorPrecos.rascunho.v2'

export async function ligarRascunho() {
  const app = window.simulador
  if (!app) return
  await app.pronto
  let ultimo = JSON.stringify(app.ler())
  try {
    const r = JSON.parse(localStorage.getItem(CHAVE) || 'null')
    if (r?.valores) { app.aplicar(r); ultimo = JSON.stringify(app.ler()) }
  } catch (e) { console.warn('Rascunho ignorado', e) }

  let t
  const gravar = () => {
    clearTimeout(t)
    const agora = JSON.stringify(app.ler())
    if (agora === ultimo) return
    try { localStorage.setItem(CHAVE, agora); ultimo = agora } catch { /* armazenamento cheio: tenta na próxima mudança */ }
  }
  const agendar = () => { clearTimeout(t); t = setTimeout(gravar, 300) }
  for (const ev of ['input', 'change', 'click', 'submit']) document.addEventListener(ev, agendar)
  window.addEventListener('pagehide', gravar)
  document.addEventListener('visibilitychange', () => document.hidden && gravar())
}
