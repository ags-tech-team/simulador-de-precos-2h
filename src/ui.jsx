import { useEffect, useId, useRef } from 'react'
import { num, parse } from './calc.js'

export const fmtCampo = v => (v.trim() === '' ? v : num.format(parse(v)))

export function Numero({ id, unidade, value, onChange, ...p }) {
  return (
    <div className="inp">
      <input
        id={id} type="text" inputMode="decimal" autoComplete="off" value={value}
        onChange={e => onChange(e.target.value)}
        onBlur={e => { const n = fmtCampo(e.target.value); if (n !== value) onChange(n) }}
        {...p}
      />
      <i>{unidade}</i>
    </div>
  )
}

export function Seg({ rotulo, aria, opcoes, value, onChange }) {
  const nome = useId()
  return (
    <div>
      {rotulo && <span className="ml">{rotulo}</span>}
      <div className="seg" role="radiogroup" aria-label={aria || rotulo}>
        {opcoes.map(([v, l]) => (
          <label key={v} className={v === value ? 'on' : ''}>
            <input type="radio" name={nome} value={v} checked={v === value} onChange={() => onChange(v)} /> {l}
          </label>
        ))}
      </div>
    </div>
  )
}

export function Janela({ titulo, onClose, children }) {
  const id = useId()
  const ref = useRef(null)
  const fechar = useRef(onClose)
  fechar.current = onClose
  useEffect(() => {
    const antes = document.activeElement
    const tecla = e => {
      if (e.key === 'Escape') fechar.current()
      if (e.key !== 'Tab') return
      const f = [...ref.current.querySelectorAll('button,input,select')].filter(x => x.offsetParent)
      const alvo = e.shiftKey ? f[0] : f[f.length - 1]
      if (document.activeElement === alvo) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus() }
    }
    document.addEventListener('keydown', tecla)
    document.body.classList.add('travado')
    return () => {
      document.removeEventListener('keydown', tecla)
      document.body.classList.remove('travado')
      antes?.focus?.()
    }
  }, [])
  return (
    <div className="ov" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="dlg" role="dialog" aria-modal="true" aria-labelledby={id} ref={ref}>
        <h2 id={id}>{titulo}</h2>
        {children}
      </div>
    </div>
  )
}
