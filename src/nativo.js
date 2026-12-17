import { Capacitor } from '@capacitor/core'

export const nativo = Capacitor.isNativePlatform()

// A versão anterior do APK guardava as simulações em outro lugar (Preferences). Traz para o atual, uma vez só.
export async function trazerDadosAntigos() {
  const LS = 'simuladorPrecos.v1', FEITO = 'simuladorPrecos.migrado'
  if (!nativo || localStorage.getItem(FEITO)) return
  const { Preferences } = await import('@capacitor/preferences')
  const { value } = await Preferences.get({ key: LS })
  if (value) localStorage.setItem(LS, JSON.stringify({ ...JSON.parse(value), ...JSON.parse(localStorage.getItem(LS) || '{}') }))
  localStorage.setItem(FEITO, '1')
}

const base64 = blob => new Promise((ok, erro) => {
  const r = new FileReader()
  r.onload = () => ok(String(r.result).split(',')[1])
  r.onerror = () => erro(r.error)
  r.readAsDataURL(blob)
})

async function compartilhar(href, nome) {
  const blob = await (await fetch(href)).blob()
  const ext = { 'text/html': '.html', 'application/pdf': '.pdf', 'text/csv': '.csv' }[blob.type.split(';')[0]] || ''
  const path = (nome || decodeURIComponent(href.startsWith('blob:') ? 'documento' + ext : href.split('/').pop())).replace(/[\\/:*?"<>|]+/g, '-')
  const [{ Filesystem, Directory }, { Share }] = await Promise.all([import('@capacitor/filesystem'), import('@capacitor/share')])
  const { uri } = await Filesystem.writeFile({ path, data: await base64(blob), directory: Directory.Cache })
  await Share.share({ title: path, files: [uri] })
}

// O app Android não baixa arquivos nem abre janelas como o navegador. Aqui, baixar, abrir e imprimir
// passam a abrir o menu "Compartilhar", de onde dá para salvar, enviar ou abrir em outro app.
export function adaptarArquivos() {
  if (!nativo) return
  const local = a => a.href && (a.href.startsWith('blob:') || (a.href.startsWith(location.origin) && (a.hasAttribute('download') || a.target === '_blank')))
  const enviar = a => compartilhar(a.href, a.download).catch(e => {
    if (!/cancel/i.test(e?.message || '')) window.avisa?.('Não foi possível abrir o arquivo neste aparelho.')
  })
  const original = HTMLAnchorElement.prototype.click
  HTMLAnchorElement.prototype.click = function () { local(this) ? enviar(this) : original.call(this) }
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a')
    if (a && local(a)) { e.preventDefault(); enviar(a) }
  })
  const abrir = window.open
  window.open = (url, ...r) => (url ? abrir.call(window, url, ...r) : null)
}

// Botão "voltar" do Android: fecha a janela aberta, depois volta para a calculadora, depois minimiza.
export async function aoVoltar() {
  if (!nativo) return
  const { App } = await import('@capacitor/app')
  App.addListener('backButton', () => {
    const janela = [...document.querySelectorAll('.ov:not([hidden])')].filter(x => x.offsetParent || x.getClientRects().length).pop()
    if (janela) janela.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    else if (!document.body.classList.contains('v-calc') || document.body.classList.contains('big')) document.querySelector('#side [data-v=calc]')?.click()
    else App.minimizeApp()
  })
}
