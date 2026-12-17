import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { validarBackup, baixarBackup, restaurarBackup } from './dadosBackup.js'

// Botões de backup dentro de "Arquivos salvos", ao lado de "Copiar como CSV".
export default function Backup() {
  const [lugar, setLugar] = useState(null)
  const arq = useRef(null)
  useEffect(() => setLugar(document.getElementById('csv')?.parentElement || null), [])
  if (!lugar) return null

  const gerar = () => baixarBackup().catch(() => window.avisa?.('Não foi possível gerar o backup neste aparelho.'))
  const ler = async e => {
    const f = e.target.files[0]
    e.target.value = ''
    if (!f) return
    try {
      const dados = validarBackup(JSON.parse(await f.text()))
      const n = Object.keys(dados.simulacoes).length
      if (!await window.ask(`Trazer este backup (${n} simulação(ões))? O que já existe aqui é mantido; itens repetidos são trocados pelos do backup.`, { ok: 'Importar' })) return
      await restaurarBackup(dados)
      location.reload()
    } catch (err) {
      window.avisa?.(err?.name === 'QuotaExceededError' ? 'O aparelho não tem espaço para este backup. Nada foi alterado.' : 'Arquivo de backup inválido. Nada foi alterado.')
    }
  }
  return createPortal(
    <>
      <button type="button" className="sm" onClick={gerar}>Exportar backup</button>
      <button type="button" className="sm" onClick={() => arq.current.click()}>Importar backup</button>
      <input ref={arq} id="bkFile" type="file" accept="application/json,.json" hidden onChange={ler} />
    </>,
    lugar,
  )
}
