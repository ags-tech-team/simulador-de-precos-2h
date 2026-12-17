import { memo, useEffect, useRef } from 'react'
import tela from './app/tela.html?raw'
import motorUrl from './app/motor.js?url'
import Backup from './Backup.jsx'
import BarraPreco from './BarraPreco.jsx'
import { ligarRascunho } from './rascunho.js'
import { aoVoltar } from './nativo.js'

const html = { __html: tela }
let iniciado = false

// O React monta a tela e liga o motor original; daí em diante o motor atualiza a própria tela.
// Por isso esta parte não tem estado e nunca renderiza de novo.
const Simulador = memo(function Simulador() {
  const raiz = useRef(null)
  useEffect(() => {
    if (iniciado) return
    iniciado = true
    const s = document.createElement('script')
    s.src = motorUrl
    s.onload = () => { ligarRascunho(); aoVoltar() }
    s.onerror = () => { raiz.current.textContent = 'Não foi possível carregar o simulador. Verifique a internet e abra de novo.' }
    document.body.append(s)
  }, [])
  return <div ref={raiz} dangerouslySetInnerHTML={html} />
})

export default function App() {
  return (
    <>
      <Simulador />
      <BarraPreco />
      <Backup />
    </>
  )
}
