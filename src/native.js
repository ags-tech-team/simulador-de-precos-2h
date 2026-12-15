import { Capacitor } from '@capacitor/core'

export const nativo = Capacitor.isNativePlatform()

// Entrega um arquivo ao usuário: download no navegador, menu "Compartilhar" no app.
export async function entregarArquivo(nome, texto) {
  if (nativo) {
    const [{ Filesystem, Directory, Encoding }, { Share }] = await Promise.all([
      import('@capacitor/filesystem'),
      import('@capacitor/share'),
    ])
    const { uri } = await Filesystem.writeFile({ path: nome, data: texto, directory: Directory.Cache, encoding: Encoding.UTF8 })
    await Share.share({ title: nome, files: [uri] })
    return
  }
  const url = URL.createObjectURL(new Blob([texto], { type: 'application/json' }))
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}

// Botão "voltar" do Android: fecha a janela aberta ou minimiza o app.
export async function aoVoltar(fecharJanela) {
  if (!nativo) return () => {}
  const { App } = await import('@capacitor/app')
  const h = await App.addListener('backButton', () => fecharJanela() || App.minimizeApp())
  return () => h.remove()
}
