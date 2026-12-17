// Traz uma versão nova do simulador (o HTML original) para dentro do projeto React.
// Uso: npm run importar -- caminho/da/pasta-extraida
// O código de cálculo entra como veio; aqui só se separa tela, estilos e motor e se ajusta o que muda fora do Claude.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const origem = process.argv[2]
if (!origem || !existsSync(join(origem, 'index.html'))) {
  console.error('Informe a pasta que contém o index.html novo. Ex.: npm run importar -- ../simulador-novo')
  process.exit(1)
}
const html = readFileSync(join(origem, 'index.html'), 'utf8')
const falhar = t => { console.error('ERRO: ' + t + '\nNada foi alterado.'); process.exit(1) }

// --- separa as três partes
const corpo = html.match(/<body[^>]*>([\s\S]*)<\/body>/)?.[1]
if (!corpo) falhar('não encontrei o <body> no index.html.')
let css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)]
  // o motor monta uma página de impressão com <style> próprio; esse fica onde está
  .filter(m => html.lastIndexOf('<script', m.index) <= html.lastIndexOf('</script>', m.index))
  .map(m => m[1].trim()).join('\n\n')
let motor = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1].trim()).join('\n\n')
let tela = corpo.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').trim()

// --- fontes locais (funcionam sem internet) e cores que abrem em iPhone/Android mais antigos
css = css.replaceAll('"Instrument Sans"', '"Instrument Sans Variable"')
const par = /(--[\w-]+):light-dark\(([^,()]+),([^()]+)\)/g
css = css.replace(/:root\{[^}]*light-dark\([^}]*\}/g, bloco => {
  const escuro = [...bloco.matchAll(par)].map(m => `${m[1]}:${m[3].trim()}`).join(';')
  return bloco.replace(par, (_, k, claro) => `${k}:${claro.trim()}`) + `\n@media(prefers-color-scheme:dark){:root{${escuro}}}`
})
const sobrou = (css.match(/light-dark\(/g) || []).length
if (sobrou) console.warn(`Aviso: ${sobrou} uso(s) de light-dark() fora do :root; aparelhos antigos podem mostrar sem cor.`)

// --- textos que só valiam nos outros ambientes
const textos = [
  [/Salvando apenas neste navegador/g, 'Salvo neste aparelho'],
  [/O login com e-mail e senha entra quando[^<]*/, 'Este app não usa login: seus dados ficam guardados só neste aparelho.'],
  [/ \(sem internet ou acesso externo bloqueado nesta versão\)\. No app instalado pelo Netlify a consulta funciona; aqui, use o envio do cartão CNPJ\./, '. Verifique a internet ou use o envio do cartão CNPJ.'],
]
for (const [de, para] of textos) {
  if (tela.search(de) < 0 && motor.search(de) < 0) console.warn('Aviso: texto não encontrado (pode ter mudado): ' + de)
  tela = tela.replace(de, para); motor = motor.replace(de, para)
}

// --- ponte para o rascunho automático (src/rascunho.js)
const usados = ['getVals', 'setVals', 'defaults', 'openItem', 'render', 'renderList', 'setEdit', 'empsReady', 'let items=[]', 'current', 'dirty', 'window.__pfIDB', 'window.ask=']
for (const u of usados) if (!motor.includes(u)) falhar(`o motor novo não tem mais "${u}"; a ponte do rascunho precisa ser revista em scripts/importar.mjs.`)
const inicio = /^setView\(\[[^\n]*\n/m
for (const id of ['csv', 'preco', 'kLucro', 'precoLab', 'nova']) if (!tela.includes(`id="${id}"`)) falhar(`a tela nova não tem mais o elemento "${id}", usado pelo React.`)
if (!inicio.test(motor)) falhar('não encontrei o ponto de partida (setView) no motor novo.')
const PONTE = `/* --- ponte com o React (acrescentada por scripts/importar.mjs) --- */
{const IDC=['produto','industria','marca','grupo','ncm','gtin','erp','data'].filter(k=>$(k));
 window.simulador={pronto:empsReady,
  ler:()=>({valores:getVals(),ident:Object.fromEntries(IDC.map(k=>[k,$(k).value])),atual:current}),
  aplicar:r=>{
   setVals({...defaults,...r.valores});IDC.forEach(k=>{if(r.ident&&r.ident[k]!=null)$(k).value=r.ident[k]});
   window.__codResumo&&window.__codResumo();
   current=items.some(i=>i.id===r.atual)?r.atual:null;dirty=true;$('sample').hidden=true;render();renderList();setEdit()},
  salvas:()=>items.length}}
`
motor = motor.replace(inicio, m => m + PONTE)

// --- grava
mkdirSync(join(raiz, 'src/app'), { recursive: true })
const cab = t => `${t[0]} Gerado por scripts/importar.mjs a partir do HTML original. Não edite à mão. ${t[1]}\n`
writeFileSync(join(raiz, 'src/app/estilos.css'), cab(['/*', '*/']) + css + '\n')
writeFileSync(join(raiz, 'src/app/tela.html'), tela + '\n')
writeFileSync(join(raiz, 'src/app/motor.js'), cab(['/*', '*/']) + motor + '\n')
// O leitor de PDF usa funções que faltam em iPhone/Android com sistema mais antigo.
const COMPAT = 'Promise.try??=(f,...a)=>new Promise(r=>r(f(...a)));Promise.withResolvers??=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return{promise,resolve,reject}};\n'
const meus = new Set(['index.html', 'sw.js', 'manifest.webmanifest', 'LEIA-ME.txt'])
for (const f of readdirSync(origem)) {
  if (meus.has(f) || f.startsWith('.') || !statSync(join(origem, f)).isFile()) continue
  if (!['.json', '.js', '.mjs', '.pdf', '.png', '.svg', '.wasm'].includes(extname(f))) { console.warn('Ignorado: ' + f); continue }
  if (/^pdf.*\.mjs$/.test(f)) writeFileSync(join(raiz, 'public', f), COMPAT + readFileSync(join(origem, f), 'utf8'))
  else copyFileSync(join(origem, f), join(raiz, 'public', f))
  console.log('copiado: public/' + f)
}
console.log('Pronto. Agora rode: npm run dev (para conferir) e depois envie ao GitHub.')
