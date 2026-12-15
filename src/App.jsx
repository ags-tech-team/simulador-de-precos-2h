import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { calc, defaults, fmtDate, keyOf, R, resumo, today } from './calc.js'
import { formExemplo, formVazio, toForm, toVals } from './form.js'
import { gravarRascunho, gravarSims, lerSims } from './storage.js'
import { aoVoltar, entregarArquivo } from './native.js'
import { Campos, Modo } from './Campos.jsx'
import Resultado from './Resultado.jsx'
import Salvas from './Salvas.jsx'
import JanelaST from './JanelaST.jsx'
import JanelaAnexos from './JanelaAnexos.jsx'

const subir = () => window.scrollTo({ top: 0, behavior: 'smooth' })
const inicial = () => ({ form: formExemplo(), produto: '', industria: '', data: today(), atual: null, exemplo: true })

// Um rascunho incompleto (versão antiga, por exemplo) é completado com os valores padrão.
const restaurar = r => (r?.form ? { ...inicial(), ...r, form: { ...formExemplo(), ...r.form } } : inicial())

export default function App({ rascunho, simsIniciais }) {
  const [tela, setTela] = useState(() => restaurar(rascunho))
  const [sims, setSims] = useState(simsIniciais)
  const [aviso, setAviso] = useState(null) // { texto, acao?, rotulo? }
  const [janela, setJanela] = useState(null) // 'st' | 'anexos'
  const { form, produto, industria, data, atual, exemplo } = tela

  const avisar = useCallback((texto, rotulo, acao) => setAviso({ texto, rotulo, acao }), [])
  useEffect(() => {
    if (!aviso || aviso.acao) return
    const t = setTimeout(() => setAviso(null), 4000)
    return () => clearTimeout(t)
  }, [aviso])

  // Salva a tela a cada mudança: ao fechar e abrir, volta tudo como estava.
  const primeira = useRef(true)
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return }
    gravarRascunho(tela).catch(() => avisar('Não foi possível salvar neste aparelho (armazenamento cheio ou bloqueado).'))
  }, [tela, avisar])

  // Outra aba do mesmo navegador salvou ou excluiu algo.
  useEffect(() => {
    const f = () => lerSims().then(setSims)
    window.addEventListener('storage', f)
    return () => window.removeEventListener('storage', f)
  }, [])

  const refJanela = useRef(null)
  refJanela.current = janela
  useEffect(() => {
    const fim = aoVoltar(() => { const aberta = !!refJanela.current; setJanela(null); return aberta })
    return () => { fim.then(f => f()) }
  }, [])

  const mudar = useCallback(p => setTela(t => ({ ...t, ...p })), [])
  const set = useCallback(p => setTela(t => ({ ...t, form: { ...t.form, ...p } })), [])

  const v = useMemo(() => toVals(form), [form])
  const r = useMemo(() => calc(v), [v])
  const s = resumo(v, r)
  const editando = atual && sims[atual]
  const itens = useMemo(() => Object.entries(sims).map(([id, d]) => ({ ...d, id })), [sims])
  const inds = useMemo(() => [...new Set(itens.map(x => x.industria).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR')), [itens])

  const alterarSims = async fn => {
    const o = await lerSims()
    fn(o)
    await gravarSims(o)
    setSims(o)
  }

  const gravar = async (id, d) => {
    try {
      await alterarSims(o => {
        if (atual && atual !== id) delete o[atual] // editou produto, indústria ou data: troca a antiga pela nova
        o[id] = d
      })
      mudar({ atual: id, exemplo: false })
      avisar(`Simulação salva: ${d.produto} · ${d.industria} · ${fmtDate(d.data)}`)
    } catch { avisar('Não foi possível salvar neste aparelho (armazenamento cheio ou bloqueado).') }
  }
  const salvar = e => {
    e.preventDefault()
    const p = produto.trim(), i = industria.trim()
    if (!p || !i || !data) { avisar('Preencha produto, indústria e data para salvar.'); return }
    const { icmsCAntes, ...valores } = v
    const d = { produto: p, industria: i, data, valores, custoLiquido: r.liq, preco: r.ok ? r.preco : null, margem: r.pM, atualizado: Date.now() }
    const id = keyOf(p, i, data)
    if (sims[id] && id !== atual) avisar(`Já existe uma simulação de ${p} · ${i} em ${fmtDate(data)}.`, 'Substituir', () => gravar(id, d))
    else gravar(id, d)
  }
  const nova = () => {
    setTela({ form: formVazio(), produto: '', industria: '', data: today(), atual: null, exemplo: false })
    setAviso(null)
    document.getElementById('produto').focus()
  }
  const carregar = (x, copia) => {
    setTela({
      form: toForm({ ...defaults, ...x.valores }), industria: x.industria, exemplo: false,
      produto: copia ? x.produto + ' (cópia)' : x.produto, data: copia ? today() : x.data, atual: copia ? null : x.id,
    })
    avisar(copia ? 'Cópia criada — ajuste e salve.' : 'Editando: altere o que precisar e toque em “Salvar alterações”.')
    subir()
  }
  const excluir = x => avisar(`Excluir a simulação de ${x.produto} · ${x.industria} · ${fmtDate(x.data)}?`, 'Excluir', async () => {
    try {
      await alterarSims(o => { delete o[x.id] })
      setTela(t => (t.atual === x.id ? { ...t, atual: null } : t))
      avisar('Simulação excluída.')
    } catch { avisar('Não foi possível excluir.') }
  })
  const exportar = async () => {
    try {
      await entregarArquivo(`simulacoes-backup-${today()}.json`,
        JSON.stringify({ app: 'simulador-precos', versao: 1, exportado: new Date().toISOString(), simulacoes: sims }, null, 1))
      avisar(`Backup gerado: ${itens.length} simulação(ões).`)
    } catch { avisar('Backup cancelado ou não concluído.') }
  }
  const importar = async arquivo => {
    let novas
    try {
      const j = JSON.parse(await arquivo.text()), s = j.simulacoes || j
      novas = Object.entries(s).filter(([, d]) => d && d.produto && d.data)
    } catch { avisar('Arquivo de backup inválido.'); return }
    try {
      await alterarSims(o => novas.forEach(([id, d]) => { o[id] = d }))
      avisar(novas.length + ' simulação(ões) importada(s).')
    } catch { avisar('Não foi possível salvar o backup neste aparelho.') }
  }

  return (
    <>
      <header>
        <div className="wrap">
          <div>
            <h1>Simulador de formação de preços</h1>
            <p>Do custo de compra ao preço de venda, com impostos, verbas da indústria e custos de venda.</p>
          </div>
          <div className="status">Tudo fica salvo só neste aparelho</div>
        </div>
      </header>
      <main>
        <div className="wrap">
          <form className="ident" autoComplete="off" onSubmit={salvar} noValidate>
            <div><label htmlFor="produto">Produto</label><input id="produto" placeholder="Nome do produto" value={produto} onChange={e => mudar({ produto: e.target.value })} /></div>
            <div>
              <label htmlFor="industria">Indústria</label>
              <input id="industria" placeholder="Fabricante / fornecedor" list="indList" value={industria} onChange={e => mudar({ industria: e.target.value })} />
              <datalist id="indList">{inds.map(i => <option key={i} value={i} />)}</datalist>
            </div>
            <div><label htmlFor="data">Data</label><input id="data" type="date" value={data} onChange={e => mudar({ data: e.target.value })} /></div>
            <div className="acts"><button className="pri" type="submit">{editando ? 'Salvar alterações' : 'Salvar simulação'}</button><button type="button" onClick={nova}>Nova</button></div>
          </form>
          <Modo form={form} set={set} onAnexos={() => setJanela('anexos')} />
          {editando && (
            <div className="note" id="editBar">
              <span>Editando a simulação <b>{editando.produto}</b> · {editando.industria} · {fmtDate(editando.data)}. As alterações substituem a simulação ao salvar.</span>
              <button type="button" className="sm" onClick={nova}>Sair da edição</button>
            </div>
          )}
        </div>
        <div className="wrap main">
          <form autoComplete="off" noValidate onSubmit={e => e.preventDefault()}>
            {exemplo && <p className="sample">Valores de exemplo preenchidos — substitua pelos seus.</p>}
            <Campos form={form} set={set} r={r} onST={() => setJanela('st')} />
          </form>
          <Resultado v={v} r={r} />
        </div>
        <Salvas {...{ itens, inds, atual, excluir, exportar, importar, avisar }} abrir={x => carregar(x, false)} duplicar={x => carregar(x, true)} />
      </main>

      <div className="rodape">
        <div className="toast" role="status" aria-live="polite">
          {aviso && (
            <div className="caixa">
              <span>{aviso.texto}</span>
              {aviso.acao && (
                <div className="botoes">
                  <button type="button" className="sm" onClick={() => setAviso(null)}>Cancelar</button>
                  <button type="button" className="sm pri" onClick={() => { setAviso(null); aviso.acao() }}>{aviso.rotulo}</button>
                </div>
              )}
            </div>
          )}
        </div>
        <button type="button" className="barra" onClick={() => document.getElementById('resultado').scrollIntoView({ behavior: 'smooth' })}>
          <span>{s.digitado ? 'Preço digitado' : 'Preço de venda'}<b>{r.ok ? R(s.P) : '—'}</b></span>
          <span>Lucro<b>{r.ok ? R(s.lucro) : '—'}</b></span>
          <span className="ver">Ver detalhes</span>
        </button>
      </div>

      {janela === 'st' && <JanelaST v={v} onClose={() => setJanela(null)} onUsar={(st, stp) => { set({ st, stp }); setJanela(null) }} />}
      {janela === 'anexos' && <JanelaAnexos onClose={() => setJanela(null)} onEscolher={p => { set(p); setJanela(null) }} />}
    </>
  )
}
