import { S, ISCAT, EXCAT, UF12, UF7, TAB, R, num, pct, slug } from './calc.js'
import { Numero, Seg } from './ui.jsx'

const SIM_NAO = [['nao', 'Não'], ['sim', 'Sim']]
const ESTADOS = [...UF12, ...UF7].sort()

export function Modo({ form, set, onAnexos }) {
  const st = form.temST === 'sim'
  const foraCpf = !st && form.cli === 'cpf' && form.uf !== 'SC'
  const difal = foraCpf && form.difOn === 'sim'
  const ex = form.exOn === 'sim'

  // Importado usa ICMS de 4%; ao voltar para nacional, recupera a alíquota anterior.
  const origem = o => {
    if (o === 'imp') set({ origem: o, icmsCAntes: form.icmsC, icmsC: num.format(4) })
    else set({ origem: o, ...(form.icmsCAntes ? { icmsC: form.icmsCAntes } : {}), icmsCAntes: undefined })
  }
  const regime = id => {
    const c = EXCAT.find(x => x[0] === id)
    set({ exCat: id, exItem: null, ...(c?.[2] != null ? { exRed: num.format(c[2]) } : {}) })
  }
  const item = form.exItem

  return (
    <div className="modo">
      <Seg rotulo="Origem" opcoes={[['nac', 'Nacional'], ['imp', 'Importado']]} value={form.origem} onChange={origem} />
      <Seg rotulo="ICMS-ST" opcoes={[['sim', 'Com ST'], ['nao', 'Sem ST']]} value={form.temST} onChange={v => set({ temST: v })} />
      <Seg rotulo="Cliente" opcoes={[['cnpj', 'CNPJ'], ['cpf', 'CPF']]} value={form.cli} onChange={v => set({ cli: v })} />
      {!st && (
        <div className="ufBox">
          <label className="ml" htmlFor="uf">Destino da venda</label>
          <select id="uf" value={form.uf} onChange={e => set({ uf: e.target.value, aliqDest: num.format(TAB[e.target.value] ?? 0) })}>
            <option value="SC">Dentro do estado (SC)</option>
            {ESTADOS.map(u => <option key={u}>{u}</option>)}
          </select>
        </div>
      )}
      {foraCpf && <Seg rotulo="DIFAL" opcoes={[['sim', 'Calcular'], ['nao', 'Não calcular']]} value={form.difOn} onChange={v => set({ difOn: v })} />}
      {difal && (
        <>
          <div className="difBox">
            <label className="ml" htmlFor="aliqDest">Alíquota interna do destino</label>
            <Numero id="aliqDest" unidade="%" value={form.aliqDest} onChange={v => set({ aliqDest: v })} />
          </div>
          <div>
            <label className="ml" htmlFor="difB">Cálculo do DIFAL</label>
            <select id="difB" value={form.difBase} onChange={e => set({ difBase: e.target.value })}>
              <option value="unica">Base única</option>
              <option value="dupla">Base dupla</option>
            </select>
          </div>
        </>
      )}
      <div className="brk" />
      <Seg rotulo="PIS/COFINS" opcoes={[['sim', 'Mostrar'], ['nao', 'Não mostrar']]} value={form.pc} onChange={v => set({ pc: v })} />
      <Seg rotulo="Imposto Seletivo (IS)" opcoes={SIM_NAO} value={form.isOn} onChange={v => set({ isOn: v })} />
      <Seg rotulo="Exceções CBS/IBS" opcoes={SIM_NAO} value={form.exOn} onChange={v => set({ exOn: v })} />
      {ex && (
        <>
          <div className="exBox">
            <label className="ml" htmlFor="exCat">Regime do produto (LC 214/2025)</label>
            <div className="lado">
              <select id="exCat" value={form.exCat} onChange={e => regime(e.target.value)}>
                {EXCAT.map(([id, l]) => <option key={id} value={id}>{l}</option>)}
              </select>
              <button type="button" onClick={onAnexos}>Consultar anexos</button>
            </div>
            {item && <div className="nota">Validado: Anexo {item.x}, item {item.i} – {item.d.slice(0, 90)}{item.d.length > 90 ? '…' : ''}</div>}
          </div>
          <div className="exRedBox">
            <label className="ml" htmlFor="exRed">Redução CBS/IBS</label>
            <Numero id="exRed" unidade="%" value={form.exRed} onChange={v => set({ exRed: v })} />
          </div>
        </>
      )}
    </div>
  )
}

