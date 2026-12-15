// A "sessão" de cada aparelho. Tudo fica guardado no próprio celular/navegador:
// nada vai para o servidor, por isso um aparelho nunca enxerga os dados do outro.
// No app instalado (Android/iOS) usa o armazenamento nativo; no navegador, o localStorage.
import { Capacitor } from '@capacitor/core'

const SIMS = 'simuladorPrecos.v1' // mesma chave do app antigo
const DRAFT = 'simuladorPrecos.rascunho.v1'
const nativo = Capacitor.isNativePlatform()

async function get(k) {
  try {
    let s
    if (nativo) {
      const { Preferences } = await import('@capacitor/preferences')
      s = (await Preferences.get({ key: k })).value
    } else s = localStorage.getItem(k)
    const o = s ? JSON.parse(s) : null
    return o && typeof o === 'object' && !Array.isArray(o) ? o : null
  } catch {
    return null
  }
}

async function set(k, v) {
  const s = JSON.stringify(v)
  if (nativo) {
    const { Preferences } = await import('@capacitor/preferences')
    await Preferences.set({ key: k, value: s })
  } else localStorage.setItem(k, s)
}

export const lerSims = async () => (await get(SIMS)) || {}
export const gravarSims = o => set(SIMS, o)
export const lerRascunho = () => get(DRAFT)
export const gravarRascunho = o => set(DRAFT, o)

// Pede ao navegador para não apagar os dados quando faltar espaço.
export const pedirPersistencia = () => {
  if (!nativo) navigator.storage?.persist?.().catch(() => {})
}
