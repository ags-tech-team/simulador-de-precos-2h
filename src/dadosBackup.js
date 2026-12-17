// Backup de tudo que este aparelho guarda: simulações, empresas, produtos, pedidos e arquivos enviados.
const P = 'simuladorPrecos.'
const SIMS = P + 'v1', PERFIL = P + 'perfil'
const SO_DAQUI = /^simuladorPrecos\.(rascunho|migrado|tela)/
const objeto = o => !!o && typeof o === 'object' && !Array.isArray(o)
const ler = k => { try { const o = JSON.parse(localStorage.getItem(k) || '{}'); return objeto(o) ? o : {} } catch { return {} } }

const paraTexto = blob => new Promise((ok, erro) => {
  const r = new FileReader()
  r.onload = () => ok(r.result)
  r.onerror = () => erro(r.error)
  r.readAsDataURL(blob)
})

export async function baixarBackup() {
  const outros = {}
  for (const k of Object.keys(localStorage)) {
    if (k.startsWith(P) && k !== SIMS && k !== PERFIL && !SO_DAQUI.test(k)) outros[k] = localStorage.getItem(k)
  }
  const arquivos = []
  for (const { blob, ...a } of await window.__pfIDB.all()) arquivos.push({ ...a, conteudo: blob ? await paraTexto(blob) : null })
  const texto = JSON.stringify({ app: 'simulador-precos', versao: 2, exportado: new Date().toISOString(), simulacoes: ler(SIMS), perfil: ler(PERFIL), outros, arquivos })
  const url = URL.createObjectURL(new Blob([texto], { type: 'application/json' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `simulador-backup-${new Date().toLocaleDateString('sv')}.json`
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}

// Aceita o backup novo e também o do app antigo (só simulações).
export function validarBackup(j) {
  if (!objeto(j)) throw new Error('inválido')
  const simulacoes = Object.fromEntries(Object.entries(j.simulacoes || (j.app ? {} : j)).filter(([, d]) => d && d.produto && d.data))
  const perfil = objeto(j.perfil) ? j.perfil : {}
  const outros = Object.fromEntries(Object.entries(j.outros || {}).filter(([k, v]) => k.startsWith(P) && typeof v === 'string' && !SO_DAQUI.test(k)))
  const arquivos = Array.isArray(j.arquivos) ? j.arquivos.filter(a => a && a.id) : []
  if (!j.app && !Object.keys(simulacoes).length) throw new Error('inválido')
  return { simulacoes, perfil, outros, arquivos }
}

const juntarLista = (aqui, la) => {
  if (!la.every(x => x?.id)) return la
  const ids = new Set(la.map(x => x.id))
  return [...aqui.filter(x => !ids.has(x?.id)), ...la]
}

export async function restaurarBackup({ simulacoes, perfil, outros, arquivos }) {
  const p = ler(PERFIL)
  for (const [k, v] of Object.entries(perfil)) {
    if (k.startsWith('col:')) p[k] = { ...p[k], ...v }
    else if (Array.isArray(v?.lista) && Array.isArray(p[k]?.lista)) p[k] = { ...p[k], ...v, lista: juntarLista(p[k].lista, v.lista) }
    else p[k] = v
  }
  const novos = { ...outros, [SIMS]: JSON.stringify({ ...ler(SIMS), ...simulacoes }), [PERFIL]: JSON.stringify(p) }
  const antes = Object.fromEntries(Object.keys(novos).map(k => [k, localStorage.getItem(k)]))
  try {
    for (const [k, v] of Object.entries(novos)) localStorage.setItem(k, v)
    for (const { conteudo, ...a } of arquivos) {
      if (conteudo && !conteudo.startsWith('data:')) continue
      await window.__pfIDB.put({ ...a, blob: conteudo ? await (await fetch(conteudo)).blob() : null })
    }
  } catch (e) {
    // não coube: deixa como estava
    for (const [k, v] of Object.entries(antes)) v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v)
    throw e
  }
}
