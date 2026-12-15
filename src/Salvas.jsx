import { memo, useMemo, useRef, useState } from 'react'
import { F, fmtDate, pct, R, slug } from './calc.js'

const VAZIO = { busca: '', ind: '', de: '', ate: '' }

export default memo(function Salvas({ itens, atual, inds, abrir, duplicar, excluir, exportar, importar, avisar }) {
  const [f, setF] = useState(VAZIO)
  const arq = useRef(null)
  const campo = k => ({ value: f[k], onChange: e => setF(o => ({ ...o, [k]: e.target.value })) })
  const L = useMemo(() => {
    const q = f.busca.trim(), b = slug(q)
    return itens
      .filter(x => (!q || slug(x.produto).includes(b)) && (!f.ind || x.industria === f.ind) && (!f.de || x.data >= f.de) && (!f.ate || x.data <= f.ate))
      .sort((a, b) => (b.data || '').localeCompare(a.data || '') || String(a.produto).localeCompare(String(b.produto), 'pt-BR'))
  }, [itens, f])

  const csv = async () => {
    const cols = ['data', 'produto', 'industria', ...F.map(x => x[0]), 'custoLiquido', 'preco']
    const head = ['Data', 'Produto', 'Indústria', ...F.map(x => x[1] + ' (' + x[2] + ')'), 'Custo final', 'Preço sugerido']
    const q = s => '"' + String(s ?? '').replace(/"/g, '""') + '"'
    const linhas = [head.map(q).join(';'), ...L.map(x => cols.map(c => {
      const v = c in x ? x[c] : x.valores?.[c]
      return typeof v === 'number' ? String(+v.toFixed(4)).replace('.', ',') : q(v)
    }).join(';'))]
    try { await navigator.clipboard.writeText(linhas.join('\n')); avisar('CSV copiado — cole no Excel ou Google Sheets.') }
    catch { avisar('Não foi possível copiar o CSV neste aparelho.') }
  }

  return (
    <section className="saved" id="salvas">
      <div className="wrap">
        <div className="head">
          <div><h2>Simulações salvas</h2>{itens.length > 0 && <span className="conta">{L.length} de {itens.length} simulações</span>}</div>
          <div className="botoes">
            <button type="button" className="sm" onClick={exportar}>Exportar backup</button>
            <button type="button" className="sm" onClick={() => arq.current.click()}>Importar backup</button>
            <input type="file" ref={arq} id="bkFile" accept="application/json,.json" hidden onChange={e => { const a = e.target.files[0]; e.target.value = ''; if (a) importar(a) }} />
            <button type="button" className="sm" onClick={csv}>Copiar como CSV</button>
          </div>
        </div>
        {itens.length > 0 && (
          <div className="filt">
            <div><label htmlFor="fBusca">Buscar produto</label><input id="fBusca" placeholder="Nome do produto" {...campo('busca')} /></div>
            <div><label htmlFor="fInd">Indústria</label><select id="fInd" {...campo('ind')}><option value="">Todas</option>{inds.map(i => <option key={i}>{i}</option>)}</select></div>
            <div><label htmlFor="fDe">De</label><input id="fDe" type="date" {...campo('de')} /></div>
            <div><label htmlFor="fAte">Até</label><input id="fAte" type="date" {...campo('ate')} /></div>
            <button type="button" onClick={() => setF(VAZIO)}>Limpar</button>
          </div>
        )}
        {!itens.length ? <div className="empty">Nenhuma simulação salva ainda. Preencha produto, indústria e data e toque em “Salvar simulação”.</div>
          : !L.length ? <div className="empty">Nenhuma simulação encontrada com esses filtros.</div>
          : (
            <table className="stack">
              <thead><tr><th>Data</th><th>Produto</th><th>Indústria</th><th className="n">Custo final</th><th className="n">Preço</th><th className="n">Margem</th><th></th></tr></thead>
              <tbody>
                {L.map(x => (
                  <tr key={x.id} className={x.id === atual ? 'on' : ''}>
                    <td data-l="Data">{fmtDate(x.data)}</td><td data-l="Produto">{x.produto}</td><td data-l="Indústria">{x.industria}</td>
                    <td className="n" data-l="Custo final">{R(+x.custoLiquido)}</td>
                    <td className="n" data-l="Preço"><b>{x.preco == null ? '—' : R(+x.preco)}</b></td>
                    <td className="n" data-l="Margem">{isFinite(+x.margem) ? pct(+x.margem) : ''}</td>
                    <td className="a">
                      <button type="button" className="sm" onClick={() => abrir(x)}>Editar</button>
                      <button type="button" className="sm" onClick={() => duplicar(x)}>Duplicar</button>
                      <button type="button" className="sm" onClick={() => excluir(x)}>Excluir</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
      </div>
    </section>
  )
})
