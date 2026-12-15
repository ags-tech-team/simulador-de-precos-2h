import { useEffect, useMemo, useState } from 'react'
import { norm, num } from './calc.js'
import { Janela } from './ui.jsx'

const AXCAT = { I: 'z-cesta', XV: 'z-hort', XII: 'z-dmed', XIII: 'z-aces', VII: 'r60-alim', VIII: 'r60-hig', IX: 'r60-ins', IV: 'r60-dmed', V: 'r60-aces', VI: 'r60-med' }
const ORDEM = ['I', 'XV', 'VII', 'VIII', 'IX', 'VI', 'IV', 'XII', 'V', 'XIII']
const axN = t => norm(t).replace(/oes\b/g, 'ao').replace(/aes\b/g, 'ao')

let cache = null
async function carregar() {
  if (cache) return cache
  const res = await fetch('anexos-lc214.json')
  if (!res.ok) throw new Error('anexos')
  cache = (await res.json()).map(o => ({ ...o, k: axN(o.d + ' ' + o.n + ' ' + o.g + ' anexo ' + o.x) }))
  return cache
}

function pesquisar(AX, q) {
  const ws = axN(q).split(/\s+/).map(w => (w.length > 4 ? w.replace(/s$/, '').slice(0, -1) : w.replace(/s$/, '')))
  const qd = q.replace(/\D/g, '')
  const ncm = o => qd.length >= 4 && o.n.split(/\s+/).some(c => { const cd = c.replace(/\D/g, ''); return cd && (qd.startsWith(cd) || cd.startsWith(qd)) })
  return AX.filter(o => ws.every(w => o.k.includes(w)) || ncm(o))
    .sort((a, b) => (b.n.includes(q) ? 3 : 0) - (a.n.includes(q) ? 3 : 0) || ORDEM.indexOf(a.x) - ORDEM.indexOf(b.x))
    .slice(0, 80)
}

export default function JanelaAnexos({ onEscolher, onClose }) {
  const [lista, setLista] = useState(cache)
  const [erro, setErro] = useState(false)
  const [busca, setBusca] = useState('')
  const [q, setQ] = useState('')
  useEffect(() => {
    let vivo = true
    carregar().then(l => vivo && setLista(l), () => vivo && setErro(true))
    return () => { vivo = false }
  }, [])
  useEffect(() => { const t = setTimeout(() => setQ(norm(busca).trim()), 150); return () => clearTimeout(t) }, [busca])
  const L = useMemo(() => (lista && q.length >= 2 ? pesquisar(lista, q) : []), [lista, q])

  const info = erro ? 'Não foi possível carregar os anexos.'
    : !lista ? 'Carregando anexos…'
    : q.length < 2 ? lista.length + ' itens dos Anexos I, IV, V, VI, VII, VIII, IX, XII, XIII e XV. Digite ao menos 2 caracteres.'
    : L.length ? L.length + ' item(ns) encontrado(s).'
    : 'Nenhum item encontrado: o produto segue a alíquota cheia, salvo outra regra da lei.'

  return (
    <Janela titulo="Anexos da LC 214/2025 – CBS e IBS" onClose={onClose}>
      <p className="hint">Pesquise pelo nome do produto ou pelo NCM para validar se o item tem alíquota zero ou redução de 60%.</p>
      <input id="exBusca" type="search" aria-label="Pesquisar nos anexos" placeholder="Ex.: leite, 2202.99, sabão, café, fralda" autoComplete="off" autoFocus value={busca} onChange={e => setBusca(e.target.value)} />
      <p className="hint" role="status">{info}</p>
      {L.length > 0 && (
        <div className="pres">
          {L.map((o, i) => (
            <button type="button" key={i} onClick={() => onEscolher({
              exItem: { x: o.x, i: o.i, d: o.d, n: o.n, r: o.r }, exCat: AXCAT[o.x] || 'outro', exRed: num.format(o.r),
            })}>
              <b>{o.d.length > 180 ? o.d.slice(0, 180) + '…' : o.d}</b><span className="v">{o.r === 100 ? 'Alíq. zero' : '−' + o.r + '%'}</span>
              <small>Anexo {o.x}, item {o.i} · {o.g} ({o.a}){o.n ? ' · NCM ' + o.n.slice(0, 120) : ''}</small>
            </button>
          ))}
        </div>
      )}
      <div className="acts"><button type="button" onClick={onClose}>Fechar</button></div>
    </Janela>
  )
}
