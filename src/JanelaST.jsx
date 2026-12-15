import { useEffect, useMemo, useState } from 'react'
import { calc, icmsCompra, norm, num, parse, pct, R } from './calc.js'
import { Janela, Numero, Seg } from './ui.jsx'

const STF = [['pauta', 'Valor da pauta', 'R$', 'pauta'], ['mva', 'MVA', '%', 'mva'], ['bLiq', 'Custo líquido', 'R$', 'mva'], ['bIpi', 'IPI', 'R$', 'mva'], ['bCbs', 'CBS', 'R$', 'mva'], ['bIbs', 'IBS', 'R$', 'mva'], ['bIs', 'IS', 'R$', 'mva'], ['bFrete', 'Frete', 'R$', 'mva'], ['aliq', 'Alíquota ICMS próprio', '%', ''], ['credNota', 'ICMS da nota (crédito de entrada)', 'R$', '']]

let cache = null
async function carregarPautas() {
  if (cache) return cache
  const res = await fetch('pautas-sc.json')
  if (!res.ok) throw new Error('pautas')
  const j = await res.json()
  cache = j.rows.map(r => ({
    a: j.atos[r[0]], g: r[1], c: r[2], n: r[3], gt: r[4], e: r[6], m: r[8], f: r[9], v: r[10], p: r[11], d: r[12], nk: norm(r[3]),
    k: norm([r[3], r[1], r[2], r[4], r[5], r[6], r[8], r[9], r[10], r[10] ? Math.round(parse(r[10]) * 1000) + 'ml' : ''].join(' ')),
  }))
  return cache
}

function Pautas({ item, onEscolher }) {
  const [lista, setLista] = useState(cache)
  const [erro, setErro] = useState(false)
  const [busca, setBusca] = useState('')
  const [q, setQ] = useState('')
  useEffect(() => {
    let vivo = true
    carregarPautas().then(l => vivo && setLista(l), () => vivo && setErro(true))
    return () => { vivo = false }
  }, [])
  useEffect(() => { const t = setTimeout(() => setQ(norm(busca).trim()), 150); return () => clearTimeout(t) }, [busca])

  const { achados, total } = useMemo(() => {
    if (!lista || q.length < 2) return { achados: [], total: 0 }
    const ws = q.split(/\s+/), L = []
    for (const x of lista) if (ws.every(w => x.k.includes(w))) { L.push(x); if (L.length >= 500) break }
    const pts = x => ws.reduce((a, w) => a + (x.nk.includes(w) ? 2 : 0) + (x.nk.startsWith(w) ? 1 : 0), 0)
    L.sort((a, b) => pts(b) - pts(a))
    return { achados: L.slice(0, 60), total: L.length }
  }, [lista, q])

  const info = erro ? 'Não foi possível carregar a tabela de pautas. Informe o valor da pauta manualmente.'
    : !lista ? 'Carregando a tabela de pautas…'
    : q.length < 2 ? lista.length.toLocaleString('pt-BR') + ' produtos carregados. Digite ao menos 2 letras.'
    : !total ? 'Nenhum produto encontrado.'
    : (total >= 500 ? 'Mais de 500 resultados — refine a busca. ' : total + ' resultado(s). ') + (total > 60 ? 'Mostrando os 60 primeiros.' : '')

  return (
    <div className="pBox">
      <label htmlFor="pBusca" className="ml">Pesquisar pauta (Atos DIAT 070 e 071/2026 – SC)</label>
      <input id="pBusca" type="search" placeholder="Produto, marca, código SEF ou de barras" autoComplete="off" value={busca} onChange={e => setBusca(e.target.value)} />
      <p className="hint" role="status">{info}</p>
      {achados.length > 0 && (
        <div className="pres">
          {achados.map((x, i) => (
            <button type="button" key={i} onClick={() => onEscolher({ n: x.n, c: x.c, gt: x.gt, a: x.a, g: x.g, e: x.e, f: x.f, p: x.p, d: x.d })}>
              <b>{x.n}</b><span className="v">{R(x.p)}</span>
              <small>{[x.e, x.m, x.f, x.v ? x.v + ' L' : ''].filter(Boolean).join(' · ')}{x.gt ? ' · GTIN ' + x.gt : ''}</small>
              <small>{x.g} · Ato {x.a} · cód. {x.c}</small>
            </button>
          ))}
        </div>
      )}
      {item && (
        <div className="psel">
          Pauta selecionada: <b>{item.n}</b> ({[item.e, item.f].filter(Boolean).join(', ')}) · {R(item.p)}{/litro/i.test(item.f || '') ? ' por litro' : ' por unidade'} · Ato {item.a}, cód. {item.c}, vigência {item.d}
        </div>
      )}
    </div>
  )
}

