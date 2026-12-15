import { memo } from 'react'
import { calc, lab, num, pct, R, TAB, UF12 } from './calc.js'

const Linha = ({ l, x, p, cls }) => (
  <tr className={cls}><td>{l}</td><td className="n">{p == null ? '' : pct(p)}</td><td className="n">{R(x)}</td></tr>
)

function Destinos({ v, r }) {
  if (r.comST) return <p className="nota">Produto com ICMS-ST: o ICMS da venda já foi recolhido por substituição, por isso não entra no preço.</p>
  const imp = v.origem === 'imp'
  if (v.cli === 'cpf') {
    const ufs = ['SC', ...Object.keys(TAB).filter(u => u !== 'SC').sort()]
    return (
      <>
        <table className="dest">
          <thead><tr><th>Venda a CPF por destino</th><th className="n">ICMS</th><th className="n">DIFAL</th><th className="n">Preço</th></tr></thead>
          <tbody>
            {ufs.map(u => {
              const x = calc(v, null, u)
              return (
                <tr key={u} className={u === (v.uf || 'SC') ? 'on' : ''}>
                  <td>{u === 'SC' ? 'Dentro do estado (SC)' : u}</td><td className="n">{pct(x.aliq)}</td>
                  <td className="n">{x.dif ? pct(x.dif) : '—'}</td><td className="n">{x.ok ? R(x.preco) : '—'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className="nota">{v.difOn === 'nao' ? 'DIFAL não calculado. ' : ''}DIFAL com a alíquota interna geral de cada estado (tabela de 2026); no destino selecionado vale a alíquota informada acima. Bebidas costumam ter alíquota interna maior — confira o regulamento do estado. Crédito de ICMS do frete: 17% dentro do estado, 12% fora.</p>
      </>
    )
  }
  const sc = [['Dentro do estado (SC)', +v.icms || 0, 'SC'], ...(imp ? [['Outros estados (importado)', 4, 'imp']] : [['RS, PR, SP, MG, RJ', 12, '12'], ['Demais estados e DF', 7, '7']])]
  const cur = !v.uf || v.uf === 'SC' ? 'SC' : imp ? 'imp' : UF12.includes(v.uf) ? '12' : '7'
  return (
    <>
      <table className="dest">
        <thead><tr><th>Preço por destino</th><th className="n">ICMS</th><th className="n">Preço</th><th className="n">Lucro</th></tr></thead>
        <tbody>
          {sc.map(([l, a, id]) => {
            const x = calc(v, a)
            return (
              <tr key={id} className={id === cur ? 'on' : ''}>
                <td>{l}</td><td className="n">{pct(a)}</td><td className="n">{x.ok ? R(x.preco) : '—'}</td><td className="n">{x.ok ? R(x.lucro) : '—'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="nota">Mesma margem de {pct(r.pM)} em todos os destinos. {imp ? 'Importado: alíquota interestadual de 4%.' : 'Nacional: 12% para RS, PR, SP, MG e RJ; 7% para os demais.'}</p>
    </>
  )
}

function Detalhe({ v, r }) {
  const P = r.preco, n = r.n
  const vImp = P * r.pImp / 100, vVen = P * r.pVen / 100
  const noCusto = r.tx.filter(o => o.t !== 'credito')
  const impC = noCusto.reduce((a, o) => a + o.x, 0), trib = impC + vImp
  const seg = [
    ['Produto (sem impostos)', r.liq - impC, 'var(--g1)'], ['Impostos', trib, 'var(--t1)'],
    ['Custos de venda', vVen, 'var(--g3)'], ['Lucro', r.lucro, 'var(--acc)'],
  ]
  const nomeImp = k =>
    k === 'icms' ? `ICMS (${pct(r.aliq)}${v.uf && v.uf !== 'SC' && !r.comST ? ' – ' + v.uf : ''})`
      : lab(k) + (['cbs', 'ibs'].includes(k) && v.exOn === 'sim' && +v.exRed ? ` (redução ${pct(+v.exRed)})` : '')
  const pp = +v.pp || 0
  const lucro = pp - r.liq - pp * (r.pImp + r.pVen) / 100, m = lucro / pp * 100, dif = (pp / P - 1) * 100

  return (
    <>
      <p className="lab">Para onde vai cada real do preço</p>
      <div className="bar">{seg.map(([l, x, c]) => <div key={l} title={`${l}: ${R(x)}`} style={{ width: x / P * 100 + '%', background: c }} />)}</div>
      <div className="leg">{seg.map(([l, x, c]) => <span key={l} style={{ '--c': c }}>{l} {pct(x / P * 100)}</span>)}</div>
      <div className="carga" id="carga">
        <b>{pct(trib / P * 100)}</b>
        <span>
          do preço é imposto ({R(trib)} por unidade): {pct(impC / P * 100)} na compra, que já vem do fornecedor, e {pct(vImp / P * 100)} na venda
          {impC ? ' · Na compra: ' + noCusto.map(o => o.l + (o.t === 'incluso' ? ' (dentro da nota)' : '') + ' ' + R(o.x)).join(', ') : ''}
        </span>
      </div>
      <table id="det">
        <thead><tr><th>Composição</th><th className="n">% do preço</th><th className="n">R$ / un.</th></tr></thead>
        <tbody>
          <Linha l="Custo líquido (nota)" x={r.c} cls="sub" />
          {r.tx.filter(o => o.t === 'soma').map(o => <Linha key={o.l} l={'+ ' + o.l} x={o.x} cls="sub" />)}
          {!!n('frete') && <Linha l="+ Frete de compra" x={n('frete')} cls="sub" />}
          {!!n('outrosCusto') && <Linha l="+ Outros custos" x={n('outrosCusto')} cls="sub" />}
          {r.tx.filter(o => o.t === 'credito').map(o => <Linha key={o.l} l={'− Crédito de ' + o.l} x={-o.x} cls="sub" />)}
          {!!r.verb && <Linha l="− Verbas da indústria" x={-r.verb} cls="sub" />}
          <Linha l="Custo final" x={r.liq} p={r.liq / P * 100} cls="tot" />
          {!!r.dif && <Linha l={`DIFAL – ${r.uf} (${pct(r.di)} − ${pct(r.aliq)}${v.difBase === 'dupla' ? ', base dupla' : ''})`} x={P * r.dif / 100} p={r.dif} />}
          {r.imp.filter(k => r.ef(k)).map(k => <Linha key={k} l={nomeImp(k)} x={P * r.ef(k) / 100} p={r.ef(k)} />)}
          {r.ven.filter(k => n(k)).map(k => <Linha key={k} l={lab(k)} x={P * n(k) / 100} p={n(k)} />)}
          {!!r.freteCred && <Linha l={`− Crédito de ICMS do frete (${r.cr}%)`} x={-P * r.freteCred / 100} p={-r.freteCred} />}
          <Linha l="Lucro líquido" x={r.lucro} p={r.pM} />
          <Linha l="Preço de venda" x={P} p={100} cls="tot" />
        </tbody>
      </table>
      {pp > 0 && (
        <div className="real" id="real">
          <p className="lab">Com o preço praticado de {R(pp)}</p>
          <b style={{ color: m < 0 ? 'var(--acc)' : 'inherit' }}>Margem real {pct(m)}</b>
          <div>Lucro de {R(lucro)} por unidade · {dif >= 0 ? pct(dif) + ' acima' : pct(-dif) + ' abaixo'} do preço sugerido</div>
        </div>
      )}
      <div id="dest"><Destinos v={v} r={r} /></div>
    </>
  )
}

export default memo(function Resultado({ v, r }) {
  return (
    <aside className="res" id="resultado">
      <p className="lab">Preço de venda sugerido</p>
      <div className="big" id="preco">{r.ok ? R(r.preco) : '—'}</div>
      <div className="kpis">
        <div><b id="kMarkup">{r.ok ? num.format(+(r.preco / r.liq).toFixed(3)) + '×' : '—'}</b><span>Markup sobre custo final</span></div>
        <div><b id="kLucro">{r.ok ? R(r.lucro) : '—'}</b><span>Lucro por unidade</span></div>
        <div><b id="kEq">{r.ok ? R(r.eq) : '—'}</b><span>Preço de equilíbrio</span></div>
      </div>
      {r.ok ? <Detalhe v={v} r={r} /> : (
        <div className="err">
          {r.liq <= 0
            ? 'O custo final ficou zero ou negativo: confira o custo líquido, créditos e verbas.'
            : `Impostos + custos de venda + margem somam ${pct(r.tot)}. A soma precisa ficar abaixo de 100% para existir um preço.`}
        </div>
      )}
    </aside>
  )
})