const BASE = [['com', 'ICMS: base c/ CBS+IBS'], ['sem', 'ICMS: base s/ CBS+IBS']]
const Opcoes = ({ aria, value, onChange, lista, ...p }) => (
  <select aria-label={aria} value={value} onChange={e => onChange(e.target.value)} {...p}>
    {lista.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
  </select>
)

export function Campos({ form, set, r, onST }) {
  const st = form.temST === 'sim'
  const visivel = k =>
    ['pisC', 'cofinsC', 'pis', 'cofins'].includes(k) ? form.pc !== 'nao'
      : ['isC', 'isFix'].includes(k) ? form.isOn === 'sim'
      : k === 'st' ? st : true

  const aplicarIS = (cat, red) => {
    const c = ISCAT.find(x => x[0] === cat)
    set({
      isCat: cat, isRed: red,
      ...(c?.[2] != null ? { isC: num.format(+(c[2] * (1 - (+red || 0) / 100)).toFixed(4)), isFix: num.format(c[3]) } : {}),
    })
  }
  const soma = [
    R(r.c + r.n('frete') + r.n('outrosCusto')),
    '+ ' + R(r.soma) + '  − ' + R(r.cred),
    '− ' + R(r.verb),
    pct(r.pImp), pct(r.pVen), '',
  ]

  return S.map((s, i) => (
    <fieldset key={s.t}>
      <legend>{s.t}<span id={'sum-' + slug(s.t)}>{soma[i]}</span></legend>
      <p className="hint">{s.h}</p>
      <div className="grid">
        {s.f.filter(([k]) => visivel(k)).map(([k, l, u, , tr]) => (
          <div className="fld" key={k}>
            <label htmlFor={'f_' + k}>{k === 'icms' && st ? 'ICMS na venda (já recolhido por ST)' : l}</label>
            <Numero id={'f_' + k} unidade={u} value={form[k]} disabled={k === 'icms' && st} onChange={v => set({ [k]: v })} />
            {tr && (
              <Opcoes id={'t_' + k} aria={'Tratamento do ' + l} value={form['t_' + k]} disabled={k === 'icmsC' && st}
                onChange={v => set({ ['t_' + k]: v })}
                lista={[['soma', 'Soma ao custo'], ['credito', 'Crédito (abate)'], ['incluso', 'Já incluso na nota']]} />
            )}
            {k === 'icmsC' && st && <p className="hint mini">Com ST, o crédito do ICMS da nota já é descontado no cálculo do ICMS-ST.</p>}
            {k === 'isC' && (
              <>
                <Opcoes id="isCat" aria="Categoria do produto no IS" value={form.isCat} onChange={v => aplicarIS(v, form.isRed)} lista={ISCAT} />
                <Opcoes id="isRed" aria="Redução de pequeno produtor" value={form.isRed} onChange={v => aplicarIS(form.isCat, v)}
                  lista={[['0', 'Sem redução'], ['10', 'Pequeno produtor −10%'], ['20', 'Pequeno produtor −20%'], ['40', 'Pequeno produtor −40%']]} />
              </>
            )}
            {k === 'icmsC' && !(st && form.stForma !== 'compra') && (
              <Opcoes id="icmsCBase" aria="Base do ICMS da compra" value={form.icmsCBase} onChange={v => set({ icmsCBase: v })} lista={BASE} />
            )}
            {k === 'icms' && <Opcoes id="icmsBase" aria="Base de cálculo do ICMS na venda" value={form.icmsBase} onChange={v => set({ icmsBase: v })} lista={BASE} />}
            {k === 'st' && (
              <>
                <Opcoes id="stForma" aria="Forma de recolhimento do ICMS-ST" value={form.stForma} onChange={v => set({ stForma: v })}
                  lista={[['fonte', 'Recolhido na fonte'], ['compra', 'Pago na compra']]} />
                {form.stForma === 'compra' && <button type="button" className="sm" id="stBtn" onClick={onST}>Calcular ICMS-ST</button>}
              </>
            )}
          </div>
        ))}
      </div>
    </fieldset>
  ))
}