export default function JanelaST({ v, onUsar, onClose }) {
  const [met, setMet] = useState(v.stp.met === 'pauta' ? 'pauta' : 'mva')
  const [item, setItem] = useState(v.stp.item || null)
  const [c, setC] = useState(() => {
    const r = calc(v), p = v.stp, tv = l => (r.tx.find(o => o.l === l) || { x: 0 }).x
    const ini = {
      bLiq: v.custo, bIpi: tv('IPI'), bCbs: tv('CBS'), bIbs: tv('IBS'), bIs: tv('IS'), bFrete: v.frete,
      credNota: +icmsCompra(v).toFixed(2), pauta: p.pauta, mva: p.mva, aliq: p.aliq ?? v.icms,
    }
    return Object.fromEntries(Object.entries(ini).map(([k, x]) => [k, num.format(+(+x || 0).toFixed(4))]))
  })
  const n = k => parse(c[k])

  const soma = n('bLiq') + n('bIpi') + n('bCbs') + n('bIbs') + n('bIs') + n('bFrete')
  const base = met === 'pauta' ? n('pauta') : soma * (1 + n('mva') / 100)
  const bruto = base * n('aliq') / 100, cred = n('credNota'), liq = bruto - cred
  const passos = [
    ...(met === 'pauta' ? [['Base de cálculo ST (pauta)', base]]
      : [['Líquido + IPI + CBS + IBS + IS + frete', soma], [`Base de cálculo ST (× ${pct(100 + n('mva'))})`, base]]),
    [`Valor do ICMS-ST (${pct(n('aliq'))} sobre a base)`, bruto],
    ['− Crédito do ICMS da nota', -cred],
    ['ICMS-ST com crédito do ICMS da nota', liq],
  ]
  const usar = () => onUsar(
    num.format(+Math.max(0, liq).toFixed(2)),
    { met, pauta: n('pauta'), mva: n('mva'), aliq: n('aliq'), bruto: +bruto.toFixed(2), item: met === 'pauta' ? item : null },
  )

  return (
    <Janela titulo="Cálculo do ICMS-ST" onClose={onClose}>
      <p className="hint">Valores por unidade, trazidos da simulação. Ajuste o que precisar.</p>
      <Seg aria="Método de cálculo" opcoes={[['pauta', 'Pauta'], ['mva', 'MVA']]} value={met} onChange={setMet} />
      {met === 'pauta' && <Pautas item={item} onEscolher={x => { setItem(x); setC(o => ({ ...o, pauta: num.format(x.p) })) }} />}
      <div className="grid">
        {STF.filter(([, , , m]) => !m || m === met).map(([k, l, u]) => (
          <div className="fld" key={k}>
            <label htmlFor={'s_' + k}>{l}</label>
            <Numero id={'s_' + k} unidade={u} value={c[k]} onChange={x => setC(o => ({ ...o, [k]: x }))} />
          </div>
        ))}
      </div>
      <table className="steps"><tbody>
        {passos.map(([l, x], i) => <tr key={l} className={i === passos.length - 1 ? 'tot' : ''}><td>{l}</td><td className="n">{R(x)}</td></tr>)}
      </tbody></table>
      {liq < 0 && <p className="aviso">O crédito é maior que o ICMS-ST: não há ST a pagar.</p>}
      <div className="acts"><button type="button" onClick={onClose}>Cancelar</button><button type="button" className="pri" onClick={usar}>Usar este valor</button></div>
    </Janela>
  )
}
