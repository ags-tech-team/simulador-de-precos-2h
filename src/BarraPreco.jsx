import { useEffect, useState } from 'react'

const ler = id => document.getElementById(id)?.textContent || '—'

// Barra do celular: acompanha o preço e o lucro que o motor escreve na tela de resultado.
export default function BarraPreco() {
  const [v, setV] = useState({ preco: '—', lucro: '—', digitado: false })
  useEffect(() => {
    const alvo = document.querySelector('.res')
    if (!alvo) return
    const atualizar = () => setV(a => {
      const n = { preco: ler('preco'), lucro: ler('kLucro'), digitado: /digitado/i.test(ler('precoLab')) }
      return Object.keys(n).every(k => a[k] === n[k]) ? a : n
    })
    const ob = new MutationObserver(atualizar)
    ob.observe(alvo, { childList: true, characterData: true, subtree: true })
    atualizar()
    return () => ob.disconnect()
  }, [])
  return (
    <button type="button" className="barra" onClick={() => document.querySelector('.res')?.scrollIntoView({ behavior: 'smooth' })}>
      <span>{v.digitado ? 'Preço digitado' : 'Preço de venda'}<b>{v.preco}</b></span>
      <span>Lucro<b>{v.lucro}</b></span>
      <span className="ver">Ver resultado</span>
    </button>
  )
}
