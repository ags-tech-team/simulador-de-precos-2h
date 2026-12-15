import { F, TR, TAB, num, parse, defaults } from './calc.js'

// O formulário guarda os campos numéricos como texto (do jeito que foi digitado).
// toForm/toVals convertem de/para o formato das simulações salvas, igual ao do app antigo.
const txt = x => (x === '' || x == null ? '' : num.format(x))

export function toForm(v) {
  const f = {}
  F.forEach(([k]) => (f[k] = txt(v[k])))
  TR.forEach(([k, , , , d]) => (f['t_' + k] = v['t_' + k] || d))
  const uf = v.uf || 'SC'
  return {
    ...f,
    stp: { ...(v.stp || {}) },
    origem: v.origem || 'nac',
    temST: v.temST || 'sim',
    uf,
    cli: v.cli || 'cnpj',
    difOn: v.difOn || 'sim',
    stForma: v.stForma || 'compra',
    icmsBase: v.icmsBase || 'com',
    icmsCBase: v.icmsCBase || 'com',
    pc: v.pc || 'sim',
    exOn: v.exOn || 'nao',
    exItem: v.exItem || null,
    exCat: v.exCat || '',
    exRed: v.exRed ? num.format(v.exRed) : '',
    isOn: v.isOn || 'nao',
    isCat: v.isCat || '',
    isRed: v.isRed || '0',
    aliqDest: num.format(v.aliqDest ?? TAB[uf] ?? 0),
    difBase: v.difBase || 'unica',
  }
}

export function toVals(f) {
  const v = { ...f, aliqDest: parse(f.aliqDest), exRed: parse(f.exRed) }
  F.forEach(([k]) => (v[k] = f[k].trim() === '' ? '' : parse(f[k])))
  return v
}

export const formExemplo = () => toForm(defaults)
export const formVazio = () => toForm({})
