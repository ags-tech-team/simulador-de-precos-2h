# Simulador de formação de preços

Site e app de celular com o mesmo código (React + Vite; o app Android é empacotado com Capacitor).
Não há login nem banco de dados: cada aparelho guarda os próprios cálculos.

## 1. Colocar no ar (Railway)

1. Crie um repositório **privado** no GitHub e envie esta pasta. Os arquivos precisam ficar na raiz do repositório, incluindo a pasta oculta `.github`:
   ```
   git init -b main
   git add .
   git commit -m "Simulador de preços"
   git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
   git push -u origin main
   ```
2. No Railway: **New Project > Deploy from GitHub repo** e escolha o repositório. O `Dockerfile` e o `railway.json` já trazem a configuração; não há variável para preencher.
3. No serviço: **Settings > Networking > Generate Domain**. Esse é o link do site.

Cada `git push` publica a versão nova sozinho.

## 2. Instalar no celular

**Android (APK):** no GitHub, abra **Actions > Gerar APK**, entre na última execução e baixe `simulador-precos-apk` (vem em .zip, com o APK dentro). Passe o APK para o celular e abra; o Android pede para permitir a instalação de fonte desconhecida.

**iPhone:** abra o link do Railway no Safari > **Compartilhar > Adicionar à Tela de Início**.

O Android também aceita instalar pelo link: Chrome > menu > **Instalar app**.

## 3. Onde ficam os dados

- O que está na tela é salvo a cada mudança e volta igual ao reabrir. As simulações salvas ficam na lista.
- Tudo fica só no aparelho. O site, o site instalado e o APK contam como lugares separados, mesmo no mesmo celular.
- Desinstalar o app ou limpar os dados do navegador apaga as simulações. No iPhone, use pela Tela de Início: o Safari pode apagar dados de sites que ficam dias sem uso.
- Para trocar de aparelho ou se proteger: **Arquivos salvos > Exportar backup** em um e **Importar backup** no outro. Leva simulações, empresas, produtos, pedidos e arquivos enviados.

## 4. Atualizar

- Site: `git push`. Os aparelhos pegam a versão nova ao abrir com internet (pode valer só na segunda abertura).
- APK: instale o APK novo por cima do antigo, sem desinstalar. Os dados são mantidos.
- Versão nova da calculadora (o HTML original): extraia o zip recebido e rode `npm run importar -- caminho/da/pasta`. Confira com `npm run dev` e envie com `git push`.

Não troque `android/app/debug.keystore` nem o `appId`: sem eles, o Android não aceita o APK novo por cima do antigo. Para a Play Store é preciso criar uma chave de release própria.

## Como o projeto está organizado

- `src/app/`: tela, estilos e motor de cálculo, gerados do HTML original por `scripts/importar.mjs`. Não edite à mão: a próxima importação substitui.
- `src/*.jsx` e `src/*.js`: a parte em React (montagem da tela, rascunho automático, backup, barra de preço) e as adaptações para o Android.
- `src/celular.css`: ajustes de layout, mantidos entre importações.

## Rodar no computador

```
npm install
npm run dev
```
