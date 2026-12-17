/* Gerado por scripts/importar.mjs a partir do HTML original. Não edite à mão. */
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})

/* confirmação dentro da página (o visualizador do Claude bloqueia confirm/alert do navegador) */
window.ask=(msg,{ok='Confirmar',cancel='Cancelar',perigo=false}={})=>new Promise(res=>{const ov=document.createElement('div');ov.className='ov';ov.style.zIndex=50;
 ov.innerHTML='<div class="dlg" role="alertdialog" aria-modal="true" style="max-width:440px"><p style="margin:0 0 16px;font-size:16px;line-height:1.4"></p><div class="acts"><button type="button" data-a="0"></button><button type="button" class="pri" data-a="1"></button></div></div>';
 ov.querySelector('p').textContent=msg;const b0=ov.querySelector('[data-a="0"]'),b1=ov.querySelector('[data-a="1"]');b0.textContent=cancel;b1.textContent=ok;if(perigo)b1.style.background='#b3261e',b1.style.borderColor='#b3261e';
 const end=v=>{ov.remove();document.removeEventListener('keydown',kd,true);res(v)};const kd=e=>{if(e.key==='Escape'){e.stopPropagation();end(false)}};
 ov.addEventListener('click',e=>{if(e.target===ov)end(false);const a=e.target.closest('[data-a]');if(a)end(a.dataset.a==='1')});document.addEventListener('keydown',kd,true);document.body.appendChild(ov);b1.focus()});
window.avisa=msg=>window.ask(msg,{ok:'OK',cancel:'Fechar'});

{
const EXCAT=[['','Escolha o regime',null],['z-cesta','Alíquota zero – Cesta Básica Nacional (Anexo I, art. 125)',100],['z-hort','Alíquota zero – Hortícolas, frutas e ovos (Anexo XV, art. 148)',100],['z-med','Alíquota zero – Medicamentos do art. 146 (raras, oncologia, diabetes…)',100],['z-dmed','Alíquota zero – Dispositivos médicos (Anexo XII, art. 144)',100],['z-aces','Alíquota zero – Acessibilidade PcD (Anexo XIII, art. 145)',100],['z-menst','Alíquota zero – Saúde menstrual (art. 147)',100],['r60-alim','Redução 60% – Alimentos (Anexo VII, art. 135: bebidas lácteas, sucos naturais…)',60],['r60-hig','Redução 60% – Higiene pessoal e limpeza (Anexo VIII, art. 136)',60],['r60-agro','Redução 60% – Produtos agropecuários in natura (art. 137)',60],['r60-ins','Redução 60% – Insumos agropecuários (Anexo IX, art. 138)',60],['r60-med','Redução 60% – Demais medicamentos (art. 133)',60],['r60-dmed','Redução 60% – Dispositivos médicos (Anexo IV, art. 131)',60],['r60-aces','Redução 60% – Acessibilidade PcD (Anexo V, art. 132)',60],['outro','Outra redução (informar %)',null]];
const ISCAT=[['','Categoria (MP 1.399/2026)',null,0],['ref','Refrigerantes e águas c/ açúcar – 2,6%',2.6,0],['cer','Cervejas de malte – 4,2%',4.2,0],['vin','Vinhos, sidras e fermentados – 8%',8,0],['ver','Vermutes – 12%',12,0],['ice','Ice, Porto/Madeira/Xerez, ferm. >14% – 16%',16,0],['cac','Cachaça e aguardentes de cana – 20%',20,0],['des','Uísque, vodca, gim, rum e destilados – 24%',24,0],['cig','Cigarros e cigarrilhas – 66,7% + R$ 3,50/vintena',66.7,3.5],['fum','Charutos, fumo, cig. eletrônicos – 37,5%',37.5,0]];
const S=[
 {t:'Custo do produto',h:'Valores por unidade.',f:[
  ['custo','Custo líquido (valor da nota)','R$',50],['frete','Frete de compra (transporte)','R$',2.5],['outrosCusto','Outros custos (seguro, embalagem)','R$',0.5]]},
 {t:'Impostos na compra',h:'IPI e ICMS sobre o custo líquido; PIS e COFINS sobre o custo líquido sem ICMS; CBS e IBS sem ICMS, PIS e COFINS (com o IS, quando houver); IS sem ICMS, PIS e COFINS, sempre somando ao custo. O ICMS-ST recolhido na fonte sai dessas bases. Para cada imposto, escolha se ele soma ao custo, é crédito (abate) ou já está incluso no valor da nota.',f:[
  ['ipiC','IPI','%',5,'soma'],['st','ICMS-ST a pagar','R$',0,'soma'],['icmsC','ICMS','%',12,'credito'],['pisC','PIS','%',1.65,'credito'],['cofinsC','COFINS','%',7.6,'credito'],['cbsC','CBS','%',0.9,'credito'],['ibsC','IBS','%',0.1,'credito'],['isC','IS – Imposto Seletivo','%',0],['isFix','IS fixo por unidade','R$',0]]},
 {t:'Verbas da indústria',h:'Reduzem o custo: percentuais sobre o custo líquido ou valor fixo por unidade.',f:[
  ['rebate','Rebate / bonificação','%',0],['descFin','Desconto financeiro','%',0],['verbaFixa','Verba da indústria','R$',0]]},
 {t:'Impostos sobre a venda',h:'ICMS e outros sobre o preço de venda; PIS e COFINS sobre o preço sem o ICMS da venda e sem o ICMS-ST pago na compra (venda dentro do estado com ST); CBS e IBS sobre o preço sem ICMS, PIS e COFINS. A base do ICMS pode incluir ou não o CBS e o IBS (opção abaixo do ICMS).',f:[
  ['icms','ICMS (venda dentro do estado)','%',18],['pis','PIS','%',1.65],['cofins','COFINS','%',7.6],['cbs','CBS','%',0.9],['ibs','IBS','%',0.1],['outrosImp','Outros (IRPJ/CSLL, DAS)','%',3]]},
 {t:'Custos de venda',h:'Percentuais sobre o preço de venda. O frete de entrega e a bonificação ao cliente podem ser em % ou em R$ por unidade.',f:[
  ['comissao','Comissão','%',2.5],['freteVenda','Frete de entrega','%',4.5],['cartao','Taxa de cartão / antecipação','%',0],['inadimp','Inadimplência','%',0],['mkt','Marketing / verba de PDV','%',0],['adm','Despesas administrativas','%',0],['retorno','Retorno financeiro','%',0],['bonifV','Bonificação ao cliente','%',0]]},
 {t:'Margem',h:'A margem líquida é calculada sobre o preço. Informe o preço praticado para ver a margem real.',f:[
  ['margem','Margem líquida desejada','%',10],['pp','Preço praticado (opcional)','R$','']]}
];
const F=S.flatMap(s=>s.f);
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const num=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:4});
const pct=v=>new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2}).format(v)+'%';
const R=v=>isFinite(v)?brl.format(v):'—';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fmtDate=s=>s?s.split('-').reverse().join('/'):'';
const parse=v=>{v=String(v??'').trim();if(!v)return 0;if(v.includes(','))v=v.replace(/\./g,'').replace(',','.');else if(/^-?\d{1,3}(\.\d{3})+$/.test(v))v=v.replace(/\./g,'');const n=parseFloat(v);return isFinite(n)?n:0};
const slug=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'x';
const keyOf=(p,i,d)=>slug(p)+'__'+slug(i)+'__'+d;

$('fields').innerHTML=S.map(s=>`<fieldset><legend><span class="lt">${s.t}${s.h==='Valores por unidade.'?'':`<i class="inf" tabindex="0" title="${s.h}" aria-label="Como é calculado: ${s.h}">i</i>`}</span><span id="sum-${slug(s.t)}"></span></legend>${s.h==='Valores por unidade.'?'':`<p class="hint">${s.h}</p>`}<div class="grid">${s.f.map(([k,l,u,,tr])=>`<div class="fld"><label for="f_${k}">${l}</label><div class="inp"><input id="f_${k}" inputmode="decimal" data-k="${k}"><i>${u}</i></div>${tr?`<select id="t_${k}" aria-label="Tratamento do ${l}"><option value="soma">Soma ao custo</option><option value="credito">Crédito (abate)</option><option value="incluso">Já incluso na nota</option></select>`:''}${k==='verbaFixa'?'<select id="verbaTipo" aria-label="Tipo da verba"><option value="rs">R$ por unidade</option><option value="liq">% do custo líquido (nota)</option><option value="bruto">% do custo com impostos</option><option value="preco">% do preço de venda</option><option value="base">% de um valor informado</option></select><div class="inp vbase" id="verbaBaseBox" hidden><input id="verbaBase" inputmode="decimal" placeholder="Valor base" aria-label="Valor base da verba (R$ por unidade)"><i>R$</i></div>':''}${k==='bonifV'?'<select id="bonifTipo" aria-label="Tipo da bonificação"><option value="pct">% do preço de venda</option><option value="rs">R$ por unidade</option></select>':''}${k==='freteVenda'?'<select id="freteTipo" aria-label="Tipo do frete de entrega"><option value="pct">% do preço de venda</option><option value="rs">R$ por unidade</option></select>':''}${k==='isC'?'<select id="isCat" aria-label="Categoria do produto no IS">'+ISCAT.map(([id,l])=>`<option value="${id}">${l}</option>`).join('')+'</select><select id="isRed" aria-label="Redução de pequeno produtor"><option value="0">Sem redução</option><option value="10">Pequeno produtor −10%</option><option value="20">Pequeno produtor −20%</option><option value="40">Pequeno produtor −40%</option></select>':''}${k==='icmsC'?'<div class="inp rb" title="Redução da base de cálculo do ICMS da compra: % que sai da base. Ex.: 41,67% de redução com alíquota de 12% dá carga efetiva de 7%."><span>Red. BC</span><input id="redC" inputmode="decimal" placeholder="0" aria-label="Redução da base de cálculo do ICMS da compra (%)"><i>%</i></div><select id="icmsCBase" aria-label="Base do ICMS da compra"><option value="com">Base c/ CBS+IBS</option><option value="sem">Base s/ CBS+IBS</option></select>':''}${k==='icms'?'<div class="inp rb" title="Redução da base de cálculo do ICMS na venda dentro de SC: % que sai da base. Não se aplica às alíquotas interestaduais."><span>Red. BC</span><input id="redV" inputmode="decimal" placeholder="0" aria-label="Redução da base de cálculo do ICMS da venda (%)"><i>%</i></div><select id="icmsBase" aria-label="Base de cálculo do ICMS na venda"><option value="com">Base c/ CBS+IBS</option><option value="sem">Base s/ CBS+IBS</option></select>':''}${k==='st'?'<select id="stForma" aria-label="Forma de recolhimento do ICMS-ST"><option value="fonte">Recolhido na fonte</option><option value="compra">Pago na compra</option></select><button type="button" class="sm" id="stBtn">Calcular ICMS-ST</button>':''}</div>`).join('')}</div></fieldset>`).join('');

const TR=F.filter(f=>f[4]);
const UF12=['RS','PR','SP','MG','RJ'],UF7=['AC','AL','AM','AP','BA','CE','DF','ES','GO','MA','MT','MS','PA','PB','PE','PI','RN','RO','RR','SE','TO'];
const setRadio=(n,val)=>{const e=document.querySelector(`input[name=${n}][value=${val}]`);if(e)e.checked=true};
const getRadio=n=>document.querySelector(`input[name=${n}]:checked`).value;
$('exCat').innerHTML=EXCAT.map(([id,l])=>`<option value="${id}">${l}</option>`).join('');
let ORIG='SC',EMPA=null;
const SSE=['SP','RJ','MG','PR','RS','SC'];
/* FCP por UF – percentuais aceitos na NF-e (tabela ENCAT/Portal NF-e); AL, SE e RJ também têm adicional geral. Incide só sobre os produtos da lei de cada estado. */
const FCPUF={AC:0,AP:0,PA:0,SC:0,AL:1,SE:1,RJ:0,AM:2,BA:2,CE:2,DF:2,ES:2,GO:2,MA:2,MG:2,MS:2,MT:2,PB:2,PE:2,PI:2,PR:2,RN:2,RO:2,RR:0,RS:2,SP:2,TO:2};
const FCPTXT={AL:'1% ou 2%',SE:'1% ou 2%',AM:'1,2% ou 2%',RJ:'FECP de 2% já incluído nos 22% da alíquota interna (pode chegar a 4% em produtos específicos)',GO:'até 2%',MT:'até 2%',RR:'sem FCP na lei (a NF-e aceita até 2%)',AC:'não tem',AP:'não tem',PA:'não tem',SC:'não tem'};
const interRate=(o,d)=>SSE.includes(o)&&!SSE.includes(d)?7:12;
const ttdOf=e=>e&&e.e_ttdOn&&!regC(e).noIcms?{i:e.e_ttdInt!==''&&e.e_ttdInt!=null?parse(e.e_ttdInt):null,x:e.e_ttdInter!==''&&e.e_ttdInter!=null?parse(e.e_ttdInter):null,ved:e.e_ttdCred==='vedado'}:null;
const regC=e=>{const r=(e&&e.e_reg)||'',hib=/híbrido/.test(r),sn=!hib&&(/^Simples/.test(r)||r==='MEI'),exc=/excesso/.test(r);return{r,sn,hib,mei:r==='MEI',exc,das:sn||hib,noIcms:(sn||hib)&&!exc,pcOff:sn||hib,cbsOff:sn,real:r==='Lucro Real',pres:/Presumido|Arbitrado/.test(r)}};
const ufOpts=()=>{const cur=$('uf').value;$('uf').innerHTML=`<option value="${ORIG}">Dentro do estado (${ORIG})</option>`+Object.keys({AC:1,AL:1,AM:1,AP:1,BA:1,CE:1,DF:1,ES:1,GO:1,MA:1,MG:1,MS:1,MT:1,PA:1,PB:1,PE:1,PI:1,PR:1,RJ:1,RN:1,RO:1,RR:1,RS:1,SC:1,SE:1,SP:1,TO:1}).filter(u=>u!==ORIG).map(u=>`<option value="${u}">${u}</option>`).join('');$('uf').value=cur&&[...$('uf').options].some(o=>o.value===cur)?cur:ORIG};
ufOpts();
const TAB={AC:19,AL:20.5,AM:20,AP:18,BA:20.5,CE:20,DF:20,ES:17,GO:19,MA:23,MG:18,MS:17,MT:17,PA:19,PB:20,PE:20.5,PI:22.5,PR:19.5,RJ:22,RN:20,RO:19.5,RR:20,RS:17,SC:17,SE:19,SP:18,TO:20};

/* Alíquotas internas de ICMS por categoria de produto e UF: [alíquota, FCP]. Pesquisa em tabelas compiladas (Simtax, Tabela ICMS 2026); confira a lei de cada estado. Ausente = sem regra específica encontrada (usa a modal). */
const CATS=[['','Geral (alíquota modal)'],['cer','Cerveja e chope'],['vin','Vinho e espumante'],['des','Destilados e demais alcoólicas'],['ref','Refrigerante, isotônico e energético'],['agu','Água mineral'],['per','Perfume e água de colônia'],['cos','Cosméticos e maquiagem'],['hig','Higiene pessoal (xampu, sabonete, creme dental, desodorante)'],['lim','Limpeza (sabão, detergente)']];
const ICAT={
AC:{cer:[27,0],vin:[33,0],des:[33,0],ref:[25,0],agu:[25,0],per:[25,0],cos:[25,0]},
AL:{cer:[27,2],vin:[27,2],des:[27,2],per:[25,2],cos:[25,2]},
AM:{cer:[30,2],vin:[30,2],des:[30,2]},
AP:{cer:[29,0],vin:[29,0],des:[29,0],ref:[17,0],per:[29,0],cos:[29,0],hig:[12,0],lim:[12,0]},
BA:{cer:[25,2],vin:[25,2],des:[25,2],ref:[20.5,2],per:[25,2],cos:[20.5,2]},
CE:{cer:[28,2],vin:[28,2],des:[28,2],ref:[20,2],per:[20,2],cos:[20,2]},
DF:{cer:[29,2],vin:[29,2],des:[29,2],ref:[20,2]},
ES:{cer:[25,2],vin:[25,2],des:[25,2],per:[25,0],cos:[25,0]},
GO:{cer:[25,2],vin:[25,2],des:[25,2],ref:[19,2],per:[19,2],cos:[19,2]},
MA:{cer:[28.5,2],vin:[28.5,2],des:[28.5,2],ref:[23,2]},
MG:{cer:[23,2],vin:[25,2],des:[25,2],ref:[18,2],per:[25,2],cos:[25,2]},
MS:{cer:[28,2],vin:[28,2],des:[28,2],ref:[20,0],per:[20,2],cos:[20,0],hig:[17,0]},
MT:{cer:[25,2],vin:[25,2],des:[25,2],per:[25,2],cos:[25,2]},
PA:{cer:[30,0],vin:[30,0],des:[30,0],ref:[21,0]},
PB:{cer:[25,2],vin:[25,2],des:[25,2],ref:[20,2],per:[20,2],cos:[20,2]},
PE:{cer:[25,2],vin:[25,2],des:[25,2],ref:[20.5,2],agu:[20.5,2],per:[25,0],cos:[25,0]},
PI:{cer:[27,2],vin:[27,2],des:[27,2],ref:[22.5,2],per:[27,0],cos:[27,0]},
PR:{cer:[27,2,0,1],vin:[17.5,2,0,1],des:[27,2,0,1],ref:[18,2,0,1],agu:[17.5,2],per:[23,2],cos:[23,2]},
RJ:{cer:[17,2],vin:[37,2],des:[37,2],ref:[16,2],per:[37,2],cos:[37,2]},
RN:{cer:[27,2],vin:[27,2],des:[27,2],ref:[20,2],per:[27,0],cos:[27,0]},
RO:{cer:[34,2],vin:[37,2],des:[37,2],per:[25,0],cos:[25,0]},
RR:{cer:[25,0],vin:[25,0],des:[25,0],per:[25,0],cos:[25,0]},
RS:{cer:[25,2],vin:[17,2],des:[25,2],ref:[18,0],per:[25,2],cos:[25,2]},
SC:{cer:[25,0],vin:[25,0],des:[25,0],per:[25,0],cos:[25,0]},
SE:{cer:[25,2],vin:[25,2],des:[25,2],ref:[19,2],per:[25,2],cos:[25,1]},
SP:{cer:[20,2],vin:[25,0],des:[25,0],per:[25,0],cos:[25,0]},
TO:{cer:[27,2],vin:[27,2],des:[27,2],per:[27,2]}};
const FCPGER={AL:1,SE:1};
/* Tabela fiscal do usuário (UF × NCM ou categoria) tem prioridade; depois a pesquisa por categoria; por fim a modal. ICAT: [alíquota, FCP, redução BC %, tem ST] */
let TABF=[];
const ncmD=x=>String(x||'').replace(/\D/g,'');
const rateFor=(uf,cat,ncm)=>{const n=ncmD(ncm);let b=null;
 if(n)for(const r of TABF){if(r.uf!==uf&&r.uf!=='*')continue;const rn=ncmD(r.ncm);if(rn&&n.startsWith(rn)&&(!b||rn.length>ncmD(b.ncm).length))b=r}
 if(!b&&cat)b=TABF.find(r=>r.uf===uf&&r.cat===cat&&!ncmD(r.ncm))||null;
 if(b)return{a:+b.a||0,f:+b.f||0,rb:+b.rb||0,st:!!b.st,esp:true,src:'sua tabela'+(b.obs?' – '+b.obs:'')};
 const x=cat&&ICAT[uf]&&ICAT[uf][cat];
 return x?{a:x[0],f:x[1],rb:x[2]||0,st:!!x[3],esp:true,src:'pesquisa'}:{a:TAB[uf]||0,f:FCPGER[uf]||0,rb:0,st:false,esp:false,src:'modal'}};
const catRate=(uf,cat,ncm)=>rateFor(uf,cat,ncm==null?($('ncm')?$('ncm').value:''):ncm);
const efA=r=>r.a*(1-(r.rb||0)/100);
$('cat').innerHTML=CATS.map(([k,l])=>`<option value="${k}">${l}</option>`).join('');
const icmsSC=v=>(+v.icms||0)*(1-Math.min(100,+v.redV||0)/100);
const aliqUF=(v,uf)=>{if(regC(EMPA).noIcms)return 0;const T=ttdOf(EMPA),int=uf===ORIG||!uf;if(T&&int&&T.i!=null)return T.i;if(T&&!int&&T.x!=null)return T.x;return int?icmsSC(v):v.origem==='imp'?4:interRate(ORIG,uf)};
function modo(){
 {const C0=regC(EMPA);$('irBox').hidden=!(C0.real||C0.pres)}
 const pcOn=getRadio('pc')!=='nao',isOn=getRadio('isOn')==='sim';
 ['pisC','cofinsC','pis','cofins'].forEach(k=>$('f_'+k).closest('.fld').hidden=!pcOn);
 ['isC','isFix'].forEach(k=>$('f_'+k).closest('.fld').hidden=!isOn);
 const exOn=getRadio('exOn')==='sim';$('exBox').hidden=!exOn;$('exRedBox').hidden=!exOn;
 const st=getRadio('temST')==='sim';
 {const im=getRadio('origem')==='imp',ip=im&&getRadio('impTipo')==='propria';$('impTBox').hidden=!im;$('ipMsg').hidden=!ip;document.querySelector('.main').classList.toggle('ip',ip);$('btnSave').disabled=ip}
 $('ufBox').hidden=false;
 const fcpf=getRadio('cli')==='cpf'&&$('uf').value!==ORIG,dif=fcpf&&getRadio('difOn')==='sim';$('difOnBox').hidden=!fcpf;$('difBox').hidden=!dif;$('difBase').hidden=!dif;
 $('f_st').closest('.fld').hidden=!st;
 $('f_icms').disabled=st;
 $('t_icmsC').disabled=st;
 let nt=$('icmsCNote');if(!nt){nt=document.createElement('p');nt.id='icmsCNote';nt.className='hint';nt.style.margin='4px 0 0';$('t_icmsC').after(nt)}
 nt.textContent='';nt.hidden=true;$('t_icmsC').title=st?'Com ST, o crédito do ICMS da nota já é descontado no cálculo do ICMS-ST.':'';
 {const l=$('f_icms').closest('.fld').querySelector('label');l.textContent=st?'ICMS em '+ORIG+' (ST)':'ICMS em '+ORIG;l.title=st?'ICMS da venda dentro de '+ORIG+': já recolhido por ST':'ICMS da venda dentro do estado ('+ORIG+')'}
 {const semF=!FCPUF[ORIG]&&!FCPGER[ORIG],fi=document.querySelectorAll('input[name=fcp]');if(semF&&getRadio('fcp')==='sim')setRadio('fcp','nao');fi.forEach(i=>i.disabled=semF);const fb=fi[0].closest('.modo>div,.gi>div');if(fb){fb.title=semF?ORIG+' não cobra FCP. O FCP do destino (DIFAL) é aplicado conforme a categoria.':'FCP do estado da empresa ('+ORIG+') sobre este produto';fb.classList.toggle('off',semF)}}
 {const C=regC(EMPA),hide=(k,h)=>{const f=$('f_'+k);if(f)f.closest('.fld').hidden=h||f.closest('.fld').hidden};
  if(C.noIcms){hide('icms',true);hide('icmsC',!(st&&getRadio('temST')==='sim'&&$('stForma').value==='compra'))}else{$('f_icms').closest('.fld').hidden=false;$('f_icmsC').closest('.fld').hidden=false}
  if(C.pcOff)['pisC','cofinsC','pis','cofins'].forEach(k=>hide(k,true));
  {const g=document.querySelector('.modo input[name=pc]').closest('.gi>div,.modo>div');if(g)g.hidden=C.pcOff}
  {const cOff=C.cbsOff||getRadio('cbsOn')==='nao';['cbsC','ibsC','cbs','ibs'].forEach(k=>$('f_'+k).closest('.fld').hidden=cOff);const ex=document.querySelector('.modo input[name=exOn]').closest('.modo>div,.gi>div');if(ex)ex.hidden=cOff;const cb=document.querySelector('.modo input[name=cbsOn]').closest('.modo>div,.gi>div');if(cb)cb.hidden=C.cbsOff}
  const lo=$('f_outrosImp').closest('.fld').querySelector('label');lo.textContent=C.das?(C.mei?'DAS (MEI)':'DAS'):C.real?'Outros impostos':C.pres?'IRPJ/CSLL presumido':'Outros (IRPJ…)';lo.title=C.das?'Alíquota efetiva do DAS sobre a receita':C.real?'No Lucro Real o IRPJ e a CSLL são calculados sobre o lucro (veja a Composição); use este campo só para outros tributos sobre a receita':'Outros tributos sobre a receita (IRPJ/CSLL, DAS etc.)';
  $('t_icmsC').disabled=st||C.noIcms;}
}
let stp={};
const setVals=v=>{F.forEach(([k])=>{const x=v[k];$('f_'+k).value=x===''||x==null?'':num.format(x)});TR.forEach(([k,,,,d])=>$('t_'+k).value=v['t_'+k]||d);stp={...(v.stp||{})};setRadio('fcp',v.fcp||'nao');EMB=v.emb?{...v.emb}:null;$('verbaTipo').value=v.verbaTipo||'rs';$('verbaBase').value=v.verbaBase?num.format(v.verbaBase):'';setRadio('cbsOn',v.cbsOn||'sim');setRadio('irOn',v.irOn||'sim');CXD=(v.cxDef||[]).map(d=>({...d}));cxRender(v.cxVal||{});$('cat').value=v.cat||'';setRadio('origem',v.origem||'nac');setRadio('impTipo',v.impTipo||'nac');setRadio('temST',v.temST||'sim');setRadio('cli',v.cli||'cnpj');setRadio('difOn',v.difOn||'sim');$('stForma').value=v.stForma||'compra';$('icmsBase').value=v.icmsBase||'com';$('icmsCBase').value=v.icmsCBase||'com';$('freteTipo').value=v.freteTipo||'pct';$('bonifTipo').value=v.bonifTipo||'pct';$('fcpDest').value=v.fcpDest?num.format(v.fcpDest):'';$('redC').value=v.redC?num.format(v.redC):'';$('redV').value=v.redV?num.format(v.redV):'';setRadio('pc',v.pc||'sim');setRadio('exOn',v.exOn||'nao');exItem=v.exItem||null;exShow();$('exCat').value=v.exCat||'';$('exRed').value=v.exRed?num.format(v.exRed):'';setRadio('isOn',v.isOn||'nao');$('isCat').value=v.isCat||'';$('isRed').value=v.isRed||'0';$('uf').value=v.uf||'SC';$('aliqDest').value=num.format(v.aliqDest??TAB[$('uf').value]??0);$('difB').value=v.difBase||'unica';modo()};
const getVals=()=>({...Object.fromEntries(F.map(([k])=>[k,$('f_'+k).value.trim()===''?'':parse($('f_'+k).value)])),...Object.fromEntries(TR.map(([k])=>['t_'+k,$('t_'+k).value])),stp,cxDef:CXD.map(d=>({...d})),cxVal:Object.fromEntries(CXD.map(d=>[d.id,$('cx_'+d.id)?parse($('cx_'+d.id).value):0])),cbsOn:getRadio('cbsOn'),irOn:getRadio('irOn'),cat:$('cat').value,ncm:$('ncm').value,fcp:getRadio('fcp'),origem:getRadio('origem'),impTipo:getRadio('impTipo'),temST:getRadio('temST'),uf:$('uf').value,cli:getRadio('cli'),difOn:getRadio('difOn'),stForma:$('stForma').value,icmsBase:$('icmsBase').value,icmsCBase:$('icmsCBase').value,freteTipo:$('freteTipo').value,emb:EMB?{...EMB}:null,verbaTipo:$('verbaTipo').value,verbaBase:parse($('verbaBase').value),bonifTipo:$('bonifTipo').value,emp:window.__empOf?window.__empOf():null,fcpDest:parse($('fcpDest').value),redC:parse($('redC').value),redV:parse($('redV').value),pc:getRadio('pc'),exOn:getRadio('exOn'),exItem,exCat:$('exCat').value,exRed:parse($('exRed').value),isOn:getRadio('isOn'),isCat:$('isCat').value,isRed:$('isRed').value,aliqDest:parse($('aliqDest').value),difBase:$('difB').value});
const defaults={...Object.fromEntries(F.map(f=>[f[0],f[3]])),...Object.fromEntries(TR.map(f=>['t_'+f[0],f[4]]))};


/* ---------- custos personalizados (até 3 na compra e 3 na venda) ---------- */
let EMB=null;
const embFac=(e,u)=>!e||u==='un'||!u?1:u==='emb'?(+e.un||1):(+e.un||1)*(+e.plt||1);
const embTxt=e=>e&&e.un?e.nome+' c/'+num.format(e.un)+(e.plt?' · '+num.format(e.plt)+' '+e.nome.toLowerCase()+'s/palete'+(e.cam&&e.ncam?' ('+num.format(e.cam)+'×'+num.format(e.ncam)+')':''):''):'';
let CXD=[];const CXK='simuladorPrecos.custosPers',CXFS={compra:'c0',cimp:'c1',vimp:'c3',venda:'c4'},CXIMP=l=>l==='cimp'||l==='vimp';
const cxPadrao=()=>{try{return JSON.parse(localStorage.getItem(CXK)||'[]')}catch(e){return[]}};
const cxGuardar=()=>{try{localStorage.setItem(CXK,JSON.stringify(CXD))}catch(e){}};
function cxRender(vals){
 const keep=Object.fromEntries(CXD.map(d=>[d.id,$('cx_'+d.id)?$('cx_'+d.id).value:'']));
 document.querySelectorAll('.fld.cxf').forEach(x=>x.remove());
 for(const lado of['compra','venda','cimp','vimp']){const fs=document.querySelector('#fields>fieldset.'+CXFS[lado]);if(!fs)continue;const g=fs.querySelector('.grid');
  for(const d of CXD.filter(x=>x.lado===lado)){const el=document.createElement('div');el.className='fld cxf';const v0=vals&&vals[d.id]!=null?(vals[d.id]===''?'':num.format(+vals[d.id]||0)):(keep[d.id]||'');
   el.innerHTML=`<label for="cx_${d.id}" title="${esc(d.nome)} · ${CXIMP(lado)?(d.abate?'Benefício fiscal':'Imposto')+' · ':''}${d.tipo==='pct'?(lado==='compra'||lado==='cimp'?'% do custo líquido':'% do preço de venda'):'R$ por unidade'}${d.abate?' · abate':''}">${d.abate?'− ':''}${esc(d.nome)} <button type="button" class="cfgb" data-cxe="${d.id}" aria-label="Editar ${esc(d.nome)}">✎</button></label><div class="inp"><input id="cx_${d.id}" inputmode="decimal" data-cx="${d.id}" value="${esc(v0)}"><i>${d.tipo==='pct'?'%':'R$'}</i></div>`;g.appendChild(el)}
  let b=fs.querySelector('.cxadd');if(!b){b=document.createElement('button');b.type='button';b.className='cxadd';b.dataset.lado=lado;g.after(b)}
  const n=CXD.filter(x=>x.lado===lado).length;b.innerHTML=n>=3?'Limite atingido':'<span class="cxp">+</span> Adicionar '+(CXIMP(lado)?'imposto ou benefício fiscal':'custo personalizado')+' '+(lado==='compra'||lado==='cimp'?'na compra':'na venda')+' <small>('+n+'/3)</small>';b.disabled=n>=3;b.hidden=n>=3}
 setTimeout(()=>{try{fitIn()}catch(e){}},30)}
{const ov=document.createElement('div');ov.className='ov';ov.id='cxOv';ov.hidden=true;
 ov.innerHTML='<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="cxTit" style="max-width:480px"><h2 id="cxTit">Custo personalizado</h2><p class="nota" id="cxSub" style="margin:0 0 12px"></p><div class="pf" style="grid-template-columns:1fr 1fr"><div style="grid-column:1/-1"><label for="cxNome">Nome do campo</label><input id="cxNome" maxlength="40" placeholder="Ex.: Taxa de armazenagem"></div><div><label for="cxTipo">Tipo</label><select id="cxTipo"><option value="pct">Percentual (%)</option><option value="rs">Valor fixo (R$ por unidade)</option></select></div><div><label for="cxEf" id="cxEfL">Efeito</label><select id="cxEf"><option value="">Soma (aumenta o custo)</option><option value="1">Abate (reduz o custo)</option></select></div><p class="nota" id="cxBase" style="grid-column:1/-1;margin:0"></p></div><div class="acts"><button type="button" id="cxDel" hidden>Remover campo</button><span style="flex:1"></span><button type="button" id="cxX">Cancelar</button><button type="button" class="pri" id="cxOk">Salvar</button></div></div>';
 document.body.appendChild(ov);let ed=null,lado='compra';
 const base=()=>{const im=CXIMP(lado),cp=lado==='compra'||lado==='cimp';$('cxBase').textContent=(im?($('cxEf').value==='1'?'Benefício fiscal: reduz a carga (ex.: crédito presumido, isenção parcial, redução de base, incentivo). ':'Imposto ou taxa adicional (ex.: taxa estadual, contribuição, adicional de alíquota). '):'')+($('cxTipo').value==='pct'?(cp?'Percentual calculado sobre o custo líquido da nota.':'Percentual calculado sobre o preço de venda (como a comissão).'):(cp?'Valor em R$ por unidade somado ao custo.':'Valor em R$ por unidade (como o frete de entrega em R$).'))};
 $('cxTipo').addEventListener('change',base);$('cxEf').addEventListener('change',base);
 const abrir=(l,id)=>{lado=l;ed=id?CXD.find(d=>d.id===id):null;const im=CXIMP(lado);$('cxTit').textContent=(ed?'Editar ':'Novo ')+(im?'imposto / benefício fiscal':'custo personalizado');$('cxSub').textContent=({compra:'Entra no custo do produto (compra).',venda:'Entra nos custos de venda.',cimp:'Entra nos impostos da compra (custo do produto).',vimp:'Entra nos impostos sobre a venda.'})[lado];$('cxEfL').textContent=im?'Natureza':'Efeito';$('cxEf').options[0].text=im?'Imposto / taxa (aumenta)':'Soma (aumenta o custo)';$('cxEf').options[1].text=im?'Benefício fiscal (reduz)':'Abate (reduz o custo)';$('cxNome').placeholder=im?'Ex.: Crédito presumido, Taxa estadual':'Ex.: Taxa de armazenagem';$('cxNome').value=ed?ed.nome:'';$('cxTipo').value=ed?ed.tipo:'pct';$('cxEf').value=ed&&ed.abate?'1':'';$('cxDel').hidden=!ed;base();ov.hidden=false;$('cxNome').focus()};
 $('fields').addEventListener('click',e=>{const a=e.target.closest('.cxadd');if(a){e.preventDefault();abrir(a.dataset.lado);return}const b=e.target.closest('[data-cxe]');if(b){e.preventDefault();const d=CXD.find(x=>x.id===b.dataset.cxe);if(d)abrir(d.lado,d.id)}});
 const fechar=()=>{ov.hidden=true};$('cxX').addEventListener('click',fechar);ov.addEventListener('click',e=>{if(e.target===ov)fechar()});
 $('cxOk').addEventListener('click',()=>{const nome=$('cxNome').value.trim();if(!nome){$('cxNome').focus();return}
  if(ed){Object.assign(ed,{nome,tipo:$('cxTipo').value,abate:$('cxEf').value==='1'})}else{if(CXD.filter(x=>x.lado===lado).length>=3)return;CXD.push({id:'x'+Date.now().toString(36),lado,nome,tipo:$('cxTipo').value,abate:$('cxEf').value==='1'})}
  cxGuardar();cxRender();fechar();render();const nw=CXD[CXD.length-1];if(!ed&&$('cx_'+nw.id))$('cx_'+nw.id).focus()});
 $('cxDel').addEventListener('click',()=>{if(!ed)return;CXD=CXD.filter(x=>x!==ed);cxGuardar();cxRender();fechar();render()});
 $('fields').addEventListener('focusout',e=>{const i=e.target;if(i.dataset.cx&&i.value.trim()!=='')i.value=num.format(parse(i.value))});
}
function icmsCompra(v){const c=+v.custo||0,a=(+v.icmsC||0)/100*(1-Math.min(100,+v.redC||0)/100),pC=v.pc==='nao'?0:((+v.pisC||0)+(+v.cofinsC||0))/100,k=((+v.cbsC||0)+(+v.ibsC||0))/100*(1-pC)*(v.exOn==='sim'?Math.max(0,1-(+v.exRed||0)/100):1),use=(v.temST!=='sim'||v.stForma==='compra')&&v.icmsCBase==='sem';return use?c*a*(1-k)/(1-a*k):c*a}
function calc(v,aliq,uf){
 const pcOn=v.pc!=='nao',isOn=v.isOn==='sim';
 const exF=v.exOn==='sim'?Math.max(0,1-(+v.exRed||0)/100):1;
 const C=regC(EMPA),off=new Set([...(C.noIcms?['icms']:[]),...(C.pcOff?['pis','cofins','pisC','cofinsC']:[]),...(C.cbsOff||v.cbsOn==='nao'?['cbs','ibs','cbsC','ibsC']:[]),...(C.pres&&v.irOn==='nao'?['outrosImp']:[])]);
 const n=k=>off.has(k)||(!pcOn&&['pis','cofins','pisC','cofinsC'].includes(k))||(!isOn&&['isC','isFix'].includes(k))?0:['cbs','ibs','cbsC','ibsC'].includes(k)?(+v[k]||0)*exF:+v[k]||0,c=n('custo'),comST=v.temST==='sim',cpf=v.cli==='cpf';
 if(uf==null)uf=v.uf;
 const fora=!!uf&&uf!==ORIG;
 if(aliq==null)aliq=comST&&!fora?0:aliqUF(v,uf);
 const fcpOn=v.fcp==='sim',T=ttdOf(EMPA);
 const cat=v.cat||'',crO=catRate(ORIG,cat,v.ncm),crD=catRate(uf,cat,v.ncm),useR=crO.src!=='modal'||!!cat;
 const fcpI=fcpOn&&!fora&&!comST&&!C.noIcms?(useR?crO.f:(EMPA&&EMPA.e_fcp!==''&&EMPA.e_fcp!=null?parse(EMPA.e_fcp):(FCPUF[ORIG]||0))):0;aliq+=fcpI;
 const fcpD=cpf&&fora?(uf===v.uf&&v.fcpDest?n('fcpDest'):(crD.src!=='modal'||cat?crD.f:(fcpOn?(FCPUF[uf]||0):0))):0,di=(uf===v.uf?n('aliqDest'):(crD.src!=='modal'||cat?efA(crD):(TAB[uf]||0)))+fcpD;
 const aD=(C.noIcms||T)&&fora?(v.origem==='imp'?4:interRate(ORIG,uf)):aliq;
 const dif=cpf&&fora&&v.difOn!=='nao'?Math.max(0,v.difBase==='dupla'?(1-aD/100)*di/(100-di)*100-aD:di-aD):0;
 const fRS=v.freteTipo==='rs',fGross=fRS?n('freteVenda'):0;
 const cr=cpf&&!C.noIcms?(fora?interRate(ORIG,uf):(TAB[ORIG]||17)):0,freteCred=(fRS?0:n('freteVenda'))*cr/100,fCredRS=fGross*cr/100,bRS=v.bonifTipo==='rs',bGross=bRS?n('bonifV'):0,fixo=fGross-fCredRS+bGross+(v.cxDef||[]).filter(d=>(d.lado==='venda'||d.lado==='vimp')&&d.tipo==='rs').reduce((a,d)=>a+(+(v.cxVal||{})[d.id]||0)*(d.abate?-1:1),0);
 const stFonte=comST&&v.stForma==='fonte',icmsV=icmsCompra(v),base=c-icmsV-(stFonte?n('st'):0);
 const pisV=base*n('pisC')/100,cofV=base*n('cofinsC')/100;
 const isV=n('isC')/100*Math.max(0,c-icmsV-pisV-cofV)+n('isFix'),baseCI=base-pisV-cofV+isV;
 const tx=[['IPI',c*n('ipiC')/100,'ipiC'],['IS',isV,'is'],['ICMS-ST',comST?n('st'):0,'st'],['ICMS',icmsV,'icmsC'],['PIS',pisV,'pisC'],['COFINS',cofV,'cofinsC'],['CBS',baseCI*n('cbsC')/100,'cbsC'],['IBS',baseCI*n('ibsC')/100,'ibsC']]
  .map(([l,x,k])=>({l,x,t:k==='is'?'soma':(comST||C.noIcms||(T&&T.ved))&&k==='icmsC'?'incluso':(v['t_'+k]||defaults['t_'+k])})).filter(o=>o.x&&!(C.pcOff&&['PIS','COFINS'].includes(o.l))&&!((C.cbsOff||v.cbsOn==='nao')&&['CBS','IBS'].includes(o.l)));
 const soma=tx.filter(o=>o.t==='soma').reduce((a,o)=>a+o.x,0),cred=tx.filter(o=>o.t==='credito').reduce((a,o)=>a+o.x,0);
 const CXd=v.cxDef||[],CXv=v.cxVal||{},cxAmt=d=>(+CXv[d.id]||0),cxC=CXd.filter(d=>d.lado==='compra'||d.lado==='cimp').map(d=>({d,x:(d.tipo==='pct'?c*cxAmt(d)/100:cxAmt(d))*(d.abate?-1:1)})).filter(o=>o.x),cxV=CXd.filter(d=>d.lado==='venda'||d.lado==='vimp').map(d=>({d,p:d.tipo==='pct'?cxAmt(d)*(d.abate?-1:1):0,x:d.tipo==='rs'?cxAmt(d)*(d.abate?-1:1):0})).filter(o=>o.p||o.x);
 const bruto=c+soma+n('frete')+n('outrosCusto')+cxC.reduce((a,o)=>a+o.x,0);
 const vT=v.verbaTipo||'rs',vX=n('verbaFixa'),verbV=vT==='rs'?vX:vT==='base'?(+v.verbaBase||0)*vX/100:vT==='liq'?c*vX/100:vT==='bruto'?(c+soma+n('frete')+n('outrosCusto'))*vX/100:0,verbPP=vT==='preco'?vX:0;
 const verb=c*(n('rebate')+n('descFin'))/100+verbV+(+v.verbaPed||0);
 const liq=bruto-cred-verb;
 const imp=['icms','pis','cofins','cbs','ibs','outrosImp'],ven=['comissao','freteVenda','cartao','inadimp','mkt','adm','retorno','bonifV'];
 const pV=(n('pis')+n('cofins'))/100,cI=(n('cbs')+n('ibs'))/100*(1-pV),aI=aliq/100,aliqEf=v.icmsBase==='sem'?aI*(1-cI)/(1-aI*cI)*100:aliq;
 const fIcms=1-aliqEf/100,stPc=comST&&!fora?n('st'):0,pcSt=stPc*(n('pis')+n('cofins'))/100;
 const ef=k=>k==='icms'?aliqEf:['pis','cofins'].includes(k)?n(k)*fIcms:['cbs','ibs'].includes(k)?n(k)*fIcms*(1-pV):n(k);
 const pImp=imp.reduce((a,k)=>a+ef(k),0)+dif+cxV.filter(o=>o.d.lado==='vimp').reduce((a,o)=>a+o.p,0),pVen=ven.reduce((a,k)=>a+((k==='freteVenda'&&fRS)||(k==='bonifV'&&bRS)?0:n(k)),0)-freteCred-verbPP+cxV.filter(o=>o.d.lado==='venda').reduce((a,o)=>a+o.p,0),pM=n('margem');
 const irOff=v.irOn==='nao',irpjR=C.real&&!irOff?parse(EMPA.e_irpj):0,csllR=C.real&&!irOff?parse(EMPA.e_csll):0,ir=irpjR+csllR,mL=ir>0&&ir<100?pM/(1-ir/100):pM;
 const tot=pImp+pVen+mL;
 const fx=fixo-pcSt,ok=tot<100&&liq+fx>0;
 const preco=ok?(liq+fx)/(1-tot/100):NaN;
 const eq=pImp+pVen<100?(liq+fx)/(1-(pImp+pVen)/100):NaN;
 return {verbPP,vT,stPc,pcSt,cxC,cxV,crD,crO,T,aD,C,fcpI,fcpD,ir,irpjR,csllR,mL,lair:preco*mL/100,bRS,bGross,fRS,fGross,fCredRS,fixo:fixo-pcSt,isV,aliq,comST,cpf,fora,uf,di,dif,cr,freteCred,c,tx,soma,bruto,cred,verb,liq,imp,ven,ef,pImp,pVen,pM,tot,ok,preco,eq,lucro:preco*pM/100,n};
}
const lab=k=>F.find(f=>f[0]===k)[1];
const STFORA='Com ST, fora de SC o ICMS da venda é calculado normal (4%, 7% ou 12%), sem crédito, porque o crédito da compra já foi usado no ST pago em SC. Se o produto estiver sujeito a ST no estado de destino, poderá haver ICMS-ST a recolher para esse estado (não incluído no preço).';
function renderDest(v,r,dig){
 const imp=v.origem==='imp';
 const cpfB=v.cli==='cpf',C=r.C;
 const ufs=[ORIG,...Object.keys(TAB).filter(u=>u!==ORIG).sort()];
 const cur=v.uf||ORIG,G=new Map();
 for(const u of ufs){const x=calc(v,null,u),k=[x.aliq.toFixed(4),x.dif.toFixed(4),x.ok?x.preco.toFixed(2):'-',isFinite(x.eq)?x.eq.toFixed(2):'-'].join('|');if(!G.has(k))G.set(k,{x,ufs:[]});G.get(k).ufs.push(u)}
 const rows=[...G.values()].sort((a,b)=>(a.ufs.includes(ORIG)?-1:b.ufs.includes(ORIG)?1:(a.x.preco||0)-(b.x.preco||0)));
 const nm=us=>us.length===ufs.length?'Todos os estados':us.includes(ORIG)?'Dentro do estado ('+ORIG+')'+(r.comST?' – ST já recolhido':'')+(us.length>1?' e '+us.filter(u=>u!==ORIG).join(', '):''):us.join(', ');
 $('dest').innerHTML=`<table class="dest"><thead><tr><th>${cpfB?'Destino (venda a CPF)':'Preço por destino'}</th><th class="n">ICMS</th>${cpfB?'<th class="n">DIFAL</th>':''}<th class="n">Preço</th><th class="n">Break even</th></tr></thead><tbody>${rows.map(({x,ufs:us})=>`<tr class="${us.includes(cur)?'on':''}"><td>${esc(nm(us))}</td><td class="n">${C.noIcms?'DAS':pct(x.aliq)}</td>${cpfB?`<td class="n">${x.dif?pct(x.dif):'—'}</td>`:''}<td class="n">${x.ok?R(x.preco):'—'}</td><td class="n">${R(x.eq)}</td></tr>`).join('')}</tbody></table><p class="nota">${C.noIcms?'ICMS dentro do DAS em todos os destinos. ':v.origem==='imp'?'Importado: alíquota interestadual de 4%. ':'Interestadual a partir de '+ORIG+': '+(SSE.includes(ORIG)?'12% para Sul/Sudeste (exceto ES) e 7% para os demais.':'12% para todos os estados.')+' '}${cpfB&&v.difOn!=='nao'?'DIFAL pela alíquota interna de cada destino'+(+v.fcpDest?' (FCP só no destino selecionado)':'')+'. ':''}Margem usada: ${pct(+v.margem||0)}${dig?' (a margem real do preço digitado)':''}.${r.comST?' '+STFORA.replace(/SC/g,ORIG):''}</p>`;
}
function render(){
 const v=getVals(),r=calc(v);
 $('stBtn').hidden=v.stForma!=='compra';
 $('icmsCBase').hidden=v.temST==='sim'&&v.stForma!=='compra';
 $('sum-'+slug(S[0].t)).textContent=R(r.c+r.n('frete')+r.n('outrosCusto')+r.cxC.filter(o=>o.d.lado==='compra').reduce((a,o)=>a+o.x,0));
 {const ci=r.cxC.filter(o=>o.d.lado==='cimp').reduce((a,o)=>a+o.x,0);$('sum-'+slug(S[1].t)).textContent='+ '+R(r.soma+Math.max(0,ci))+'  − '+R(r.cred+Math.max(0,-ci))}
 $('sum-'+slug(S[2].t)).textContent='− '+R(r.verb)+(r.verbPP?' − '+pct(r.verbPP)+' do preço':'');
 {const vi=r.cxV.filter(o=>o.d.lado==='vimp').reduce((a,o)=>a+o.x,0)-r.pcSt;$('sum-'+slug(S[3].t)).textContent=pct(r.pImp)+(vi>0?' + '+R(vi):vi<0?' − '+R(-vi):'')}
 {const fx=r.fixo+r.pcSt-r.cxV.filter(o=>o.d.lado==='vimp').reduce((a,o)=>a+o.x,0);$('sum-'+slug(S[4].t)).textContent=pct(r.pVen)+(fx>0.0001?' + '+R(fx):fx<-0.0001?' − '+R(-fx):'')}
 $('f_freteVenda').nextElementSibling.textContent=v.freteTipo==='rs'?'R$':'%';$('f_verbaFixa').nextElementSibling.textContent=(v.verbaTipo||'rs')==='rs'?'R$':'%';$('verbaBaseBox').hidden=v.verbaTipo!=='base';{const lb=document.querySelector('label[for=f_verbaFixa]');if(lb)lb.textContent=(v.verbaTipo||'rs')==='rs'?'Verba (R$)':'Verba (%)';$('verbaBase').placeholder='Valor base R$'}$('f_bonifV').nextElementSibling.textContent=v.bonifTipo==='rs'?'R$':'%';
 $('sum-'+slug(S[5].t)).textContent='';
 if(!r.ok){
  $('preco').textContent='—';$('be').textContent='—';['kMarkup','kLucro','kEq'].forEach(k=>$(k).textContent='—');
  $('bar').innerHTML='';$('leg').innerHTML='';$('carga').innerHTML='';
  $('det').innerHTML=`<div class="err">${r.liq<=0?'O custo final ficou zero ou negativo: confira o custo líquido, créditos e verbas.':'Impostos + custos de venda + margem somam '+pct(r.tot)+'. A soma precisa ficar abaixo de 100% para existir um preço.'}</div>`;
  $('real').innerHTML='';$('dest').innerHTML='';return r;
 }
 const Ps=r.preco,pp0=+v.pp||0,P=pp0>0?pp0:Ps,lairD=pp0>0?P-r.liq-r.fixo-P*(r.pImp+r.pVen)/100:r.lair,irD=r.ir&&lairD>0?lairD*r.ir/100:0,lucroD=lairD-irD,mD=pp0>0?lucroD/P*100:r.pM,vxI=r.cxV.filter(o=>o.d.lado==='vimp').reduce((a,o)=>a+o.x,0)-r.pcSt,vImp=P*r.pImp/100+irD+vxI,vVen=P*r.pVen/100+r.fixo-vxI;
 $('precoLab').textContent=pp0>0?'Preço praticado (digitado)':'Preço de venda sugerido (margem de '+pct(r.pM)+')';
 $('preco').textContent=R(P);
 $('kMarkup').textContent=num.format(+(P/r.liq).toFixed(3))+'×';
 $('kLucro').textContent=R(lucroD);
 $('kEq').textContent=R(r.eq);$('be').textContent=R(r.eq);
 const impC=r.tx.filter(o=>o.t!=='credito').reduce((a,o)=>a+o.x,0)+r.cxC.filter(o=>o.d.lado==='cimp').reduce((a,o)=>a+o.x,0),tribT=impC+vImp;
 const seg=[['Produto (sem impostos)',r.liq-impC,'var(--g1)'],['Impostos',tribT,'var(--t1)'],['Custos de venda',vVen,'var(--g3)'],['Lucro',Math.max(0,lucroD),'var(--acc)']];
 $('carga').innerHTML=`<b>${pct(tribT/P*100)}</b><span>do preço é imposto (${R(tribT)} por unidade): ${pct(impC/P*100)} na compra, que já vem do fornecedor, e ${pct(vImp/P*100)} na venda${irD?' (com IRPJ/CSLL de '+R(irD)+')':''}${impC?' · Na compra: '+r.tx.filter(o=>o.t!=='credito').map(o=>o.l+(o.t==='incluso'?' (dentro da nota)':'')+' '+R(o.x)).join(', '):''}</span>`;
 {const pb=$('pdBan');if(pb&&!pb.hidden&&window.__pbUnUI)window.__pbUnUI();}
 {const el=$('embLine');if(el){const P0=(+v.pp>0?+v.pp:r.preco);if(EMB&&EMB.un){const pe=P0*EMB.un,pp=EMB.plt?pe*EMB.plt:NaN;el.innerHTML=`<span>📦 ${esc(embTxt(EMB))}</span> <b>${esc(EMB.nome)}: ${R(pe)}</b>${EMB.plt?` <b>Palete: ${R(pp)}</b>`:''} <button type="button" class="lnk" id="embEd">editar</button>`}else el.innerHTML='<button type="button" class="lnk" id="embEd" style="margin:0">📦 Definir embalagem e paletização</button>'}}
 {let w=$('irCmp');if(!w){w=document.createElement('p');w.id='irCmp';w.className='ircmp';$('carga').after(w)}const C1=r.C,on=v.irOn!=='nao';
  if(!(C1.real||C1.pres)){w.hidden=true}else{const o=calc({...v,irOn:on?'nao':'sim'}),pc=on?r.preco:o.preco,ps=on?o.preco:r.preco,lab=C1.real?'IRPJ/CSLL sobre o lucro ('+pct(parse(EMPA.e_irpj)+parse(EMPA.e_csll))+')':'IRPJ/CSLL presumido ('+pct(parse(EMPA.e_presIR))+' da receita)';
   w.hidden=false;w.innerHTML=`<span>${esc(lab)}</span> <b class="${on?'on':''}">Com: ${R(pc)}</b> <b class="${on?'':'on'}">Sem: ${R(ps)}</b> <span>diferença ${R(pc-ps)}${isFinite(pc)&&pc?' ('+pct((pc-ps)/pc*100)+')':''}</span>`}}
 {let w=$('stw');if(!w){w=document.createElement('p');w.id='stw';w.className='nota';w.style.cssText='color:var(--acc);margin:6px 0 0;line-height:1.3';$('carga').after(w)}w.hidden=!(r.comST&&r.fora&&!r.C.noIcms);w.title=STFORA.replace(/SC/g,ORIG);w.textContent='⚠ Fora de '+ORIG+': ICMS '+pct(r.aliq)+' sem crédito (já usado no ST de '+ORIG+').'+(r.crD&&r.crD.st?'':' Pode haver ST no destino (fora do preço).')}
 {let d=$('difw');if(!d){d=document.createElement('div');d.id='difw';d.className='difw';$('stw').after(d)}
  if(r.cpf&&r.fora&&v.difOn!=='nao'&&!r.C.noIcms||r.cpf&&r.fora&&r.dif){const di0=r.di-r.fcpD;d.hidden=false;d.innerHTML=`<b>DIFAL ${esc(r.uf)}: ${R(P*r.dif/100)}/un. (${pct(r.dif)})</b> <span>= interna ${pct(di0)}${r.fcpD?' + FCP '+pct(r.fcpD):''} − interestadual ${pct(r.aD)}${v.difBase==='dupla'?', base dupla':''}, recolhido para ${esc(r.uf)}</span>`}
  else if(r.cpf&&r.fora&&v.difOn==='nao'){d.hidden=false;d.innerHTML='<b>DIFAL desligado</b> <span>venda interestadual a consumidor normalmente tem DIFAL.</span>'}
  else d.hidden=true}
 {let w=$('stdw');if(!w){w=document.createElement('p');w.id='stdw';w.className='nota';w.style.cssText='color:var(--acc);margin:6px 0 0;line-height:1.3';$('difw').after(w)}const on=r.fora&&r.crD&&r.crD.st;w.hidden=!on;if(on){w.textContent='⚠ '+r.uf+': produto com ICMS-ST no destino (ST a reter ou antecipar; fora do preço).';w.title='Fonte: '+r.crD.src}}
 $('bar').innerHTML=seg.map(([l,x,c])=>`<div title="${l}: ${R(x)}" style="width:${x/P*100}%;background:${c}"></div>`).join('');
 $('leg').innerHTML=seg.map(([l,x,c])=>`<span style="--c:${c}">${l} ${pct(x/P*100)}</span>`).join('');
 const row=(l,x,p,cls='')=>`<tr class="${cls}"><td>${l}</td><td class="n">${p==null?'':pct(p)}</td><td class="n">${R(x)}</td></tr>`;
 const n=r.n;
 $('det').innerHTML=`<table><thead><tr><th>Composição</th><th class="n">% do preço</th><th class="n">R$ / un.</th></tr></thead><tbody>
 ${row('Custo líquido (nota)',r.c,null,'sub')}
 ${r.tx.filter(o=>o.t==='soma').map(o=>row('+ '+o.l,o.x,null,'sub')).join('')}${n('frete')?row('+ Frete de compra',n('frete'),null,'sub'):''}${n('outrosCusto')?row('+ Outros custos',n('outrosCusto'),null,'sub'):''}${r.cxC.map(o=>row((o.x<0?'− ':'+ ')+esc(o.d.nome)+(o.d.lado==='cimp'?(o.d.abate?' (benefício fiscal)':' (imposto)'):''),o.x,null,'sub')).join('')}
 ${(()=>{const cr=r.tx.filter(o=>o.t==='credito');return cr.length>2?row('− Créditos ('+cr.map(o=>o.l).join(', ')+')',-cr.reduce((a,o)=>a+o.x,0),null,'sub'):cr.map(o=>row('− Crédito de '+o.l,-o.x,null,'sub')).join('')})()}${r.verb?row('− Verbas da indústria',-r.verb,null,'sub'):''}
 ${row('Custo final',r.liq,r.liq/P*100,'tot')}
 ${r.dif?row('DIFAL – '+esc(r.uf)+' ('+pct(r.di)+(r.fcpD?' c/ FCP':'')+' − '+pct(r.aliq)+(v.difBase==='dupla'?', base dupla':'')+')',P*r.dif/100,r.dif):''}
 ${r.imp.filter(k=>r.ef(k)&&!(k==='ibs'&&r.ef('cbs'))).map(k=>k==='cbs'&&r.ef('ibs')?row('CBS + IBS ('+pct(r.ef('cbs'))+' + '+pct(r.ef('ibs'))+')'+(v.exOn==='sim'&&+v.exRed?' – redução '+pct(+v.exRed):''),P*(r.ef('cbs')+r.ef('ibs'))/100,r.ef('cbs')+r.ef('ibs')):row(k==='icms'?'ICMS ('+(r.T&&(r.fora?r.T.x!=null:r.T.i!=null)?'carga TTD ':'')+pct(r.aliq-r.fcpI)+(r.fcpI?' + FCP '+pct(r.fcpI):'')+(r.fora?' – '+r.uf:'')+')':k==='outrosImp'?$('f_outrosImp').closest('.fld').querySelector('label').textContent:lab(k)+(['cbs','ibs'].includes(k)&&v.exOn==='sim'&&+v.exRed?' (redução '+pct(+v.exRed)+')':'')+(['pis','cofins'].includes(k)&&r.stPc?' (base sem ICMS e sem ICMS-ST de '+R(r.stPc)+')':''),P*r.ef(k)/100-(['pis','cofins'].includes(k)?r.stPc*r.n(k)/100:0),(P*r.ef(k)/100-(['pis','cofins'].includes(k)?r.stPc*r.n(k)/100:0))/P*100)).join('')}
 ${r.ven.filter(k=>n(k)).map(k=>k==='freteVenda'&&r.fRS?row('Frete de entrega (R$ por unidade)',r.fGross,r.fGross/P*100):k==='bonifV'&&r.bRS?row('Bonificação ao cliente (R$ por unidade)',r.bGross,r.bGross/P*100):row(lab(k),P*n(k)/100,n(k))).join('')}
 ${r.verbPP?row('− Verba da indústria ('+pct(r.verbPP)+' do preço de venda)',-P*r.verbPP/100,-r.verbPP):''}${r.cxV.map(o=>{const nm=esc(o.d.nome)+(o.d.lado==='vimp'?(o.d.abate?' (benefício fiscal)':' (imposto)'):'');return o.x?row(nm+' (R$ por unidade)',o.x,o.x/P*100):row(nm,P*o.p/100,o.p)}).join('')}
 ${r.freteCred?row('− Crédito de ICMS do frete ('+r.cr+'%)',-P*r.freteCred/100,-r.freteCred):''}${r.fCredRS?row('− Crédito de ICMS do frete ('+r.cr+'%)',-r.fCredRS,-r.fCredRS/P*100):''}
 ${irD?row('IRPJ + CSLL ('+pct(r.irpjR)+' + '+pct(r.csllR)+' do lucro de '+R(lairD)+')',irD,irD/P*100):''}
 ${row('Lucro líquido',lucroD,mD)}
 ${row('Preço de venda',P,100,'tot')}
 </tbody></table>`;
 if(pp0>0){
  const dif=(P/Ps-1)*100;
  $('real').innerHTML=`<div class="real"><p class="lab">Margem real com o preço digitado</p><b style="color:${mD<0?'var(--acc)':'inherit'}">${pct(mD)}</b><div style="font-size:15px">Lucro de ${R(lucroD)} por unidade · preço sugerido para a margem de ${pct(r.pM)}: ${R(Ps)} (o digitado está ${dif>=0?pct(dif)+' acima':pct(-dif)+' abaixo'})</div></div>`;
 }else $('real').innerHTML='';
 renderDest(pp0>0?{...v,margem:mD}:v,r,pp0>0);fitDest();
 return r;
}

/* ---------- armazenamento ---------- */
let selIds=new Set();
let items=[],store=null,current=null,pending=null;
const LS='simuladorPrecos.v1';
const lsAll=()=>{try{return JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){return {}}};
const lsPut=o=>{try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}};
function useLocal(note){
 store={local:true,
  save:async(id,d)=>{const o=lsAll();o[id]=d;lsPut(o);loadLocal()},
  del:async id=>{const o=lsAll();delete o[id];lsPut(o);loadLocal()}};
 $('status').textContent=note;loadLocal();
}
function loadLocal(){items=Object.entries(lsAll()).map(([id,d])=>({id,...d}));renderList()}

const timer=setTimeout(()=>{if(!store)useLocal('Salvo neste aparelho')},12000);
(async()=>{
 let db=null;
 try{db=await window.claude?.use?.('db')}catch(e){}
 if(store)return;
 clearTimeout(timer);
 if(!db){useLocal('Salvo neste aparelho');return}
 const col=db.collection('simulacoes');
 store={save:(id,d)=>db.doc('simulacoes/'+id).set(d),del:id=>db.doc('simulacoes/'+id).delete()};
 $('status').textContent='Simulações salvas na nuvem';
 let got=false;
 const t=setTimeout(()=>{if(!got){$('lista').innerHTML='<div class="empty">Não foi possível carregar as simulações agora. Tente abrir a página novamente mais tarde.</div>'}},10000);
 col.onSnapshot(s=>{got=true;clearTimeout(t);items=s.docs.map(d=>({id:d.id,...d.data()}));renderList()},
  e=>{clearTimeout(t);$('lista').innerHTML='<div class="empty">Erro ao carregar simulações salvas.</div>'});
})();

/* ---------- lista ---------- */
function filtered(){
 const b=slug($('fBusca').value.trim()),i=$('fInd').value,g=$('fGrp').value,de=$('fDe').value,ate=$('fAte').value;
 return items.filter(x=>(!$('fBusca').value.trim()||slug([x.produto,x.marca,x.grupo,x.gtin,x.erp,x.ncm].join(' ')).includes(b))&&(!i||x.industria===i)&&(!g||(x.grupo||'')===g)&&(!de||x.data>=de)&&(!ate||x.data<=ate))
  .sort((a,b)=>(b.data||'').localeCompare(a.data||'')||String(a.produto).localeCompare(String(b.produto),'pt-BR'));
}
function renderList(){
 const inds=[...new Set(items.map(x=>x.industria).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 {const uniq=k=>[...new Set(items.map(x=>(x[k]||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));const gs=uniq('grupo'),gc=$('fGrp').value;$('fGrp').innerHTML='<option value="">Todos</option>'+gs.map(g=>`<option${g===gc?' selected':''}>${esc(g)}</option>`).join('');$('grpList').innerHTML=gs.map(g=>`<option value="${esc(g)}">`).join('');$('marList').innerHTML=uniq('marca').map(g=>`<option value="${esc(g)}">`).join('')}
 const sel=$('fInd'),cur=sel.value;
 sel.innerHTML='<option value="">Todas</option>'+inds.map(i=>`<option${i===cur?' selected':''}>${esc(i)}</option>`).join('');
 $('indList').innerHTML=inds.map(i=>`<option value="${esc(i)}">`).join('');
 const L=filtered();
 $('count').textContent=items.length?`${L.length} de ${items.length} simulações`:'';
 $('drwBtn').textContent='Arquivos salvos';{const c=$('svCntS');if(c)c.textContent=items.length?'('+items.length+')':''}
 for(const id of [...selIds])if(!items.some(x=>x.id===id))selIds.delete(id);
 setTimeout(selUI);
 if(!items.length){$('lista').innerHTML='<div class="empty">Nenhuma simulação salva ainda. Preencha produto, indústria e data e clique em “Salvar simulação”.</div>';return}
 if(!L.length){$('lista').innerHTML='<div class="empty">Nenhuma simulação encontrada com esses filtros.</div>';return}
 const card=x=>`<div class="card${x.id===current?' on':''}"><label class="ck"><input type="checkbox" data-sel="${esc(x.id)}" aria-label="Selecionar ${esc(x.produto)}"${selIds.has(x.id)?' checked':''}></label><div><b class="p">${esc(x.produto)}</b><small>${esc([x.marca,x.industria,x.grupo].filter(Boolean).join(' · '))} · ${esc(fmtDate(x.data))}${x.erp||x.gtin?'<br>'+esc([x.erp&&'ERP '+x.erp,x.gtin&&'GTIN '+x.gtin].filter(Boolean).join(' · ')):''}</small><div class="cv">Preço <b>${R(+x.preco)}</b><br>Margem ${isFinite(+x.margem)?pct(+x.margem):'—'} · Custo ${R(+x.custoLiquido)}</div><div class="ca"><button type="button" data-open="${esc(x.id)}">Editar</button><button type="button" data-dup="${esc(x.id)}">Duplicar</button><button type="button" data-del="${esc(x.id)}">Excluir</button></div></div></div>`;
 const ag=$('fAgr').value;
 if(!ag){$('lista').innerHTML=`<label class="selall"><input type="checkbox" id="selAll"> Selecionar todas as listadas</label>${L.map(card).join('')}`;return}
 const GL=new Map();for(const x of L){const k=(x[ag]||'').trim()||'(sem '+({industria:'indústria',grupo:'grupo',marca:'marca'}[ag])+')';if(!GL.has(k))GL.set(k,[]);GL.get(k).push(x)}
 const keys=[...GL.keys()].sort((a,b)=>(a.startsWith('(')-b.startsWith('('))||a.localeCompare(b,'pt-BR'));
 let closed={};try{closed=JSON.parse(localStorage.getItem('simuladorPrecos.gruposFechados')||'{}')}catch(e){}
 $('lista').innerHTML=`<div class="gtools"><label class="selall"><input type="checkbox" id="selAll"> Selecionar todas as listadas</label><span><button type="button" class="sm" data-gall="1">Abrir todos</button> <button type="button" class="sm" data-gall="0">Fechar todos</button></span></div>`+keys.map(k=>{const xs=GL.get(k),pm=xs.filter(x=>isFinite(+x.margem)),mm=pm.length?pm.reduce((a,x)=>a+ +x.margem,0)/pm.length:NaN;return `<details class="gL" data-g="${esc(ag+':'+k)}"${closed[ag+':'+k]?'':' open'}><summary><b>${esc(k)}</b><span class="gs">${xs.length} simulaç${xs.length>1?'ões':'ão'}${isFinite(mm)?' · margem média '+pct(mm):''}</span><label class="gck" title="Selecionar o grupo"><input type="checkbox" data-gsel="${esc(xs.map(x=>x.id).join('|'))}"${xs.every(x=>selIds.has(x.id))?' checked':''}> selecionar</label></summary><div class="gb">${xs.map(card).join('')}</div></details>`}).join('');
}

{let ag='industria';try{ag=localStorage.getItem('simuladorPrecos.agrupar')??'industria'}catch(e){}$('fAgr').value=ag;
 ['fAgr','fGrp'].forEach(id=>$(id).addEventListener('change',()=>{if(id==='fAgr'){try{localStorage.setItem('simuladorPrecos.agrupar',$('fAgr').value)}catch(e){}}renderList()}));
 $('lista').addEventListener('click',e=>{const b=e.target.closest('[data-gall]');if(b){const o=b.dataset.gall==='1';const c={};$('lista').querySelectorAll('details.gL').forEach(d=>{d.open=o;if(!o)c[d.dataset.g]=1});try{localStorage.setItem('simuladorPrecos.gruposFechados',JSON.stringify(c))}catch(_){}}});
 $('lista').addEventListener('toggle',e=>{const d=e.target;if(!d.matches||!d.matches('details.gL'))return;let c={};try{c=JSON.parse(localStorage.getItem('simuladorPrecos.gruposFechados')||'{}')}catch(_){}if(d.open)delete c[d.dataset.g];else c[d.dataset.g]=1;try{localStorage.setItem('simuladorPrecos.gruposFechados',JSON.stringify(c))}catch(_){}},true);
 $('lista').addEventListener('change',e=>{const g=e.target.closest('[data-gsel]');if(!g)return;g.dataset.gsel.split('|').forEach(id=>{if(g.checked)selIds.add(id);else selIds.delete(id)});renderList()});
 $('lista').addEventListener('click',e=>{if(e.target.closest('.gck'))e.stopPropagation()},true);}
/* ---------- mensagens ---------- */
const msg=(html)=>{$('msg').innerHTML=html};
const flash=t=>{msg(esc(t));setTimeout(()=>{if($('msg').textContent===t)msg('')},4000)};

function setEdit(){
 const x=current&&items.find(i=>i.id===current);
 $('btnSave').textContent=x?'Salvar alterações':'Salvar simulação';
 $('editBar').hidden=!x;
 $('editBar').innerHTML=x?`<span>✎ Editando <b>${esc(x.produto)}</b> · ${esc(x.industria)} · ${esc(fmtDate(x.data))}</span><button type="button" class="sm" id="sairEd">Sair da edição</button>`:'';
}
async function doSave(id,d){
 try{const old=current;await store.save(id,d);if(old&&old!==id){try{await store.del(old)}catch(e){}}current=id;$('sample').hidden=true;window.__simToProd&&window.__simToProd(d);{const nx=window.__nfSaved?window.__nfSaved():'';if(nx){msg(esc('Simulação salva: '+d.produto+' · '+fmtDate(d.data)+'.')+nx)}else flash('Simulação salva: '+d.produto+' · '+d.industria+' · '+fmtDate(d.data))}renderList();setEdit()}
 catch(e){msg('Não foi possível salvar. Verifique se você tem permissão de edição nesta página.')}
}
$('ident').addEventListener('submit',e=>{
 e.preventDefault();
 const produto=$('produto').value.trim(),industria=$('industria').value.trim(),data=$('data').value;
 if(!produto||!industria||!data){msg('Preencha produto, indústria e data para salvar.');return}
 if(!store){msg('Ainda conectando ao armazenamento. Tente em alguns segundos.');return}
 const r=render();
 const d={produto,industria,data,marca:$('marca').value.trim(),grupo:$('grupo').value.trim(),ncm:$('ncm').value.trim(),gtin:$('gtin').value.trim(),erp:$('erp').value.trim(),valores:getVals(),custoLiquido:r.liq,preco:r.ok?r.preco:null,margem:r.pM,atualizado:Date.now()};
 const id=keyOf(produto,industria,data);
 if(items.some(x=>x.id===id)&&id!==current){
  pending=[id,d];
  msg(`Já existe uma simulação de <b>${esc(produto)}</b> · ${esc(industria)} em ${esc(fmtDate(data))}. <button type="button" class="sm pri" id="okRep">Substituir</button><button type="button" class="sm" id="noRep">Cancelar</button>`);
  return;
 }
 doSave(id,d);
});
$('msg').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='okRep'&&pending){const[id,d]=pending;pending=null;doSave(id,d)}
 if(b.id==='noRep'){pending=null;msg('')}
 if(b.dataset.okdel){const id=b.dataset.okdel;store.del(id).then(()=>{if(current===id){current=null;setEdit()}flash('Simulação excluída.')}).catch(()=>msg('Não foi possível excluir.'))}
 if(b.id==='noDel')msg('');
});

function openItem(x,dup){
 window.__stSug=null;window.__stSugUI&&window.__stSugUI();
 setVals({...defaults,...x.valores});
 $('produto').value=dup?x.produto+' (cópia)':x.produto;$('industria').value=x.industria;$('marca').value=x.marca||'';$('grupo').value=x.grupo||'';$('ncm').value=x.ncm||'';$('gtin').value=x.gtin||'';$('erp').value=x.erp||'';window.__codResumo&&window.__codResumo();$('data').value=dup?today():x.data;
 current=dup?null:x.id;$('sample').hidden=true;render();renderList();setEdit();
 flash(dup?'Cópia criada — ajuste e salve.':'Editando: altere o que precisar e clique em “Salvar alterações”.');
 window.scrollTo({top:0,behavior:'smooth'});
 if(document.body.classList.contains('big')||innerWidth<1100)setDrw(false);
}
$('lista').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const id=b.dataset.open||b.dataset.dup||b.dataset.del,x=items.find(i=>i.id===id);if(!x)return;
 if(b.dataset.open)openItem(x,false);
 if(b.dataset.dup)openItem(x,true);
 if(b.dataset.del){msg(`Excluir a simulação de <b>${esc(x.produto)}</b> · ${esc(x.industria)} · ${esc(fmtDate(x.data))}? <button type="button" class="sm pri" data-okdel="${esc(x.id)}">Excluir</button><button type="button" class="sm" id="noDel">Cancelar</button>`);window.scrollTo({top:0,behavior:'smooth'})}
});

$('editBar').addEventListener('click',e=>{if(e.target.id==='sairEd')$('nova').click()});
$('nova').addEventListener('click',()=>{
 {const d=$('nfNav');if(d)d.hidden=true;document.body.classList.remove('nfon')}
 window.__stSug=null;window.__stSugUI&&window.__stSugUI();
 $('marca').value='';$('grupo').value='';$('ncm').value='';$('gtin').value='';$('erp').value='';window.__codResumo&&window.__codResumo();
 F.forEach(([k])=>$('f_'+k).value='');$('f_comissao').value=num.format(2.5);$('f_freteVenda').value=num.format(4.5);TR.forEach(([k,,,,d])=>$('t_'+k).value=d);stp={};setRadio('fcp','nao');CXD=cxPadrao();cxRender({});setRadio('irOn','sim');setRadio('cbsOn',($('data').value||today())<'2027-01-01'?'nao':'sim');$('cat').value='';setRadio('origem','nac');setRadio('impTipo','nac');setRadio('temST','sim');setRadio('cli','cnpj');setRadio('difOn','sim');$('stForma').value='compra';$('icmsBase').value='com';$('icmsCBase').value='com';$('freteTipo').value='pct';EMB=null;$('verbaTipo').value='rs';$('verbaBase').value='';$('bonifTipo').value='pct';$('fcpDest').value='';$('redC').value='';$('redV').value='';setRadio('pc','sim');setRadio('exOn','nao');exItem=null;exShow();$('exCat').value='';$('exRed').value='';setRadio('isOn','nao');$('isCat').value='';$('isRed').value='0';$('uf').value='SC';$('aliqDest').value=num.format(17);$('difB').value='unica';modo();$('produto').value='';$('industria').value='';$('data').value=today();
 current=null;setEdit();$('sample').hidden=true;render();renderList();msg('');$('produto').focus();
});
$('form').addEventListener('input',render);
{const FS=[...$('fields').children],TB=[['Compra e verbas da indústria',[0,2,1]],['Impostos e custos da venda',[3,4]]];
 FS.forEach((f,i)=>f.classList.add('c'+i));
 {const SH={custo:'Custo líquido',frete:'Frete de compra',outrosCusto:'Outros custos',rebate:'Rebate',descFin:'Desc. financeiro',verbaFixa:'Verba',cartao:'Cartão / antecipação',mkt:'Marketing / PDV',adm:'Desp. administrativas',bonifV:'Bonificação',outrosImp:'Outros (IRPJ…)'};document.querySelectorAll('.fld label').forEach(l=>{l.title=l.textContent;const k=l.htmlFor.slice(2);if(SH[k])l.textContent=SH[k]})}
 $('mgSlot').appendChild(FS[5]);
 {const M=document.querySelector('.modo'),G=[['Produto',['origem','temST','fcp','isOn','cbsOn','pc','exOn'],['catBox','exBox','exRedBox']],['Venda',['cli','irOn'],['ufBox','difOnBox','difBox','difBase']]];
  const box=n=>document.querySelector(`.modo input[name=${n}]`).closest('.modo>div');
  M.querySelectorAll('.brk').forEach(x=>x.remove());const st=M.querySelector('.step');
  G.forEach(([t,rs,ids])=>{const g=document.createElement('div');g.className='grp';g.innerHTML=`<span class="gt">${t}</span><div class="gi"></div>`;const gi=g.lastChild;rs.forEach(n=>gi.appendChild(box(n)));ids.forEach(i=>gi.appendChild($(i)));M.appendChild(g)});}
 $('mgSlot').addEventListener('input',render);
 $('mgSlot').addEventListener('focusout',e=>{const i=e.target;if(i.dataset.k&&i.value.trim()!=='')i.value=num.format(parse(i.value))});
 const TT=['Compra e verbas da indústria','Impostos e custos da venda'];
 $('inTabs').innerHTML=TB.map(([t],i)=>`<button type="button" role="tab" data-t="${i}" title="${t}"><span class="tn">${i+1}</span>${TT[i]}<small id="tsum${i}"></small></button>`).join('');
 TB.forEach(([,ix],i)=>{const f=FS[ix[ix.length-1]],nx=document.createElement('div');nx.className='nxt';nx.innerHTML=i<TB.length-1?`<button type="button" data-go="${i+1}">Próximo: ${TT[i+1]} →</button>`:`<span>Pronto — confira o resultado ao lado →</span>`;f.appendChild(nx)});
 $('fields').addEventListener('click',e=>{const b=e.target.closest('button[data-go]');if(b)show(+b.dataset.go)});
 const tsum=()=>{const g=id=>($('sum-'+id)||{}).textContent||'';$('tsum0').textContent=g('custo-do-produto');$('tsum1').textContent=[g('impostos-sobre-a-venda'),g('custos-de-venda')].filter(Boolean).join(' + ')};
 new MutationObserver(tsum).observe($('preco'),{childList:true,characterData:true,subtree:true});tsum();
 const show=i=>{TB.forEach(([,ix],j)=>ix.forEach(k=>FS[k].hidden=j!==i));TB[i][1].forEach(k=>$('fields').appendChild(FS[k]));[...$('inTabs').children].forEach((b,j)=>b.setAttribute('aria-selected',j===i));$('fields').scrollTop=0};
 $('inTabs').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(b)show(+b.dataset.t)});
 show(0);
 document.querySelectorAll('#fields .hint,#mgSlot .hint').forEach(h=>h.title=h.textContent);
 new MutationObserver(()=>{const d=$('det'),t=d.querySelector(':scope>table');if(!t)return;const rows=[...t.tBodies[0].rows],i=rows.findIndex(r=>r.classList.contains('tot'));if(i<0)return;
  const SH=[['Custo líquido (nota)','Custo da nota'],['Crédito de ','Créd. '],['Frete de compra','Frete compra'],['Outros custos','Outros custos'],['Verbas da indústria','Verbas'],['Taxa de cartão / antecipação','Taxa cartão'],['Despesas administrativas','Desp. adm.'],['Outros (IRPJ/CSLL, DAS)','Outros impostos'],['Frete de entrega','Frete entrega'],['Marketing / verba de PDV','Marketing/PDV'],['Crédito de ICMS do frete','Créd. ICMS frete'],['Lucro líquido','Lucro'],['Preço de venda','Preço']];
  rows.forEach(r=>{const c=r.cells[0];if(!c)return;const full=c.textContent;let t=full;SH.forEach(([a,b])=>t=t.replace(a,b));c.title=full;c.textContent=t});
  const h=t.tHead.outerHTML,mk=(rs,cap)=>`<table>${h.replace('Composição',cap).replace('% do preço','%')}<tbody>${rs.map(r=>r.outerHTML).join('')}</tbody></table>`;
  const w=d.querySelector(':scope>.stw')?.outerHTML||'';d.innerHTML=`<div class="split">${mk(rows.slice(0,i+1),'Custo')}${mk(rows.slice(i+1),'Venda')}</div>`+w}).observe($('det'),{childList:true});
 $('outTabs').addEventListener('click',e=>{const b=e.target.closest('button[data-o]');if(!b)return;['tabRes','tabDet','dest'].forEach(id=>$(id).hidden=id!==b.dataset.o);[...$('outTabs').children].forEach(x=>x.setAttribute('aria-selected',x===b))});
}
function isApply(){const c=ISCAT.find(x=>x[0]===$('isCat').value);if(!c||c[2]==null)return;const red=+$('isRed').value||0;$('f_isC').value=num.format(+(c[2]*(1-red/100)).toFixed(4));$('f_isFix').value=num.format(c[3]);render()}
$('isCat').addEventListener('change',isApply);$('isRed').addEventListener('change',isApply);
document.querySelector('.modo').addEventListener('change',e=>{if(e.target.id==='exCat'){exItem=null;exShow();const c=EXCAT.find(x=>x[0]===e.target.value);if(c&&c[2]!=null)$('exRed').value=num.format(c[2]);if(c&&c[0]==='outro')$('exRed').focus()}if(e.target.name==='origem'){const f=$('f_icmsC');if(e.target.value==='imp'){f.dataset.prev=f.value;f.value=num.format(4)}else if(f.dataset.prev){f.value=f.dataset.prev;delete f.dataset.prev}}if(e.target.id==='uf')$('aliqDest').value=num.format(efA(catRate($('uf').value,$('cat').value)));if(e.target.id==='cat')window.__applyCat();modo();render()});
window.__applyCat=()=>{const c=$('cat').value,o=catRate(ORIG,c),spec=o.src!=='modal'||!!c;if(!regC(EMPA).noIcms){$('f_icms').value=num.format(spec?o.a:(EMPA&&EMPA.e_icmsInt?parse(EMPA.e_icmsInt):TAB[ORIG]||0));$('redV').value=spec&&o.rb?num.format(o.rb):''}setRadio('fcp',spec?(o.f>0?'sim':'nao'):(EMPA&&EMPA.e_fcpOn&&FCPUF[ORIG]?'sim':'nao'));$('aliqDest').value=num.format(efA(catRate($('uf').value,c)));$('fcpDest').value=''};
$('ncm').addEventListener('input',e=>{const d=ncmD(e.target.value).slice(0,8);e.target.value=d.length>6?d.slice(0,4)+'.'+d.slice(4,6)+'.'+d.slice(6):d.length>4?d.slice(0,4)+'.'+d.slice(4):d});
$('ncm').addEventListener('change',()=>{window.__applyCat();modo();render()});
document.querySelector('.modo').addEventListener('input',e=>{if(e.target.id==='aliqDest'||e.target.id==='exRed')render()});
$('form').addEventListener('focusout',e=>{const i=e.target;if(i.dataset.k&&i.value.trim()!=='')i.value=num.format(parse(i.value))});
['fBusca','fInd','fDe','fAte'].forEach(id=>$(id).addEventListener('input',renderList));
$('fLimpa').addEventListener('click',()=>{['fBusca','fInd','fDe','fAte'].forEach(id=>$(id).value='');renderList()});
function selUI(){
 const L=filtered(),all=$('selAll');
 if(all){all.checked=L.length>0&&L.every(x=>selIds.has(x.id));all.indeterminate=!all.checked&&L.some(x=>selIds.has(x.id))}
 $('expSel').disabled=!selIds.size;$('expSel').textContent=selIds.size?`Exportar selecionadas (${selIds.size})`:'Exportar selecionadas';
}
$('impTBox').addEventListener('change',()=>{modo();render()});
$('lista').addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='selAll'){for(const x of filtered())t.checked?selIds.add(x.id):selIds.delete(x.id);renderList();return}
 if(t.dataset.sel){t.checked?selIds.add(t.dataset.sel):selIds.delete(t.dataset.sel);selUI()}
});
function buildCSV(list){
 const q=s=>'"'+String(s??'').replace(/"/g,'""')+'"',nf=v=>v==null||!isFinite(v)?'':String(+(+v).toFixed(4)).replace('.',',');
 const head=['Data','Produto','Indústria','Marca','Grupo','NCM','GTIN','Código ERP','Categoria fiscal','Origem','ICMS-ST','Cliente','Destino','Custo final','Preço sugerido','Break even','Preço praticado','Margem desejada (%)','Margem real (%)','Lucro por unidade','Carga tributária (% do preço)',...F.map(f=>f[1]+' ('+(f[0]==='freteVenda'||f[0]==='bonifV'?'% ou R$':f[2])+')'),'Frete de entrega em','Bonificação em','Empresa','UF da empresa','Regime'];
 const lines=[head.map(q).join(';')];
 for(const x of list){
  const vv={...defaults,...x.valores},r=calc(vv),pp=+vv.pp||0,P=pp>0?pp:r.preco,lair0=pp>0?pp-r.liq-r.fixo-pp*(r.pImp+r.pVen)/100:r.lair,luc=r.ir&&lair0>0?lair0*(1-r.ir/100):lair0;
  const impC=r.tx.filter(o=>o.t!=='credito').reduce((a,o)=>a+o.x,0),carga=r.ok||pp>0?(impC+P*r.pImp/100)/P*100:null;
  lines.push([q(fmtDate(x.data)),q(x.produto),q(x.industria),q(x.marca||''),q(x.grupo||''),q(x.ncm||''),q(x.gtin?'\''+x.gtin:''),q(x.erp||''),q(((CATS.find(c=>c[0]===(vv.cat||''))||CATS[0])[1])),q(vv.origem==='imp'?(vv.impTipo==='propria'?'Importação própria':'Importado (mercado nacional)'):'Nacional'),q(vv.temST==='nao'?'Sem ST':'Com ST'),q(vv.cli==='cpf'?'CPF':'CNPJ'),q(vv.uf&&vv.uf!=='SC'?vv.uf:'SC (dentro do estado)'),
   nf(r.liq),nf(r.ok?r.preco:null),nf(r.eq),nf(pp||null),nf(r.pM),nf(pp>0?luc/pp*100:r.pM),nf(r.ok||pp>0?luc:null),nf(carga),...F.map(f=>{const v=vv[f[0]];return typeof v==='number'?nf(v):q(v)}),q(vv.freteTipo==='rs'?'R$ por unidade':'% do preço'),q(vv.bonifTipo==='rs'?'R$ por unidade':'% do preço'),q(vv.emp?vv.emp.nome:''),q(vv.emp?vv.emp.uf:''),q(vv.emp?vv.emp.reg:'')].join(';'));
 }
 return lines.join('\r\n');
}
async function saveFile(name,text){
 let dl=null;try{dl=await window.claude?.use?.('downloads')}catch(e){}
 if(dl){try{await dl.save({filename:name,data:'﻿'+text});flash('Arquivo exportado: '+name)}catch(e){msg(e&&e.code==='declined'?'Exportação cancelada.':e&&e.code==='host_unavailable'?'Este app não salva arquivos: abra a página no navegador ou no computador para exportar.':'Não foi possível exportar o arquivo aqui. Use “Copiar como CSV”.')}return}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+text],{type:'text/csv'}));a.download=name;document.body.appendChild(a);a.click();a.remove();flash('Arquivo exportado: '+name)}catch(e){msg('Não foi possível exportar o arquivo aqui. Use “Copiar como CSV”.')}
}
$('expSel').addEventListener('click',()=>{
 const list=items.filter(x=>selIds.has(x.id)).sort((a,b)=>(b.data||'').localeCompare(a.data||''));
 if(!list.length)return;saveFile('simulacoes-precos-'+today()+'.csv',buildCSV(list));
});
$('csv').addEventListener('click',async()=>{
 const list=selIds.size?items.filter(x=>selIds.has(x.id)):filtered();
 try{await navigator.clipboard.writeText(buildCSV(list));flash((selIds.size?'Selecionadas':'Simulações listadas')+' copiadas — cole no Excel ou Google Sheets.')}catch(e){msg('O navegador bloqueou a cópia.')}
});

/* ---------- ICMS-ST ---------- */
const STF=[['pauta','Valor da pauta','R$','pauta'],['mva','MVA','%','mva'],['bLiq','Custo líquido','R$','mva'],['bIpi','IPI','R$','mva'],['bCbs','CBS','R$','mva'],['bIbs','IBS','R$','mva'],['bIs','IS','R$','mva'],['bFrete','Frete','R$','mva'],['aliq','Alíquota ICMS próprio','%',''],['credNota','ICMS da nota (crédito de entrada)','R$','']];
$('stFields').innerHTML=STF.map(([k,l,u,m])=>`<div class="fld" data-m="${m}"><label for="s_${k}">${l}</label><div class="inp"><input id="s_${k}" inputmode="decimal" data-s="${k}"><i>${u}</i></div></div>`).join('');
const sv=k=>parse($('s_'+k).value);
const stMet=()=>document.querySelector('input[name=stM]:checked').value;
function stCalc(){
 const m=stMet();
 document.querySelectorAll('#stFields .fld').forEach(f=>f.hidden=!!f.dataset.m&&f.dataset.m!==m);
 $('pBox').hidden=m!=='pauta';if(m==='pauta')loadPautas();
 {const mb=$('mBox'),was=mb.hidden;mb.hidden=m!=='mva';if(m==='mva'&&was&&window.__mOpen)window.__mOpen()}
 const soma=sv('bLiq')+sv('bIpi')+sv('bCbs')+sv('bIbs')+sv('bIs')+sv('bFrete');
 const base=m==='pauta'?sv('pauta'):soma*(1+sv('mva')/100);
 const bruto=base*sv('aliq')/100,cred=sv('credNota'),liq=bruto-cred;
 const L=m==='pauta'?[['Base de cálculo ST (pauta)',R(base)]]:[['Líquido + IPI + CBS + IBS + IS + frete',R(soma)],['Base de cálculo ST (× '+pct(100+sv('mva'))+')',R(base)]];
 L.push(['Valor do ICMS-ST ('+pct(sv('aliq'))+' sobre a base)',R(bruto)],['− Crédito do ICMS da nota',R(-cred)],['ICMS-ST com crédito do ICMS da nota',R(liq)]);
 $('stSteps').innerHTML=L.map(([l,x],i)=>`<tr class="${i===L.length-1?'tot':''}"><td>${l}</td><td class="n">${x}</td></tr>`).join('')+(liq<0?'<tr><td colspan="2" style="color:var(--acc);font-size:14px">O crédito é maior que o ICMS-ST: não há ST a pagar.</td></tr>':'');
 return {bruto,liq:Math.max(0,liq)};
}
$('stBtn').addEventListener('click',()=>{
 const v=getVals(),c=+v.custo||0,p=stp,icmsV=icmsCompra(v),bpc=c-icmsV;
 const set=(k,x)=>$('s_'+k).value=num.format(+(+x||0).toFixed(4));
 const rr=calc(v),tv=l=>(rr.tx.find(o=>o.l===l)||{x:0}).x;
 set('bLiq',c);set('bIpi',tv('IPI'));set('bCbs',tv('CBS'));set('bIbs',tv('IBS'));set('bIs',tv('IS'));set('bFrete',+v.frete||0);
 set('credNota',+icmsV.toFixed(2));set('pauta',p.pauta);set('mva',p.mva);set('aliq',p.aliq??v.icms);
 document.querySelector(`input[name=stM][value=${p.met==='pauta'?'pauta':'mva'}]`).checked=true;
 pItem=p.item||null;showSel();$('pBusca').value='';$('pRes').innerHTML='';
 stCalc();$('stOv').hidden=false;$(stMet()==='pauta'?'s_pauta':'s_mva').focus();
});
$('stOv').addEventListener('input',stCalc);
$('stOv').addEventListener('change',stCalc);
const stClose=()=>{$('stOv').hidden=true;$('stBtn').focus()};
$('stCancel').addEventListener('click',stClose);
$('stOv').addEventListener('click',e=>{if(e.target.id==='stOv')stClose()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('stOv').hidden)stClose()});
$('stUse').addEventListener('click',()=>{
 const r=stCalc();
 stp={met:stMet(),pauta:sv('pauta'),mva:sv('mva'),aliq:sv('aliq'),bruto:+r.bruto.toFixed(2),item:stMet()==='pauta'?pItem:null};
 $('f_st').value=num.format(+r.liq.toFixed(2));window.__stSug=null;window.__stSugUI&&window.__stSugUI();stClose();render();
});
$('stOv').addEventListener('focusout',e=>{const i=e.target;if(i.dataset.s&&i.value.trim()!=='')i.value=num.format(parse(i.value))});

/* ---------- pesquisa de pauta ---------- */
let PA=null,pLoading=false,pItem=null;
const norm=t=>String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
let paProm=null;
function loadPautas(){if(PA)return Promise.resolve();return paProm||(paProm=loadPautas0().finally(()=>{paProm=null}))}
async function loadPautas0(){
 if(PA||pLoading)return;pLoading=true;$('pInfo').textContent='Carregando a tabela de pautas…';
 try{
  const res=await fetch('pautas-sc.json');const j=await res.json();
  PA=j.rows.map(r=>({a:j.atos[r[0]],g:r[1],c:r[2],n:r[3],gt:r[4],gp:r[5],e:r[6],r:r[7],m:r[8],f:r[9],v:r[10],p:r[11],d:r[12],nk:norm(r[3]),k:norm([r[3],r[1],r[2],r[4],r[5],r[6],r[8],r[9],r[10],r[10]?Math.round(parse(r[10])*1000)+'ml':''].join(' '))}));
  $('pInfo').textContent=PA.length.toLocaleString('pt-BR')+' produtos dos Atos DIAT carregados. Digite para pesquisar.';
  window.__stLoadUp&&window.__stLoadUp().then(u=>{const n=u.filter(o=>o.p>0).length;if(n){$('pInfo').textContent=PA.length.toLocaleString('pt-BR')+' produtos dos Atos DIAT e '+n.toLocaleString('pt-BR')+' das tabelas enviadas. Digite para pesquisar.';if($('pBusca').value.trim())pSearch()}}).catch(()=>{});
  if($('pBusca').value.trim())pSearch();
 }catch(e){$('pInfo').textContent='Não foi possível carregar a tabela de pautas. Informe o valor da pauta manualmente.'}
 pLoading=false;
}
let pList=[];
function pSearch(){
 if(!PA)return;
 const q=norm($('pBusca').value).trim(),ws=q.split(/\s+/).filter(Boolean);
 if(q.length<2){$('pRes').innerHTML='';$('pInfo').textContent='Digite ao menos 2 letras.';return}
 const UPP=(window.__stUp?window.__stUp():[]).filter(o=>o.p>0).map(o=>({up:1,a:o.arq,g:o.tipo+(o.uf?' · '+o.uf:''),c:o.ncm,n:o.n||'NCM '+o.ncm,gt:o.gt,e:o.e,m:'',f:'',v:o.v,p:o.p,d:o.vig,nk:norm(o.n),k:o.k}));
 const L=[];for(const x of [...UPP,...PA]){if(ws.every(w=>x.k.includes(w))){L.push(x);if(L.length>=500)break}}
 const sc=x=>ws.reduce((a,w)=>a+(x.nk.includes(w)?2:0)+(x.nk.startsWith(w)?1:0),0);
 L.sort((a,b)=>sc(b)-sc(a));
 pList=L.slice(0,60);
 $('pInfo').textContent=L.length?(L.length>=500?'Mais de 500 resultados — refine a busca. ':L.length+' resultado(s). ')+(L.length>60?'Mostrando os 60 primeiros.':''):'Nenhum produto encontrado.';
 $('pRes').innerHTML=pList.map((x,i)=>`<button type="button" data-i="${i}"><b>${esc(x.n)}</b><span class="v">${R(x.p)}</span><small>${esc([x.e,x.m,x.f,x.v?x.v+' L':''].filter(Boolean).join(' · '))}${x.gt?' · GTIN '+esc(x.gt):''}</small><small>${x.up?esc(x.g)+' · arquivo '+esc(x.a)+(x.c?' · NCM '+esc(x.c):''):esc(x.g)+' · Ato '+esc(x.a)+' · cód. '+esc(x.c)}</small></button>`).join('');
}
function showSel(){
 $('pSel').innerHTML=pItem?`<div class="psel">Pauta selecionada: <b>${esc(pItem.n)}</b> (${esc([pItem.e,pItem.f].filter(Boolean).join(', '))}) · ${R(pItem.p)}${/litro/i.test(pItem.f||'')?' por litro':' por unidade'} ${pItem.up?' · arquivo '+esc(pItem.a)+(pItem.d?', vigência '+esc(pItem.d):''):' · Ato '+esc(pItem.a)+', cód. '+esc(pItem.c)+', vigência '+esc(pItem.d)}</div>`:'';
}
let pT;$('pBusca').addEventListener('input',()=>{clearTimeout(pT);pT=setTimeout(pSearch,150)});
$('pRes').addEventListener('click',e=>{
 const b=e.target.closest('button[data-i]');if(!b)return;
 const x=pList[+b.dataset.i];pItem={n:x.n,c:x.c,gt:x.gt,a:x.a,g:x.g,e:x.e,f:x.f,p:x.p,d:x.d,up:x.up||0};
 $('s_pauta').value=num.format(x.p);showSel();stCalc();$('s_pauta').focus();
});


['produto','industria','marca'].forEach(id=>$(id).addEventListener('blur',()=>{const v=$(id).value.trim();if(v&&/\p{L}/u.test(v)&&v===v.toLocaleUpperCase('pt-BR')&&v.length>3)$(id).value=window.__titulo(v)}));

/* ---------- códigos do produto (NCM, GTIN, ERP) ---------- */
{const gtinOk=g=>{const d=String(g||'').replace(/\D/g,'');if(!d)return true;if(![8,12,13,14].includes(d.length))return false;let s=0;const b=d.slice(0,-1).split('').reverse();b.forEach((x,i)=>s+=(+x)*(i%2?1:3));return (10-s%10)%10===+d.slice(-1)};
 const resumo=()=>{const n=$('ncm').value,g=$('gtin').value,e=$('erp').value;const p=[n&&'NCM '+n,g&&'GTIN '+g,e&&'ERP '+e].filter(Boolean);$('codBtn').textContent=p.length?p.join(' · '):'NCM, GTIN, cód. ERP';$('codBtn').classList.toggle('on',!!p.length)};
 window.__codResumo=resumo;
 const fechar=()=>{const ok=gtinOk($('gtin').value);$('gtin').classList.toggle('bad',!ok);$('gtinE').textContent=ok?'':'GTIN com dígito verificador inválido.';if(!ok){$('gtin').focus();return}$('codOv').hidden=true;resumo();$('ncm').dispatchEvent(new Event('change'));$('codBtn').focus()};
 $('codBtn').addEventListener('click',()=>{$('codOv').hidden=false;$('ncm').focus()});
 $('codOk').addEventListener('click',fechar);$('codOv').addEventListener('click',e=>{if(e.target.id==='codOv')fechar()});
 $('codOv').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();fechar()}if(e.key==='Escape'){e.stopPropagation();fechar()}});
 $('gtin').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,14)});
 resumo();}
/* ---------- importação de XML da NF-e de compra ---------- */
/* Primeira letra de cada palavra maiúscula, demais minúsculas; preposições em minúsculas; palavras com números (998ml, c/12) em minúsculas */
const titulo=t=>{const PREP=new Set(['de','da','do','das','dos','e','em','com','para','a','o','as','os']);let i=0;
 return String(t||'').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ').trim().replace(/[^\s]+/g,w=>{const first=i++===0;if(/\d/.test(w))return w;if(!first&&PREP.has(w))return w;return w.replace(/^(["'(]*)(\p{L})/u,(m,p,l)=>p+l.toLocaleUpperCase('pt-BR')).replace(/([\/\-])(\p{L})/gu,(m,s,l)=>s+l.toLocaleUpperCase('pt-BR'))})};
window.__titulo=titulo;

{
const ov=document.createElement('div');ov.className='ov';ov.id='xmlOv';ov.hidden=true;
ov.innerHTML='<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="xmlTit" style="max-width:820px"><h2 id="xmlTit">Itens da nota</h2><p class="hint" id="xmlInfo"></p><div id="xmlList" class="pres" style="max-height:52vh"></div><p class="nota">Os valores do item entram por unidade comercial: custo (valor do produto − desconto) ÷ quantidade, frete, seguro e outras despesas rateados, IPI, ICMS (com redução de base), ICMS-ST, PIS, COFINS, CBS e IBS conforme destacados na nota. Margem, custos de venda e regras da venda continuam os da tela.</p><div class="acts"><button type="button" id="xmlSt">Apurar ICMS-ST da nota</button><button type="button" id="xmlAll">Simular vários itens</button><button type="button" id="xmlX">Fechar</button></div></div>';
document.body.appendChild(ov);
const T=(el,t)=>{if(!el)return '';const x=el.getElementsByTagName(t)[0];return x?x.textContent.trim():''};
const N=(el,t)=>{const v=T(el,t);return v?parseFloat(v):0};
let NF=null;
const lerXml=txt=>{
 const doc=new DOMParser().parseFromString(txt,'application/xml');
 if(doc.getElementsByTagName('parsererror').length)throw new Error('Arquivo XML inválido.');
 const inf=doc.getElementsByTagName('infNFe')[0];if(!inf)throw new Error('Este XML não é de uma NF-e (não encontrei infNFe).');
 const emit=inf.getElementsByTagName('emit')[0],ide=inf.getElementsByTagName('ide')[0];
 const dets=[...inf.getElementsByTagName('det')];
 const itens=dets.map(d=>{
  const pr=d.getElementsByTagName('prod')[0],im=d.getElementsByTagName('imposto')[0]||d;
  const q=N(pr,'qCom')||1,vProd=N(pr,'vProd'),vDesc=N(pr,'vDesc');
  const icG=(im.getElementsByTagName('ICMS')[0]||{}).firstElementChild||null;
  const cst=T(icG,'CST')||T(icG,'CSOSN'),orig=T(icG,'orig');
  const vST=N(icG,'vICMSST')||N(icG,'vICMSSTRet');
  const ipi=im.getElementsByTagName('IPI')[0];const pIPI=N(ipi,'pIPI'),vIPI=N(ipi,'vIPI');
  const pis=im.getElementsByTagName('PIS')[0],cof=im.getElementsByTagName('COFINS')[0];
  const ibs=im.getElementsByTagName('IBSCBS')[0];
  const temST=['10','30','60','70','201','202','203','500'].includes(cst)||vST>0;
  const qT=N(pr,'qTrib'),uT=T(pr,'uTrib'),uC=T(pr,'uCom'),xp=T(pr,'xProd');let sug=0,sugTxt='';
  const vm=xp.match(/(\d+(?:[.,]\d+)?)\s*(ml|l|lt|litros?)\b/i),vol=vm?parseFloat(vm[1].replace(',','.'))/(/ml/i.test(vm[2])?1000:1):0;
  if(qT&&uT&&/^(l|lt|lts|litros?)$/i.test(uT)&&vol>0&&qT/q/vol>1.0001){sug=Math.round(qT/q/vol);sugTxt='unidade tributável da nota: '+num.format(+(qT/q).toFixed(3))+' '+uT+' por '+uC+' ÷ '+num.format(vol*1000)+' ml = '+sug+' unidades'}
  else if(qT&&uT&&!/^(l|lt|lts|litros?|kg|g|ml)$/i.test(uT)&&uT.toUpperCase()!==uC.toUpperCase()&&qT/q>1.0001){sug=+(qT/q).toFixed(4);sugTxt='unidade tributável da nota: '+num.format(sug)+' '+uT+' por '+uC}
  else{const m=xp.match(/(?:C\/|CX\s*C?\/?\s*|FD\s*C?\/?\s*|PCT\s*C?\/?\s*)(\d{1,4})\b/i)||xp.match(/\b(\d{1,3})\s*[Xx]\s*\d/);if(m&&+m[1]>1){sug=+m[1];sugTxt='descrição do produto ("'+m[0].trim()+'")'}}
  return{cst,sug,sugTxt,uT,n:titulo(xp),cod:T(pr,'cProd'),ean:/^\d{8,14}$/.test(T(pr,'cEAN'))?T(pr,'cEAN'):'',eanT:/^\d{8,14}$/.test(T(pr,'cEANTrib'))?T(pr,'cEANTrib'):'',ncm:T(pr,'NCM'),cest:T(pr,'CEST'),un:T(pr,'uCom'),q,
   custo:(vProd-vDesc)/q,frete:N(pr,'vFrete')/q,outros:(N(pr,'vSeg')+N(pr,'vOutro'))/q,
   ipi:pIPI||(vProd?vIPI/vProd*100:0),icms:N(icG,'pICMS'),red:N(icG,'pRedBC'),st:vST/q,temST,cst,orig,
   pis:N(pis,'pPIS'),cofins:N(cof,'pCOFINS'),cbs:N(ibs,'pCBS'),ibs:N(ibs,'pIBSUF')+N(ibs,'pIBSMun'),
   raw:{vProd,vDesc,vIPI,vFrete:N(pr,'vFrete'),vSeg:N(pr,'vSeg'),vOutro:N(pr,'vOutro'),vICMS:N(icG,'vICMS'),pICMS:N(icG,'pICMS'),vST}}});
 return{emit:titulo(T(emit,'xFant')||T(emit,'xNome')),razao:titulo(T(emit,'xNome')),uf:T(emit.getElementsByTagName('enderEmit')[0],'UF'),chave:(inf.getAttribute('Id')||'').replace(/^NFe/,''),nNF:T(ide,'nNF'),data:(T(ide,'dhEmi')||T(ide,'dEmi')).slice(0,10),itens};
};
const fmtN=x=>num.format(+(+x||0).toFixed(4));
const cv=document.createElement('div');cv.className='ov';cv.id='convOv';cv.hidden=true;
cv.innerHTML='<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="cvTit" style="max-width:560px"><h2 id="cvTit">Como calcular os valores?</h2><p class="nota" id="cvInfo" style="margin:0 0 12px"></p><div class="cvop"><label><input type="radio" name="cvM" value="nota" checked> <span><b>Como na nota</b><small id="cvNota"></small></span></label><label><input type="radio" name="cvM" value="conv"> <span><b>Converter</b><small>Dividir os valores pela quantidade de cada embalagem da nota (caixa master, fardo, palete…)</small></span></label></div><div class="cvf" id="cvBox" hidden><div><label for="cvQ">Quantas</label><input id="cvQ" inputmode="decimal"></div><div><label for="cvU">unidades de</label><input id="cvU" placeholder="UN, GF, CX…" maxlength="12"></div><div><span class="ml">por</span><b id="cvDe"></b></div><p class="nota" id="cvSug" style="grid-column:1/-1;margin:0"></p><p class="nota" id="cvPrev" style="grid-column:1/-1;margin:0;color:var(--ink)"></p></div><div class="acts"><button type="button" id="cvX">Cancelar</button><button type="button" class="pri" id="cvOk">Aplicar</button></div></div>';
document.body.appendChild(cv);
let cvRes=null;
const cvUpd=()=>{const c=document.querySelector('input[name=cvM]:checked').value==='conv';$('cvBox').hidden=!c;const it=cv._it;if(!it)return;const f=parse($('cvQ').value)||0;$('cvPrev').textContent=c&&f>0?'Custo por '+($('cvU').value||'unidade')+': '+R(it.custo/f)+(it.temST?' · ST '+R(it.st/f):'')+(it.frete?' · frete '+R(it.frete/f):''):''};
cv.addEventListener('change',cvUpd);cv.addEventListener('input',cvUpd);
const perguntar=(it,nf,lote)=>new Promise(res=>{cv._it=it;cvRes=res;
 const un=it.un||'UN';$('cvTit').textContent=lote?'Como calcular os itens da nota?':'Como calcular os valores?';
 $('cvInfo').textContent=lote?`${nf.itens.length} itens. Escolha se os valores ficam por embalagem da nota ou se são convertidos.`:`${it.n} · ${num.format(it.q)} ${un} a ${R(it.custo)} por ${un}.`;
 $('cvNota').textContent=lote?'Cada item fica na unidade comercial da nota (CX, FD, PLT…).':`Custo e demais valores por ${un}, como vieram na nota.`;
 $('cvDe').textContent=lote?'embalagem da nota':un;
 $('cvQ').value=it.sug?num.format(it.sug):'';$('cvU').value=it.sug&&it.uT&&it.uT.toUpperCase()!==un.toUpperCase()&&!/^(l|lt|lts|litros?|kg|g|ml)$/i.test(it.uT)?it.uT:'UN';
 $('cvSug').textContent=lote?'Itens com fator identificado (unidade tributável ou descrição) usam o próprio fator; os demais usam o número acima, se informado.':(it.sug?'Sugestão pela '+it.sugTxt+'.':'Não identifiquei o fator na nota: informe quantas unidades vêm em cada '+un+'.');
 document.querySelector('input[name=cvM][value='+(it.sug&&!lote?'conv':'nota')+']').checked=true;cvUpd();cv.hidden=false;$('cvOk').focus()});
$('cvX').addEventListener('click',()=>{cv.hidden=true;cvRes&&cvRes(null)});
$('cvOk').addEventListener('click',()=>{const c=document.querySelector('input[name=cvM]:checked').value==='conv',f=parse($('cvQ').value)||0;if(c&&!(f>0)&&!$('cvSug').textContent.startsWith('Itens')){$('cvQ').focus();return}cv.hidden=true;cvRes&&cvRes(c?{f,u:$('cvU').value.trim()||'UN'}:{f:1})});
const conv=(it,o)=>{const f=o&&o.f>1?o.f:1;if(f===1)return it;return{...it,_f:f,custo:it.custo/f,frete:it.frete/f,outros:it.outros/f,st:it.st/f,n:it.n+(o.u?' ('+o.u+')':'')}};
const ncmCat=n=>{n=String(n||'').replace(/\D/g,'');if(!n)return null;const m=[['2203','cer'],['2204','vin'],['2205','vin'],['2206','vin'],['2208','des'],['2207','des'],['2201','agu'],['2202','ref'],['3303','per'],['3304','cos'],['3305','hig'],['3306','hig'],['3307','hig'],['3401','hig'],['3402','lim']].find(([p])=>n.startsWith(p));return m?m[1]:''};
let stIt=null;
/* ICMS-ST por NCM – legislação embutida (RICMS/SC, Anexo 1-A, Seções III-A e IV, consultado em 12/2026) */
const STLEG={SC:{sim:[['2205','Seção III-A'],['2206','Seção III-A'],['2207','Seção III-A'],['2208','Seção III-A'],['2203','Seção IV'],['22021000','Seção IV'],['22029100','Seção IV'],['22029900','Seção IV'],['21069010','Seção IV']],cest:[['03.013','210690','Seção IV'],['03.015','210690','Seção IV']],
 nao:[['2204','vinho (2204) não está no regime de ST de SC – Anexo 1-A, Seção III-A'],['2201','água mineral natural (2201) saiu do ST de SC – Anexo 1-A, Seção IV'],['3303','perfumaria saiu do ST de SC (Seção XIX revogada; só porta a porta)'],['3304','cosméticos saíram do ST de SC (Seção XIX revogada; só porta a porta)'],['3305','higiene pessoal saiu do ST de SC (Seção XIX revogada; só porta a porta)'],['3306','higiene pessoal saiu do ST de SC (Seção XIX revogada; só porta a porta)'],['3307','higiene pessoal saiu do ST de SC (Seção XIX revogada; só porta a porta)'],['3401','higiene pessoal saiu do ST de SC (Seção XIX revogada; só porta a porta)'],['3402','produtos de limpeza saíram do ST de SC (Seção XII revogada)']]}};
window.__stBase=(...a)=>stBase(...a);
const stBase=(uf,ncm,cest,cat)=>{const n=String(ncm||'').replace(/\D/g,''),c=String(cest||'').replace(/\D/g,''),cf=c.length===7?c.slice(0,2)+'.'+c.slice(2,5)+'.'+c.slice(5):'';
 const b=rateFor(uf,cat,ncm);if(b.src&&b.src.startsWith('sua tabela'))return{st:b.st,src:b.src};
 const L=STLEG[uf];if(L&&n){const y=L.sim.filter(([p])=>n.startsWith(p)).sort((a,b2)=>b2[0].length-a[0].length)[0];if(y)return{st:true,src:'RICMS/'+uf+', Anexo 1-A, '+y[1]};
  const z=(L.cest||[]).find(([cp,np])=>cf.startsWith(cp)&&n.startsWith(np));if(z)return{st:true,src:'RICMS/'+uf+', Anexo 1-A, '+z[2]+' (CEST '+cf+')'};
  const x=L.nao.find(([p])=>n.startsWith(p));if(x)return{st:false,src:x[1]};return{st:null,src:''}}
 if(b.src==='pesquisa'&&b.st)return{st:true,src:'pesquisa por categoria'};return{st:null,src:''}};
const snDue=nf=>nf&&nf.itens.some(i=>!i.temST&&stBase(ORIG,i.ncm,i.cest,ncmCat(i.ncm)||'').st===true);
/* pauta por GTIN: EAN da unidade, GTIN tributável, DUN-14 da caixa (convertido em EAN-13) e DUN-14 listado na pauta */
const ean13=d=>{d=String(d||'').replace(/\D/g,'');if(d.length!==14)return d;const b=d.slice(1,13);let s=0;for(let i=0;i<12;i++)s+=+b[i]*(i%2?3:1);return b+((10-s%10)%10)};
const pautaFind=it=>{if(!PA)return null;const cand=[...new Set([it.ean,it.eanT,ean13(it.ean),ean13(it.eanT)].map(x=>String(x||'').replace(/\D/g,'')).filter(x=>x.length>=8))];if(!cand.length)return null;
 for(const o of PA){const g=String(o.gt||'').replace(/\D/g,'');if(g&&cand.includes(g))return{p:o,fat:0,via:'GTIN'}}
 for(const o of PA){const gp=String(o.gp||'');if(!gp)continue;for(const m of gp.matchAll(/(\d{8,14})\s*(?:\((\d+)\))?/g)){if(cand.includes(m[1]))return{p:o,fat:m[2]?+m[2]:0,via:'DUN-14'}}}
 return null};
/* ICMS-ST apurado na entrada → valor unitário na simulação */
const stSim=it=>{if(!it||it.temST||!it.raw||!window.__snLinha||!NF)return null;const L=window.__snCalcL(window.__snLinha(it,NF,($('snRem')||{}).value||'ind'));if(!(L.met==='mva'||L.met==='pauta')||!(L.rec>0)||!it.q)return null;const f=it._f||1;return{u:L.rec/it.q/f,L}};
/* sugestão de ICMS-ST: o usuário pode alterar; o valor sugerido fica visível para restaurar */
const stSugSet=(v,it)=>{window.__stSug=v;window.__stSugIt=it;window.__stEd=null;stSugUI()};
const stSugUI=()=>{const f=$('f_st').closest('.fld');let t=$('stSugTag');if(!t){t=document.createElement('div');t.id='stSugTag';t.className='sttag';f.appendChild(t)}
 const sg=window.__stSug;if(sg==null){t.hidden=true;return}const cur=parse($('f_st').value),ed=Math.abs(cur-sg)>0.00005;t.hidden=false;
 t.innerHTML=ed?'sugerido '+esc(num.format(sg))+' · <button type="button" class="lnk" id="stSugR" style="margin:0">restaurar</button>':'sugerido pela nota · pode alterar'};
$('f_st').addEventListener('input',()=>{if(window.__stSug!=null){window.__stEd=window.__stSugIt;stSugUI()}});
document.addEventListener('click',e=>{if(e.target.id==='stSugR'){$('f_st').value=num.format(window.__stSug);window.__stEd=null;render();stSugUI()}});
const stSimAplica=(it,quiet)=>{const r=stSim(it);if(!r)return null;if(window.__stEd&&window.__stEd===it)return r;$('f_st').value=num.format(+r.u.toFixed(4));stSugSet(+r.u.toFixed(4),it);setRadio('temST','sim');$('stForma').value='compra';stp={met:r.L.met,pauta:r.L.pauta,mva:r.L.mva,aliq:r.L.aliq,bruto:+(r.L.st/it.q/(it._f||1)).toFixed(4),item:null};modo();render();return r};
window.__stSugUI=stSugUI;window.__stTools={get stBase(){return stBase},get STMVA(){return STMVA},get pautaFind(){return pautaFind},get ncmCat(){return ncmCat}};
const flashST=async t=>{const it=stIt;msg(esc(t+' ')+'<br><b id="stMsgB">'+esc(window.__stMsg||'')+'</b>'+(snDue(NF)?' <button type="button" class="sm pri" id="snGo">Apurar ICMS-ST da nota e gerar DARE</button>':''));if(snDue(NF))window.__snOpen(NF);if(!it)return;
 const ean=String(it.ean||''),nd=String(it.ncm||'').replace(/\D/g,''),ach=[];
 try{if(ORIG==='SC'){await loadPautas();const f=pautaFind(it),r=f&&f.p;if(r)ach.push('pauta DIAT '+r.a+' (R$ '+num.format(r.p)+')')}}catch(e){}
 try{const up=window.__stLoadUp?await window.__stLoadUp():[];const r=up.find(o=>(!o.uf||o.uf===ORIG)&&((ean&&o.gt===ean)||(nd&&String(o.ncm||'').split(/[\s,;/]+/).some(x=>{x=x.replace(/\D/g,'');return x.length>=4&&nd.startsWith(x)}))));if(r)ach.push('tabela enviada "'+r.arq+'"')}catch(e){}
 if(stIt!==it)return;const b=$('stMsgB');
 if(!it.temST){const sr=stSimAplica(it);if(sr){if(b)b.textContent='⚠ ICMS-ST: a nota veio sem ST (CST/CSOSN '+it.cst+'), mas o produto tem ST em '+ORIG+'. ICMS-ST da entrada já lançado na simulação: '+R(sr.u)+' por unidade ('+(sr.L.met==='pauta'?'pauta R$ '+num.format(sr.L.pauta)+' × '+num.format(sr.L.fat)+' un./emb.':'MVA '+num.format(sr.L.mva)+'%')+', já descontado o ICMS da nota). O total da nota está na apuração.';return}}
 if(!ach.length||!b)return;
 if(it.temST)b.textContent='ICMS-ST: a nota já traz ST (CST/CSOSN '+it.cst+'); sua base confirma ST em '+ORIG+': '+ach.join(', ')+'.';
 else{setRadio('temST','sim');$('stForma').value='compra';modo();render();b.textContent='⚠ ICMS-ST: a nota veio sem ST (CST/CSOSN '+it.cst+'), mas o produto está na sua base de ST em '+ORIG+': '+ach.join(', ')+'. Marquei “Com ST” – calcule o ST da entrada no botão ICMS-ST.'}};
/* ---------- apuração do ICMS-ST da NF-e (entrada sem retenção) ---------- */
const GUIAUF={
 SP:{t:'Gerar DARE ICMS – Sefaz SP',u:'https://www4.fazenda.sp.gov.br/DareICMS/',o:'Em SP o ICMS é recolhido por DARE-SP (a GARE foi descontinuada).'},
 RJ:{t:'DARJ – ICMS ST por operação (Sefaz RJ)',u:'https://portal.fazenda.rj.gov.br/pagamentos/subst-tributaria-interna-operacao/',o:'No RJ o ICMS-ST e o FECP por operação são pagos por DARJ, no Portal de Pagamentos.'},
 ES:{t:'Emitir DUA – Sefaz ES',u:'https://s1-internet.sefaz.es.gov.br/site-internet-dua/emissao/dua/icms',o:'No ES os tributos estaduais são recolhidos só por DUA.',noGnre:true},
 MG:{t:'Emitir DAE – SEF MG',u:'https://www.fazenda.mg.gov.br/empresas/documentos_arrecadacao/',o:'Em MG a entrada de mercadoria sujeita a ST é paga por DAE (pagamento espontâneo do ICMS).'},
 PR:{t:'Emitir GR-PR – Receita PR',u:'https://www.parana.pr.gov.br/servicos/Cidadao/Guias-para-pagamento/Emitir-GR-PR-QJoRBYow',o:'No PR o ICMS pode ser pago por GR-PR ou por GNRE.'},
 RS:{t:'Emitir Guia de Arrecadação (GA) – Receita RS',u:'https://atendimento.receita.rs.gov.br/emissao-de-guia-de-arrecadacao-ga-icms-debitos-nao-lancados',o:'No RS o ICMS pode ser pago por GA ou por GNRE.'},
 GO:{t:'DARE 2.1 (ST) – Economia GO',u:'https://goias.gov.br/economia/infor/',o:'Em GO a ST por operação é recolhida pelo DARE 2.1.'},
 MS:{t:'Emitir DAEMS – Sefaz MS',u:'https://www.sefaz.ms.gov.br',o:'No MS o ICMS-ST da entrada é recolhido por DAEMS, emitido no site da Sefaz.'},
 MT:{t:'Emitir DAR – Sefaz MT',u:'https://www.sefaz.mt.gov.br',o:'No MT o ICMS-ST é recolhido por DAR-1/AUT ou GNRE.'},
 PE:{t:'DAE / GNRE – Sefaz PE',u:'https://www.sefaz.pe.gov.br/Servicos/SEFII/Programas',o:'Em PE a Sefaz oferece DAE e GNRE on-line.'}};
const STMVA=(n,cest,pI,emUF,rem)=>{n=String(n||'').replace(/\D/g,'');const c=String(cest||'').replace(/\D/g,'');const ind=rem!=='dist';
 if(/^(2205|2206|2207|2208)/.test(n))return{m:emUF==='SC'?74.15:pI>0&&pI<=4?122.91:104.34,o:'Anexo 1-A, Seção III-A – MVA '+(emUF==='SC'?'original':'ajustada '+(pI>0&&pI<=4?'4%':'12%'))};
 if(n.startsWith('2203'))return c.startsWith('03023')?{m:ind?140:115,o:'Seção IV – chope'}:{m:ind?140:70,o:'Seção IV – cerveja'};
 if(n.startsWith('220291'))return{m:ind?154.46:80.24,o:'Seção IV – cerveja sem álcool'};
 if(/^(03007|03008)/.test(c))return{m:ind?140:70,o:'Seção IV – água aromatizada / potável'};
 if(n.startsWith('21069010'))return c.startsWith('0301201')?{m:ind?154.46:80.24,o:'Seção IV – cápsula de refrigerante'}:{m:ind?154.46:112.05,o:'Seção IV – xarope / extrato'};
 if(/^(220210|220299|210690)/.test(n))return{m:ind?154.46:80.24,o:'Seção IV – refrigerante / energético / hidroeletrolítico'};
 return{m:0,o:'sem MVA embutida – informe'}};
let SN=null;
{const ov=document.createElement('div');ov.className='ov';ov.id='snOv';ov.hidden=true;
 ov.innerHTML=`<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="snTit" style="max-width:1280px;width:100%"><h2 id="snTit">Apuração do ICMS-ST da NF-e</h2><p class="hint" id="snInfo"></p>
 <div class="snbar"><label>Remetente <select id="snRem"><option value="ind">Indústria / importador / engarrafador</option><option value="dist">Distribuidor / atacadista</option></select></label><span class="nota">Define a MVA da Seção IV (cervejas, refrigerantes, águas). Pauta, MVA e alíquota podem ser editados em cada item.</span></div>
 <div class="pdtw" style="max-height:48vh;overflow:auto"><table class="pdt snt"><thead><tr><th>Item</th><th>ST na nota</th><th>Método</th><th class="n" title="Unidades de consumo por unidade comercial da nota. Na pauta muda a base; na MVA só serve para o ST por unidade.">Un./emb.</th><th class="n">Pauta R$/un</th><th class="n">MVA %</th><th class="n">Alíq. %</th><th class="n" title="Produto − desconto + IPI + frete + seguro + outras">Valor da operação</th><th class="n">Base ST</th><th class="n">ICMS-ST</th><th class="n" title="ICMS próprio destacado na nota">− ICMS nota</th><th class="n">A recolher</th><th class="n" title="ST a recolher ÷ unidades de consumo (quantidade × un./emb.)">ST por unidade</th></tr></thead><tbody id="snBody"></tbody></table></div>
 <div class="sntot" id="snTot"></div>
 <div class="pdbox" id="snDare" style="margin-top:10px"></div>
 <div class="acts"><button type="button" id="snCopy">Copiar resumo</button><button type="button" id="snPrint">Imprimir</button><span style="flex:1"></span><button type="button" id="snX">Fechar</button></div></div>`;
 document.body.appendChild(ov);
 const close=()=>ov.hidden=true;$('snX').addEventListener('click',close);ov.addEventListener('click',e=>{if(e.target===ov)close()});
 const linhaCalc=L=>{const r=L.raw,q=L.q,op=r.vProd-r.vDesc+r.vIPI+r.vFrete+r.vSeg+r.vOutro;L.op=op;
  if(L.met==='nao'||L.met==='nota'){L.base=0;L.st=0;L.cred=0;L.rec=0;return}
  L.base=L.met==='pauta'?L.pauta*q*L.fat:op*(1+L.mva/100);L.st=L.base*L.aliq/100;L.cred=r.vICMS;L.rec=Math.max(0,L.st-L.cred)};
 const render=()=>{if(!SN)return;let tot=0,totN=0;
  $('snBody').innerHTML=SN.L.map((L,i)=>{linhaCalc(L);tot+=L.rec;totN+=L.raw.vST;const inp=(k,v,w,dis)=>`<input class="pdi" data-k="${k}" data-i="${i}" inputmode="decimal" value="${v?num.format(+(+v).toFixed(4)):''}" placeholder="0" style="width:${w}px"${dis?' disabled':''}>`;const on=L.met==='pauta'||L.met==='mva';
   return`<tr class="${L.rec>0?'due':''}"><td><b>${esc(L.n)}</b><small>${esc(['NCM '+L.ncm,L.cest&&'CEST '+L.cest,L.ean&&'GTIN '+L.ean].filter(Boolean).join(' · '))}</small><small>${num.format(L.q)} ${esc(L.un)} · ${esc(L.reg)}${L.nota?' · '+esc(L.nota):''}</small></td><td>${L.raw.vST>0?R(L.raw.vST):'—'}<small>CST ${esc(L.cst||'—')}</small></td><td><select data-k="met" data-i="${i}"><option value="mva"${L.met==='mva'?' selected':''}>MVA</option><option value="pauta"${L.met==='pauta'?' selected':''}>Pauta</option><option value="nota"${L.met==='nota'?' selected':''}>Já retido na nota</option><option value="nao"${L.met==='nao'?' selected':''}>Sem ST</option></select></td><td class="n">${inp('fat',L.fat,50,!on)}</td><td class="n">${inp('pauta',L.pauta,64,L.met!=='pauta')}</td><td class="n">${inp('mva',L.mva,62,L.met!=='mva')}</td><td class="n">${inp('aliq',L.aliq,50,!on)}</td><td class="n">${R(L.op)}</td><td class="n">${on?R(L.base):'—'}</td><td class="n">${on?R(L.st):'—'}</td><td class="n">${on?R(-L.cred):'—'}</td><td class="n"><b>${on?R(L.rec):'—'}</b></td><td class="n">${on&&L.q*L.fat?R(L.rec/(L.q*L.fat)):'—'}<small>${on&&L.q*L.fat?num.format(L.q*L.fat)+' un.':''}</small></td></tr>`}).join('');
  SN.tot=tot;
  $('snTot').innerHTML=`<div class="pdl tot"><span>ICMS-ST a recolher na entrada</span><b>${R(tot)}</b></div>${totN?`<div class="pdl sub"><span>ICMS-ST já retido na nota pelo remetente</span><b>${R(totN)}</b></div>`:''}`;
  $('snDare').innerHTML=ORIG==='SC'?`<b>Guia de recolhimento (DARE – SC)</b><p class="nota" style="margin:4px 0 8px">Valor: <b>${R(tot)}</b> · NF ${esc(SN.nf.nNF)} · emitente ${esc(SN.nf.razao)} (${esc(SN.nf.uf)})${SN.nf.chave?' · chave '+esc(SN.nf.chave):''}. Código de receita mais usado para mercadoria recebida sem a retenção do ST: <b>10200</b> (Substituição Tributária – recebimento de mercadoria desacompanhada de GNRE). Confirme o código e o vencimento com seu contador antes de pagar.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btnl pri" href="https://sat.sef.sc.gov.br/tax.net/Sat.Arrecadacao.Web/DARE_online/EmissaoDareOnline.aspx" target="_blank" rel="noopener">Gerar DARE na SEF/SC</a><a class="btnl" href="https://www.sef.sc.gov.br/servicos/servico/89/Substitui%C3%A7%C3%A3o_Tribut%C3%A1ria" target="_blank" rel="noopener">Substituição tributária – SEF/SC (gerenciamento de pagamentos)</a></div>`:(()=>{const g=GUIAUF[ORIG],gn='http://www.gnre.pe.gov.br/gnre/portal/GNRE_Principal.jsp';return `<b>Guia de recolhimento – ${esc(ORIG)}</b><p class="nota" style="margin:4px 0 8px">Valor: <b>${R(tot)}</b> · NF ${esc(SN.nf.nNF)} · emitente ${esc(SN.nf.razao)} (${esc(SN.nf.uf)})${SN.nf.chave?' · chave '+esc(SN.nf.chave):''}. ${g?esc(g.o):'O site de emissão de guia da Sefaz de '+esc(ORIG)+' ainda não está cadastrado aqui; use a GNRE se o estado aceitar para ICMS-ST.'} Confirme o código de receita e o vencimento com seu contador antes de pagar.</p><div style="display:flex;gap:8px;flex-wrap:wrap">${g?`<a class="btnl pri" href="${g.u}" target="_blank" rel="noopener">${esc(g.t)}</a>`:''}${g&&g.noGnre?'':`<a class="btnl${g?'':' pri'}" href="${gn}" target="_blank" rel="noopener">Portal Nacional da GNRE</a>`}</div>`})();
 };
 $('snBody').addEventListener('change',e=>{const t=e.target,L=SN&&SN.L[+t.dataset.i];if(!L)return;if(t.dataset.k==='met')L.met=t.value;else L[t.dataset.k]=parse(t.value);L.nota='';render()});
 $('snRem').addEventListener('change',()=>{SN.rem=$('snRem').value;for(const L of SN.L){if(L.legST){const x=STMVA(L.ncm,L.cest,L.raw.pICMS,SN.nf.uf,SN.rem);L.mva=x.m;L.reg=x.o}}render()});
 $('snCopy').addEventListener('click',async()=>{const t=['Apuração ICMS-ST – NF '+SN.nf.nNF+' – '+SN.nf.razao+' ('+SN.nf.uf+')',SN.nf.chave?'Chave: '+SN.nf.chave:'',...SN.L.filter(L=>L.rec>0).map(L=>L.n+' | '+(L.met==='pauta'?'pauta '+num.format(L.pauta):'MVA '+num.format(L.mva)+'%')+' | base '+R(L.base)+' | ST '+R(L.st)+' − ICMS '+R(L.cred)+' = '+R(L.rec)),'Total a recolher: '+R(SN.tot)].filter(Boolean).join('\n');try{await navigator.clipboard.writeText(t);$('snInfo').textContent='Resumo copiado.'}catch(e){$('snInfo').textContent='O navegador bloqueou a cópia.'}});
 $('snPrint').addEventListener('click',()=>{const d=$('snOv').querySelector('.dlg').cloneNode(true);d.querySelectorAll('.acts,.snbar,button,input,select').forEach(x=>{if(x.matches('input,select')){const sp=document.createElement('span');sp.textContent=x.tagName==='SELECT'?(x.selectedOptions[0]||{}).textContent||'':x.value;x.replaceWith(sp)}else x.remove()});d.querySelectorAll('h2').forEach(h=>{const n=document.createElement('h1');n.innerHTML=h.innerHTML;h.replaceWith(n)});if(!printDoc('Apuração ICMS-ST',d.innerHTML))avisa('O navegador bloqueou a nova aba de impressão. Libere pop-ups para esta página e tente de novo.')});
 window.__snLinha=(it,nf,rem)=>{const r=it.raw||{vProd:it.custo*it.q,vDesc:0,vIPI:0,vFrete:0,vSeg:0,vOutro:0,vICMS:0,pICMS:it.icms,vST:it.st*it.q};const B=stBase(ORIG,it.ncm,it.cest,ncmCat(it.ncm)||'');const x=STMVA(it.ncm,it.cest,r.pICMS,nf.uf,rem);const cr=catRate(ORIG,ncmCat(it.ncm)||'',it.ncm);
   const L={n:it.n,ncm:it.ncm,cest:it.cest,ean:it.ean,un:it.un||'un.',q:it.q,cst:it.cst,raw:r,fat:it.sug>1?it.sug:1,pauta:0,mva:x.m,aliq:efA(cr),legST:B.st===true,reg:B.st===true?(B.src.includes('Anexo')?x.o:B.src):B.st===false?'sem ST: '+B.src:'não encontrado na base de ST',nota:''};
   if(it.temST){L.met='nota';L.nota='ST retido pelo remetente'}else if(B.st!==true)L.met='nao';else{L.met='mva';
    const pf=ORIG==='SC'?pautaFind(it):null,p=pf&&pf.p;if(pf&&pf.fat>1)L.fat=pf.fat;
    if(p){L.pauta=p.p;const opU=(r.vProd-r.vDesc+r.vIPI+r.vFrete+r.vSeg+r.vOutro)/(it.q*L.fat||1);if(/quente/i.test(p.a)&&opU>=0.9*p.p){L.nota='pauta R$ '+num.format(p.p)+' (Ato DIAT '+p.a+'): valor da operação ≥ 90% da pauta, usei MVA – confira o ato vigente'}else{L.met='pauta';L.nota='pauta do Ato DIAT '+p.a+(L.fat===1?' – confira as unidades por embalagem':'')}}}
   return L};
 window.__snCalcL=L=>{linhaCalc(L);return L};
 window.__snOpen=async nf=>{if(!nf)return;try{if(ORIG==='SC')await loadPautas()}catch(e){}
  SN={nf,rem:$('snRem').value,L:nf.itens.map(it=>window.__snLinha(it,nf,$('snRem').value))};
  $('snInfo').textContent='NF '+(nf.nNF||'')+' de '+nf.razao+(nf.uf?' ('+nf.uf+')':'')+(nf.data?', emitida em '+fmtDate(nf.data):'')+' · empresa em '+ORIG+'. Itens com ST devido e sem retenção na nota aparecem destacados.';
  render();ov.hidden=false};
}
/* navegação entre itens da NF-e no passo 1 */
let NFi=-1;
const nfUI=()=>{let d=$('nfNav');if(!d){d=document.createElement('div');d.id='nfNav';d.className='nfnav';$('xmlBtn').closest('.acts').after(d)}
 if(!NF||NF.itens.length<2||NFi<0){d.hidden=true;document.body.classList.remove('nfon');return}d.hidden=false;document.body.classList.add('nfon');const sv=NF.salvos||{},n=Object.keys(sv).length;
 d.innerHTML=`<label for="nfSel">Itens da NF ${esc(NF.nNF||'')} <small>${n}/${NF.itens.length} salvos</small></label><div class="nfrow" title="NF ${esc(NF.nNF||'')}: item ${NFi+1} de ${NF.itens.length} · ${n} salvo(s)"><button type="button" class="sm" id="nfPrev" aria-label="Item anterior"${NFi<=0?' disabled':''}>‹</button><select id="nfSel">${NF.itens.map((it,i)=>`<option value="${i}"${i===NFi?' selected':''}>${sv[i]?'✓ ':''}${i+1}/${NF.itens.length} ${esc(it.n)}</option>`).join('')}<option value="xml">+ Importar outro XML</option></select><button type="button" class="sm" id="nfNext" aria-label="Próximo item"${NFi>=NF.itens.length-1?' disabled':''}>›</button></div>`};
const nfSet=i=>{NFi=i;nfUI()};
const nfGo=async i=>{if(!NF||!NF.itens[i])return;const it=NF.itens[i];const o=await perguntar(it,NF);if(!o){nfUI();return}current=null;window.__stSug=null;aplicar(conv(it,o),NF);nfSet(i);setEdit&&setEdit();flashST('Item '+(i+1)+' da NF '+(NF.nNF||'')+' carregado: '+it.n+(o.f>1?' (convertido: ÷ '+num.format(o.f)+')':''))};
document.addEventListener('change',e=>{if(e.target.id==='nfSel'){if(e.target.value==='xml'){e.target.value=String(NFi);$('xmlFile').click()}else nfGo(+e.target.value)}});
document.addEventListener('click',e=>{const t=e.target;if(t.id==='nfPrev')nfGo(NFi-1);else if(t.id==='nfNext')nfGo(NFi+1);else if(t.dataset&&t.dataset.nfgo!=null)nfGo(+t.dataset.nfgo)});
window.__nfSaved=()=>{if(!NF||NFi<0||NF.itens.length<2)return '';(NF.salvos=NF.salvos||{})[NFi]=1;nfUI();let k=-1;for(let j=1;j<=NF.itens.length;j++){const x=(NFi+j)%NF.itens.length;if(!NF.salvos[x]){k=x;break}}
 return k<0?' Todos os itens da NF foram salvos.':` <button type="button" class="sm pri" data-nfgo="${k}">Simular próximo item da NF: ${esc(NF.itens[k].n)}</button>`};
const aplicar=(it,nf)=>{stIt=it;
 $('produto').value=it.n;$('industria').value=nf.emit;$('ncm').value=String(it.ncm||'').replace(/^(\d{4})(\d{2})(\d{2})$/,'$1.$2.$3');$('gtin').value=it.ean||'';$('erp').value='';window.__codResumo&&window.__codResumo();$('data').value=today();
 const v=getVals();
 Object.assign(v,{custo:+it.custo.toFixed(4),frete:+it.frete.toFixed(4),outrosCusto:+it.outros.toFixed(4),ipiC:+it.ipi.toFixed(4),icmsC:it.icms,redC:it.red,pisC:it.pis,cofinsC:it.cofins});
 if(it.cbs||it.ibs){v.cbsC=it.cbs;v.ibsC=it.ibs}
 v.t_ipiC='soma';
 v.temST=it.temST?'sim':'nao';
 if(it.temST){v.stForma='fonte';v.st=+it.st.toFixed(4)}else v.st=0;
 v.origem=['1','2','3','8'].includes(it.orig)?'imp':'nac';v.impTipo='nac';
 {const nc=ncmCat(it.ncm);if(nc!=null)v.cat=nc}
 setVals(v);if(window.__applyCat&&(it.ncm||$('cat').value))window.__applyCat();
 {const cs=it.cst?' (CST/CSOSN '+it.cst+')':'',B=stBase(ORIG,it.ncm,it.cest,$('cat').value);
  if(it.temST)window.__stMsg='ICMS-ST: a nota já traz ST'+cs+'. '+(B.st===true?'Confere com '+B.src+'.':B.st===false?'Atenção: '+B.src+' – confira com o fornecedor.':'Não encontrei este NCM na sua base de ST de '+ORIG+' – confira.');
  else if(B.st===true){setRadio('temST','sim');$('stForma').value='compra';window.__stMsg='⚠ ICMS-ST: a nota veio sem ST'+cs+', mas o produto tem ST em '+ORIG+' ('+B.src+'). Marquei “Com ST” – calcule o ST da entrada no botão ICMS-ST.'}
  else if(B.st===false){setRadio('temST','nao');window.__stMsg='ICMS-ST: sem ST'+cs+' – '+B.src+'.'}
  else window.__stMsg='ICMS-ST: sem ST na nota'+cs+'. Não encontrei este NCM na sua base de ST de '+ORIG+' (legislação embutida, tabela fiscal e tabelas enviadas) – confira.'}
 {const sr=(ORIG!=='SC'||PA)?stSimAplica(it):null;if(sr)window.__stMsg+=' ICMS-ST da entrada já lançado na simulação: '+R(sr.u)+' por unidade ('+(sr.L.met==='pauta'?'pauta R$ '+num.format(sr.L.pauta):'MVA '+num.format(sr.L.mva)+'%')+').'}
 modo();render();$('sample').hidden=true;
};
const lista=()=>{$('xmlInfo').textContent=`NF ${NF.nNF||''} de ${NF.razao}${NF.uf?' ('+NF.uf+')':''}${NF.data?', emitida em '+NF.data.split('-').reverse().join('/'):''} · ${NF.itens.length} item(ns). Escolha o item para simular.`;
 $('xmlList').innerHTML=NF.itens.map((it,i)=>`<button type="button" data-i="${i}"><b>${esc(it.n)}</b><span class="v">${R(it.custo)}<small style="display:block;font-weight:400">por ${esc(it.un||'un.')}</small></span><small>${esc([it.cod&&'cód. '+it.cod,it.ncm&&'NCM '+it.ncm,it.cest&&'CEST '+it.cest,it.ean&&'GTIN '+it.ean].filter(Boolean).join(' · '))}</small><small>Qtde ${num.format(it.q)} · IPI ${pct(it.ipi)} · ICMS ${pct(it.icms)}${it.red?' (red. '+pct(it.red)+')':''}${it.temST?' · ST '+R(it.st)+'/un.':''}${it.pis?' · PIS/COFINS '+pct(it.pis)+'/'+pct(it.cofins):''}${it.cbs||it.ibs?' · CBS/IBS '+pct(it.cbs)+'/'+pct(it.ibs):''}</small></button>`).join('')};
$('xmlBtn').addEventListener('click',()=>$('xmlFile').click());
$('xmlSt').addEventListener('click',()=>{ov.hidden=true;window.__snOpen(NF)});
$('msg').addEventListener('click',e=>{if(e.target.id==='snGo')window.__snOpen(NF)});
$('xmlFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{NF=lerXml(await f.text());if(!NF.itens.length)throw new Error('A nota não tem itens.');NF.salvos={};nfSet(-1);if(NF.itens.length===1){const o=await perguntar(NF.itens[0],NF);if(!o)return;aplicar(conv(NF.itens[0],o),NF);nfSet(0);flashST('Item da NF '+(NF.nNF||'')+' carregado: '+NF.itens[0].n+(o.f>1?' (convertido: ÷ '+num.format(o.f)+')':''))}else{lista();ov.hidden=false}}
 catch(err){msg(esc(err.message||'Não foi possível ler o XML.'))}});
$('xmlList').addEventListener('click',async e=>{const b=e.target.closest('button[data-i]');if(!b)return;const it=NF.itens[+b.dataset.i];ov.hidden=true;const o=await perguntar(it,NF);if(!o){ov.hidden=false;return}aplicar(conv(it,o),NF);nfSet(+b.dataset.i);flashST('Item carregado: '+it.n+(o.f>1?' (convertido: ÷ '+num.format(o.f)+')':''))});
$('xmlX').addEventListener('click',()=>{ov.hidden=true});ov.addEventListener('click',e=>{if(e.target===ov)ov.hidden=true});
/* conversão item a item para "Salvar todos" */
const ba=document.createElement('div');ba.className='ov';ba.id='cvAllOv';ba.hidden=true;
ba.innerHTML='<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="baTit" style="max-width:980px"><h2 id="baTit">Simular itens da nota</h2><p class="nota" style="margin:0 0 10px">Marque os itens que quer simular. Para cada um, escolha se fica como na nota ou se converte (quantas unidades por embalagem). O custo final e o preço usam a margem e as regras de venda da calculadora.</p><div style="max-height:56vh;overflow:auto"><table class="batab"><thead><tr><th><input type="checkbox" id="baAllCk" checked aria-label="Selecionar todos"></th><th>Item</th><th>Na nota</th><th>Cálculo</th><th>Qtde por emb.</th><th>Unidade</th><th class="n">Custo compra</th><th class="n">Custo final</th><th class="n">Preço</th><th class="n">Break even</th></tr></thead><tbody id="baBody"></tbody></table></div><div class="acts"><button type="button" class="sm" id="baNota">Todos como na nota</button><button type="button" class="sm" id="baSug">Usar todas as sugestões</button><span style="flex:1"></span><span class="nota" id="baSum"></span><button type="button" id="baX">Cancelar</button><button type="button" id="baOpen" title="Abre o primeiro item marcado na calculadora">Abrir na calculadora</button><button type="button" class="pri" id="baOk">Salvar selecionados</button></div></div>';
document.body.appendChild(ba);
const baRow=i=>{const tr=$('baBody').children[i],it=NF.itens[i],m=tr.querySelector('select').value,f=parse(tr.querySelector('.baq').value)||0,u=tr.querySelector('.bau').value||'UN';tr.querySelector('.baq').disabled=tr.querySelector('.bau').disabled=m!=='conv';tr.querySelector('.bar').textContent=m==='conv'?(f>0?R(it.custo/f)+' por '+u:'informe a qtde'):R(it.custo)+' por '+(it.un||'UN');tr.classList.toggle('bad',m==='conv'&&!(f>0))};
const itemDe=i=>{const tr=$('baBody').children[i],m=tr.querySelector('select').value;return m==='conv'?conv(NF.itens[i],{f:parse(tr.querySelector('.baq').value),u:tr.querySelector('.bau').value||'UN'}):NF.itens[i]};
let baT;const baCalc=()=>{clearTimeout(baT);baT=setTimeout(()=>{const snap={v:getVals(),p:$('produto').value,i:$('industria').value,n:$('ncm').value,c:current};const rows=[...$('baBody').children];let nS=0,tot=0;
 rows.forEach((tr,i)=>{const on=tr.querySelector('.back').checked;tr.classList.toggle('off',!on);if(!on||tr.classList.contains('bad')){['.baf','.bap','.bae'].forEach(k=>tr.querySelector(k).textContent='—');return}
  aplicar(itemDe(i),NF);const r=calc(getVals());tr.querySelector('.baf').textContent=R(r.liq);tr.querySelector('.bap').textContent=r.ok?R(r.preco):'—';tr.querySelector('.bae').textContent=R(r.eq);nS++});
 setVals(snap.v);$('produto').value=snap.p;$('industria').value=snap.i;$('ncm').value=snap.n;current=snap.c;modo();render();
 $('baSum').textContent=nS+' de '+rows.length+' item(ns) marcado(s)';$('baOk').disabled=$('baOpen').disabled=!nS;$('baAllCk').checked=nS===rows.length;$('baAllCk').indeterminate=nS>0&&nS<rows.length},120)};
const baOpen=()=>{$('baBody').innerHTML=NF.itens.map((it,i)=>`<tr><td><input type="checkbox" class="back" checked aria-label="Simular item ${i+1}"></td><td><b>${esc(it.n)}</b><small>${esc([it.cod&&'cód. '+it.cod,it.sug?'sugestão: '+it.sugTxt:''].filter(Boolean).join(' · '))}</small></td><td style="white-space:nowrap">${num.format(it.q)} ${esc(it.un||'UN')}<br><small>${R(it.custo)} / ${esc(it.un||'UN')}</small></td><td><select aria-label="Cálculo do item ${i+1}"><option value="nota">Nota</option><option value="conv"${it.sug?' selected':''}>Converter</option></select></td><td><input class="baq" inputmode="decimal" value="${it.sug?num.format(it.sug):''}" aria-label="Quantidade por embalagem do item ${i+1}"></td><td><input class="bau" maxlength="12" value="${esc(it.sug&&it.uT&&it.uT.toUpperCase()!==(it.un||'').toUpperCase()?it.uT:'UN')}" aria-label="Unidade do item ${i+1}"></td><td class="n bar"></td><td class="n baf"></td><td class="n bap"></td><td class="n bae"></td></tr>`).join('');NF.itens.forEach((_,i)=>baRow(i));ba.hidden=false;baCalc()};
$('baBody').addEventListener('input',e=>{const tr=e.target.closest('tr');if(tr){baRow([...$('baBody').children].indexOf(tr));baCalc()}});
$('baAllCk').addEventListener('change',()=>{$('baBody').querySelectorAll('.back').forEach(c=>c.checked=$('baAllCk').checked);baCalc()});
$('baBody').addEventListener('change',e=>{const tr=e.target.closest('tr');if(tr){baRow([...$('baBody').children].indexOf(tr));baCalc()}});
$('baNota').addEventListener('click',()=>{[...$('baBody').children].forEach((tr,i)=>{tr.querySelector('select').value='nota';baRow(i)});baCalc()});
$('baSug').addEventListener('click',()=>{[...$('baBody').children].forEach((tr,i)=>{if(NF.itens[i].sug){tr.querySelector('select').value='conv';tr.querySelector('.baq').value=num.format(NF.itens[i].sug)}baRow(i)});baCalc()});
$('baX').addEventListener('click',()=>{ba.hidden=true;ov.hidden=false});
$('baOpen').addEventListener('click',()=>{const rows=[...$('baBody').children];const i=rows.findIndex(tr=>tr.querySelector('.back').checked&&!tr.classList.contains('bad'));if(i<0)return;aplicar(itemDe(i),NF);current=null;ba.hidden=true;flashST('Item carregado: '+itemDe(i).n)});
$('xmlAll').addEventListener('click',()=>{ov.hidden=true;$('baOk').hidden=!store;baOpen()});
$('baOk').addEventListener('click',async()=>{const rows=[...$('baBody').children];const bad=rows.findIndex(tr=>tr.classList.contains('bad')&&tr.querySelector('.back').checked);if(bad>=0){rows[bad].querySelector('.baq').focus();return}
 $('baOk').disabled=true;let ok=0;
 for(let i=0;i<NF.itens.length;i++){const tr=rows[i];if(!tr.querySelector('.back').checked)continue;const it=itemDe(i);
  aplicar(it,NF);current=null;const r=render();const d={produto:it.n,industria:NF.emit,data:today(),marca:$('marca').value.trim(),grupo:$('grupo').value.trim(),ncm:it.ncm,gtin:it.ean||'',valores:getVals(),custoLiquido:r.liq,preco:r.ok?r.preco:null,margem:r.pM,atualizado:Date.now(),nf:NF.nNF||''};
  try{await store.save(keyOf(d.produto,d.industria,d.data),d);ok++;window.__simToProd&&window.__simToProd(d)}catch(e){}}
 $('baOk').disabled=false;ba.hidden=true;renderList();flash(ok+' simulação(ões) salva(s) a partir da NF '+(NF.nNF||''))});
}
/* ---------- consulta anexos LC 214 ---------- */
const AXCAT={I:'z-cesta',XV:'z-hort',XII:'z-dmed',XIII:'z-aces',VII:'r60-alim',VIII:'r60-hig',IX:'r60-ins',IV:'r60-dmed',V:'r60-aces',VI:'r60-med'};
let AX=null,axList=[],exItem=null;
const axN=t=>norm(t).replace(/oes\b/g,'ao').replace(/aes\b/g,'ao');
const AXORD=['I','XV','VII','VIII','IX','VI','IV','XII','V','XIII'];
async function loadAX(){
 if(AX)return;$('exInfo').textContent='Carregando anexos…';
 try{const j=await (await fetch('anexos-lc214.json')).json();AX=j.map(o=>({...o,k:axN(o.d+' '+o.n+' '+o.g+' anexo '+o.x),nn:o.n.replace(/\D/g,' ')}));$('exInfo').textContent=AX.length+' itens dos Anexos I, IV, V, VI, VII, VIII, IX, XII, XIII e XV. Digite para pesquisar.';if($('exBusca').value.trim())exSearch()}
 catch(e){$('exInfo').textContent='Não foi possível carregar os anexos.'}
}
function exSearch(){
 if(!AX)return;const q=norm($('exBusca').value).trim();
 if(q.length<2){$('exRes').innerHTML='';return}
 const ws=axN(q).split(/\s+/).map(w=>w.length>4?w.replace(/s$/,'').slice(0,-1):w.replace(/s$/,'')),qd=q.replace(/\D/g,'');
 axList=AX.filter(o=>ws.every(w=>o.k.includes(w))||(qd.length>=4&&o.n.replace(/\D/g,'').length&&o.n.split(/\s+/).some(c=>{const cd=c.replace(/\D/g,'');return cd&&(qd.startsWith(cd)||cd.startsWith(qd))}))).sort((a,b)=>((b.n.includes(q)?3:0)-(a.n.includes(q)?3:0))||AXORD.indexOf(a.x)-AXORD.indexOf(b.x)).slice(0,80);
 $('exInfo').textContent=axList.length?axList.length+' item(ns) encontrado(s).':'Nenhum item encontrado: o produto segue a alíquota cheia, salvo outra regra da lei.';
 $('exRes').innerHTML=axList.map((o,i)=>`<button type="button" data-i="${i}"><b>${esc(o.d.length>180?o.d.slice(0,180)+'…':o.d)}</b><span class="v">${o.r===100?'Alíq. zero':'−'+o.r+'%'}</span><small>Anexo ${esc(o.x)}, item ${esc(o.i)} · ${esc(o.g)} (${esc(o.a)})${o.n?' · NCM '+esc(o.n.slice(0,120)):''}</small></button>`).join('');
}
function exShow(){$('exSel').textContent=exItem?`Validado: Anexo ${exItem.x}, item ${exItem.i} – ${exItem.d.slice(0,90)}${exItem.d.length>90?'…':''}`:''}
$('exBtn').addEventListener('click',()=>{$('exConsulta').hidden=getRadio('cbsOn')!=='nao';$('exOv').hidden=false;loadAX();$('exBusca').focus()});
$('exCons').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();$('exBtn').click()});
let exT;$('exBusca').addEventListener('input',()=>{clearTimeout(exT);exT=setTimeout(exSearch,150)});
const exClose=()=>{$('exOv').hidden=true;$('exBtn').focus()};
$('exFechar').addEventListener('click',exClose);
$('exOv').addEventListener('click',e=>{if(e.target.id==='exOv')exClose()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('exOv').hidden)exClose()});
$('exRes').addEventListener('click',e=>{
 const b=e.target.closest('button[data-i]');if(!b)return;const o=axList[+b.dataset.i];
 if(getRadio('cbsOn')==='nao'){$('exConsulta').hidden=false;$('exConsulta').textContent='Consulta: Anexo '+o.x+', item '+o.i+' – '+(o.r===100?'alíquota zero':'redução de '+o.r+'%')+'. '+o.d.slice(0,110)+(o.d.length>110?'…':'')+' Para aplicar no cálculo, marque CBS/IBS = Sim.';return}
 exItem={x:o.x,i:o.i,d:o.d,n:o.n,r:o.r};$('exCat').value=AXCAT[o.x]||'outro';$('exRed').value=num.format(o.r);exShow();exClose();render();
});

/* ---------- painel lateral ---------- */
const DRW='simuladorPrecos.painel';
const setBig=o=>{document.body.classList.toggle('big',o);$('drwBig').textContent=o?'Reduzir':'Expandir'};
const setDrw=o=>{document.body.classList.toggle('drw',o);if(!o)setBig(false);try{localStorage.setItem(DRW,o?'1':'0')}catch(e){}};
{const hb=document.querySelector('header .wrap');const bx=document.createElement('div');bx.className='hbx';bx.append($('status'),$('drwBtn'));hb.append(bx)}
$('drwBtn').addEventListener('click',()=>{setDrw(true);$('drwClose').focus()});
$('drwBig').addEventListener('click',()=>setBig(!document.body.classList.contains('big')));
$('drwClose').addEventListener('click',()=>{setDrw(false);$('drwBtn').focus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('drw')&&$('stOv').hidden&&$('exOv').hidden)(document.body.classList.contains('big')?setBig(false):setDrw(false))});
{let o=null;try{o=localStorage.getItem(DRW)}catch(e){}setDrw(o==='1')}

/* ---------- destinos: cabe na tela ou abre caixa ---------- */
function fitDest(){
 const d=$('dest');if(d.hidden)return;const pan=document.querySelector('.opan');
 const rs=[...d.querySelectorAll('tbody tr')].filter(r=>r.id!=='dMore');rs.forEach(r=>r.hidden=false);
 $('dMore')?.remove();const nt=d.querySelector('.nota');if(nt)nt.hidden=false;
 if(pan.scrollHeight<=pan.clientHeight+1)return;
 if(nt)nt.hidden=true;
 const tb=d.querySelector('tbody');if(!tb)return;
 const m=document.createElement('tr');m.id='dMore';m.innerHTML='<td colspan="9"><button type="button" class="sm" id="dAll">Ver todos os destinos</button></td>';tb.appendChild(m);
 const cand=rs.filter(r=>!r.classList.contains('on')&&!/Dentro do estado/.test(r.cells[0].textContent)).reverse();
 let n=0;for(const r of cand){if(pan.scrollHeight<=pan.clientHeight+1)break;r.hidden=true;n++}
 $('dAll').textContent=n?`Ver todos os destinos (+${n} ${n>1?'grupos':'grupo'})`:'Ver detalhes e premissas';
}
$('dest').addEventListener('click',e=>{if(e.target.id!=='dAll')return;
 const c=$('dest').cloneNode(true);c.removeAttribute('id');c.hidden=false;c.querySelector('#dMore')?.remove();c.querySelectorAll('[hidden]').forEach(x=>x.hidden=false);
 $('dFull').replaceChildren(...c.childNodes);$('dOv').hidden=false;$('dFechar').focus()});
const dClose=()=>{$('dOv').hidden=true};
$('dFechar').addEventListener('click',dClose);
$('dOv').addEventListener('click',e=>{if(e.target.id==='dOv')dClose()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('dOv').hidden)dClose()});
$('outTabs').addEventListener('click',()=>setTimeout(fitDest));
addEventListener('resize',()=>{clearTimeout(window.__fd);window.__fd=setTimeout(fitDest,120)});

{const ov=document.createElement('div');ov.className='ov';ov.id='catOv';ov.hidden=true;ov.innerHTML='<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="catTit" style="max-width:640px"><h2 id="catTit"></h2><p class="nota" style="margin:0 0 10px">Alíquota interna de ICMS e FCP de cada estado para esta categoria. Fonte: tabelas compiladas da Tabela ICMS 2026 (Simtax) e FCP (Portal NF-e/ENCAT). Estados sem regra específica encontrada usam a alíquota modal. Confira a legislação antes de decidir.</p><div id="catBody" style="max-height:60vh;overflow:auto"></div><div class="acts"><button type="button" class="pri" id="catOk">Fechar</button></div></div>';document.body.appendChild(ov);
 const open=()=>{const c=$('cat').value,l=(CATS.find(x=>x[0]===c)||CATS[0])[1];$('catTit').textContent='ICMS por estado – '+l;const ufs=Object.keys(TAB).sort();$('catBody').innerHTML=`<table class="dest"><thead><tr><th>UF</th><th class="n">ICMS</th><th class="n">FCP</th><th class="n">Red. BC</th><th class="n">Carga</th><th>ST</th><th>Origem</th></tr></thead><tbody>${ufs.map(u=>{const r=catRate(u,c);return `<tr class="${u===ORIG?'on':''}"><td>${u}</td><td class="n">${pct(r.a)}</td><td class="n">${r.f?pct(r.f):'—'}</td><td class="n">${r.rb?pct(r.rb):'—'}</td><td class="n">${pct(efA(r)+r.f)}</td><td>${r.st?'Sim':'—'}</td><td style="font-size:12.5px;color:var(--mut)">${esc(r.src==='modal'?(c?'modal (sem regra específica encontrada)':'modal'):r.src==='pesquisa'?'pesquisa (Simtax)':r.src)}</td></tr>`}).join('')}</tbody></table>`;ov.hidden=false;$('catOk').focus()};
 $('catTab').addEventListener('click',e=>{e.preventDefault();open()});$('catOk').addEventListener('click',()=>{ov.hidden=true});ov.addEventListener('click',e=>{if(e.target===ov)ov.hidden=true});document.addEventListener('keydown',e=>{if(e.key==='Escape')ov.hidden=true});}
/* ---------- detalhes de DIFAL e exceções em caixa ---------- */
{const M=document.querySelector('.modo');
 const ov=document.createElement('div');ov.className='ov';ov.id='cfgOv';ov.hidden=true;
 ov.innerHTML='<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="cfgTit" style="max-width:520px"><h2 id="cfgTit"></h2><p class="hint" id="cfgHint"></p><div id="cfgDif" class="cfgp"></div><div id="cfgEx" class="cfgp"></div><div class="acts"><button type="button" class="pri" id="cfgOk">OK</button></div></div>';
 M.appendChild(ov);
 ['difBox','fcpDBox','difBase'].forEach(i=>$('cfgDif').appendChild($(i)));['exBox','exRedBox'].forEach(i=>$('cfgEx').appendChild($(i)));
 const mk=(id,item)=>{const b=document.createElement('button');b.type='button';b.className='cfgb';b.id=id;item.querySelector('.ml').append(' ',b);return b};
 const wd=mk('difCfg',$('difOnBox')),we=mk('exCfg',document.querySelector('.modo input[name=exOn]').closest('.seg').parentElement);
 const open=k=>{$('cfgDif').hidden=k!=='dif';$('cfgEx').hidden=k!=='ex';$('cfgTit').textContent=k==='dif'?'Configurar DIFAL':'Exceção de CBS/IBS';$('cfgHint').textContent=k==='dif'?'Alíquota interna do estado de destino e o método de cálculo do DIFAL.':'Regime do produto na LC 214/2025. Use “Consultar anexos” para validar o item.';ov.hidden=false;(k==='dif'?$('aliqDest'):$('exCat')).focus()};
 const close=()=>{ov.hidden=true};
 $('difCfg').addEventListener('click',()=>open('dif'));$('exCfg').addEventListener('click',()=>open('ex'));
 $('cfgOk').addEventListener('click',close);ov.addEventListener('click',e=>{if(e.target===ov)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden&&$('exOv').hidden)close()});
 const upd=()=>{wd.hidden=$('difBox').hidden;we.hidden=$('exBox').hidden;
  $('difCfg').textContent=`${$('aliqDest').value||'0'}%${parse($('fcpDest').value)?' + FCP '+$('fcpDest').value+'%':''} · ${$('difB').value==='dupla'?'base dupla':'base única'} ✎`;
  const c=EXCAT.find(x=>x[0]===$('exCat').value);$('exCfg').textContent=(c&&c[0]?(c[2]===100?'Alíquota zero':c[2]!=null?'Redução '+c[2]+'%':'Redução '+($('exRed').value||0)+'%'):'Escolher regime')+' ✎'};
 new MutationObserver(upd).observe($('preco'),{childList:true,characterData:true,subtree:true});
 M.addEventListener('change',()=>setTimeout(upd));upd();
}

$('data').value=today();
setVals(defaults);CXD=cxPadrao();cxRender({});setRadio('cbsOn',today()<'2027-01-01'?'nao':'sim');modo();
render();
/* ===== menu lateral, cadastro, empresa, arquivos ===== */
{
const UFS=['AC','AL','AM','AP','BA','CE','DF','ES','GO','MA','MG','MS','MT','PA','PB','PE','PI','PR','RJ','RN','RO','RR','RS','SC','SE','SP','TO'];
const ATV=['Indústria','Importador','Distribuidor','Comércio atacadista','Comércio varejista','Prestador de serviços','Produtor rural','Outros'];
$('e_uf').innerHTML='<option value="">–</option>'+UFS.map(u=>`<option>${u}</option>`).join('');
$('upUF').innerHTML='<option value="">Todas / nacional</option>'+UFS.map(u=>`<option${u==='SC'?' selected':''}>${u}</option>`).join('');
$('aUF').innerHTML='<option value="">Todas</option>'+UFS.map(u=>`<option>${u}</option>`).join('');
$('aTipo').innerHTML='<option value="">Todos</option>'+[...$('upTipo').options].map(o=>`<option>${esc(o.text)}</option>`).join('');
$('e_atv').innerHTML=ATV.map((a,i)=>`<label><input type="checkbox" value="${a}" id="atv${i}"> ${a}</label>`).join('');
document.querySelectorAll('.wrap:not(.view .wrap)').forEach(w=>{if(!w.closest('header,.saved,.view'))w.classList.add('calc')});

/* ---- máscaras e validação ---- */
const dig=s=>String(s||'').replace(/\D/g,'');
const mask=(v,p)=>{let d=dig(v),o='',i=0;for(const c of p){if(i>=d.length)break;if(c==='0')o+=d[i++];else o+=c}return o};
const tel=v=>{const d=dig(v);return d.length>10?mask(d,'(00) 00000-0000'):mask(d,'(00) 0000-0000')};
const cpfOk=v=>{const d=dig(v);if(d.length!==11||/^(\d)\1+$/.test(d))return false;for(const t of[9,10]){let s=0;for(let i=0;i<t;i++)s+=d[i]*(t+1-i);if((s*10%11)%10!=d[t])return false}return true};
const cnpjOk=v=>{const d=dig(v);if(d.length!==14||/^(\d)\1+$/.test(d))return false;const w=[6,5,4,3,2,9,8,7,6,5,4,3,2];for(const t of[12,13]){let s=0;for(let i=0;i<t;i++)s+=d[i]*w[i+13-t];const r=s%11<2?0:11-s%11;if(r!=d[t])return false}return true};
const mailOk=v=>!v||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const M={u_cpf:v=>mask(v,'000.000.000-00'),e_cnpj:v=>mask(v,'00.000.000/0000-00'),u_tel:tel,e_tel:tel,e_cep:v=>mask(v,'00000-000'),e_cnae:v=>mask(v,'0000-0/00')};
for(const[k,f]of Object.entries(M))$(k).addEventListener('input',e=>{e.target.value=f(e.target.value)});
const chk=(id,ok,t)=>{$(id).classList.toggle('bad',!ok);$(id+'E')&&($(id+'E').textContent=ok?'':t);return ok};
const vCad=()=>[chk('u_cpf',!$('u_cpf').value||cpfOk($('u_cpf').value),'CPF inválido.'),chk('u_email',mailOk($('u_email').value.trim()),'E-mail inválido.')].every(Boolean);
const vEmp=()=>chk('e_cnpj',!$('e_cnpj').value||cnpjOk($('e_cnpj').value),'CNPJ inválido.');
$('u_cpf').addEventListener('blur',vCad);$('u_email').addEventListener('blur',vCad);$('e_cnpj').addEventListener('blur',vEmp);

/* ---- armazenamento ---- */
const PF='simuladorPrecos.perfil';
const idb=(()=>{let p;const open=()=>p||(p=new Promise((res,rej)=>{const r=indexedDB.open('simuladorPrecos',1);r.onupgradeneeded=()=>r.result.createObjectStore('arquivos',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
 const tx=async(m,f)=>{const d=await open();return new Promise((res,rej)=>{const t=d.transaction('arquivos',m),q=f(t.objectStore('arquivos'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})};
 return{all:()=>tx('readonly',s=>s.getAll()),get:id=>tx('readonly',s=>s.get(id)),put:o=>tx('readwrite',s=>s.put(o)),del:id=>tx('readwrite',s=>s.delete(id))}})();
window.__pfIDB=idb;
const lsPF=()=>{try{return JSON.parse(localStorage.getItem(PF)||'{}')}catch(e){return{}}};
const local={kind:'local',
 getDoc:async k=>lsPF()[k]||null,
 setDoc:async(k,v)=>{const o=lsPF();o[k]=v;localStorage.setItem(PF,JSON.stringify(o))},
 listFiles:async()=>(await idb.all()).map(({blob,rows,...m})=>m),
 addFile:async(f,meta,rows)=>{const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);await idb.put({...meta,id,blob:f,...(rows?{rows}:{})});return id},
 getRows:async m=>((await idb.get(m.id))||{}).rows||[],
 delFile:async m=>idb.del(m.id),
 openUrl:async m=>{const r=await idb.get(m.id);return r?URL.createObjectURL(r.blob):null},
 listCol:async n=>Object.values(lsPF()['col:'+n]||{}),
 putCol:async(n,o)=>{const a=lsPF();(a['col:'+n]||(a['col:'+n]={}))[o.id]=o;localStorage.setItem(PF,JSON.stringify(a))},
 delCol:async(n,id)=>{const a=lsPF();if(a['col:'+n])delete a['col:'+n][id];localStorage.setItem(PF,JSON.stringify(a))}};
let pf=null;const pfReady=(async()=>{
 if(window.APP_LOCAL||!window.claude?.use)return pf=local;
 const to=new Promise(r=>setTimeout(()=>r(null),12000));
 const db=await Promise.race([window.claude.use('db').catch(()=>null),to]);
 if(!db)return pf=local;
 const [u,as]=await Promise.all([window.claude.use('user').catch(()=>null),window.claude.use('assets').catch(()=>null)]);
 let uid=null;try{uid=u&&await u.id()}catch(e){}
 if(!uid)return pf=local;
 const base='data/users/'+uid,fc=base+'/lists/arquivos';
 return pf={kind:'cloud',assets:!!as,
  getDoc:async k=>{const s=await db.doc(base+'/'+k).get();return s.exists?s.data():null},
  setDoc:(k,v)=>db.doc(base+'/'+k).set(v),
  listFiles:async()=>{const s=await db.collection(fc).get();return s.docs.map(d=>({id:d.id,...d.data()}))},
  addFile:async(f,meta,rows)=>{if(!as)throw Object.assign(new Error('Envio de arquivos indisponível nesta visualização.'),{code:'noassets'});const a=await as.upload(f);let ra=null;if(rows&&rows.length){try{ra=(await as.upload(new Blob([JSON.stringify(rows)],{type:'application/json'}))).id}catch(e){try{await as.delete(a.id)}catch(_){}throw e}}const id='a'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);await db.doc(fc+'/'+id).set({...meta,asset:a.id,...(ra?{rowsAsset:ra}:{})});return id},
  getRows:async m=>m.rowsAsset?(await fetch('/_blob/'+m.rowsAsset)).json():[],
  delFile:async m=>{await db.doc(fc+'/'+m.id).delete();if(as){for(const x of[m.asset,m.rowsAsset])if(x){try{await as.delete(x)}catch(e){}}}},
  openUrl:async m=>'/_blob/'+m.asset,
  listCol:async n=>{const q=await db.collection(base+'/lists/'+n).get();return q.docs.map(d=>({...d.data(),id:d.id}))},
  putCol:(n,o)=>db.doc(base+'/lists/'+n+'/'+o.id).set(o),
  delCol:(n,id)=>db.doc(base+'/lists/'+n+'/'+id).delete()};
})().catch(()=>pf=local);

/* ---- formulários ---- */
const CAD=['u_nome','u_cpf','u_tel','u_email','u_cargo'],EMP=['e_razao','e_fant','e_cnpj','e_ie','e_cnae','e_tel','e_email','e_cep','e_rua','e_num','e_comp','e_bairro','e_cid','e_uf','e_reg','e_obs','e_icmsInt','e_fcp','e_pis','e_cofins','e_cbs','e_ibs','e_das','e_irpj','e_csll','e_presIR','e_ttdInt','e_ttdInter','e_ttdCred','e_ttdNum'];
const fill=(ids,o)=>ids.forEach(k=>{$(k).value=o&&o[k]!=null?o[k]:''});
const grab=ids=>Object.fromEntries(ids.map(k=>[k,$(k).value.trim()]));
const okTxt=(id,t)=>{$(id).textContent=t;if(t)setTimeout(()=>{if($(id).textContent===t)$(id).textContent=''},5000)};
let loaded=false;
const loadForms=async()=>{if(loaded)return;loaded=true;await pfReady;try{const c=await pf.getDoc('usuario');fill(CAD,c)}catch(err){okTxt('okCad','Não foi possível carregar os dados agora.');loaded=false}};
const saveDoc=async(k,ids,ok,extra)=>{if(k==='usuario'?!vCad():!vEmp()){okTxt(ok,'Corrija os campos marcados.');return}await pfReady;try{const doc={...grab(ids),...(extra||{}),atualizado:new Date().toISOString()};await pf.setDoc(k,doc);okTxt(ok,(pf.kind==='cloud'?'Salvo na nuvem':'Salvo neste aparelho')+' às '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})+'.')}catch(e){okTxt(ok,'Não foi possível salvar agora. Tente de novo.')}};
$('sCad').addEventListener('click',()=>saveDoc('usuario',CAD,'okCad'));

/* ---- arquivos ---- */
let arqs=[],upF=null,arqLoaded=false;
const kb=n=>n>1048576?(n/1048576).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(n/1024))+' KB';
const pick=f=>{upF=f||null;$('upName').textContent=f?f.name+' · '+kb(f.size):'';$('upGo').disabled=!f;if(f&&!$('upDesc').value)$('upDesc').value=f.name.replace(/\.[^.]+$/,'');if(f&&f.size>32*1048576){$('upMsg').textContent='Arquivo acima de 32 MB.';$('upGo').disabled=true}else $('upMsg').textContent=''};
$('drop').addEventListener('click',()=>$('upFile').click());
$('drop').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('upFile').click()}});
$('upFile').addEventListener('change',e=>pick(e.target.files[0]));
['dragenter','dragover'].forEach(t=>$('drop').addEventListener(t,e=>{e.preventDefault();$('drop').classList.add('over')}));
['dragleave','drop'].forEach(t=>$('drop').addEventListener(t,e=>{e.preventDefault();$('drop').classList.remove('over')}));
$('drop').addEventListener('drop',e=>pick(e.dataTransfer.files[0]));
const fmtD=d=>d?d.split('-').reverse().join('/'):'';
const renderArq=()=>{
 const b=$('aBusca').value.trim().toLowerCase(),t=$('aTipo').value,u=$('aUF').value;
 const L=arqs.filter(a=>(!t||a.tipo===t)&&(!u||a.uf===u)&&(!b||(a.desc+' '+a.nome).toLowerCase().includes(b))).sort((x,y)=>(y.vig||y.enviado||'').localeCompare(x.vig||x.enviado||''));
 if(!arqs.length){$('arqLista').innerHTML='<div class="empty">Nenhum arquivo enviado ainda.</div>';return}
 if(!L.length){$('arqLista').innerHTML='<div class="empty">Nenhum arquivo com esses filtros.</div>';return}
 $('arqLista').innerHTML=`<table class="arq"><thead><tr><th>Descrição</th><th>Tipo</th><th>UF / município</th><th>Vigência</th><th>Arquivo</th><th></th></tr></thead><tbody>${L.map(a=>`<tr><td><b>${esc(a.desc||a.nome)}</b></td><td><span class="tag">${esc(a.tipo)}</span>${a.linhas?`<br><small style="color:var(--acc);font-weight:600">${a.linhas.toLocaleString('pt-BR')} linhas na pesquisa do ICMS-ST</small>`:''}</td><td>${esc([a.uf||'Nacional',a.mun].filter(Boolean).join(' · '))}</td><td>${esc(fmtD(a.vig))||'–'}</td><td style="color:var(--mut)">${esc(a.nome)}<br><small>${kb(a.tam||0)} · enviado ${esc(fmtD((a.enviado||'').slice(0,10)))}</small></td><td class="a"><button type="button" class="sm" data-ab="${esc(a.id)}">Abrir</button> <button type="button" class="sm" data-ax="${esc(a.id)}">Excluir</button></td></tr>`).join('')}</tbody></table>`;
};
const loadArq=async()=>{await pfReady;try{arqs=await pf.listFiles();arqLoaded=true}catch(e){$('arqLista').innerHTML='<div class="empty">Não foi possível carregar os arquivos agora.</div>';return}renderArq()};
['input','change'].forEach(t=>$('v-arq').querySelector('.afilt').addEventListener(t,renderArq));
$('upGo').addEventListener('click',async()=>{
 if(!upF)return;$('upGo').disabled=true;$('upMsg').textContent='Enviando…';await pfReady;
 const meta={nome:upF.name,tam:upF.size,mime:upF.type||'',tipo:$('upTipo').value,desc:$('upDesc').value.trim(),uf:$('upUF').value,mun:$('upMun').value.trim(),vig:$('upVig').value,enviado:new Date().toISOString()};
 let rows=null,info='',file=upF;
 try{
  if(TIPOS_TAB.includes(meta.tipo)){
   if(isPlan(upF)){$('upMsg').textContent='Lendo a planilha…';const r=await lerTabela(upF);rows=r.linhas;meta.linhas=rows.length;meta.cols=r.cols;
    info=rows.length?' '+rows.length.toLocaleString('pt-BR')+' linha(s) reconhecida(s) ('+r.cols.join(', ')+') e já disponíveis na pesquisa do ICMS-ST.':' Não reconheci as colunas: o cabeçalho precisa ter Descrição ou NCM e Pauta ou MVA (veja o modelo). O arquivo ficou só para consulta.'}
   else if(isPdf(upF)){$('upMsg').textContent='Lendo o PDF… (pode levar alguns segundos)';const r=await lerPdf(upF);rows=r.linhas;meta.linhas=rows.length;meta.cols=r.cols;
    info=rows.length?' '+rows.length.toLocaleString('pt-BR')+' linha(s) lidas do PDF ('+r.cols.join(', ')+') e já disponíveis na pesquisa do ICMS-ST. Confira alguns itens na pesquisa: a leitura de PDF depende do layout da tabela.':' Não encontrei uma tabela com Descrição/NCM e Pauta/MVA neste PDF (ou ele é imagem escaneada). O arquivo ficou só para consulta.'}
   else info=' Este formato fica só para consulta. Para alimentar a pesquisa do ICMS-ST, envie em PDF ou planilha.'}
  if(pf.kind==='cloud'&&/\.(xlsx|xlsm|xls|ods)$/i.test(upF.name)){const X=await loadXL();const wb=X.read(await upF.arrayBuffer(),{type:'array'});const csv=wb.SheetNames.map(n=>X.utils.sheet_to_csv(wb.Sheets[n],{FS:';'})).join('\r\n');file=new File(['\uFEFF'+csv],upF.name.replace(/\.[^.]+$/,'.csv'),{type:'text/csv'});meta.nome=file.name;meta.tam=file.size;meta.orig=upF.name}
 }catch(e){$('upMsg').textContent=(e&&e.message)||'Não foi possível ler a planilha.';$('upGo').disabled=false;return}
 try{await pf.addFile(file,meta,rows);UP=null;pick(null);$('upMsg').textContent='Arquivo guardado'+(pf.kind==='cloud'?' na nuvem.':' neste aparelho.')+info;$('upFile').value='';$('upDesc').value='';$('upMun').value='';$('upVig').value='';await loadArq()}
 catch(e){$('upMsg').textContent=e&&e.code==='unsupported_type'?e.message:e&&e.code==='noassets'?e.message:'Não foi possível guardar o arquivo. '+(e&&e.name==='QuotaExceededError'?'Espaço do aparelho cheio.':'Tente de novo.');$('upGo').disabled=false}
});
$('arqLista').addEventListener('click',async e=>{
 const o=e.target.closest('[data-ab]'),x=e.target.closest('[data-ax]');
 if(o){const a=arqs.find(r=>r.id===o.dataset.ab);const w=window.open('','_blank');try{const url=await pf.openUrl(a);if(!url)throw 0;if(w)w.location.href=url;else{const l=document.createElement('a');l.href=url;l.target='_blank';l.rel='noopener';l.download=a.nome;document.body.append(l);l.click();l.remove()}}catch(err){if(w)w.close();$('upMsg').textContent='Não foi possível abrir o arquivo.'}}
 if(x){const a=arqs.find(r=>r.id===x.dataset.ax);if(!a||!await ask('Excluir o arquivo "'+(a.desc||a.nome)+'"? Esta ação não pode ser desfeita.',{ok:'Excluir',perigo:true}))return;try{await pf.delFile(a);UP=null;arqs=arqs.filter(r=>r!==a);renderArq()}catch(err){$('upMsg').textContent='Não foi possível excluir agora.'}}
});

/* ---- navegação ---- */
const VK='simuladorPrecos.tela';let cur='calc';
const setView=v=>{
 cur=v;const calc=v==='calc'||v==='sav';
 document.body.classList.toggle('v-calc',calc);
 ['cad','emp','arq','ped','apo'].forEach(k=>$('v-'+k).classList.toggle('on',k===v));if(v==='ped')pdShow();if(v==='apo')window.apShow&&window.apShow();if(v!=='calc'&&document.body.classList.contains('ped-add')&&v!=='ped'){}
 document.querySelectorAll('#side button').forEach(b=>{if(b.dataset.v===v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(v==='sav'){setDrw(true);setBig(true)}else if(document.body.classList.contains('big')){setBig(false);setDrw(false)}
 if(v==='cad'||v==='emp')loadForms();
 if(v==='arq'&&!arqLoaded)loadArq();
 try{localStorage.setItem(VK,v==='sav'?'calc':v)}catch(e){}
 scrollTo(0,0);
};
$('side').addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(b)setView(b.dataset.v)});
new MutationObserver(()=>{if(cur==='sav'&&!document.body.classList.contains('big')){cur='calc';document.querySelectorAll('#side button').forEach(b=>{if(b.dataset.v==='calc')b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}}).observe(document.body,{attributes:true,attributeFilter:['class']});
/* ---- tabelas de ICMS-ST (planilhas enviadas) ---- */
const TIPOS_TAB=['Tabela de MVA (ICMS-ST)','Pauta fiscal (ICMS-ST)','Produtos sujeitos a ST'];
const nz=t=>String(t??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const COLS=[['m4',/(mva|iva).*ajust.*\b4\b|ajust.*\b4 ?%/],['m7',/(mva|iva).*ajust.*\b7\b|ajust.*\b7 ?%/],['m12',/(mva|iva).*ajust.*\b12\b|ajust.*\b12 ?%/],
 ['m',/\bmva\b|\biva\b|margem de valor/],['p',/pauta|pmpf|preco medio|preco final|valor de referencia|preco de referencia|preco ao consumidor/],
 ['ncm',/\bncm|\bnbm/],['cest',/\bcest\b/],['gt',/gtin|\bean\b|cod.* barra/],['n',/descri|produto|mercadoria|^nome/],
 ['e',/embalage|^unidade|^un\b|^tipo/],['v',/volume|capacidade|conteudo|\bml\b|litro/],['a',/aliq/],['u',/^uf\b|^estado$|unidade federada/],['vg',/vigen|validade|^inicio|a partir/]];
let XL=null;
const loadXL=()=>XL||(XL=new Promise((res,rej)=>{if(window.XLSX)return res(window.XLSX);const sc=document.createElement('script');sc.src='xlsx.core.min.js';sc.onload=()=>window.XLSX?res(window.XLSX):rej(new Error('xlsx'));sc.onerror=()=>{XL=null;rej(new Error('Não foi possível carregar o leitor de planilhas (verifique a conexão).'))};document.head.append(sc)}));
const isPlan=f=>/\.(xlsx|xlsm|xls|ods|csv|txt)$/i.test(f.name);
const isPdf=f=>/\.pdf$/i.test(f.name)||f.type==='application/pdf';
async function lerTabela(f){
 let grid;
 if(/\.(csv|txt)$/i.test(f.name)){
  const buf=await f.arrayBuffer();let t=new TextDecoder('utf-8').decode(buf);if(t.includes('\uFFFD'))t=new TextDecoder('windows-1252').decode(buf);
  const l0=t.split(/\r?\n/).slice(0,5).join('\n'),d=[';','\t',','].sort((a,b)=>l0.split(b).length-l0.split(a).length)[0];
  grid=t.split(/\r?\n/).map(l=>{const o=[];let c='',q=false;for(let i=0;i<l.length;i++){const ch=l[i];if(q){if(ch==='"'){if(l[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===d){o.push(c);c=''}else c+=ch}o.push(c);return o});
 }else{
  const X=await loadXL();const wb=X.read(await f.arrayBuffer(),{type:'array'});grid=[];
  for(const n of wb.SheetNames)grid.push(...X.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:false,defval:''}));
 }
 return gridLinhas(grid);
}
function gridLinhas(grid){
 let hi=-1,map=null;
 for(let i=0;i<Math.min(grid.length,40);i++){
  const m={},row=grid[i].map(nz);
  row.forEach((h,j)=>{if(!h||h.length>80)return;for(const[k,re]of COLS){if(m[k]==null&&re.test(h)){m[k]=j;break}}});
  if((m.n!=null||m.ncm!=null||m.cest!=null||m.gt!=null)&&(m.p!=null||m.m!=null||m.m4!=null||m.m7!=null||m.m12!=null)){hi=i;map=m;break}
 }
 if(!map)return{linhas:[],cols:[]};
 const num0=x=>{const s=String(x??'').replace(/[R$\s%]/g,'');return s?parse(s):0};
 const rows=[];
 for(let i=hi+1;i<grid.length;i++){
  const r=grid[i],g=k=>map[k]!=null?String(r[map[k]]??'').trim():'';
  if(nz(r.join(''))===nz(grid[hi].join('')))continue;
  const o={n:g('n'),ncm:g('ncm').replace(/[^\d.\s,;/]/g,'').trim(),cest:g('cest').replace(/[^\d.]/g,''),gt:g('gt').replace(/\D/g,''),e:g('e'),v:g('v'),p:num0(g('p')),m:num0(g('m')),m4:num0(g('m4')),m7:num0(g('m7')),m12:num0(g('m12')),a:num0(g('a')),u:g('u').toUpperCase().slice(0,2),vg:g('vg')};
  if(!o.n&&!o.ncm&&!o.cest&&!o.gt)continue;
  if(!(o.p>0||o.m>0||o.m4>0||o.m7>0||o.m12>0))continue;
  rows.push(o);
 }
 const NM={n:'Descrição',ncm:'NCM',cest:'CEST',gt:'GTIN',e:'Embalagem',v:'Volume',p:'Pauta',m:'MVA',m4:'MVA ajust. 4%',m7:'MVA ajust. 7%',m12:'MVA ajust. 12%',a:'Alíquota',u:'UF',vg:'Vigência'};
 return{linhas:rows,cols:Object.keys(map).map(k=>NM[k])};
}
let PJ=null;
const loadPJ=()=>PJ||(PJ=import(new URL('pdf.min.mjs',location.href).href).then(m=>{m.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.min.mjs',location.href).href;return m}).catch(e=>{PJ=null;throw new Error('Não foi possível carregar o leitor de PDF (verifique a conexão).')}));
async function pdfLinhas(f){
 const pj=await loadPJ();const doc=await pj.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false}).promise;const out=[];
 for(let p=1;p<=doc.numPages;p++){
  const pg=await doc.getPage(p),tc=await pg.getTextContent();
  const it=tc.items.filter(i=>i.str&&i.str.trim()).map(i=>({s:i.str.trim(),x:i.transform[4],y:i.transform[5],w:i.width||i.str.length*4,h:Math.abs(i.transform[3])||8}));
  it.sort((a,b)=>b.y-a.y||a.x-b.x);
  let cur=null;for(const i of it){if(cur&&Math.abs(cur.y-i.y)<=Math.max(2,i.h*.35)){cur.it.push(i)}else{cur={y:i.y,p,it:[i]};out.push(cur)}}
  pg.cleanup();
 }
 for(const l of out){l.it.sort((a,b)=>a.x-b.x);const m=[];for(const i of l.it){const z=m[m.length-1];if(z&&i.x-(z.x+z.w)<Math.max(2.5,i.h*.3)){z.s+=(i.x-(z.x+z.w)>.8?' ':'')+i.s;z.w=i.x+i.w-z.x}else m.push({...i})}l.it=m}
 return out;
}
const hasNum=s=>/\d[\d.]*,\d{1,4}\b|\d+%/.test(s);
async function lerPdf(f){
 const L=await pdfLinhas(f);let best=null;
 for(let i=0;i<L.length;i++){
  // cabeçalho pode ocupar até 3 linhas de texto
  for(let span=1;span<=3&&i+span<=L.length;span++){
   const ls=L.slice(i,i+span);if(ls.some(l=>l.it.some(x=>hasNum(x.s))))break;
   if(span>1&&ls[span-1].p!==ls[0].p)break;
   const cols=[];for(const l of ls)for(const x of l.it){const c=cols.find(c=>x.x<c.x1+2&&x.x+x.w>c.x0-2);if(c){c.t+=' '+x.s;c.x0=Math.min(c.x0,x.x);c.x1=Math.max(c.x1,x.x+x.w)}else cols.push({t:x.s,x0:x.x,x1:x.x+x.w})}
   cols.sort((a,b)=>a.x0-b.x0);
   const m={};cols.forEach((c,j)=>{const h=nz(c.t);for(const[k,re]of COLS){if(m[k]==null&&re.test(h)){m[k]=j;break}}});
   const ok=(m.n!=null||m.ncm!=null||m.cest!=null||m.gt!=null)&&(m.p!=null||m.m!=null||m.m4!=null||m.m7!=null||m.m12!=null);
   const sc=Object.keys(m).length;
   if(ok&&(!best||sc>best.sc))best={i,span,cols,m,sc};
  }
  if(best&&i>best.i+40)break;
 }
 if(!best)return{linhas:[],cols:[]};
 const{cols,m}=best,mid=cols.map((c,j)=>j<cols.length-1?(c.x1+cols[j+1].x0)/2:Infinity);
 const colOf=x=>{const cx=x.x+Math.min(x.w,40)/2;let j=0;while(j<cols.length-1&&cx>mid[j])j++;return j};
 const hdr=nz(cols.map(c=>c.t).join(' '));
 const grid=[];
 for(let i=best.i+best.span;i<L.length;i++){
  const l=L[i];const cells=cols.map(()=>'');for(const x of l.it){const j=colOf(x);cells[j]=cells[j]?cells[j]+' '+x.s:x.s}
  const txt=nz(cells.join(' '));if(!txt||txt===hdr)continue;
  const numCols=['p','m','m4','m7','m12'].map(k=>m[k]).filter(j=>j!=null);
  const hasVal=numCols.some(j=>hasNum(cells[j]||''));
  if(!hasVal){const prev=grid[grid.length-1];const dj=m.n;if(prev&&dj!=null&&cells.filter(Boolean).length===1&&cells[dj]&&l.p===prev._p){prev[dj]+=' '+cells[dj]}continue}
  cells._p=l.p;grid.push(cells);
 }
 const hdrRow=cols.map(c=>c.t);
 return gridLinhas([hdrRow,...grid]);
}
$('tplBtn').addEventListener('click',async e=>{
 e.preventDefault();
 const txt='\uFEFFUF;NCM;CEST;GTIN;Descrição;Embalagem;Volume (L);Pauta (R$);MVA original (%);MVA ajustada 4% (%);MVA ajustada 7% (%);MVA ajustada 12% (%);Alíquota interna (%);Vigência\r\nSC;2203.00.00;03.021.00;7890000000000;CERVEJA EXEMPLO LATA 350 ML;LATA;0,35;4,20;;;;;17;01/01/2027\r\nSC;2208.40.00;02.003.00;;RUM EXEMPLO 1 L;GARRAFA;1;;70,00;87,39;82,26;72,00;17;01/01/2027\r\n';
 const name='modelo-tabela-icms-st.csv';
 let dl=null;try{dl=window.APP_LOCAL?null:await window.claude?.use?.('downloads')}catch(err){}
 if(dl){try{await dl.save({filename:name,data:txt});return}catch(err){}}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/csv'}));a.download=name;document.body.append(a);a.click();a.remove();
});
let UP=null,UPloading=null;
const loadUp=async(force)=>{
 if(UP&&!force)return UP;if(UPloading&&!force)return UPloading;
 return UPloading=(async()=>{await pfReady;const fs=(await pf.listFiles()).filter(m=>m.linhas>0);const out=[];
  for(const m of fs){try{const rows=await pf.getRows(m);for(const o of rows||[])out.push({...o,arq:m.desc||m.nome,tipo:m.tipo,uf:o.u||m.uf||'',vig:o.vg||m.vig||''})}catch(e){}}
  UP=out.map(o=>({...o,k:nz([o.n,o.ncm,o.ncm.replace(/\D/g,''),o.cest,o.cest.replace(/\D/g,''),o.gt,o.e,o.v,o.uf,o.arq].join(' '))}));UPloading=null;return UP})();
};
window.__stUp=()=>UP||[];window.__stLoadUp=loadUp;
/* ---- pesquisa de MVA no cálculo do ICMS-ST ---- */
let mList=[],mItem=null;
const mSel=()=>{if(!mItem){$('mSel').innerHTML='';return}const o=mItem,cur=sv('mva');const V=[['MVA original',o.m],['Ajustada 4%',o.m4],['Ajustada 7%',o.m7],['Ajustada 12%',o.m12]].filter(x=>x[1]>0);
 $('mSel').innerHTML=`<div class="psel">MVA selecionado: <b>${esc(o.n||'NCM '+o.ncm)}</b>${o.ncm?' · NCM '+esc(o.ncm):''}${o.cest?' · CEST '+esc(o.cest):''} · ${esc(o.arq)}${o.vig?' · vigência '+esc(o.vig):''}${V.length>1?`<div class="mv">${V.map(([l,x])=>`<button type="button" class="sm${Math.abs(x-cur)<1e-9?' on':''}" data-mv="${x}">${l}: ${pct(x)}</button>`).join('')}</div><span class="nota">Na compra de outro estado use a MVA ajustada da alíquota interestadual da nota.</span>`:''}</div>`};
const mSearch=()=>{
 if(!UP){$('mInfo').textContent='Carregando tabelas enviadas…';return}
 const L0=UP.filter(o=>o.m||o.m4||o.m7||o.m12);
 if(!L0.length){$('mInfo').textContent='Nenhuma tabela de MVA em planilha foi enviada. Envie em Arquivos ou digite o MVA abaixo.';$('mRes').innerHTML='';return}
 const q=nz($('mBusca').value),ws=q.split(' ').filter(Boolean),qd=q.replace(/\D/g,'');
 if(q.length<2){$('mInfo').textContent=L0.length.toLocaleString('pt-BR')+' itens com MVA nas tabelas enviadas. Digite para pesquisar.';$('mRes').innerHTML='';return}
 const nd=o=>o.ncm.replace(/\D/g,'');
 const L=L0.filter(o=>ws.every(w=>o.k.includes(w))||(qd.length>=4&&nd(o).length>=4&&(nd(o).startsWith(qd)||qd.startsWith(nd(o)))));
 mList=L.slice(0,60);
 $('mInfo').textContent=L.length?L.length+' resultado(s)'+(L.length>60?'; mostrando os 60 primeiros.':'.'):'Nenhum item encontrado nas tabelas enviadas.';
 $('mRes').innerHTML=mList.map((o,i)=>`<button type="button" data-i="${i}"><b>${esc(o.n||'NCM '+o.ncm)}</b><span class="v">${pct(o.m||o.m4||o.m7||o.m12)}</span><small>${esc([o.ncm&&'NCM '+o.ncm,o.cest&&'CEST '+o.cest,o.gt&&'GTIN '+o.gt,o.e,o.v].filter(Boolean).join(' · '))}</small><small>${esc([o.arq,o.uf,o.vig&&'vigência '+o.vig].filter(Boolean).join(' · '))}</small></button>`).join('');
};
window.__mOpen=()=>{loadUp().then(mSearch);mSearch()};
let mT;$('mBusca').addEventListener('input',()=>{clearTimeout(mT);mT=setTimeout(mSearch,150)});
$('mRes').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b)return;mItem=mList[+b.dataset.i];$('s_mva').value=num.format(mItem.m||mItem.m4||mItem.m7||mItem.m12);stCalc();mSel();$('s_mva').focus()});
$('mSel').addEventListener('click',e=>{const b=e.target.closest('[data-mv]');if(!b)return;$('s_mva').value=num.format(+b.dataset.mv);stCalc();mSel()});

/* ---- logo ---- */
const LOGO0=document.querySelector('header .logo').src;
const setLogo=src=>{document.querySelector('header .logo').src=src||LOGO0;$('lgPrev').src=src||LOGO0};
$('lgPrev').src=LOGO0;
$('lgBtn').addEventListener('click',()=>$('lgFile').click());
$('lgFile').addEventListener('change',async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;$('lgMsg').textContent='';
 try{
  const url=URL.createObjectURL(f),img=new Image();await new Promise((r,j)=>{img.onload=r;img.onerror=j;img.src=url});
  const k=Math.min(1,480/(img.naturalWidth||480),160/(img.naturalHeight||160)),c=document.createElement('canvas');
  c.width=Math.max(1,Math.round((img.naturalWidth||480)*k));c.height=Math.max(1,Math.round((img.naturalHeight||160)*k));c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
  if(/jpe?g/i.test(f.type)){const x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height),px=d.data;let x0=c.width,y0=c.height,x1=-1,y1=-1;
   for(let i=0;i<px.length;i+=4){const m=Math.min(px[i],px[i+1],px[i+2]);if(m>235)px[i+3]=Math.round((255-m)/20*255);if(px[i+3]>20){const p=i/4,X=p%c.width,Y=(p-X)/c.width;if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y}}
   x.putImageData(d,0,0);if(x1>x0&&y1>y0){const c2=document.createElement('canvas');c2.width=x1-x0+5;c2.height=y1-y0+5;c2.getContext('2d').drawImage(c,x0-2,y0-2,c2.width,c2.height,0,0,c2.width,c2.height);const k2=Math.min(1,480/c2.width,160/c2.height);c.width=Math.round(c2.width*k2);c.height=Math.round(c2.height*k2);c.getContext('2d').drawImage(c2,0,0,c.width,c.height)}}
  let src=c.toDataURL('image/png');if(src.length>350000)src=c.toDataURL('image/webp',.9);
  await pfReady;await pf.setDoc('logo',{src,atualizado:new Date().toISOString()});setLogo(src);$('lgMsg').textContent='Logo atualizada.';
 }catch(err){$('lgMsg').textContent='Não foi possível usar esta imagem.'}
});
$('lgRst').addEventListener('click',async()=>{await pfReady;try{await pf.setDoc('logo',{src:'',atualizado:new Date().toISOString()});setLogo('');$('lgMsg').textContent='Logo padrão restaurada.'}catch(e){$('lgMsg').textContent='Não foi possível salvar agora.'}});

/* ---- empresas → calculadora ---- */
let EMPS=[],dirty=false,empEd=null;
const EK='simuladorPrecos.empAtiva';
const REGTXT={
 'Simples Nacional':'Simples Nacional: a venda tem só o DAS (sem ICMS próprio, PIS, COFINS, CBS e IBS separados) e a compra não gera créditos. ICMS-ST e DIFAL continuam disponíveis.',
 'Simples Nacional – regime híbrido (CBS/IBS por fora)':'Simples híbrido: DAS na venda, mais CBS e IBS recolhidos por fora, com crédito de CBS/IBS na compra. ICMS, PIS e COFINS ficam dentro do DAS.',
 'Simples Nacional – excesso de sublimite':'Excesso de sublimite: ICMS no regime normal (com crédito); PIS, COFINS, CBS e IBS dentro do DAS.',
 'MEI':'MEI: não paga imposto sobre a venda (só o DAS fixo mensal) até o faturamento de R$ 110 mil por ano, limite informado para 2027. DAS 0% na calculadora.',
 'Lucro Presumido':'Lucro Presumido: mesmos parâmetros de PIS, COFINS, CBS e IBS do Lucro Real, com créditos na compra. IRPJ/CSLL em % da receita (presunção).',
 'Lucro Arbitrado':'Lucro Arbitrado: mesmos parâmetros do Presumido. IRPJ/CSLL em % da receita.',
 'Lucro Real':'Lucro Real: PIS, COFINS, CBS e IBS com crédito na compra. IRPJ e CSLL calculados sobre o lucro de cada venda: verbas, rebates e descontos aumentam o lucro tributável; custos de venda e bonificações reduzem.'};
const PRM=['e_icmsInt','e_fcp','e_pis','e_cofins','e_cbs','e_ibs','e_das','e_irpj','e_csll','e_presIR'];
const PDEF={e_pis:'1,65',e_cofins:'7,6',e_cbs:'10,4',e_ibs:'0,1',e_irpj:'25',e_csll:'9',e_presIR:'2,28'};
const regInfo=()=>{const r=$('e_reg').value,C=regC({e_reg:r});
 $('e_dasBox').hidden=!C.das;$('e_dasBox').querySelector('label').textContent=C.mei?'DAS do MEI (% da venda)':'Alíquota efetiva do DAS (%)';
 if(C.mei&&!$('e_das').value)$('e_das').value='0';
 const sh=(id,on)=>{$(id).closest('div').hidden=!on};
 sh('e_icmsInt',!C.noIcms);$('e_fcpBox').hidden=C.noIcms;sh('e_pis',!C.pcOff);sh('e_cofins',!C.pcOff);sh('e_cbs',!C.cbsOff);sh('e_ibs',!C.cbsOff);sh('e_irpj',C.real);sh('e_csll',C.real);sh('e_presIR',C.pres);
 for(const[k,d]of Object.entries(PDEF))if(!$(k).value)$(k).value=d;
 if(!$('e_icmsInt').value&&$('e_uf').value)$('e_icmsInt').value=num.format(TAB[$('e_uf').value]||0);
 $('e_fcp').disabled=!$('e_fcpOn').checked;
 {const u=$('e_uf').value,sf=!!u&&!FCPUF[u]&&!FCPGER[u];$('e_fcpOn').disabled=sf;if(sf){$('e_fcpOn').checked=false;$('e_fcp').value='';$('e_fcp').disabled=true}}
 {const u=$('e_uf').value;$('e_fcpHint').textContent=u?'FCP em '+u+': '+(FCPTXT[u]||(FCPUF[u]?FCPUF[u]+'%':'não tem'))+'. Incide só sobre os produtos da lei do estado.':'';if($('e_fcpOn').checked&&!$('e_fcp').value&&u)$('e_fcp').value=num.format(FCPUF[u]||0)}
 $('ttdBox').hidden=!$('e_ttdOn').checked||C.noIcms;$('e_ttdOn').closest('div').hidden=C.noIcms&&!!r;ttdDocs();
 $('e_regInfo').textContent=r?(REGTXT[r]||'')+' Esses valores entram na calculadora em toda simulação nova e podem ser ajustados nela. Confirme as alíquotas com o contador.':'Escolha o regime para a calculadora abrir com os impostos certos.'};
$('e_reg').addEventListener('change',regInfo);$('e_fcpOn').addEventListener('change',regInfo);$('e_ttdOn').addEventListener('change',regInfo);
let ufPrev='';$('e_uf').addEventListener('focus',()=>{ufPrev=$('e_uf').value});
$('e_uf').addEventListener('change',()=>{const u=$('e_uf').value,cur=parse($('e_icmsInt').value);if($('e_fcpOn').checked&&(!$('e_fcp').value||parse($('e_fcp').value)===FCPUF[ufPrev]))$('e_fcp').value=num.format(FCPUF[u]||0);if(!$('e_icmsInt').value||(ufPrev&&cur===TAB[ufPrev]))$('e_icmsInt').value=num.format(TAB[u]||0);ufPrev=u});
const empNome=e=>e.e_fant||e.e_razao||'Empresa sem nome';
const empList=()=>{$('empList').innerHTML=EMPS.map(e=>`<button type="button" class="sm${empEd===e.id?' pri':''}" data-e="${esc(e.id)}">${esc(empNome(e))}${e.e_uf?' · '+esc(e.e_uf):''}</button>`).join('')+`<button type="button" class="sm" id="empNew">+ Nova empresa</button>`;$('dEmp').hidden=!empEd||!EMPS.some(e=>e.id===empEd)};
const empFill=e=>{fill(EMP,e);const at=(e&&e.atividades)||[];$('e_atv').querySelectorAll('input').forEach(i=>i.checked=at.includes(i.value));$('e_cli').querySelectorAll('input').forEach(i=>i.checked=i.value===((e&&e.e_cli)||'ambos'));$('e_fcpOn').checked=!!(e&&e.e_fcpOn);$('e_ttdOn').checked=!!(e&&e.e_ttdOn);if(!$('e_ttdCred').value)$('e_ttdCred').value='permitido';regInfo()};
$('empList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='empNew'){empEd=null;ttdTmp=null;empFill(null);empList();$('e_razao').focus();return}empEd=b.dataset.e;empFill(EMPS.find(x=>x.id===empEd));empList()});
const saveEmps=async()=>{await pfReady;await pf.setDoc('empresas',{lista:EMPS,atualizado:new Date().toISOString()})};
$('sEmp').addEventListener('click',async()=>{
 if(!vEmp()){okTxt('okEmp','Corrija os campos marcados.');return}
 if(!$('e_razao').value.trim()&&!$('e_fant').value.trim()){okTxt('okEmp','Informe a razão social ou o nome fantasia.');return}
 if(!$('e_uf').value){okTxt('okEmp','Informe a UF: ela define o ICMS interno e as alíquotas interestaduais.');return}
 if($('e_ttdOn').checked&&!regC({e_reg:$('e_reg').value}).noIcms){const docs=await ttdList();if(!docs.length){okTxt('okEmp','Envie o documento do TTD antes de salvar.');$('ttdUp').focus();return}if(!$('e_ttdInt').value&&!$('e_ttdInter').value){okTxt('okEmp','Informe a carga efetiva do TTD (interna e/ou interestadual).');$('e_ttdInt').focus();return}}
 const doc={...grab(EMP),e_ttdOn:$('e_ttdOn').checked,e_fcpOn:$('e_fcpOn').checked,atividades:[...$('e_atv').querySelectorAll('input:checked')].map(i=>i.value),e_cli:($('e_cli').querySelector('input:checked')||{}).value||'ambos',atualizado:new Date().toISOString()};
 const old=EMPS.slice();
 if(empEd&&EMPS.some(x=>x.id===empEd))EMPS=EMPS.map(x=>x.id===empEd?{...doc,id:empEd}:x);else{empEd=ttdTmp||('e'+Date.now().toString(36));ttdTmp=null;EMPS=[...EMPS,{...doc,id:empEd}]}
 try{await saveEmps();okTxt('okEmp',(pf.kind==='cloud'?'Salvo na nuvem':'Salvo neste aparelho')+'.');empList();empSelOpts();if(!EMPA||EMPA.id===empEd||EMPS.length===1)useEmp(EMPS.find(x=>x.id===empEd),false);else if(EMPA)useEmp(EMPS.find(x=>x.id===EMPA.id),false)}
 catch(err){EMPS=old;okTxt('okEmp','Não foi possível salvar agora. Tente de novo.')}
});
$('dEmp').addEventListener('click',async()=>{const e=EMPS.find(x=>x.id===empEd);if(!e||!await ask('Excluir a empresa "'+empNome(e)+'"? As simulações salvas continuam.'))return;const old=EMPS.slice();EMPS=EMPS.filter(x=>x!==e);try{await saveEmps();empEd=EMPS[0]?.id||null;empFill(EMPS[0]||null);empList();empSelOpts();if(EMPA&&EMPA.id===e.id)useEmp(EMPS[0]||null,false)}catch(err){EMPS=old;okTxt('okEmp','Não foi possível excluir agora.')}});
/* seletor na calculadora */
{const g=document.createElement('label');g.id='empGrp';g.hidden=true;g.innerHTML='<span>Empresa</span><select id="empSel"></select>';const hb=document.querySelector('.hbx');hb.prepend(g)}
const empSelOpts=()=>{$('empSel').innerHTML=EMPS.map(e=>`<option value="${esc(e.id)}">${esc(empNome(e))} (${esc(e.e_uf||'?')})</option>`).join('');$('empGrp').hidden=EMPS.length<2;if(EMPA)$('empSel').value=EMPA.id};
$('empSel').addEventListener('change',()=>{useEmp(EMPS.find(x=>x.id===$('empSel').value),true)});
const regOver=e=>{const C=regC(e),P=k=>parse(e[k]),o={};if(!e||!C.r)return o;
 if(!C.noIcms){o.icms=P('e_icmsInt');o.t_icmsC='credito'}else o.t_icmsC='incluso';
 if(!C.pcOff){o.pis=P('e_pis');o.cofins=P('e_cofins');o.pisC=P('e_pis');o.cofinsC=P('e_cofins');o.t_pisC='credito';o.t_cofinsC='credito'}
 if(!C.cbsOff){o.cbs=P('e_cbs');o.ibs=P('e_ibs');o.cbsC=P('e_cbs');o.ibsC=P('e_ibs');o.t_cbsC='credito';o.t_ibsC='credito'}
 o.outrosImp=C.das?P('e_das'):C.real?0:C.pres?P('e_presIR'):undefined;if(o.outrosImp===undefined)delete o.outrosImp;
 return o};
const applyCli=()=>{const a=(EMPA&&EMPA.e_cli)||'ambos';
 for(const v of['cnpj','cpf']){const l=document.querySelector(`input[name=cli][value=${v}]`).closest('label');l.hidden=a!=='ambos'&&a!==v}
 if(a!=='ambos'&&getRadio('cli')!==a)setRadio('cli',a)};
const regTag=()=>{let t=$('regTag');if(!t){t=document.createElement('span');t.id='regTag';const hb=document.querySelector('.hbx');hb&&($('empGrp')?$('empGrp').after(t):hb.prepend(t))}const RS={'Lucro Real':'Lucro Real','Lucro Presumido':'Presumido','Lucro Arbitrado':'Arbitrado','Simples Nacional':'Simples','MEI':'MEI'};const rr=EMPA&&EMPA.e_reg;t.title=rr?EMPA.e_reg+' · '+EMPA.e_uf+' · vende para '+({cnpj:'CNPJ',cpf:'CPF',ambos:'CNPJ e CPF'}[EMPA.e_cli||'ambos']):'';t.textContent=rr?(EMPS.length>1?'':empNome(EMPA)+' · ')+(RS[rr]||(/híbrido/.test(rr)?'Simples híbrido':/excesso/.test(rr)?'Simples (sublimite)':rr))+' · '+(EMPA.e_uf||''):''};
const useEmp=(e,force)=>{EMPA=e||null;ORIG=(e&&e.e_uf)||'SC';ufOpts();try{e?localStorage.setItem(EK,e.id):localStorage.removeItem(EK)}catch(_){}
 if($('empSel').options.length)$('empSel').value=e?e.id:'';
 applyCli();if(e&&(force||(!current&&!dirty))){setVals({...getVals(),...regOver(e)});setRadio('fcp',$('cat').value?(catRate(ORIG,$('cat').value).f>0?'sim':'nao'):(e.e_fcpOn&&FCPUF[ORIG]?'sim':'nao'));if($('cat').value&&!regC(e).noIcms)$('f_icms').value=num.format(catRate(ORIG,$('cat').value).a)}
 regTag();modo();render();setTimeout(fitModo,0)};
window.__empOf=()=>EMPA?{id:EMPA.id,nome:empNome(EMPA),uf:EMPA.e_uf,reg:EMPA.e_reg}:null;
$('fields').addEventListener('input',()=>{dirty=true});
$('nova').addEventListener('click',()=>{dirty=false;setTimeout(()=>{if(EMPA)useEmp(EMPA,true)})});
const loadEmps=async()=>{await pfReady;let d=await pf.getDoc('empresas');if(!d){const e1=await pf.getDoc('empresa');if(e1&&(e1.e_razao||e1.e_fant||e1.e_cnpj||e1.e_reg)){EMPS=[{...e1,id:'e1'}];try{await saveEmps()}catch(_){}}}else EMPS=d.lista||[];
 if(EMPS.length)EMPS=EMPS.map(e=>e.e_cbs==='10,3'?{...e,e_cbs:'10,4'}:e).map(e=>({...Object.fromEntries(Object.entries(PDEF).map(([k,v])=>[k,v])),e_icmsInt:e.e_uf?num.format(TAB[e.e_uf]||0):'',...e}))};
const empsReady=(async()=>{try{await loadEmps();const l=await pf.getDoc('logo');if(l&&l.src)setLogo(l.src)}catch(err){}
 empSelOpts();let a=null;try{a=localStorage.getItem(EK)}catch(_){}const e=EMPS.find(x=>x.id===a)||EMPS[0]||null;useEmp(e,false);
 empEd=e?e.id:null;empFill(e);empList()})();

/* compacta Resumo/Composição quando não cabem */
window.fitIn=()=>{const f=$('fields');if(!f||!f.offsetParent)return;f.classList.remove('dense','denser');if(f.scrollHeight>f.clientHeight+1){f.classList.add('dense');if(f.scrollHeight>f.clientHeight+1)f.classList.add('denser')}};
$('inTabs').addEventListener('click',()=>setTimeout(fitIn,30));['verbaTipo','freteTipo','bonifTipo'].forEach(id=>$(id).addEventListener('change',()=>{render();setTimeout(fitIn,30)}));addEventListener('resize',()=>setTimeout(fitIn,30));document.querySelector('.modo').addEventListener('change',()=>setTimeout(fitIn,30));setTimeout(fitIn,50);
const fitOut=()=>{for(const o of document.querySelectorAll('.opan')){if(!o.offsetParent)continue;o.classList.remove('dense','denser');if(o.scrollHeight>o.clientHeight+1){o.classList.add('dense');if(o.scrollHeight>o.clientHeight+1)o.classList.add('denser')}}};
new MutationObserver(()=>setTimeout(fitOut,0)).observe($('det'),{childList:true});$('outTabs').addEventListener('click',()=>setTimeout(fitOut,30));addEventListener('resize',()=>setTimeout(fitOut,30));new MutationObserver(()=>setTimeout(fitOut,0)).observe($('carga'),{childList:true,characterData:true,subtree:true});
/* esconde os títulos ① ② só quando as opções não cabem numa linha */
const fitModo=()=>{const M=document.querySelector('.modo');if(!M||!M.offsetParent||document.querySelector('.main.kan'))return;document.body.classList.remove('tight');const g=[...M.querySelectorAll(':scope>.grp')].filter(x=>!x.hidden&&x.offsetParent);if(g.length&&g.some(x=>x.offsetTop>g[0].offsetTop+5))document.body.classList.add('tight')};
addEventListener('resize',fitModo);document.querySelector('.modo').addEventListener('change',()=>setTimeout(fitModo,0));new MutationObserver(()=>setTimeout(fitModo,0)).observe(document.body,{attributes:true,attributeFilter:['class']});
setTimeout(fitModo,0);window.__fitModo=fitModo;

/* ---- tabela fiscal do usuário ---- */
$('tfUF').innerHTML='<option value="">UF</option>'+UFS.map(u=>`<option>${u}</option>`).join('');
$('tfCat').innerHTML='<option value="">Categoria (opcional)</option>'+CATS.filter(c=>c[0]).map(([k,l])=>`<option value="${k}">${esc(l)}</option>`).join('');
const catNome=k=>k?(CATS.find(c=>c[0]===k)||['',''])[1]:'';
const tfRender=()=>{const L=[...TABF].sort((a,b)=>a.uf.localeCompare(b.uf)||String(a.ncm).localeCompare(String(b.ncm)));$('tfList').innerHTML=L.length?`<table><thead><tr><th>UF</th><th>NCM</th><th>Categoria</th><th class="a">ICMS</th><th class="a">FCP</th><th class="a">Red. BC</th><th>ST</th><th>Observação</th><th></th></tr></thead><tbody>${L.map(r=>`<tr><td>${esc(r.uf)}</td><td>${esc(r.ncm||'')}</td><td>${esc(catNome(r.cat))}</td><td class="a">${pct(+r.a)}</td><td class="a">${+r.f?pct(+r.f):'—'}</td><td class="a">${+r.rb?pct(+r.rb):'—'}</td><td>${r.st?'Sim':'—'}</td><td>${esc(r.obs||'')}</td><td class="a"><button type="button" class="sm" data-tfx="${esc(r.id)}">Excluir</button></td></tr>`).join('')}</tbody></table><p class="nota">${L.length} linha(s).</p>`:'<p class="nota">Nenhuma linha cadastrada. Sem linhas aqui, a calculadora usa a pesquisa por categoria e a alíquota modal.</p>'};
const tfSave=async()=>{await pfReady;await pf.setDoc('tabfiscal',{linhas:TABF,atualizado:new Date().toISOString()})};
const tfLoad=(async()=>{try{await pfReady;const d=await pf.getDoc('tabfiscal');TABF=(d&&d.linhas)||[];tfRender();render()}catch(e){tfRender()}})();
$('tfAdd').addEventListener('click',async()=>{const uf=$('tfUF').value,ncm=$('tfNcm').value.trim(),cat=$('tfCat').value;
 if(!uf||(!ncm&&!cat)||$('tfA').value.trim()===''){$('tfMsg').textContent='Informe UF, NCM ou categoria e a alíquota de ICMS.';return}
 const r={id:'t'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),uf,ncm,cat,a:parse($('tfA').value),f:parse($('tfF').value),rb:parse($('tfRb').value),st:$('tfSt').value==='1',obs:$('tfObs').value.trim()};
 TABF=[...TABF.filter(x=>!(x.uf===r.uf&&ncmD(x.ncm)===ncmD(r.ncm)&&(x.cat||'')===(r.cat||''))),r];
 try{await tfSave();['tfNcm','tfA','tfF','tfRb','tfObs'].forEach(i=>$(i).value='');$('tfMsg').textContent='Linha adicionada.';tfRender();render()}catch(e){$('tfMsg').textContent='Não foi possível salvar agora.'}});
$('tfList').addEventListener('click',async e=>{const b=e.target.closest('[data-tfx]');if(!b)return;const old=TABF;TABF=TABF.filter(x=>x.id!==b.dataset.tfx);try{await tfSave();tfRender();render()}catch(err){TABF=old;$('tfMsg').textContent='Não foi possível excluir agora.'}});
$('tfTpl').addEventListener('click',async()=>{const txt='\uFEFFUF;NCM;Categoria;Alíquota ICMS (%);FCP (%);Redução BC (%);ST (Sim/Não);Observação\r\nPR;2204;;17,5;2;;Sim;Vinho – confira a redução de base no RICMS/PR\r\nSP;1006;;7;;;Não;Arroz – exemplo\r\nRS;;Destilados e demais alcoólicas;25;2;;Sim;Exemplo por categoria\r\n';const name='modelo-tabela-fiscal.csv';let dl=null;try{dl=window.APP_LOCAL?null:await window.claude?.use?.('downloads')}catch(err){}if(dl){try{await dl.save({filename:name,data:txt});return}catch(err){}}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/csv'}));a.download=name;document.body.append(a);a.click();a.remove()});
$('tfImp').addEventListener('click',()=>$('tfFile').click());
$('tfFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('tfMsg').textContent='Lendo…';
 try{let grid;
  if(/\.(csv|txt)$/i.test(f.name)){const buf=await f.arrayBuffer();let t=new TextDecoder('utf-8').decode(buf);if(t.includes('\uFFFD'))t=new TextDecoder('windows-1252').decode(buf);const d=[';','\t',','].sort((a,b)=>t.split(b).length-t.split(a).length)[0];grid=t.split(/\r?\n/).map(l=>l.split(d).map(x=>x.replace(/^"|"$/g,'').trim()))}
  else{const X=await loadXL();const wb=X.read(await f.arrayBuffer(),{type:'array'});grid=[];for(const n of wb.SheetNames)grid.push(...X.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:false,defval:''}))}
  const CM=[['f',/fcp|fecp|fecop|fundo|pobreza/],['rb',/redu/],['st',/^st\b|substitui|\bst\b/],['uf',/^uf$|^estado|unidade federada/],['ncm',/ncm|nbm/],['cat',/categoria/],['a',/aliq|icms/],['obs',/obs|descri|produto|base legal|nota/]];
  let hi=-1,m=null;for(let i=0;i<Math.min(grid.length,30);i++){const mm={};grid[i].forEach((h,j)=>{const x=nz(h);if(!x)return;for(const[k,re]of CM)if(mm[k]==null&&re.test(x)){mm[k]=j;break}});if(mm.uf!=null&&mm.a!=null&&(mm.ncm!=null||mm.cat!=null)){hi=i;m=mm;break}}
  if(!m)throw new Error('Não encontrei as colunas UF, NCM ou Categoria e Alíquota ICMS. Use o modelo.');
  const catOf=t=>{const x=nz(t);if(!x)return '';const c=CATS.find(([k,l])=>k&&(nz(l)===x||nz(l).startsWith(x)||x===k));return c?c[0]:''};
  const num0=x=>{const v=String(x??'').replace(/[%\s]/g,'');return v?parse(v):0};
  const novas=[];for(let i=hi+1;i<grid.length;i++){const r=grid[i],g=k=>m[k]!=null?String(r[m[k]]??'').trim():'';const uf=g('uf').toUpperCase().slice(0,2);if(!UFS.includes(uf))continue;const ncm=g('ncm'),cat=catOf(g('cat'));if(!ncm&&!cat)continue;if(g('a')==='')continue;
   novas.push({id:'t'+Date.now().toString(36)+i,uf,ncm,cat,a:num0(g('a')),f:num0(g('f')),rb:num0(g('rb')),st:/^(s|sim|1|x|true)/i.test(g('st')),obs:g('obs')})}
  if(!novas.length)throw new Error('Nenhuma linha válida encontrada.');
  const key=x=>x.uf+'|'+ncmD(x.ncm)+'|'+(x.cat||'');const nk=new Set(novas.map(key));
  TABF=[...TABF.filter(x=>!nk.has(key(x))),...novas];await tfSave();tfRender();render();$('tfMsg').textContent=novas.length+' linha(s) importada(s) de '+f.name+'.';
 }catch(err){$('tfMsg').textContent=err.message||'Não foi possível ler a planilha.'}});
/* ---- FCP dos 27 estados (conferência) ---- */
const FCPINFO={AC:['não tem','—','Sem FCP','—'],AL:['1% e 2%','1%','2% em produtos listados (FECOEP)','Lei 6.558/2004'],AM:['1,2% e 2%','—','Fumo, bebidas alcoólicas, armas, joias, embarcações e aeronaves de recreio; veículos importados, motores acima de 2.000 cc, TV por assinatura','Lei 4.454/2017'],AP:['não tem','—','Sem FCP','—'],
BA:['2%','—','Produtos do art. 16, II, IV, V e VII (nas tabelas: bebidas alcoólicas, refrigerantes/energéticos, perfumes e cosméticos)','Lei 7.014/1996, art. 16-A'],CE:['2%','—','Bebidas alcoólicas, armas, embarcações, fumo, joias, refrigerantes, perfumes e outros','LC 37/2003, art. 2º, I'],DF:['2%','—','Mercadorias do art. 2º, I (nas tabelas: bebidas alcoólicas, fumo, isotônicos/energéticos, cerveja sem álcool)','Lei 4.220/2008'],
ES:['2%','—','Bebidas alcoólicas e fumo','Lei 7.000/2001, art. 20-A'],GO:['até 2%','—','Gasolina e itens do Anexo VII do CTE (nas tabelas: bebidas, refrigerantes, energéticos, perfumes, cosméticos, fumo)','CTE, art. 27, § 5º'],MA:['2%','—','Produtos do art. 5º (nas tabelas: bebidas alcoólicas, refrigerantes, isotônicos/energéticos, fumo, perfumes e cosméticos importados)','Lei 8.205/2004'],
MG:['2%','—','Bebidas alcoólicas, cigarros, armas, refrigerantes, perfumes, cosméticos, celulares e outros – vigência até 31/12/2026','Lei 6.763/1975, art. 12-A'],MS:['2%','—','Armas, bebidas alcoólicas, cigarros, joias, perfumes e outros','Lei 1.810/1997, art. 41-A'],MT:['até 2%','—','Comunicação, bebidas alcoólicas, cervejas, embarcações, joias, cosméticos e perfumes','Lei 7.098/1998, art. 14, § 9º'],
PA:['não tem','—','Sem FCP','—'],PB:['2%','—','Bebidas alcoólicas, armas, embarcações, fumo, gasolina, comunicação e outros (nas tabelas: refrigerantes, perfumes, cosméticos)','Lei 7.611/2004, art. 2º, I'],PE:['2%','—','Produtos dos Anexos 1, 1-A e 1-B da lei do ICMS (nas tabelas: bebidas alcoólicas, refrigerantes, água mineral, isotônicos)','Lei 15.730/2016'],
PI:['2%','—','Fumo, bebidas alcoólicas, refrigerantes, isotônicos, energéticos e álcool não combustível','Lei 4.257/1989; Lei 5.622/2006'],PR:['2%','—','Água mineral, joias, bebidas alcoólicas, fumo, perfumes, cosméticos, refrigerantes e outros','Lei 11.580/1996, art. 14-A'],RJ:['até 4%','2% (já nos 22%)','Cobrança geral, com percentuais próprios em alguns itens','LC 210/2023'],
RN:['2%','—','Armas, bebidas alcoólicas, fumo, joias, perfumes, refrigerantes e outros','Lei 6.968/1996, art. 27-A'],RO:['2%','—','Armas, embarcações de recreio, fogos, cigarros, bebidas alcoólicas e cerveja','Lei 688/1996, art. 27-A'],RR:['até 2% (NF-e)','—','Sem FCP na lei estadual','—'],
RS:['2%','—','Bebidas alcoólicas, cervejas sem álcool, cigarros, fumo, perfumaria e cosméticos','Lei 14.742/2015'],SC:['não tem','—','Sem FCP','Lei 10.297/1996'],SE:['1% e 2%','1% (operações específicas)','2%: fumo, bebidas alcoólicas, refrigerantes, joias, perfumes e armas','Lei 4.731/2002'],
SP:['2%','—','Cerveja, chope e fumo','Lei 16.006/2015; RICMS, art. 56-C'],TO:['2%','—','Gasolina, joias, perfumes, bebidas alcoólicas, fumo, armas e outros','Lei 1.287/2001, art. 27, I']};
{const ov=document.createElement('div');ov.className='ov';ov.id='fcpOv';ov.hidden=true;ov.innerHTML='<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="fcpTit" style="max-width:900px"><h2 id="fcpTit">FCP dos 27 estados – conferência</h2><p class="nota" style="margin:0 0 10px">Percentuais aceitos na NF-e (tabela ENCAT/Portal NF-e, IT 2023.004 v1.03) cruzados com a lei de cada estado (resumo do berga.app). Itens “nas tabelas” vêm das tabelas de alíquotas por produto (Simtax). Conferido em 16/12/2026.</p><div style="max-height:62vh;overflow:auto"><table class="dest"><thead><tr><th>UF</th><th>NF-e</th><th>Geral</th><th>Produtos sujeitos</th><th>Lei</th></tr></thead><tbody id="fcpBody"></tbody></table></div><div class="acts"><button type="button" class="pri" id="fcpOk">Fechar</button></div></div>';document.body.appendChild(ov);
 $('fcpBody').innerHTML=UFS.map(u=>{const x=FCPINFO[u];return `<tr><td><b>${u}</b></td><td style="white-space:nowrap">${esc(x[0])}</td><td style="white-space:nowrap">${esc(x[1])}</td><td style="white-space:normal;font-size:13px">${esc(x[2])}</td><td style="white-space:normal;font-size:12.5px;color:var(--mut)">${esc(x[3])}</td></tr>`}).join('');
 const op=()=>{ov.hidden=false;$('fcpOk').focus()};$('tfFcp').addEventListener('click',op);$('fcpOk').addEventListener('click',()=>ov.hidden=true);ov.addEventListener('click',e=>{if(e.target===ov)ov.hidden=true});
 const lk=document.createElement('button');lk.type='button';lk.className='lnk';lk.textContent='ver FCP dos 27 estados';lk.addEventListener('click',op);$('e_fcpHint').after(lk);}

/* ---- leitura de cartão CNPJ / Sintegra ---- */
{
const LBL={razao:/^nome empresarial$|^raz[aã]o social|^nome\/raz[aã]o social/,fant:/t[ií]tulo do estabelecimento|nome de fantasia|^nome fantasia/,cnpj:/^n[uú]mero de inscri[cç][aã]o$|^cnpj$/,cnae:/atividade econ[oô]mica principal|^cnae principal|^atividade principal/,rua:/^logradouro$/,num:/^n[uú]mero$/,comp:/^complemento$/,cep:/^cep$/,bairro:/^bairro/,cid:/^munic[ií]pio$/,uf:/^uf$/,email:/endere[cç]o eletr[oô]nico|^e-?mail$/,tel:/^telefone$/,ie:/^inscri[cç][aã]o estadual$|^ie$/,reg:/regime de apura[cç][aã]o|^regime$/};
const set=(id,v)=>{if(v&&$(id)&&!$(id).value.trim()){$(id).value=v;return 1}if(v&&$(id)&&$(id).dataset.force){$(id).value=v;return 1}return 0};
const aplicaDados=async(d,fonte)=>{let n=0;const ow=await ask('Substituir os campos já preenchidos pelos dados de '+fonte+'? (Cancelar = preencher só os campos vazios)');
 const put=(id,v)=>{if(!v||!$(id))return;if(ow||!$(id).value.trim()){$(id).value=v;$(id).dispatchEvent(new Event('input',{bubbles:true}));n++}};
 put('e_razao',d.razao);put('e_fant',d.fant&&!/^\*+$/.test(d.fant)?d.fant:'');put('e_cnpj',d.cnpj);put('e_ie',d.ie);put('e_cnae',d.cnae);put('e_tel',d.tel);put('e_email',d.email&&d.email.toLowerCase());
 put('e_cep',d.cep);put('e_rua',d.rua);put('e_num',d.num);put('e_comp',d.comp&&!/^\*+$/.test(d.comp)?d.comp:'');put('e_bairro',d.bairro);put('e_cid',d.cid);
 if(d.uf&&UFS.includes(d.uf)&&(ow||!$('e_uf').value)){$('e_uf').value=d.uf;$('e_uf').dispatchEvent(new Event('change',{bubbles:true}));n++}
 if(d.reg&&(ow||!$('e_reg').value)){$('e_reg').value=d.reg;n++}
 regInfo();vEmp();return n};
const regDe=t=>{t=nz(t);return /mei|microempreendedor/.test(t)?'MEI':/simples/.test(t)?'Simples Nacional':''};
const lerDoc=async f=>{
 let L;if(isPdf(f)){L=await pdfLinhas(f)}else{const t=await f.text();const txt=/<html/i.test(t)?new DOMParser().parseFromString(t,'text/html').body.innerText:t;L=txt.split(/\r?\n/).map((s,i)=>({y:-i,p:1,it:[{s:s.trim(),x:0,y:-i,w:s.length*5,h:8}]})).filter(l=>l.it[0].s)}
 const d={},flat=L.map(l=>l.it.map(x=>x.s).join(' ')).join('\n');
 // rótulo acima do valor (cartão CNPJ) ou "Rótulo: valor" na mesma linha (Sintegra)
 for(let i=0;i<L.length;i++)for(const it of L[i].it){
  const raw=it.s,mm=raw.match(/^([^:]{2,60}):\s*(.*)$/),lab=nz(mm?mm[1]:raw);
  for(const[k,re]of Object.entries(LBL)){if(d[k]||!re.test(lab))continue;
   let v=mm&&mm[2]?mm[2].trim():'';
   if(!v){const nxt=L[i].it[L[i].it.indexOf(it)+1];if(mm&&nxt&&!Object.values(LBL).some(r=>r.test(nz(nxt.s.replace(/:.*/,'')))))v=nxt.s}
   if(!v)for(let j=i+1;j<Math.min(L.length,i+3)&&!v;j++){const c=L[j].it.filter(x=>Math.abs(x.x-it.x)<18||(x.x<=it.x+4&&x.x+x.w>it.x+4));if(c.length)v=c.map(x=>x.s).join(' ')}
   if(v)d[k]=v.trim()}}
 if(!d.cnpj){const m=flat.match(/\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/);if(m)d.cnpj=m[0]}
 if(d.cnpj){const m=d.cnpj.match(/\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}/);d.cnpj=m?m[0]:''}
 if(d.cnae){const m=d.cnae.match(/\d{2}\.?\d{2}-?\d-?\d{2}/);d.cnae=m?m[0].replace(/\D/g,'').replace(/(\d{4})(\d)(\d{2})/,'$1-$2/$3'):''}
 if(d.cep)d.cep=d.cep.replace(/\D/g,'').replace(/(\d{5})(\d{3}).*/,'$1-$2');
 if(d.uf)d.uf=(d.uf.match(/\b[A-Z]{2}\b/)||[''])[0];
 if(d.ie)d.ie=(d.ie.match(/[\d.\-\/]{5,}/)||[''])[0];
 if(d.tel)d.tel=d.tel.split('/')[0].trim();
 d.reg=regDe(d.reg||'')||(/optante pelo simples nacional\s*:?\s*sim|simples nacional\s*[-:]\s*sim/i.test(flat)?'Simples Nacional':'');
 return d};
$('docUp').addEventListener('click',()=>$('docFile').click());
$('docFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('docMsg').textContent='Lendo o documento…';
 try{const d=await lerDoc(f);const k=Object.keys(d).filter(x=>d[x]);if(k.length<2)throw new Error('Não encontrei os dados no documento. Confira se o PDF tem texto (não é imagem escaneada).');
  const n=await aplicaDados(d,f.name);$('docMsg').textContent=n+' campo(s) preenchido(s) a partir de '+f.name+'. Confira e clique em Salvar empresa.'+(f.name.match(/\.pdf$/i)?'':'')}
 catch(err){$('docMsg').textContent=err.message||'Não foi possível ler o documento.'}});
$('cnpjBusca').addEventListener('click',async()=>{const c=$('e_cnpj').value.replace(/\D/g,'');if(c.length!==14){$('docMsg').textContent='Digite o CNPJ completo no campo CNPJ.';$('e_cnpj').focus();return}
 const get=async url=>{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),9000);try{const r=await fetch(url,{signal:ac.signal});if(r.status===404)throw Object.assign(new Error('CNPJ não encontrado na base pública.'),{nf:1});if(!r.ok)throw new Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(t)}};
 $('cnpjBusca').disabled=true;$('docMsg').textContent='Buscando dados públicos do CNPJ…';
 try{let d=null,fonte='',sit='';
  try{const j=await get('https://brasilapi.com.br/api/cnpj/v1/'+c);fonte='BrasilAPI';sit=j.descricao_situacao_cadastral||'';
   d={razao:j.razao_social,fant:j.nome_fantasia,cnpj:$('e_cnpj').value,cnae:j.cnae_fiscal?String(j.cnae_fiscal).replace(/(\d{4})(\d)(\d{2})/,'$1-$2/$3'):'',rua:[j.descricao_tipo_de_logradouro,j.logradouro].filter(Boolean).join(' '),num:j.numero,comp:j.complemento,bairro:j.bairro,cid:j.municipio,uf:j.uf,cep:String(j.cep||'').replace(/\D/g,'').replace(/(\d{5})(\d{3})/,'$1-$2'),tel:j.ddd_telefone_1,email:j.email,reg:j.opcao_pelo_mei?'MEI':j.opcao_pelo_simples?'Simples Nacional':''}}
  catch(e1){if(e1.nf)throw e1;
   const j=await get('https://publica.cnpj.ws/cnpj/'+c);const e=j.estabelecimento||{};fonte='CNPJ.ws';sit=e.situacao_cadastral||'';const ie=(e.inscricoes_estaduais||[]).find(x=>x.ativo!==false&&x.estado&&x.estado.sigla===(e.estado||{}).sigla);
   d={razao:j.razao_social,fant:e.nome_fantasia,cnpj:$('e_cnpj').value,cnae:e.atividade_principal&&e.atividade_principal.id?String(e.atividade_principal.id).replace(/(\d{4})(\d)(\d{2})/,'$1-$2/$3'):'',rua:[e.tipo_logradouro,e.logradouro].filter(Boolean).join(' '),num:e.numero,comp:e.complemento,bairro:e.bairro,cid:(e.cidade||{}).nome,uf:(e.estado||{}).sigla,cep:String(e.cep||'').replace(/\D/g,'').replace(/(\d{5})(\d{3})/,'$1-$2'),tel:e.ddd1&&e.telefone1?'('+e.ddd1+') '+e.telefone1:'',email:e.email,ie:ie?ie.inscricao_estadual:'',reg:j.simples&&j.simples.mei==='Sim'?'MEI':j.simples&&j.simples.simples==='Sim'?'Simples Nacional':''}}
  const n=await aplicaDados(d,'Receita ('+fonte+')');$('docMsg').textContent=n+' campo(s) preenchido(s) com dados públicos da Receita (via '+fonte+'). Situação: '+(sit||'—')+'.'+(d.ie?'':' Inscrição estadual não veio nesta consulta.')}
 catch(err){$('docMsg').textContent=err.nf?err.message:'Não foi possível acessar o serviço de consulta de CNPJ. Verifique a internet ou use o envio do cartão CNPJ.'}
 finally{$('cnpjBusca').disabled=false}});
}
/* ---- TTD ---- */
let ttdTmp=null;
const ttdKey=()=>empEd||ttdTmp||(ttdTmp='e'+Date.now().toString(36));
const ttdList=async()=>{await pfReady;try{return(await pf.listFiles()).filter(m=>m.tipo==='TTD / regime especial'&&m.emp===ttdKey())}catch(e){return[]}};
const ttdDocs=async()=>{const L=await ttdList();$('ttdDocs').innerHTML=L.length?'Documento(s): '+L.map(m=>`<b>${esc(m.desc||m.nome)}</b>`).join(', '):'Nenhum documento enviado ainda.'};
$('ttdUp').addEventListener('click',()=>$('ttdFile').click());
$('ttdFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('ttdMsg').textContent='Enviando…';
 try{await pfReady;const meta={nome:f.name,tam:f.size,mime:f.type||'',tipo:'TTD / regime especial',desc:($('e_ttdNum').value.trim()||'TTD')+' – '+($('e_fant').value||$('e_razao').value||'empresa'),uf:$('e_uf').value,mun:'',vig:'',emp:ttdKey(),enviado:new Date().toISOString()};
  let pc=[];if(isPdf(f)){try{const L=await pdfLinhas(f);const t=L.map(l=>l.it.map(x=>x.s).join(' ')).join('\n');const re=/(carga tribut[áa]ria|equivalente a|correspondente a|percentual de|cr[ée]dito presumido)[^%\n]{0,90}?(\d{1,2}(?:,\d{1,2})?)\s*%/gi;let m;while((m=re.exec(t))&&pc.length<12){const v=m[2];if(!pc.some(x=>x.v===v))pc.push({v,ctx:m[1]})}}catch(err){}}
  await pf.addFile(f,meta,null);await ttdDocs();
  $('ttdMsg').innerHTML='Documento guardado.'+(pc.length?' Percentuais encontrados no texto (clique para usar como carga interna; Shift+clique para interestadual): <span class="pctc">'+pc.map(x=>`<button type="button" class="sm" data-pc="${esc(x.v)}" title="${esc(x.ctx)}">${esc(x.v)}%</button>`).join('')+'</span>':' Não identifiquei percentuais automaticamente: informe a carga efetiva conforme o documento.');
 }catch(err){$('ttdMsg').textContent=err&&err.code==='unsupported_type'?err.message:'Não foi possível enviar o documento.'}});
$('ttdMsg').addEventListener('click',e=>{const b=e.target.closest('[data-pc]');if(!b)return;$(e.shiftKey?'e_ttdInter':'e_ttdInt').value=b.dataset.pc});
/* ---- layout em colunas (kanban): ① ② ③ ④ da esquerda para a direita ---- */
{const M=document.querySelector('.wrap.main'),W=$('ident').parentElement;
 const c1=document.createElement('div');c1.className='kc kc1';const c2=document.createElement('div');c2.className='kc kc2';
 c1.append($('ident'),$('editBar'),$('msg'));c2.append(document.querySelector('.modo'));
 [...W.children].forEach(x=>c1.append(x));
 M.prepend(c1,c2);M.classList.add('kan');W.remove();
 document.querySelector('.modo .step.sv').classList.remove('sv');$('ident').querySelector('.step.sv').classList.remove('sv');
 {const st=(el,t,ti)=>{const b=el.querySelector('b');el.textContent='';el.append(b,' '+t);el.title=ti};st(document.querySelector('.modo .step'),'Regras','Regras do produto e da venda');st($('ident').querySelector('.step'),'Identificação','Identifique a simulação');st(document.querySelector('#form .step'),'Valores por unidade','Preencha os valores por unidade')}
}

/* impressão: abre uma página própria (o visualizador bloqueia window.print dentro da página) */
window.printDoc=(titulo,corpo)=>{
 const doc='<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>'+esc(titulo)+'</title><style>*{box-sizing:border-box}body{font:13px/1.4 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#111;margin:24px}h1{font-size:19px;margin:0 0 4px}h2{font-size:14px;margin:18px 0 6px;border-bottom:1px solid #ccc;padding-bottom:3px}table{border-collapse:collapse;width:100%;font-size:12px}th,td{border:1px solid #ccc;padding:4px 6px;text-align:left;vertical-align:top}th{background:#f2f2f2}.n{text-align:right;white-space:nowrap}small{display:block;color:#666;font-size:10.5px}.cab{display:grid;grid-template-columns:repeat(4,1fr);gap:6px 14px;margin-top:10px}.cab div{border-bottom:1px solid #eee;padding:2px 0}.cab b{display:block;font-size:10.5px;color:#666;font-weight:600}.pdl{display:flex;justify-content:space-between;gap:12px;padding:3px 0;border-bottom:1px solid #eee}.pdl.tot{font-weight:700;font-size:14px}.pdl.sub{color:#444}.tots{max-width:520px;margin-left:auto}.nota{color:#555;font-size:12px}.bar{position:sticky;top:0;background:#fff8f5;border:1px solid #f3c3b3;padding:8px 12px;margin:-8px 0 16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}.bar button{font:inherit;padding:6px 14px;border-radius:6px;border:1px solid #ff4a1c;background:#ff4a1c;color:#fff;cursor:pointer}button,input,select{font:inherit}@media print{.bar{display:none}body{margin:0}}</style><\/head><body><div class="bar"><button type="button" onclick="try{print()}catch(e){}">Imprimir / salvar em PDF</button><span>Se a janela de impressão não abrir, use <b>Ctrl+P</b> (<b>Cmd+P</b> no Mac).</span></div>'+corpo+'</body></html>';
 let w=null;try{w=window.open('','_blank')}catch(e){}
 if(w){try{w.document.open();w.document.write(doc);w.document.close();w.focus();setTimeout(()=>{try{w.print()}catch(e){}},300);return true}catch(e){try{w.close()}catch(_){}}}
 try{const u=URL.createObjectURL(new Blob([doc],{type:'text/html'}));const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove();return true}catch(e){}
 return false};
/* ---------- cadastro de produtos + pedido de compra ---------- */
let PROD=[],PED=null,PEDS=[],pedsLoaded=false;
const pdN=id=>parse($(id).value);
const prodSlug=s=>slug(s||'').replace(/[^a-z0-9-]/g,'');
const prodFind=o=>{const e=(o.erp||'').trim(),g=(o.gtin||'').replace(/\D/g,''),n=prodSlug(o.nome);return(e&&PROD.find(p=>(p.erp||'').trim()===e))||(g&&PROD.find(p=>(p.gtin||'').replace(/\D/g,'')===g))||(n&&n!=='x'&&PROD.find(p=>prodSlug(p.nome)===n))||null};
const prodLoad=(async()=>{try{await pfReady;PROD=pf.listCol?await pf.listCol('produtos'):[]}catch(e){PROD=[]}prodDL()})();
function prodDL(){let d=$('prodCat');if(!d){d=document.createElement('datalist');d.id='prodCat';document.body.appendChild(d);$('produto').setAttribute('list','prodCat')}d.innerHTML=PROD.map(p=>`<option value="${esc(p.nome)}">${esc([p.erp&&'ERP '+p.erp,p.marca].filter(Boolean).join(' · '))}</option>`).join('');phBtnUp()}
async function prodUpsert(o,h){
 if(!o||!(o.nome||'').trim()||!pf||!pf.putCol)return;
 let p=prodFind(o);const novo=!p;
 if(!p){const e=(o.erp||'').trim(),g=(o.gtin||'').replace(/\D/g,'');p={id:e?'e'+prodSlug(e):g?'g'+g:'n'+prodSlug(o.nome).slice(0,60),hist:[]}}
 for(const k of['nome','erp','gtin','ncm','marca','industria','grupo'])if((o[k]||'').toString().trim())p[k]=o[k].toString().trim();
 if(o.valores){p.valores=o.valores;const vb=+o.valores.verbaBase||0;if(vb>0){p.verbaBase=vb;if(o.valores.verbaTipo==='base'){p.verbaTipo='base';p.verbaPct=+o.valores.verbaFixa||0}}}
 if(+o.verbaBase>0)p.verbaBase=+o.verbaBase;
 if(o.valores&&o.valores.emb&&o.valores.emb.un)p.emb={...o.valores.emb};
 if(h){p.hist=(p.hist||[]).filter(x=>!(x.origem===h.origem&&x.data===h.data));p.hist.unshift(h);p.hist.sort((a,b)=>(b.data||'').localeCompare(a.data||''));p.hist=p.hist.slice(0,15)}
 p.atualizado=Date.now();
 try{await pf.putCol('produtos',p);if(novo)PROD.push(p);prodDL()}catch(e){}
}
let bfRun=null;
const prodBackfill=()=>bfRun||(bfRun=(async()=>{try{await prodLoad;for(const x of [...items].sort((a,b)=>(a.data||'').localeCompare(b.data||''))){const v=x.valores||{};const h={data:x.data,origem:'Simulação',custo:+v.custo||0,frete:+v.frete||0,rebate:+v.rebate||0,descFin:+v.descFin||0,verbaFixa:+v.verbaFixa||0,liq:x.custoLiquido,preco:x.preco};const p=prodFind({nome:x.produto,erp:x.erp,gtin:x.gtin});if(p&&(p.hist||[]).some(y=>y.origem==='Simulação'&&y.data===x.data))continue;await prodUpsert({nome:x.produto,erp:x.erp,gtin:x.gtin,ncm:x.ncm,marca:x.marca,industria:x.industria,grupo:x.grupo,valores:v},h)}}catch(e){}finally{bfRun=null}})());
window.__simToProd=d=>{try{const v=d.valores||{};prodUpsert({nome:d.produto,erp:d.erp,gtin:d.gtin,ncm:d.ncm,marca:d.marca,industria:d.industria,grupo:d.grupo,valores:v},{data:d.data,origem:'Simulação',custo:+v.custo||0,frete:+v.frete||0,rebate:+v.rebate||0,descFin:+v.descFin||0,verbaFixa:+v.verbaFixa||0,verbaTipo:v.verbaTipo||'rs',verbaBase:+v.verbaBase||0,liq:d.custoLiquido,preco:d.preco})}catch(e){}};
/* histórico na calculadora */
{const l=document.querySelector('label[for=produto]');const b=document.createElement('button');b.type='button';b.className='lnk';b.id='phBtn';b.hidden=true;b.textContent='últimas compras';l.append(b);
 const ov=document.createElement('div');ov.className='ov';ov.id='phOv';ov.hidden=true;ov.innerHTML='<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="phTit" style="max-width:760px"><h2 id="phTit">Últimas compras e simulações</h2><p class="nota" id="phSub" style="margin:0 0 10px"></p><div id="phList"></div><div class="acts"><button type="button" id="phX">Fechar</button></div></div>';document.body.appendChild(ov);
 const cur=()=>prodFind({nome:$('produto').value,erp:$('erp').value,gtin:$('gtin').value});
 window.phBtnUp=()=>{const p=cur();b.hidden=!(p&&p.hist&&p.hist.length);if(p)b.textContent='histórico ('+p.hist.length+')';b.title='Últimas compras e simulações deste produto'};
 const fill=()=>{const p=cur();if(!p)return;if(!EMB&&p.emb&&p.emb.un){EMB={...p.emb};render()}if(p.verbaBase>0&&!parse($('verbaBase').value)){$('verbaBase').value=num.format(p.verbaBase);if(p.verbaTipo==='base'&&$('verbaTipo').value==='rs'&&!parse($('f_verbaFixa').value)){$('verbaTipo').value='base';$('f_verbaFixa').value=p.verbaPct?num.format(p.verbaPct):''}render();try{fitIn()}catch(e){}}const set=(id,v)=>{if(!$(id).value.trim()&&v)$(id).value=v};set('erp',p.erp);set('gtin',p.gtin);set('ncm',p.ncm);set('marca',p.marca);set('industria',p.industria);set('grupo',p.grupo);window.__codResumo&&window.__codResumo();phBtnUp()};
 $('produto').addEventListener('change',fill);['input','change'].forEach(t=>['erp','gtin'].forEach(id=>$(id).addEventListener(t,phBtnUp)));$('produto').addEventListener('input',phBtnUp);
 b.addEventListener('click',()=>{const p=cur();if(!p)return;$('phSub').textContent=p.nome+(p.erp?' · ERP '+p.erp:'')+(p.gtin?' · GTIN '+p.gtin:'')+'. “Usar” copia o custo e as verbas para a calculadora.';
  $('phList').innerHTML='<div class="pdtw"><table class="pdt"><thead><tr><th>Data</th><th>Origem</th><th class="n">Qtd + bonif.</th><th class="n">Custo un.</th><th class="n">Rebate</th><th class="n">Desc. fin.</th><th class="n">Verba R$</th><th class="n">Custo efetivo</th><th class="n">Preço</th><th></th></tr></thead><tbody>'+p.hist.map((h,i)=>`<tr><td>${esc(fmtDate(h.data))}</td><td>${esc(h.origem)}</td><td class="n">${h.qtd?num.format(h.qtd)+(h.bonQ?' + '+num.format(h.bonQ):''):'—'}</td><td class="n">${R(h.custoRec??h.custo)}</td><td class="n">${pct(h.rebate||0)}</td><td class="n">${pct(h.descFin||0)}</td><td class="n">${R(h.verbaFixa||0)}</td><td class="n">${R(h.liq)}</td><td class="n">${R(h.preco)}</td><td><button type="button" class="sm" data-phu="${i}">Usar</button></td></tr>`).join('')+'</tbody></table></div>';ov.hidden=false});
 $('phList').addEventListener('click',e=>{const u=e.target.closest('[data-phu]');if(!u)return;const p=cur(),h=p&&p.hist[+u.dataset.phu];if(!h)return;const put=(k,x)=>{$('f_'+k).value=num.format(+x||0)};put('custo',h.custoRec??h.custo);if(h.frete!=null)put('frete',h.frete);put('rebate',h.rebate);put('descFin',h.descFin);put('verbaFixa',h.verbaFixa);if(h.verbaTipo){$('verbaTipo').value=h.verbaTipo}if(+h.verbaBase>0||p.verbaBase>0)$('verbaBase').value=num.format(+h.verbaBase||p.verbaBase);ov.hidden=true;render();flash('Custos de '+fmtDate(h.data)+' ('+h.origem+') aplicados.')});
 $('phX').addEventListener('click',()=>ov.hidden=true);ov.addEventListener('click',e=>{if(e.target===ov)ov.hidden=true});
}
/* pedido */
const PDK='simuladorPrecos.pedRasc',PDF=['descG','retG','bonG','verbaG','freteG','descFinG'];
const pdNumNovo=()=>{const y=new Date().getFullYear(),re=new RegExp('^PC-'+y+'-(\\d+)$');let m=0;for(const p of PEDS){const x=re.exec(p.numero||'');if(x)m=Math.max(m,+x[1])}if(PED&&re.exec(PED.numero||''))m=Math.max(m,+re.exec(PED.numero)[1]);return 'PC-'+y+'-'+String(m+1).padStart(4,'0')};
const pdVazio=()=>({id:'p'+Date.now().toString(36),numero:'',forn:'',emi:today(),ent:'',prazo:'',base:'ent',sit:'Rascunho',vsit:'A receber',obs:'',descG:0,retG:0,bonG:0,verbaG:0,freteG:0,descFinG:0,itens:[]});
const pdGuardar=()=>{try{localStorage.setItem(PDK,JSON.stringify(PED))}catch(e){}};
let pdSujo=false;
const PRC=['pzVerba','pzBon','pzReb','condT','campN','campSit','campDe','campAte','campReg'];
function pdFromForm(){if(!PED)return;PRC.forEach(k=>PED[k]=$('pd_'+k).value);Object.assign(PED,{verbaGF:$('pd_verbaGF').value,irBon:$('pd_irBon').value.trim()===''?null:parse($('pd_irBon').value),verbaGT:$('pd_verbaGT').value,verbaGB:parse($('pd_verbaGB').value),ufF:$('pd_ufF').value,stM:$('pd_stM').value,numero:$('pd_num').value.trim(),forn:$('pd_forn').value.trim(),emi:$('pd_emi').value,ent:$('pd_ent').value,prazo:$('pd_prazo').value.trim(),base:$('pd_base').value,sit:$('pd_sit').value,vsit:$('pd_vsit').value,obs:$('pd_obs').value.trim()});PDF.forEach(k=>PED[k]=pdN('pd_'+k))}
function pdToForm(){PRC.forEach(k=>$('pd_'+k).value=PED[k]||(k==='campSit'?'A apurar':''));document.querySelector('.pdrec').classList.toggle('camp',PED.condT==='camp');$('pd_verbaGF').value=PED.verbaGF||'cc';$('pd_irBon').value=PED.irBon==null?'':num.format(PED.irBon);$('pd_verbaGT').value=PED.verbaGT||'rs';$('pd_verbaGB').value=PED.verbaGB?num.format(PED.verbaGB):'';$('pd_ufF').value=PED.ufF||'';$('pd_stM').value=PED.stM||'auto';$('pd_num').value=PED.numero;$('pd_forn').value=PED.forn;$('pd_emi').value=PED.emi;$('pd_ent').value=PED.ent;$('pd_prazo').value=PED.prazo;$('pd_base').value=PED.base||'ent';$('pd_sit').value=PED.sit;$('pd_vsit').value=PED.vsit;$('pd_obs').value=PED.obs;PDF.forEach(k=>$('pd_'+k).value=PED[k]?num.format(PED[k]):'')}
/* ICMS-ST na compra do pedido: produto com ST no estado da empresa; quem recolhe depende do acordo com a UF do fornecedor */
/* Acordos de ST com destino a SC (conferidos em 12/2026):
   - Bebidas quentes: Protocolo ICMS 103/12 (AL, AP, ES, MA, MG, PA, PR, RJ, RS, SC – adesão de SC pelo Prot. 1/24).
     O Prot. 2/24 (SC–SP) foi revogado pelo Prot. 56/25 a partir de 01/01/2026: de SP não há retenção, a 2H recolhe na entrada.
   - Cerveja, chope, refrigerante, energético e hidroeletrolítico: Protocolo ICMS 11/91, assinado pelas 27 UFs (SP continua; energéticos e isotônicos saem da ST de SP em 04/2027 – Portaria SRE 54/26).
   - Águas: SC fora do Prot. 11/91 para água mineral (Prot. 84/19); o Prot. 42/26 tirou as águas do Prot. 11/91 a partir de 01/07/2026. */
const P11='AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO'.split(' ');
const STACORDO={quentes:{uf:['AL','AP','ES','MA','MG','PA','PR','RJ','RS','SC'],fonte:'Protocolo ICMS 103/12 (adesão de SC pelo Prot. 1/24). SP saiu: Prot. 2/24 revogado pelo Prot. 56/25 desde 01/01/2026'}};
const stAcordo=(uf,ncm,cest)=>{const n=String(ncm||'').replace(/\D/g,''),c=String(cest||'').replace(/\D/g,'');if(!uf)return{q:'indef',src:'informe a UF do fornecedor'};if(uf===ORIG)return{q:'retido',src:'operação interna: o fabricante/importador de '+ORIG+' retém'};
 if(/^(2205|2206|2207|2208)/.test(n))return STACORDO.quentes.uf.includes(uf)?{q:'retido',src:STACORDO.quentes.fonte}:{q:'entrada',src:uf==='SP'?'SP saiu do acordo de bebidas quentes com SC (Prot. 56/25, desde 01/01/2026)':uf+' não assina o Prot. 103/12 de bebidas quentes'};
 if(/^(03007|03008|03001|03002|03003|03004|03005|03006)/.test(c))return{q:'entrada',src:'águas fora do Prot. 11/91 (Prot. 84/19 e 42/26)'};
 if(/^(2203|220291|220210|220299|210690)/.test(n)&&P11.includes(uf))return{q:'retido',src:'Protocolo ICMS 11/91 (todas as 27 UFs signatárias): o fabricante/importador de '+uf+' retém'+(uf==='SP'&&/^210690/.test(n)?' (energéticos e isotônicos saem da ST de SP em 04/2027 – confira)':'')};
 return{q:'indef',src:'confirme se '+uf+' tem acordo com '+ORIG+' para este produto'}};
function pdST(P,i,v,o,uR){const T=window.__stTools;if(!T||P.stM==='nao'||!uR)return null;
 if(+(i.valores||{}).st>0&&(i.valores||{}).temST==='sim')return{u:0,quem:'sim',txt:'ST já incluído na simulação'};
 const ncm=i.ncm||(i.valores||{}).ncm||'',B=T.stBase(ORIG,ncm,'',T.ncmCat(ncm)||'');if(B.st!==true)return null;
 const quentes=/^(2205|2206|2207|2208)/.test(String(ncm).replace(/\D/g,''));
 const uf=P.ufF||'',ac=stAcordo(uf,ncm,(i.valores||{}).cest||'');void quentes;let quem=P.stM==='entrada'?'entrada':P.stM==='retido'?'retido':ac.q;
 const pI=uf&&uf!==ORIG?interRate(uf,ORIG):(+(v.icmsC)||0),cU=o.pago/uR,ipi=cU*(+v.ipiC||0)/100,fr=+v.frete||0,op=cU+ipi+fr;
 let fat=1,pa=0,met='mva';const pf=PA?T.pautaFind({ean:i.gtin,eanT:''}):null;if(pf&&pf.p){pa=pf.p.p;if(pf.fat>1)fat=pf.fat;const opU=op/fat;if(!(/quente/i.test(pf.p.a)&&opU>=0.9*pa))met='pauta'}
 const x=T.STMVA(ncm,'',pI,uf||ORIG,'ind'),aliq=efA(catRate(ORIG,T.ncmCat(ncm)||'',ncm));
 const base=met==='pauta'?pa*fat:op*(1+x.m/100),st=base*aliq/100,cred=cU*pI/100,u=Math.max(0,st-cred);
 return{u,quem,met,pauta:pa,fat,mva:x.m,aliq,txt:(met==='pauta'?'pauta R$ '+num.format(pa)+(fat>1?' × '+fat:''):'MVA '+num.format(x.m)+'%')+' · '+(P.stM==='auto'||!P.stM?ac.src:'definido manualmente no pedido')}}
const irBonPad=()=>{const C=regC(EMPA);return C.real?parse(EMPA.e_irpj)+parse(EMPA.e_csll):C.pres?34:0};
function pdCalc(P){
 const its=P.itens.map(i=>{const cU=i.custo*(1-i.desc/100)*(1-P.descG/100);return{i,cU,pago:cU*i.qtd,uR:i.qtd+i.bonQ}}),tp=its.reduce((a,o)=>a+o.pago,0);
 const pedV=P.verbaGT==='pct'?tp*P.verbaG/100:P.verbaGT==='base'?(+P.verbaGB||0)*P.verbaG/100:P.verbaG,gf=P.verbaGF||'cc',irR=P.irBon==null?irBonPad():+P.irBon;
 for(const o of its){const{i,uR}=o,w=tp?o.pago/tp:0,v={...defaults,...(i.valores||{})};
  if(uR>0){v.custo=o.pago/uR;if(P.freteG>0)v.frete=P.freteG*w/uR;v.rebate=i.rebate+P.retG+P.descFinG;v.descFin=i.descFin;const vt=i.verbaTipo||'rs';v.verbaTipo=vt;v.verbaFixa=vt==='rs'?i.verbaRS*i.qtd/uR:i.verbaRS;v.verbaBase=(+i.verbaBase||0)*i.qtd/uR;v.verbaPed=(P.bonG+pedV)*w/uR}
  o.stI=pdST(P,i,v,o,uR);if(o.stI&&o.stI.u>0){v.temST='sim';v.stForma='compra';v.st=o.stI.u;v.t_st='soma'}
  const r0=calc(v),c=+v.custo||0,reb=c*(+v.rebate||0)/100*uR,df=c*(+v.descFin||0)/100*uR,vped=pedV*w,vit=Math.max(0,r0.verb*uR-reb-df-(+v.verbaPed||0)*uR),fm=i.verbaForma||'cc';
  const bonQv=i.bonQ*o.cU,bonBase=bonQv+P.bonG*w+(fm==='bonif'?vit:0)+(gf==='bonif'?vped:0),irB=bonBase*irR/100;
  if(irB>0&&uR>0)v.outrosCusto=(+v.outrosCusto||0)+irB/uR;
  const r=irB>0?calc(v):r0;
  Object.assign(o,{w,v,r,liq:r.liq,preco:r.ok?r.preco:NaN,margem:+v.margem||0,verb:r.verb*uR,soma:r.soma*uR,bonVal:bonQv,frete:(+v.frete||0)*uR,reb:reb+df,vit,fm,vped,irB});
  try{o.liq0=calc({...defaults,...(i.valores||{})}).liq}catch(e){o.liq0=NaN}}
 const S=k=>its.reduce((a,o)=>a+(+o[k]||0),0),SF=f=>its.reduce((a,o)=>a+(o.fm===f?o.vit:0),0)+(gf===f?pedV:0);
 const bruto=P.itens.reduce((a,i)=>a+i.custo*i.qtd,0),uni=S('uR');
 const stE=its.reduce((a,o)=>a+(o.stI&&o.stI.quem!=='retido'&&o.stI.quem!=='sim'?o.stI.u*o.uR:0),0),stR=its.reduce((a,o)=>a+(o.stI&&o.stI.quem==='retido'?o.stI.u*o.uR:0),0),stIndef=its.some(o=>o.stI&&o.stI.quem==='indef'&&o.stI.u>0);
 return{irR,reb:S('reb'),vCC:SF('cc'),vDep:SF('dep'),vBon:SF('bonif'),vNota:SF('nota'),irB:S('irB'),stE,stR,stIndef,its,bruto,desc:bruto-tp,prod:tp,imp:S('soma'),frete:P.freteG>0?P.freteG:0,bon:S('bonVal')+P.bonG,verb:S('verb')-P.bonG,efet:its.reduce((a,o)=>a+o.liq*o.uR,0),uni,qtd:P.itens.reduce((a,i)=>a+i.qtd,0)};
}
const pdPrazos=s=>{s=(s||'').toLowerCase();if(/vista/.test(s))return[0];return(s.match(/\d+/g)||[]).map(Number).filter(n=>n<=720)};
function pdRender(){
 if(!PED)return;const C=pdCalc(PED);
 $('pdVGB').hidden=PED.verbaGT!=='base';$('pd_irBon').placeholder='padrão: '+pct(irBonPad());
 $('pdCnt').textContent=PED.itens.length?PED.itens.length+' '+(PED.itens.length>1?'itens':'item'):'';
 $('pdBody').innerHTML=PED.itens.length?C.its.map((o,ix)=>{const i=o.i,inp=(k,val,w)=>`<input class="pdi" data-k="${k}" data-ix="${ix}" inputmode="decimal" value="${val?num.format(val):''}" placeholder="0" aria-label="${k}" style="width:${w||62}px">`,dl=o.liq-o.liq0;
  return`<tr><td><b>${esc(i.nome)}</b><small>${esc([i.erp&&'ERP '+i.erp,i.gtin&&'GTIN '+i.gtin,i.marca].filter(Boolean).join(' · '))||'&nbsp;'}</small></td><td class="n">${(()=>{const e=(i.valores||{}).emb,u=e&&e.un?(i.qtdUn||'un'):'un',f=embFac(e,u);if(!(e&&e.un))return inp('qtd',i.qtd,56);return inp('qtdIn',i.qtd/f,56)+`<select class="pdqu" data-ix="${ix}" aria-label="Unidade da quantidade"><option value="un"${u==='un'?' selected':''}>UN</option><option value="emb"${u==='emb'?' selected':''}>${esc(e.nome.slice(0,3).toUpperCase())} c/${num.format(e.un)}</option>${e.plt?`<option value="plt"${u==='plt'?' selected':''}>PLT (${num.format(e.plt)})</option>`:''}</select>${u!=='un'?`<small class="qun">= ${num.format(i.qtd)} un</small>`:''}`})()}</td><td class="n">${inp('custo',i.custo,72)}</td><td class="n">${inp('desc',i.desc,50)}</td><td class="n">${inp('bonQ',i.bonQ,50)}</td><td class="n">${inp('rebate',i.rebate,50)}</td><td class="n">${inp('descFin',i.descFin,50)}</td><td class="n"><span class="vsuf">${inp('verbaRS',i.verbaRS,56).replace('placeholder="0"','placeholder="'+((i.verbaTipo||'rs')==='rs'?'R$':'%')+'" title="'+((i.verbaTipo||'rs')==='rs'?'Verba em R$ por unidade':'Percentual da verba')+'"')}<i>${(i.verbaTipo||'rs')==='rs'?'R$':'%'}</i></span><select class="pdvt" data-ix="${ix}" aria-label="Tipo da verba"><option value="rs"${(i.verbaTipo||'rs')==='rs'?' selected':''}>R$/un</option><option value="liq"${i.verbaTipo==='liq'?' selected':''}>% custo nota</option><option value="bruto"${i.verbaTipo==='bruto'?' selected':''}>% custo c/ imp.</option><option value="preco"${i.verbaTipo==='preco'?' selected':''}>% preço venda</option><option value="base"${i.verbaTipo==='base'?' selected':''}>% de valor informado</option></select><select class="pdvt pdvf" data-ix="${ix}" aria-label="Forma de recebimento da verba"><option value="cc"${(i.verbaForma||'cc')==='cc'?' selected':''}>Conta corrente (crédito)</option><option value="dep"${i.verbaForma==='dep'?' selected':''}>Depósito em conta</option><option value="bonif"${i.verbaForma==='bonif'?' selected':''}>Bonificação (mercadoria)</option><option value="nota"${i.verbaForma==='nota'?' selected':''}>Desconto na nota</option></select>${i.verbaTipo==='base'?'<span class="vsuf vb"><small>base</small>'+inp('verbaBase',i.verbaBase,56).replace('class="pdi"','class="pdi pdvb" title="Valor base por unidade (R$) sobre o qual o % é aplicado"').replace('placeholder="0"','placeholder="R$"')+'<i>R$</i></span>':''}</td><td class="n">${R(o.pago)}</td><td class="n"><b>${R(o.liq)}</b>${o.stI&&o.stI.u>0?`<small class="stt ${o.stI.quem}" title="${esc(o.stI.txt)}">ST ${R(o.stI.u)}/un · ${o.stI.quem==='entrada'?'entrada':o.stI.quem==='retido'?'retido':'confirmar'}</small>`:''}${isFinite(dl)&&Math.abs(dl)>=0.005?`<small class="${dl<0?'dn':'up'}" title="Diferença para o custo da simulação">${dl<0?'▼':'▲'} ${R(Math.abs(dl))}</small>`:''}</td><td class="n"><b>${R(o.preco)}</b></td><td class="n">${pct(o.margem)}</td><td class="pdx"><button type="button" class="sm" data-pde="${ix}" title="Abrir na calculadora">✎</button><button type="button" class="sm" data-pdr="${ix}" title="Remover item" aria-label="Remover ${esc(i.nome)}">✕</button></td></tr>`}).join(''):'<tr><td colspan="13"><div class="empty">Nenhum item ainda. Use “+ Novo item” para simular um produto aqui mesmo, ou traga de simulações salvas e do cadastro de produtos.</div></td></tr>';
 const ln=(l,x,cl,t)=>`<div class="pdl ${cl||''}"${t?` title="${esc(t)}"`:''}><span>${l}</span><b>${typeof x==='string'?x:R(x)}</b></div>`;
 const nota=C.prod+C.imp-C.stE-C.vNota;
 $('pdTot').innerHTML=(C.stIndef?'<p class="nota" style="margin:0 0 6px;color:var(--acc)">* '+(PED.ufF?'Acordo de ST não confirmado para '+esc(PED.ufF)+' em parte dos itens':'Informe a UF do fornecedor')+': o ST entra como pago na entrada. Confirme com o fornecedor ou defina em “ICMS-ST na compra”.</p>':'')+ln('Valor bruto dos produtos',C.bruto)+(C.desc?ln('− Descontos',-C.desc,'sub'):'')+ln('Total dos produtos',C.prod)+(C.imp-C.stE-C.stR?ln('+ IPI estimado',C.imp-C.stE-C.stR,'sub','Impostos que somam na nota, conforme as simulações'):'')+(C.stR?ln('+ ICMS-ST retido pelo fornecedor',C.stR,'sub','Destacado na nota pelo fornecedor (estado com acordo)'):'')+ln('Total estimado da nota',nota,'tot')+(C.frete?ln('Frete do pedido',C.frete,'sub'):'')+(C.stE?ln('ICMS-ST a pagar na entrada (DARE)'+(C.stIndef?' *':''),C.stE,'st','Produto com ST em '+ORIG+' comprado de estado sem acordo: a 2H recolhe na entrada'):'')+(C.vNota?ln('− Verba como desconto na nota',-C.vNota,'sub'):'')+(C.bon?ln('Bonificações em mercadoria (unidades e R$)',C.bon,'sub'):'')+(C.vBon?ln('Verba recebida em bonificação (mercadoria)',C.vBon,'sub'):'')+(C.vCC?ln('Verba a receber em conta corrente (crédito)',C.vCC,'sub'):'')+(C.vDep?ln('Verba a receber por depósito em conta',C.vDep,'sub'):'')+(C.reb?ln('Rebates e desc. financeiro a receber',C.reb,'sub'):'')+((PED.pzVerba||PED.pzBon||PED.pzReb||PED.condT)&&(C.vCC||C.vDep||C.vBon||C.reb||C.bon||C.vNota)?'<p class="nota" style="margin:6px 0">'+[PED.pzVerba&&'Verba até '+esc(fmtDate(PED.pzVerba)),PED.pzBon&&'bonificação até '+esc(fmtDate(PED.pzBon)),PED.pzReb&&'rebate até '+esc(fmtDate(PED.pzReb))].filter(Boolean).join(' · ')+(PED.condT==='camp'?'<br><b style="color:var(--acc)">Condicionado'+(PED.campN?' à campanha '+esc(PED.campN):' a campanha')+': '+esc(PED.campSit||'A apurar')+'.</b> O custo efetivo considera as contrapartidas; se a condição não for cumprida, elas não entram.':'')+'</p>':'')+(C.irB?ln('IRPJ/CSLL sobre bonificações ('+pct(C.irR)+')',C.irB,'st','Bonificações entram como receita na apuração do IRPJ/CSLL: este valor foi somado ao custo efetivo dos itens'):'')+(()=>{let ne=0,np=0,ok=0;for(const o of C.its){const e=(o.i.valores||{}).emb;if(e&&e.un){ok++;ne+=o.i.qtd/e.un;if(e.plt)np+=o.i.qtd/(e.un*e.plt)}}return ok?ln('Embalagens / paletes',num.format(+ne.toFixed(2))+' emb.'+(np?' · '+num.format(+np.toFixed(2))+' palete(s)':''),'sub','Itens com embalagem cadastrada'):''})()+ln('Unidades (compradas + bonificadas)',num.format(C.qtd)+(C.uni>C.qtd?' + '+num.format(C.uni-C.qtd):''))+ln('Custo efetivo total',C.efet,'tot','Custo final de todas as unidades, com impostos, créditos, frete, bonificações e verbas')+ln('Custo efetivo médio por unidade',C.uni?C.efet/C.uni:NaN);
 const pz=pdPrazos(PED.prazo),b0=(PED.base==='emi'?PED.emi:PED.ent||PED.emi);
 if(pz.length&&b0&&nota>0){const ds=pz.map(d=>{const x=new Date(b0+'T12:00:00');x.setDate(x.getDate()+d);return x.toLocaleDateString('pt-BR')});$('pdVenc').innerHTML='<b>Vencimentos</b> ('+(PED.base==='emi'||!PED.ent?'a partir da emissão':'a partir da entrega')+'): '+ds.map(d=>esc(d)+' · '+R(nota*(1-PED.descFinG/100)/pz.length)).join(' &nbsp;|&nbsp; ')+(PED.descFinG?' <span class="nota">(com desc. financeiro de '+pct(PED.descFinG)+')</span>':'')}else $('pdVenc').textContent='';
 pdGuardar();
}
const pdSet=()=>{pdToForm();pdRender()};
function pdNovo(){PED=pdVazio();PED.numero=pdNumNovo();pdSujo=false;pdSet()}
const pdItem=(o)=>({uid:'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),nome:o.nome||'',erp:o.erp||'',gtin:o.gtin||'',ncm:o.ncm||'',marca:o.marca||'',industria:o.industria||'',grupo:o.grupo||'',simId:o.simId||null,valores:o.valores||{},qtd:o.qtd||1,custo:+(o.custo??(o.valores||{}).custo)||0,desc:0,bonQ:o.bonQ||0,rebate:+(o.valores||{}).rebate||0,descFin:+(o.valores||{}).descFin||0,verbaRS:+(o.valores||{}).verbaFixa||0,verbaTipo:(o.valores||{}).verbaTipo||'rs',verbaBase:+(o.valores||{}).verbaBase||0});
function pdAddItens(arr){if(!PED)pdNovo();for(const o of arr)PED.itens.push(pdItem(o));if(!PED.forn){const f=arr.map(o=>o.industria).find(Boolean);if(f){PED.forn=f;$('pd_forn').value=f}}pdSujo=true;pdRender()}
async function pdLoadList(){await pfReady;try{PEDS=pf.listCol?await pf.listCol('pedidos'):[];pedsLoaded=true}catch(e){PEDS=[]}}
function pdShow(){
 if(!PED){try{const d=JSON.parse(localStorage.getItem(PDK)||'null');if(d&&d.itens)PED=d}catch(e){}}
 const go=()=>{if(!PED)pdNovo();else pdSet();if(ORIG==='SC'&&typeof loadPautas==='function'&&!PA)loadPautas().then(()=>{try{pdRender()}catch(e){}})};
 if(!pedsLoaded)pdLoadList().then(go);else go();
}
$('pdCab').addEventListener('input',()=>{pdFromForm();pdSujo=true;pdRender()});
$('pdCab').addEventListener('change',()=>{pdFromForm();pdRender()});
$('pdBody').addEventListener('change',e=>{const t=e.target.closest('.pdi');if(!t)return;const it=PED.itens[+t.dataset.ix];if(!it)return;let x=parse(t.value);if((t.dataset.k==='qtd'||t.dataset.k==='qtdIn')&&x<=0)x=1;if(t.dataset.k==='qtdIn'){it.qtd=x*embFac((it.valores||{}).emb,it.qtdUn||'un')}else it[t.dataset.k]=Math.max(0,x);if(t.dataset.k==='custo')it.valores={...it.valores,custo:it.custo};if(t.dataset.k==='verbaBase'||t.dataset.k==='verbaRS')it.valores={...it.valores,verbaBase:+it.verbaBase||0,verbaTipo:it.verbaTipo||'rs',verbaFixa:it.verbaRS};pdSujo=true;const f=t.dataset.k+'|'+t.dataset.ix;pdRender();const n=$('pdBody').querySelector(`.pdi[data-k="${t.dataset.k}"][data-ix="${t.dataset.ix}"]`);void f;void n});
$('pdBody').addEventListener('change',e=>{const t=e.target.closest('.pdqu');if(!t)return;const it=PED.itens[+t.dataset.ix];if(!it)return;it.qtdUn=t.value;pdSujo=true;pdRender()});
$('pdBody').addEventListener('change',e=>{const f=e.target.closest('.pdvf');if(f){const it=PED.itens[+f.dataset.ix];if(it){it.verbaForma=f.value;pdSujo=true;pdRender()}return}const t=e.target.closest('.pdvt');if(!t)return;const it=PED.itens[+t.dataset.ix];if(!it)return;it.verbaTipo=t.value;it.valores={...it.valores,verbaTipo:t.value};pdSujo=true;pdRender()});
$('pdBody').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest('.pdi')){e.preventDefault();e.target.dispatchEvent(new Event('change',{bubbles:true}))}});
$('pdBody').addEventListener('click',async e=>{const r=e.target.closest('[data-pdr]');if(r){const it=PED.itens[+r.dataset.pdr];if(it&&await ask('Remover "'+it.nome+'" do pedido?')){PED.itens.splice(+r.dataset.pdr,1);pdSujo=true;pdRender()}return}
 const ed=e.target.closest('[data-pde]');if(ed)pdCalcOpen(+ed.dataset.pde)});
document.querySelector('.pdrec').addEventListener('change',()=>{pdFromForm();document.querySelector('.pdrec').classList.toggle('camp',PED.condT==='camp');pdSujo=true;pdRender()});
document.querySelector('.pdrec').addEventListener('input',()=>{pdFromForm();pdSujo=true;pdGuardar()});
document.querySelector('.pdaj').addEventListener('change',()=>{pdFromForm();pdSujo=true;pdRender()});
document.querySelector('.pdaj').addEventListener('input',()=>{pdFromForm();pdSujo=true;pdRender()});
$('pdNovo').addEventListener('click',async()=>{if(PED&&PED.itens.length&&pdSujo&&!await ask('Começar um novo pedido? As alterações não salvas deste pedido serão perdidas.'))return;pdNovo();$('pd_forn').focus()});
const pdMsg=t=>okTxt('pdMsg',t);
$('pdSalvar').addEventListener('click',async()=>{pdFromForm();if(!PED.numero){$('pd_num').focus();pdMsg('Informe o número do pedido.');return}if(!PED.itens.length){pdMsg('Adicione ao menos um item.');return}
 await pfReady;if(!pf.putCol){pdMsg('Esta versão não salva pedidos.');return}
 if(PEDS.some(p=>p.numero===PED.numero&&p.id!==PED.id)&&!await ask('Já existe um pedido '+PED.numero+'. Salvar mesmo assim com o mesmo número?'))return;
 const C=pdCalc(PED);PED.total=C.prod+C.imp-C.stE;PED.stEntrada=C.stE;PED.efetivo=C.efet;PED.atualizado=Date.now();
 try{await pf.putCol('pedidos',JSON.parse(JSON.stringify(PED)));const k=PEDS.findIndex(p=>p.id===PED.id);if(k>=0)PEDS[k]=JSON.parse(JSON.stringify(PED));else PEDS.push(JSON.parse(JSON.stringify(PED)));pdSujo=false;try{svPedCnt()}catch(_){}
  for(const o of C.its){const i=o.i;await prodUpsert({nome:i.nome,erp:i.erp,gtin:i.gtin,ncm:i.ncm,marca:i.marca,industria:i.industria||PED.forn,grupo:i.grupo,valores:i.valores},{data:PED.emi||today(),origem:'Pedido '+PED.numero,qtd:i.qtd,bonQ:i.bonQ,custo:o.cU,custoRec:o.uR?o.pago/o.uR:o.cU,frete:+o.v.frete||0,rebate:+o.v.rebate||0,descFin:+o.v.descFin||0,verbaFixa:+o.v.verbaFixa||0,liq:o.liq,preco:o.preco})}
  pdMsg('Pedido '+PED.numero+' salvo. Os produtos foram gravados no cadastro.');if(!$('pdLista').hidden)pdListRender()}
 catch(e){pdMsg('Não foi possível salvar o pedido agora.')}});
function pdListRender(){const L=[...PEDS].sort((a,b)=>(b.emi||'').localeCompare(a.emi||'')||(b.numero||'').localeCompare(a.numero||''));
 $('pdLista').innerHTML='<div class="pdbar" style="margin:0 0 8px"><b>Pedidos salvos</b><span class="nota">'+L.length+'</span><span style="flex:1"></span><input id="pdBusca" placeholder="Buscar nº, fornecedor ou produto" style="max-width:280px;min-height:34px"></div>'+(L.length?'<div class="pdtw"><table class="pdt"><thead><tr><th>Nº</th><th>Fornecedor</th><th>Emissão</th><th>Entrega</th><th>Prazo</th><th class="n">Itens</th><th class="n">Total</th><th>Situação</th><th>Verbas</th><th></th></tr></thead><tbody>'+L.map(p=>`<tr data-q="${esc(slug([p.numero,p.forn,...(p.itens||[]).map(i=>i.nome+' '+i.erp)].join(' ')))}"><td><b>${esc(p.numero)}</b></td><td>${esc(p.forn)}</td><td>${esc(fmtDate(p.emi))}</td><td>${esc(fmtDate(p.ent))}</td><td>${esc(p.prazo)}</td><td class="n">${(p.itens||[]).length}</td><td class="n">${R(p.total)}</td><td>${esc(p.sit)}</td><td>${esc(p.vsit)}</td><td class="pdx"><button type="button" class="sm" data-plo="${esc(p.id)}">Abrir</button><button type="button" class="sm" data-pld="${esc(p.id)}">Duplicar</button><button type="button" class="sm" data-plx="${esc(p.id)}" aria-label="Excluir ${esc(p.numero)}">✕</button></td></tr>`).join('')+'</tbody></table></div>':'<div class="empty">Nenhum pedido salvo ainda.</div>')}
$('pdListBtn').addEventListener('click',async()=>{const L=$('pdLista');if(!L.hidden){L.hidden=true;return}if(!pedsLoaded)await pdLoadList();pdListRender();L.hidden=false});
$('pdLista').addEventListener('input',e=>{if(e.target.id!=='pdBusca')return;const q=slug(e.target.value.trim());$('pdLista').querySelectorAll('tbody tr').forEach(tr=>tr.hidden=!!e.target.value.trim()&&!tr.dataset.q.includes(q))});
$('pdLista').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.plo||b.dataset.pld||b.dataset.plx,p=PEDS.find(x=>x.id===id);if(!p)return;
 if(b.dataset.plx){if(!await ask('Excluir o pedido '+p.numero+'? Esta ação não pode ser desfeita.'))return;try{await pf.delCol('pedidos',p.id);PEDS=PEDS.filter(x=>x!==p);if(PED&&PED.id===p.id)pdNovo();pdListRender();pdMsg('Pedido excluído.')}catch(err){pdMsg('Não foi possível excluir.')}return}
 if(pdSujo&&PED&&PED.itens.length&&!await ask('Abrir outro pedido? As alterações não salvas deste pedido serão perdidas.'))return;
 PED=JSON.parse(JSON.stringify(p));if(b.dataset.pld){PED.id='p'+Date.now().toString(36);PED.numero=pdNumNovo();PED.emi=today();PED.ent='';PED.sit='Rascunho';PED.vsit='A receber';pdMsg('Cópia criada com o nº '+PED.numero+'. Ajuste e salve.')}else pdMsg('Pedido '+PED.numero+' aberto.');
 pdSujo=!!b.dataset.pld;$('pdLista').hidden=true;pdSet()});
$('pdPrint').addEventListener('click',()=>{if(!PED)return;pdFromForm();const C=pdCalc(PED),E=EMPA||{},f=v=>num.format(+(+v).toFixed(2)),cel=(b,v)=>v?'<div><b>'+b+'</b>'+esc(v)+'</div>':'';
 const its=C.its.map((o,k)=>{const i=o.i,e=(i.valores||{}).emb;return'<tr><td class="n">'+(k+1)+'</td><td>'+esc(i.nome)+'<small>'+esc([i.erp&&'ERP '+i.erp,i.gtin&&'GTIN '+i.gtin,i.marca].filter(Boolean).join(' · '))+'</small></td><td class="n">'+f(i.qtd)+(e&&e.un?'<small>'+f(i.qtd/e.un)+' '+esc((e.nome||'emb').toLowerCase())+' c/'+f(e.un)+'</small>':'')+'</td><td class="n">'+(i.bonQ?f(i.bonQ):'—')+'</td><td class="n">'+R(i.custo)+'</td><td class="n">'+(i.desc?pct(i.desc):'—')+'</td><td class="n">'+R(o.pago)+'</td><td class="n">'+(isFinite(o.liq)?R(o.liq):'—')+'</td></tr>'}).join('');
 const camp=PED.condT==='camp';
 const rec=[cel('Prazo da verba',fmtDate(PED.pzVerba)),cel('Prazo da bonificação',fmtDate(PED.pzBon)),cel('Prazo do rebate',fmtDate(PED.pzReb)),cel('Situação das verbas',PED.vsit),cel('Condição',camp?'Depende de campanha / meta':'Sem condição: devido por este pedido'),camp?cel('Campanha',PED.campN):'',camp?cel('Período da campanha',[fmtDate(PED.campDe),fmtDate(PED.campAte)].filter(Boolean).join(' a ')):'',camp?cel('Situação da condição',PED.campSit||'A apurar'):''].join('');
 const html='<h1>Pedido de compra '+esc(PED.numero||'')+'</h1><div class="nota">'+esc([E.e_razao||E.e_fant,E.e_cnpj&&'CNPJ '+E.e_cnpj,E.e_cid&&E.e_uf&&E.e_cid+'/'+E.e_uf].filter(Boolean).join(' · '))+'</div>'
  +'<div class="cab">'+[cel('Fornecedor',PED.forn),cel('UF do fornecedor',PED.ufF),cel('Emissão',fmtDate(PED.emi)),cel('Entrega',fmtDate(PED.ent)),cel('Prazo de pagamento',PED.prazo),cel('Situação',PED.sit)].join('')+'</div>'
  +'<h2>Itens</h2><table><thead><tr><th class="n">#</th><th>Produto</th><th class="n">Qtd</th><th class="n">Bonif. un.</th><th class="n">Custo un.</th><th class="n">Desc.</th><th class="n">Total</th><th class="n">Custo efetivo un.</th></tr></thead><tbody>'+its+'</tbody></table>'
  +'<h2>Totais</h2><div class="tots">'+$('pdTot').innerHTML+'</div>'+($('pdVenc').innerHTML?'<p class="nota">'+$('pdVenc').innerHTML+'</p>':'')
  +((C.vCC||C.vDep||C.vBon||C.reb||C.bon||C.vNota||rec.includes('Prazo'))?'<h2>Recebimento de verbas, bonificações e rebates</h2><div class="cab">'+rec+'</div>'+(camp&&PED.campReg?'<p><b>Regras para receber:</b><br>'+esc(PED.campReg).replace(/\n/g,'<br>')+'</p>':''):'')
  +(PED.obs?'<h2>Observações</h2><p>'+esc(PED.obs)+'</p>':'');
 if(!printDoc('Pedido '+(PED.numero||''),html))pdMsg('O navegador bloqueou a nova aba de impressão. Libere pop-ups para esta página e tente de novo.')});
/* escolher simulações / produtos */
{const ov=document.createElement('div');ov.className='ov';ov.id='pkOv';ov.hidden=true;ov.innerHTML='<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="pkTit" style="max-width:760px"><h2 id="pkTit"></h2><input id="pkBusca" placeholder="Buscar por nome, marca, indústria, ERP ou GTIN" style="width:100%;margin-bottom:8px"><p class="nota" id="pkInfo" style="margin:0 0 6px"></p><div id="pkList" class="pklist"></div><div class="acts"><button type="button" id="pkX">Cancelar</button><button type="button" class="pri" id="pkOk">Adicionar selecionados</button></div></div>';document.body.appendChild(ov);
 let modo='sim',src=[];
 const lst=()=>{const q=slug($('pkBusca').value.trim()),has=!!$('pkBusca').value.trim();const L=src.filter(o=>!has||slug(o.q).includes(q));$('pkInfo').textContent=src.length?L.length+' de '+src.length+(PED&&PED.forn?' · fornecedor do pedido: '+PED.forn:''):'';
  $('pkList').innerHTML=L.length?L.map(o=>`<label class="pkr"><input type="checkbox" value="${esc(o.id)}"${o.pre?' checked':''}><span><b>${esc(o.nome)}</b><small>${esc(o.sub)}</small></span><span class="n">${o.val}</span></label>`).join(''):'<div class="empty">'+(src.length?'Nada encontrado.':modo==='sim'?'Nenhuma simulação salva ainda.':'Nenhum produto no cadastro ainda. Ele é criado ao salvar uma simulação ou um pedido.')+'</div>'};
 const abrir=async m=>{modo=m;if(m==='prod'){$('pkList').innerHTML='<div class="empty">Carregando produtos…</div>';ov.hidden=false;await prodBackfill()}const f=PED&&PED.forn?slug(PED.forn):'';
  if(m==='sim')src=[...items].sort((a,b)=>(b.data||'').localeCompare(a.data||'')).map(x=>({id:x.id,nome:x.produto,q:[x.produto,x.marca,x.industria,x.grupo,x.erp,x.gtin].join(' '),sub:[x.industria,x.marca,fmtDate(x.data),x.erp&&'ERP '+x.erp].filter(Boolean).join(' · '),val:'custo '+R(+(x.valores||{}).custo||0),ord:f&&slug(x.industria||'')===f?0:1})).sort((a,b)=>a.ord-b.ord);
  else src=[...PROD].sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR')).map(p=>{const h=(p.hist||[])[0];return{id:p.id,nome:p.nome,q:[p.nome,p.marca,p.industria,p.erp,p.gtin].join(' '),sub:[p.industria,p.marca,p.erp&&'ERP '+p.erp,p.gtin&&'GTIN '+p.gtin,h&&'última: '+h.origem+' '+fmtDate(h.data)].filter(Boolean).join(' · '),val:h?'custo '+R(h.custoRec??h.custo):'',ord:f&&slug(p.industria||'')===f?0:1}}).sort((a,b)=>a.ord-b.ord);
  $('pkTit').textContent=m==='sim'?'Adicionar de simulações salvas':'Adicionar do cadastro de produtos';$('pkBusca').value='';lst();ov.hidden=false;$('pkBusca').focus()};
 $('pdFromSim').addEventListener('click',()=>abrir('sim'));$('pdFromProd').addEventListener('click',()=>abrir('prod'));
 $('pkBusca').addEventListener('input',lst);
 const fechar=()=>ov.hidden=true;$('pkX').addEventListener('click',fechar);ov.addEventListener('click',e=>{if(e.target===ov)fechar()});
 $('pkOk').addEventListener('click',()=>{const ids=[...$('pkList').querySelectorAll('input:checked')].map(i=>i.value);if(!ids.length){fechar();return}
  const arr=ids.map(id=>{if(modo==='sim'){const x=items.find(i=>i.id===id);return x&&{nome:x.produto,erp:x.erp,gtin:x.gtin,ncm:x.ncm,marca:x.marca,industria:x.industria,grupo:x.grupo,simId:x.id,valores:{...x.valores}}}const p=PROD.find(i=>i.id===id);if(!p)return null;const h=(p.hist||[])[0],v={...(p.valores||{})};if(!v.emb&&p.emb)v.emb={...p.emb};if(p.verbaBase>0){v.verbaBase=p.verbaBase;if(p.verbaTipo==='base'){v.verbaTipo='base';v.verbaFixa=p.verbaPct||v.verbaFixa}}if(h){v.custo=h.custo;if(h.rebate!=null)v.rebate=h.rebate;if(h.descFin!=null)v.descFin=h.descFin;if(h.verbaFixa!=null&&h.origem==='Simulação')v.verbaFixa=h.verbaFixa}return{nome:p.nome,erp:p.erp,gtin:p.gtin,ncm:p.ncm,marca:p.marca,industria:p.industria,grupo:p.grupo,valores:v}}).filter(Boolean);
  fechar();pdAddItens(arr);pdMsg(arr.length+(arr.length>1?' itens adicionados.':' item adicionado.'))});
}
/* calculadora por cima do pedido */
/* ---------- apoio de compra ---------- */
{
const AK='simuladorPrecos.apoio';
const AF=[['n','Produto (descrição)'],['cod','Código ERP'],['gt','GTIN / EAN'],['q','Quantidade vendida'],['v','Valor vendido (R$)'],['d','Data da venda'],['est','Estoque atual'],['pend','Pedidos em aberto / a receber'],['c','Custo unitário'],['forn','Fornecedor / indústria / marca'],['un','Unidade']];
const AREG=[['gt',/gtin|\bean\b|cod.*barra|barras/],['est',/estoque|saldo/],['pend',/pendente|em aberto|a receber|transito|ped.*compra|comprad/],['c',/custo/],['d',/^data|^dt\b|\bdata\b|emissao|^dia$|^mes$|competencia|^periodo/],
 ['q',/qtd|qtde|quant|unid.*vend|vendid|^volume|^vol\b|^itens$/],['v',h=>/valor|total|faturamento|receita|vlr|r\$|liquido|bruto/.test(h)&&!/unit|preco|medio/.test(h)],['forn',/fornecedor|fabricante|industria|marca/],['un',/^un\b|^und?\b|^unidade$|^emb/],
 ['cod',/^cod|codigo|^ref\b|referencia|sku|^id\b/],['n',/descri|produto|mercadoria|^nome|^item/]];
const tst=(re,h)=>typeof re==='function'?re(h):re.test(h);
const P0={dt:'',lead:7,cob:30,seg:5,aj:0,orc:0,forn:'',obj:'rep',objTxt:'',tend:false,emb:true,qun:'un'};
let A={p:{...P0},ev:[],op:[],rows:[],arq:'',per:{de:'',ate:''},ov:{},sel:{}},G=null,MAP=null,HI=0,RES=[];
try{const d=JSON.parse(localStorage.getItem(AK)||'null');if(d&&d.p)A={...A,...d,p:{...P0,...d.p}}}catch(e){}
const sv=()=>{try{localStorage.setItem(AK,JSON.stringify(A))}catch(e){try{localStorage.setItem(AK,JSON.stringify({...A,rows:[]}))}catch(_){}}};
const am=t=>{$('apMsg').textContent=t||''};
const toN=x=>{if(typeof x==='number')return isFinite(x)?x:0;let s=String(x??'').trim().replace(/[R$\s%]/g,'');if(!s)return 0;const neg=/^\(.*\)$/.test(s)||/-$/.test(s);s=s.replace(/[()]/g,'').replace(/-$/,'');
 if(s.includes(',')&&s.includes('.')){if(s.lastIndexOf('.')>s.lastIndexOf(','))s=s.replace(/,/g,'');else s=s.replace(/\./g,'').replace(',','.')}else if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^-?\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
 const n=parseFloat(s);return isNaN(n)?0:(neg?-Math.abs(n):n)};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const toD=x=>{if(x instanceof Date&&!isNaN(x))return{d:new Date(x.getTime()+432e5).toISOString().slice(0,10)};
 if(typeof x==='number'&&x>20000&&x<80000){const d=new Date(Date.UTC(1899,11,30)+x*864e5);return{d:d.toISOString().slice(0,10)}}
 const s=String(x??'').trim();let m;
 if(m=s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/)){let y=+m[3];if(y<100)y+=2000;return{d:y+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0')}}
 if(m=s.match(/^(\d{4})-(\d{2})-(\d{2})/))return{d:m[1]+'-'+m[2]+'-'+m[3]};
 if(m=s.match(/^(\d{1,2})[\/.-](\d{4})$/))return{d:m[2]+'-'+m[1].padStart(2,'0')+'-01',mes:true};
 const MS=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];if(m=nz(s).match(/^([a-z]{3})[a-z]*[\/ .-]+(\d{2,4})$/)){const i=MS.indexOf(m[1]);if(i>=0){let y=+m[2];if(y<100)y+=2000;return{d:y+'-'+String(i+1).padStart(2,'0')+'-01',mes:true}}}
 return null};
const addD=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return iso(d)};
const dif=(a,b)=>Math.round((Date.parse(b+'T12:00:00')-Date.parse(a+'T12:00:00'))/864e5);
const fimMes=s=>{const d=new Date(s+'T12:00:00');return iso(new Date(d.getFullYear(),d.getMonth()+1,0,12))};
const mapHdr=row=>{const m={};row.forEach((c,j)=>{const h=nz(c);if(!h||h.length>60)return;for(const[k,re]of AREG){if(m[k]==null&&tst(re,h)){m[k]=j;break}}});return m};
async function gridDe(f){
 if(/\.pdf$/i.test(f.name)||f.type==='application/pdf'){
  const L=await pdfLinhas(f);let hi=-1,hm=null;
  for(let i=0;i<L.length&&i<300;i++){const m=mapHdr(L[i].it.map(x=>x.s));if(m.q!=null&&(m.n!=null||m.cod!=null)){hi=i;hm=m;break}}
  if(hi<0)return null;
  const H=L[hi].it.map(x=>({t:x.s,x0:x.x,x1:x.x+x.w,c:x.x+x.w/2})),key=nz(H.map(h=>h.t).join(' '));
  const col=x=>{const a=x.x,b=x.x+x.w;let best=-1,ov=0;H.forEach((h,j)=>{const o=Math.min(b,h.x1)-Math.max(a,h.x0);if(o>ov){ov=o;best=j}});if(best>=0)return best;const c=(a+b)/2;let j0=0,dm=1e9;H.forEach((h,j)=>{const d=Math.abs(h.c-c);if(d<dm){dm=d;j0=j}});return j0};
  const g=[H.map(h=>h.t)];
  for(let i=hi+1;i<L.length;i++){const l=L[i];if(nz(l.it.map(x=>x.s).join(' '))===key)continue;const r=H.map(()=>'');for(const x of l.it){const j=col(x);r[j]=r[j]?r[j]+' '+x.s:x.s}g.push(r)}
  return{grid:g,hi:0};
 }
 let grid;
 if(/\.(csv|txt)$/i.test(f.name)){
  const buf=await f.arrayBuffer();let t=new TextDecoder('utf-8').decode(buf);if(t.includes('\uFFFD'))t=new TextDecoder('windows-1252').decode(buf);
  const l0=t.split(/\r?\n/).slice(0,8).join('\n'),dl=[';','\t',','].sort((a,b)=>l0.split(b).length-l0.split(a).length)[0];
  grid=t.split(/\r?\n/).map(l=>{const o=[];let c='',q=false;for(let i=0;i<l.length;i++){const ch=l[i];if(q){if(ch==='"'){if(l[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===dl){o.push(c);c=''}else c+=ch}o.push(c);return o});
 }else{
  const X=await loadXL();const wb=X.read(await f.arrayBuffer(),{type:'array',cellDates:true});grid=[];
  let best=null;for(const n of wb.SheetNames){const g=X.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:''});if(!best||g.length>best.length)best=g}grid=best||[];
 }
 for(let i=0;i<Math.min(grid.length,40);i++){const m=mapHdr(grid[i]);if(m.q!=null&&(m.n!=null||m.cod!=null))return{grid,hi:i,m}}
 return{grid,hi:0,m:null};
}
function agg(){
 if(!G||!MAP)return;
 const g=k=>MAP[k]!=null&&MAP[k]!==''?+MAP[k]:null,by=new Map();let dmin='',dmax='',mes=false,nd=0;
 for(let i=HI+1;i<G.length;i++){const r=G[i];if(!r)continue;const v=k=>{const j=g(k);return j==null?'':r[j]};
  const n=String(v('n')??'').trim(),cod=String(v('cod')??'').trim(),gt=String(v('gt')??'').replace(/\D/g,'');
  if(!n&&!cod&&!gt)continue;const nn=nz(n);if(/^(sub)?total|^total geral|^soma/.test(nn)||/^(sub)?total/.test(nz(cod)))continue;
  const q=toN(v('q')),est=g('est')!=null?toN(v('est')):null;if(!q&&!est)continue;
  const k=cod?'c:'+cod:gt?'g:'+gt:'n:'+slug(n);let o=by.get(k);
  if(!o){o={k,n:n||cod,cod,gt,forn:'',un:'',q:0,v:0,est:0,estD:'',pend:0,c:0,dq:{}};by.set(k,o)}
  if(n&&(!o.n||o.n===o.cod))o.n=n;if(gt&&!o.gt)o.gt=gt;
  o.q+=q;o.v+=g('v')!=null?toN(v('v')):0;o.pend+=g('pend')!=null?toN(v('pend')):0;
  const c=g('c')!=null?toN(v('c')):0;if(c>0)o.c=c;const fo=String(v('forn')??'').trim();if(fo)o.forn=fo;const un=String(v('un')??'').trim();if(un)o.un=un;
  const dd=g('d')!=null?toD(v('d')):null;
  if(dd){nd++;if(dd.mes)mes=true;if(!dmin||dd.d<dmin)dmin=dd.d;if(!dmax||dd.d>dmax)dmax=dd.d;o.dq[dd.d]=(o.dq[dd.d]||0)+q}
  if(est!=null&&(!dd||!o.estD||dd.d>=o.estD)){o.est=est;if(dd)o.estD=dd.d}
 }
 A.rows=[...by.values()].map(o=>{if(!Object.keys(o.dq).length)delete o.dq;return o});
 if(nd&&dmin){A.per={de:dmin,ate:mes?fimMes(dmax):dmax}}
 A.ov={};A.sel={};sv();
}
function mapUI(){
 if(!G){$('apMap').hidden=true;return}
 const hdr=(G[HI]||[]).map((h,j)=>String(h||'').trim()||'Coluna '+(j+1));
 $('apMapF').innerHTML=AF.map(([k,t])=>`<div><label for="apm_${k}">${esc(t)}${k==='q'?' *':''}</label><select id="apm_${k}" data-k="${k}"><option value="">—</option>${hdr.map((h,j)=>`<option value="${j}"${MAP[k]!=null&&+MAP[k]===j&&MAP[k]!==''?' selected':''}>${esc(h.slice(0,40))}</option>`).join('')}</select></div>`).join('');
 const R5=G.slice(HI,HI+7);$('apPrev').innerHTML='<table class="pdt"><tbody>'+R5.map((r,i)=>'<tr>'+hdr.map((_,j)=>`<${i?'td':'th'}>${esc(String(r[j] instanceof Date?iso(r[j]):r[j]??'').slice(0,40))}</${i?'td':'th'}>`).join('')+'</tr>').join('')+'</tbody></table>';
 $('apMap').hidden=false;
}
$('apMapF').addEventListener('change',e=>{const s=e.target.closest('select[data-k]');if(!s)return;MAP[s.dataset.k]=s.value===''?null:+s.value;agg();apUI();calc()});
$('apUp').addEventListener('click',()=>$('apFile').click());
$('apFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;am('Lendo '+f.name+'…');
 try{const r=await gridDe(f);if(!r||!r.grid||!r.grid.length){am('Não encontrei uma tabela de vendas neste arquivo. Ele precisa ter ao menos as colunas de produto (ou código) e quantidade vendida.');return}
  G=r.grid;HI=r.hi;MAP=r.m||mapHdr(G[HI]||[]);A.arq=f.name;A.per={de:'',ate:''};
  if(MAP.q==null||(MAP.n==null&&MAP.cod==null)){mapUI();am('Não identifiquei todas as colunas. Indique abaixo qual coluna é o produto e qual é a quantidade vendida.');A.rows=[];sv();apUI();calc();return}
  agg();mapUI();apUI();calc();
  am(A.rows.length+' produtos lidos de '+f.name+'.'+(A.per.de?'':' Informe o período das vendas.'));
 }catch(err){am(err&&err.message?err.message:'Não foi possível ler o arquivo.')}
});
/* calendário e oportunidades */
const TIPOS=['Feriado','Sazonalidade','Oferta / tabloide','Ação do cliente','Evento','Outro'];
const pascoa=y=>{const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return iso(new Date(y,mo-1,da,12))};
const feriados=y=>{const p=pascoa(y);return[[y+'-01-01','Confraternização Universal'],[addD(p,-48),'Carnaval (segunda, ponto facultativo)'],[addD(p,-47),'Carnaval (terça, ponto facultativo)'],[addD(p,-2),'Sexta-feira Santa'],[y+'-04-21','Tiradentes'],[y+'-05-01','Dia do Trabalho'],[addD(p,60),'Corpus Christi (ponto facultativo)'],[y+'-09-07','Independência'],[y+'-10-12','Nossa Senhora Aparecida'],[y+'-11-02','Finados'],[y+'-11-15','Proclamação da República'],[y+'-11-20','Consciência Negra'],[y+'-12-25','Natal']]};
const evRow=(e,i)=>`<tr><td><select data-t="ev" data-i="${i}" data-k="tipo">${TIPOS.map(t=>`<option${t===e.tipo?' selected':''}>${t}</option>`).join('')}</select></td><td><input data-t="ev" data-i="${i}" data-k="desc" value="${esc(e.desc||'')}" placeholder="Ex.: Natal, Black Friday"></td><td><input type="date" data-t="ev" data-i="${i}" data-k="de" value="${esc(e.de||'')}"></td><td><input type="date" data-t="ev" data-i="${i}" data-k="ate" value="${esc(e.ate||'')}"></td><td><input data-t="ev" data-i="${i}" data-k="prod" value="${esc(e.prod||'')}" placeholder="todos"></td><td class="n"><input data-t="ev" data-i="${i}" data-k="imp" inputmode="decimal" value="${e.imp==null||e.imp===''?'':esc(num.format(e.imp))}" placeholder="0"></td><td><button type="button" class="sm" data-x="ev" data-i="${i}" aria-label="Remover evento">×</button></td></tr>`;
const opRow=(o,i)=>`<tr><td><input data-t="op" data-i="${i}" data-k="desc" value="${esc(o.desc||'')}" placeholder="Ex.: Campanha de dezembro da indústria"></td><td><input data-t="op" data-i="${i}" data-k="prod" value="${esc(o.prod||'')}" placeholder="todos"></td><td class="n"><input data-t="op" data-i="${i}" data-k="desc2" inputmode="decimal" value="${o.descP?esc(num.format(o.descP)):''}" placeholder="0"></td><td><input type="date" data-t="op" data-i="${i}" data-k="ate" value="${esc(o.ate||'')}"></td><td class="n"><input data-t="op" data-i="${i}" data-k="dias" inputmode="decimal" value="${o.dias?esc(num.format(o.dias)):''}" placeholder="0"></td><td><button type="button" class="sm" data-x="op" data-i="${i}" aria-label="Remover oportunidade">×</button></td></tr>`;
function listas(){$('apEv').innerHTML=A.ev.length?A.ev.map(evRow).join(''):'<tr><td colspan="7" class="nota">Nenhum evento. Use “+ Feriados nacionais” ou “+ Evento”.</td></tr>';$('apOp').innerHTML=A.op.length?A.op.map(opRow).join(''):'<tr><td colspan="6" class="nota">Nenhuma oportunidade informada.</td></tr>'}
let tmr=null;const later=()=>{clearTimeout(tmr);tmr=setTimeout(()=>{sv();calc()},350)};
const lstUp=e=>{const t=e.target.closest('[data-t]');if(!t)return;const L=t.dataset.t==='ev'?A.ev:A.op,o=L[+t.dataset.i];if(!o)return;const k=t.dataset.k;
 if(k==='imp')o.imp=t.value.trim()===''?null:toN(t.value);else if(k==='desc2')o.descP=Math.max(0,toN(t.value));else if(k==='dias')o.dias=Math.max(0,toN(t.value));else o[k]=t.value;
 if(k==='de'&&t.dataset.t==='ev'&&(!o.ate||o.ate<o.de)){o.ate=o.de;const a=t.closest('tr').querySelector('[data-k=ate]');if(a)a.value=o.de}later()};
['apEv','apOp'].forEach(id=>{$(id).addEventListener('input',lstUp);$(id).addEventListener('change',lstUp);$(id).addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;(b.dataset.x==='ev'?A.ev:A.op).splice(+b.dataset.i,1);listas();sv();calc()})});
$('apEvAdd').addEventListener('click',()=>{A.ev.push({tipo:'Sazonalidade',desc:'',de:'',ate:'',prod:'',imp:null});listas();const r=$('apEv').lastElementChild;r&&r.querySelector('[data-k=desc]').focus()});
$('apOpAdd').addEventListener('click',()=>{A.op.push({desc:'',prod:'',descP:0,ate:'',dias:0});listas();const r=$('apOp').lastElementChild;r&&r.querySelector('[data-k=desc]').focus()});
$('apFer').addEventListener('click',()=>{const t0=A.p.dt||today(),t1=addD(t0,Math.max(60,(+A.p.lead||0)+(+A.p.cob||0)+120));let n=0;
 for(let y=+t0.slice(0,4);y<=+t1.slice(0,4);y++)for(const[d,nm]of feriados(y)){if(d<t0||d>t1||A.ev.some(e=>e.de===d&&e.tipo==='Feriado'))continue;A.ev.push({tipo:'Feriado',desc:nm,de:d,ate:d,prod:'',imp:null});n++}
 A.ev.sort((a,b)=>(a.de||'9').localeCompare(b.de||'9'));listas();sv();calc();am(n?n+' feriado(s) nacional(is) adicionado(s) nos próximos meses. Informe o impacto % de cada um na venda (vazio = sem efeito); acrescente os feriados estaduais e municipais em “+ Evento”.':'Os feriados nacionais desse intervalo já estão na lista.')});
/* parâmetros */
const PK=['dt','lead','cob','seg','aj','orc','forn','obj','objTxt'];
function apUI(){const p=A.p;for(const k of PK){const el=$('ap_'+k);if(el.tagName==='SELECT'||el.type==='date'||k==='forn'||k==='objTxt')el.value=p[k]||(k==='dt'?today():'');else el.value=p[k]?num.format(p[k]):''}
 $('ap_tend').checked=!!p.tend;$('ap_emb').checked=p.emb!==false;$('ap_qun').value=p.qun||'un';$('ap_de').value=A.per.de||'';$('ap_ate').value=A.per.ate||'';$('apArq').textContent=A.arq?A.arq+' · '+A.rows.length+' produtos':'Nenhum arquivo enviado'}
const pRead=()=>{const p=A.p;for(const k of PK){const el=$('ap_'+k);p[k]=(el.tagName==='SELECT'||el.type==='date'||k==='forn'||k==='objTxt')?el.value:toN(el.value)}p.tend=$('ap_tend').checked;p.emb=$('ap_emb').checked;p.qun=$('ap_qun').value;A.per={de:$('ap_de').value,ate:$('ap_ate').value}};
$('v-apo').querySelectorAll('.apgrid').forEach(g=>{g.addEventListener('input',e=>{if(e.target.closest('#apMapF'))return;pRead();later()});g.addEventListener('change',e=>{if(e.target.closest('#apMapF'))return;pRead();sv();calc()})});
/* cálculo */
const prodCusto=p=>{const h=p&&(p.hist||[]).find(x=>+(x.custoRec??x.custo)>0);return h?+(h.custoRec??h.custo):(p&&p.valores&&+p.valores.custo)||0};
function calc(){
 const P=A.p,de=A.per.de,ate=A.per.ate,dias=de&&ate&&ate>=de?dif(de,ate)+1:0,t0=P.dt||today(),H0=Math.max(0,+P.lead||0)+Math.max(0,+P.cob||0),aj=1+(+P.aj||0)/100,fil=slug(P.forn||''),hasF=!!(P.forn||'').trim();
 const mid=dias>=2?addD(de,Math.floor(dias/2)):'',d1=mid?dif(de,mid):0,d2=dias-d1;
 RES=[];
 for(const r of A.rows){
  const pr=prodFind({nome:r.n,erp:r.cod,gtin:r.gt}),e=pr&&pr.emb&&+pr.emb.un>0?pr.emb:null,fq=P.qun==='emb'&&e?+e.un:1;
  const hay=slug([r.n,r.cod,r.gt,r.forn,pr&&pr.marca,pr&&pr.industria,pr&&pr.grupo].filter(Boolean).join(' '));
  if(hasF&&!hay.includes(fil))continue;
  const match=t=>{const ts=String(t||'').split(';').map(x=>x.trim()).filter(Boolean).map(slug);return!ts.length||ts.some(x=>hay.includes(x))};
  const qv=r.q*fq;let md=dias>0?qv/dias:0,tend=null;
  if(r.dq&&mid&&d1>0&&d2>0){let q1=0,q2=0;for(const[d,q]of Object.entries(r.dq))(d<mid?q1+=q:q2+=q);q1*=fq;q2*=fq;if(q1>0)tend=(q2/d2)/(q1/d1)-1;if(P.tend)md=q2/d2}
  const aplic=[];
  const ops=A.op.filter(o=>match(o.prod)&&(!o.ate||o.ate>=t0)),extra=ops.reduce((a,o)=>a+(+o.dias||0),0),descP=ops.reduce((a,o)=>Math.max(a,+o.descP||0),0);
  for(const o of ops)if(+o.dias||+o.descP)aplic.push((o.desc||'Oportunidade')+(+o.dias?' +'+num.format(o.dias)+'d':'')+(+o.descP?' '+pct(o.descP):''));
  const H=H0+extra,evs=A.ev.filter(x=>x.imp!=null&&x.imp!==''&&+x.imp!==0&&x.de&&match(x.prod)),t1=addD(t0,H-1);
  let D=0;
  if(!evs.length)D=md*aj*H;
  else{for(let i=0;i<H;i++){const d=addD(t0,i);let f=aj;for(const x of evs)if(d>=x.de&&d<=(x.ate||x.de))f*=Math.max(0,1+(+x.imp)/100);D+=md*f}
   for(const x of evs)if(H>0&&x.de<=t1&&(x.ate||x.de)>=t0)aplic.push((x.desc||x.tipo)+' '+(+x.imp>0?'+':'')+num.format(+x.imp)+'%')}
  const ov=A.ov[r.k]||{},est=ov.est!=null?ov.est:(+r.est||0)*fq,pend=(+r.pend||0)*fq,SS=md*aj*Math.max(0,+P.seg||0);
  let sug=Math.max(0,Math.ceil(D+SS-est-pend-1e-9));if(P.emb!==false&&e&&sug>0)sug=Math.ceil(sug/e.un-1e-9)*e.un;
  const custo=prodCusto(pr)||+r.c||0;
  RES.push({r,pr,e,qv,md,tend,D,SS,est,pend,sug,q:ov.q!=null?ov.q:sug,man:ov.q!=null,custo,descP,aplic,cob:md>0?est/md:null,sel:A.sel[r.k]!==false,val:+r.v||0});
 }
 // curva ABC
 const base=RES.some(x=>x.val>0)?'val':'q',wv=x=>base==='val'?x.val:x.qv*(x.custo||1);const tot=RES.reduce((a,x)=>a+Math.max(0,wv(x)),0);let ac=0;
 [...RES].sort((a,b)=>wv(b)-wv(a)).forEach(x=>{ac+=Math.max(0,wv(x));x.abc=tot<=0?'C':ac/tot<=.8+1e-9||ac-Math.max(0,wv(x))<=0?'A':ac/tot<=.95+1e-9?'B':'C'});
 // orçamento
 if(+P.orc>0){const L=RES.filter(x=>x.sel&&x.q>0&&x.custo>0),tc=L.reduce((a,x)=>a+x.q*x.custo*(1-x.descP/100),0);
  if(tc>P.orc){let s=L.filter(x=>x.man).reduce((a,x)=>a+x.q*x.custo*(1-x.descP/100),0);
   for(const x of L.filter(x=>!x.man).sort((a,b)=>a.abc.localeCompare(b.abc)||(a.cob??1e9)-(b.cob??1e9))){const cu=x.custo*(1-x.descP/100),pk=P.emb!==false&&x.e?+x.e.un:1;
    if(s+x.q*cu<=P.orc+1e-6){s+=x.q*cu;continue}const q=Math.max(0,Math.floor((P.orc-s)/cu/pk)*pk);x.cut=x.q-q;x.q=q;s+=q*cu}}}
 render();
 const hz=$('apHz');if(!A.rows.length)hz.textContent='';else hz.innerHTML=(dias?'Vendas de '+esc(fmtDate(de))+' a '+esc(fmtDate(ate))+' ('+dias+' dias)':'<b class="cut">Informe o período das vendas (passo 1) para calcular a média diária.</b>')+' · Horizonte: pedido em '+esc(fmtDate(t0))+', '+num.format(Math.max(0,+P.lead||0))+' dias de entrega + '+num.format(Math.max(0,+P.cob||0))+' de cobertura'+(+P.seg?' + '+num.format(P.seg)+' de segurança':'')+(+P.aj?' · ajuste geral '+(P.aj>0?'+':'')+num.format(P.aj)+'%':'')+'. Sugestão = demanda prevista + segurança − estoque − pedidos em aberto.';
}
function render(){
 const q=slug($('apBusca').value.trim()),hasQ=!!$('apBusca').value.trim(),so=$('apSo').checked;
 const L=RES.filter(x=>(!so||x.q>0||x.man)&&(!hasQ||slug([x.r.n,x.r.cod,x.r.gt,x.r.forn].join(' ')).includes(q))).sort((a,b)=>a.abc.localeCompare(b.abc)||b.q*b.custo-a.q*a.custo||a.r.n.localeCompare(b.r.n,'pt-BR'));
 const f2=v=>num.format(+v.toFixed(2)),un=x=>x.e?'<small>'+esc((x.e.nome||'emb').slice(0,12))+' c/'+num.format(x.e.un)+(x.q>0?' = '+f2(x.q/x.e.un):'')+'</small>':'';
 $('apBody').innerHTML=L.length?L.map(x=>`<tr class="${x.sel?'':'z'}"><td><input type="checkbox" data-sel="${esc(x.r.k)}"${x.sel?' checked':''} aria-label="Incluir no pedido"></td><td><b>${esc(x.r.n)}</b><small>${esc([x.r.cod&&'Cód. '+x.r.cod,x.r.gt&&'GTIN '+x.r.gt,x.r.forn||(x.pr&&x.pr.industria),!x.pr&&'fora do cadastro'].filter(Boolean).join(' · '))}</small></td><td class="abc">${x.abc}</td><td class="n">${f2(x.qv)}${x.tend!=null?`<small class="${x.tend>=0?'dn':'up'}" title="Ritmo da 2ª metade do período comparado à 1ª">${x.tend>=0?'▲':'▼'} ${pct(Math.abs(x.tend*100))}</small>`:''}</td><td class="n">${f2(x.md)}</td><td class="n"><input class="pdi" data-est="${esc(x.r.k)}" inputmode="decimal" value="${f2(x.est)}">${x.pend?'<small>+ '+f2(x.pend)+' a receber</small>':''}</td><td class="n">${x.cob==null?'—':num.format(Math.round(x.cob))+' d'}</td><td class="n">${f2(x.D)}${x.SS?'<small>+ '+f2(x.SS)+' seg.</small>':''}</td><td class="n"><input class="pdi" data-q="${esc(x.r.k)}" inputmode="decimal" value="${f2(x.q)}" title="${x.man?'Quantidade digitada (sugestão calculada: '+f2(x.sug)+')':'Sugestão calculada'}"${x.man?' style="font-weight:700"':''}>${un(x)}${x.man?'<small><button type="button" class="lnk" data-rst="'+esc(x.r.k)+'">usar sugestão ('+f2(x.sug)+')</button></small>':''}${x.cut?'<small class="cut">−'+f2(x.cut)+' pelo orçamento</small>':''}</td><td class="n">${x.custo?R(x.custo):'<small class="cut">sem custo</small>'}${x.descP?'<small>− '+pct(x.descP)+'</small>':''}</td><td class="n">${x.custo?R(x.q*x.custo*(1-x.descP/100)):'—'}</td><td class="aj">${esc(x.aplic.join(' · '))}</td></tr>`).join(''):`<tr><td colspan="12"><div class="empty">${A.rows.length?(RES.length?'Nenhum produto com sugestão de compra.'+(so?' Desmarque “só com sugestão” para ver todos.':''):'Nenhum produto para o filtro de fornecedor.'):'Envie um arquivo de vendas para gerar a sugestão.'}</div></td></tr>`;
 const S=RES.filter(x=>x.sel&&x.q>0),tv=S.reduce((a,x)=>a+x.q*x.custo*(1-x.descP/100),0),sc=S.filter(x=>!x.custo).length;
 $('apFoot').innerHTML=RES.length?`<tr><td></td><td colspan="7">${S.length} produto(s) selecionado(s) para compra${sc?' · <span class="cut">'+sc+' sem custo (informe no pedido)</span>':''}${+A.p.orc?' · orçamento '+R(A.p.orc):''}</td><td class="n">${num.format(+S.reduce((a,x)=>a+x.q,0).toFixed(2))}</td><td></td><td class="n">${R(tv)}</td><td></td></tr>`:'';
 $('apRes').textContent=RES.length?RES.length+' produtos analisados':'';
 $('apAll').checked=RES.length>0&&RES.every(x=>x.sel);
}
$('apBusca').addEventListener('input',render);$('apSo').addEventListener('change',render);
$('apAll').addEventListener('change',e=>{for(const x of RES)A.sel[x.r.k]=e.target.checked;sv();calc()});
$('apBody').addEventListener('change',e=>{const t=e.target;
 if(t.dataset.sel!=null){A.sel[t.dataset.sel]=t.checked;sv();calc();return}
 if(t.dataset.est!=null){const o=A.ov[t.dataset.est]||(A.ov[t.dataset.est]={});o.est=Math.max(0,toN(t.value));sv();calc();return}
 if(t.dataset.q!=null){const o=A.ov[t.dataset.q]||(A.ov[t.dataset.q]={});o.q=Math.max(0,toN(t.value));sv();calc();return}});
$('apBody').addEventListener('click',e=>{const b=e.target.closest('[data-rst]');if(!b)return;const o=A.ov[b.dataset.rst];if(o)delete o.q;sv();calc()});
$('apBody').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest('.pdi')){e.preventDefault();e.target.dispatchEvent(new Event('change',{bubbles:true}))}});
$('apCsv').addEventListener('click',async()=>{const S=RES.filter(x=>x.sel&&x.q>0);if(!S.length){am('Nada selecionado para copiar.');return}
 const f=v=>String(+(+v).toFixed(2)).replace('.',','),l=[['Produto','Código','GTIN','Curva','Vendido','Média/dia','Estoque','Demanda prevista','Sugestão','Custo un.','Desconto %','Total'].join(';')].concat(S.map(x=>[x.r.n.replace(/;/g,','),x.r.cod,x.r.gt,x.abc,f(x.qv),f(x.md),f(x.est),f(x.D),f(x.q),f(x.custo),f(x.descP),f(x.q*x.custo*(1-x.descP/100))].join(';')));
 try{await navigator.clipboard.writeText(l.join('\n'));am('Tabela copiada ('+S.length+' produtos). Cole no Excel ou no e-mail.')}catch(err){am('Não foi possível copiar automaticamente neste navegador.')}});
const OBJ={rep:'Reposição normal',alta:'Formar estoque para alta de vendas',preco:'Aproveitar oportunidade de preço / condição',reduz:'Reduzir estoque e capital empatado',mix:'Lançamento ou ampliação de mix',outro:''};
$('apPed').addEventListener('click',async()=>{
 const S=RES.filter(x=>x.sel&&x.q>0);if(!S.length){am('Nenhum produto selecionado com quantidade a comprar.');return}
 if(!pedsLoaded)await pdLoadList();
 if(!PED){try{const d=JSON.parse(localStorage.getItem(PDK)||'null');if(d&&d.itens)PED=d}catch(e){}}
 let novo=!PED||!PED.itens.length;
 if(!novo)novo=await ask('O pedido '+(PED.numero||'')+' está aberto com '+PED.itens.length+' item(ns). Criar um pedido novo com a sugestão (salve o atual antes, se precisar) ou acrescentar os itens a ele?',{ok:'Criar pedido novo',cancel:'Acrescentar ao pedido aberto'});
 if(novo)pdNovo();
 const n0=PED.itens.length;
 const arr=S.map(x=>{const p=x.pr,v=p?{...(p.valores||{})}:{};if(p){if(!v.emb&&p.emb)v.emb={...p.emb};if(p.verbaBase>0){v.verbaBase=p.verbaBase;if(p.verbaTipo==='base'){v.verbaTipo='base';v.verbaFixa=p.verbaPct||v.verbaFixa}}const h=(p.hist||[])[0];if(h){if(h.rebate!=null)v.rebate=h.rebate;if(h.descFin!=null)v.descFin=h.descFin}}
  v.custo=x.custo;return{nome:p?p.nome:x.r.n,erp:(p&&p.erp)||x.r.cod,gtin:(p&&p.gtin)||x.r.gt,ncm:p&&p.ncm,marca:p&&p.marca,industria:(p&&p.industria)||x.r.forn,grupo:p&&p.grupo,valores:v,qtd:x.q,custo:x.custo}});
 pdAddItens(arr);
 S.forEach((x,i)=>{const it=PED.itens[n0+i];if(!it)return;if(x.descP)it.desc=x.descP;if(x.e&&x.q%x.e.un===0)it.qtdUn='emb'});
 if(!PED.forn&&(A.p.forn||'').trim())PED.forn=A.p.forn.trim();
 const ob=[OBJ[A.p.obj]&&'Objetivo: '+OBJ[A.p.obj],(A.p.objTxt||'').trim()].filter(Boolean).join(' — ');if(ob&&!(PED.obs||'').includes(ob))PED.obs=[PED.obs,ob].filter(Boolean).join(' | ');
 pdSujo=true;pdSet();setView('ped');pdMsg(S.length+' item(ns) do apoio de compra '+(novo?'no novo pedido.':'acrescentado(s) ao pedido.')+' Confira custos, verbas e condições antes de salvar.');
});
window.apShow=async()=>{apUI();listas();try{await prodLoad}catch(e){}calc()};
}
let pdSnap=null,pdEdIx=null;
{const bn=document.createElement('div');bn.id='pdBan';bn.hidden=true;bn.setAttribute('role','region');bn.setAttribute('aria-label','Item do pedido');bn.innerHTML='<span class="pbt"><b id="pbTit">Novo item</b><small id="pbSub"></small></span><div class="pbs"><input id="pbBusca" type="search" placeholder="Buscar produto já usado (pedidos e simulações)" autocomplete="off" aria-label="Buscar produto já usado"><div id="pbRes" class="pbres" hidden></div></div><label>Qtd <input id="pb_qtd" inputmode="decimal" value="1"><select id="pb_un" aria-label="Unidade da quantidade" hidden></select></label><label>Bonif. un. <input id="pb_bon" inputmode="decimal" placeholder="0"></label><button type="button" class="pri" id="pbOk">Adicionar ao pedido</button><button type="button" id="pbX">Cancelar</button>';document.body.appendChild(bn)}
function pdCalcOpen(ix){
 pdFromForm();pdSnap={v:getVals(),p:$('produto').value,i:$('industria').value,m:$('marca').value,g:$('grupo').value,n:$('ncm').value,gt:$('gtin').value,e:$('erp').value,d:$('data').value,c:current};
 pdEdIx=ix;setView('calc');document.body.classList.add('ped-add');$('pdBan').hidden=false;
 if(ix==null){$('nova').click();if(!$('f_margem').value)$('f_margem').value=num.format(defaults.margem||10);render();$('industria').value=PED.forn||'';$('pb_qtd').value='1';$('pb_bon').value='';$('pbTit').textContent='Novo item';$('pbOk').textContent='Adicionar ao pedido'}
 else{const it=PED.itens[ix];setVals({...defaults,...it.valores,custo:it.custo,rebate:it.rebate,descFin:it.descFin,verbaFixa:it.verbaRS,verbaTipo:it.verbaTipo||'rs',verbaBase:it.verbaBase||0});$('produto').value=it.nome;$('industria').value=it.industria||PED.forn||'';$('marca').value=it.marca;$('grupo').value=it.grupo;$('ncm').value=it.ncm;$('gtin').value=it.gtin;$('erp').value=it.erp;window.__codResumo&&window.__codResumo();current=null;setEdit();render();{const u=(it.valores&&it.valores.emb&&it.valores.emb.un)?(it.qtdUn||'un'):'un';window.__pbUnUI();$('pb_un').value=u;$('pb_qtd').value=num.format(it.qtd/embFac(EMB,u))}$('pb_bon').value=it.bonQ?num.format(it.bonQ):'';$('pbTit').textContent='Editando item';$('pbOk').textContent='Atualizar item'}
 $('pbBusca').value='';$('pbRes').hidden=true;$('pbSub').textContent='Pedido '+(PED.numero||'')+(PED.forn?' · '+PED.forn:'');phBtnUp();scrollTo(0,0);setTimeout(()=>$('produto').focus(),50);
}
function pdCalcClose(){document.body.classList.remove('ped-add');$('pdBan').hidden=true;const s=pdSnap;pdSnap=null;
 if(s){setVals(s.v);$('produto').value=s.p;$('industria').value=s.i;$('marca').value=s.m;$('grupo').value=s.g;$('ncm').value=s.n;$('gtin').value=s.gt;$('erp').value=s.e;$('data').value=s.d;window.__codResumo&&window.__codResumo();current=s.c;setEdit();render();msg('')}
 setView('ped')}

/* busca de produto já usado no "Novo item" do pedido */
{const inp=$('pbBusca'),box=$('pbRes');let L=[];
 const fonte=()=>{const out=[],seen=new Set();
  for(const p of PROD){const h=(p.hist||[])[0];const k='p:'+p.id;seen.add(prodSlug(p.nome));out.push({k,t:'Produto',nome:p.nome,sub:[p.industria,p.marca,p.erp&&'ERP '+p.erp,p.gtin&&'GTIN '+p.gtin,h&&('último: '+h.origem+' '+fmtDate(h.data)+' · custo '+R(h.custoRec??h.custo))].filter(Boolean).join(' · '),q:[p.nome,p.marca,p.industria,p.erp,p.gtin].join(' '),d:(h&&h.data)||'',p})}
  for(const x of items){out.push({k:'s:'+x.id,t:'Simulação',nome:x.produto,sub:[x.industria,x.marca,fmtDate(x.data),'custo '+R(+(x.valores||{}).custo||0),x.erp&&'ERP '+x.erp].filter(Boolean).join(' · '),q:[x.produto,x.marca,x.industria,x.erp,x.gtin].join(' '),d:x.data||'',x})}
  return out};
 const show=()=>{const t=inp.value.trim();if(t.length<2){box.hidden=true;return}const q=slug(t),f=PED&&PED.forn?slug(PED.forn):'';
  L=fonte().filter(o=>slug(o.q).includes(q)).sort((a,b)=>((f&&slug((a.p||a.x).industria||'')===f)?0:1)-((f&&slug((b.p||b.x).industria||'')===f)?0:1)||(b.d||'').localeCompare(a.d||'')).slice(0,30);
  box.innerHTML=L.length?L.map((o,i)=>`<button type="button" data-pbi="${i}"><b>${esc(o.nome)}</b> <span class="tg">${o.t}</span><small>${esc(o.sub)}</small></button>`).join(''):'<div class="empty">Nada encontrado. Preencha o produto na calculadora.</div>';box.hidden=false};
 inp.addEventListener('input',show);inp.addEventListener('focus',()=>{show();prodBackfill().then(()=>{if(document.activeElement===inp)show()})});
 document.addEventListener('click',e=>{if(!e.target.closest('.pbs'))box.hidden=true});
 inp.addEventListener('keydown',e=>{if(e.key==='Escape'){box.hidden=true;inp.blur()}if(e.key==='Enter'){e.preventDefault();const b=box.querySelector('[data-pbi]');b&&b.click()}});
 box.addEventListener('click',e=>{const b=e.target.closest('[data-pbi]');if(!b)return;const o=L[+b.dataset.pbi];if(!o)return;
  let v,meta;if(o.x){v={...defaults,...(o.x.valores||{})};meta={nome:o.x.produto,industria:o.x.industria,marca:o.x.marca,grupo:o.x.grupo,ncm:o.x.ncm,gtin:o.x.gtin,erp:o.x.erp}}
  else{const p=o.p,h=(p.hist||[])[0];v={...defaults,...(p.valores||{})};if(h){v.custo=h.custoRec??h.custo;if(h.frete!=null)v.frete=h.frete;v.rebate=h.rebate||0;v.descFin=h.descFin||0;v.verbaFixa=h.verbaFixa||0}if(p.verbaBase>0){v.verbaBase=p.verbaBase;if(p.verbaTipo==='base'){v.verbaTipo='base';v.verbaFixa=p.verbaPct||v.verbaFixa}}if(!v.emb&&p.emb)v.emb={...p.emb};meta={nome:p.nome,industria:p.industria,marca:p.marca,grupo:p.grupo,ncm:p.ncm,gtin:p.gtin,erp:p.erp}}
  window.__stSug=null;setVals(v);$('produto').value=meta.nome||'';$('industria').value=meta.industria||(PED&&PED.forn)||'';$('marca').value=meta.marca||'';$('grupo').value=meta.grupo||'';$('ncm').value=meta.ncm||'';$('gtin').value=meta.gtin||'';$('erp').value=meta.erp||'';window.__codResumo&&window.__codResumo();
  current=null;setEdit();modo();render();phBtnUp();inp.value='';box.hidden=true;flash(o.t==='Produto'?'Produto carregado com os custos e verbas da última compra/simulação. Confira e ajuste.':'Simulação carregada. Confira e ajuste.');$('pb_qtd').focus();$('pb_qtd').select()});
}

window.__pbUnUI=()=>{const sel=$('pb_un');if(!sel)return;const e=EMB;if(!(e&&e.un)){sel.hidden=true;sel.innerHTML='';return}const cur=sel.value||'un';sel.innerHTML=`<option value="un">UN</option><option value="emb">${esc(e.nome)} c/${num.format(e.un)}</option>${e.plt?`<option value="plt">Palete (${num.format(e.plt)})</option>`:''}`;sel.value=[...sel.options].some(o=>o.value===cur)?cur:'un';sel.hidden=false};
$('pbX').addEventListener('click',pdCalcClose);
$('pdAdd').addEventListener('click',()=>{if(!PED)pdNovo();pdCalcOpen(null)});
$('pbOk').addEventListener('click',()=>{const nome=$('produto').value.trim();if(!nome){$('produto').focus();flash('Informe o nome do produto.');return}
 const pbU=$('pb_un').hidden?'un':$('pb_un').value,v=getVals(),q=(Math.max(parse($('pb_qtd').value),0)||1)*embFac(EMB,pbU),bq=Math.max(parse($('pb_bon').value),0);
 const o={nome,erp:$('erp').value.trim(),gtin:$('gtin').value.trim(),ncm:$('ncm').value.trim(),marca:$('marca').value.trim(),industria:$('industria').value.trim(),grupo:$('grupo').value.trim(),valores:v};
 if(pdEdIx==null){pdAddItens([{...o,qtd:q,bonQ:bq}]);PED.itens[PED.itens.length-1].qtdUn=pbU}else{const it=PED.itens[pdEdIx];Object.assign(it,o,{qtdUn:pbU,qtd:q,bonQ:bq,custo:+v.custo||0,rebate:+v.rebate||0,descFin:+v.descFin||0,verbaRS:+v.verbaFixa||0,verbaTipo:v.verbaTipo||'rs',verbaBase:+v.verbaBase||0});pdSujo=true}
 const r=calc(v);prodUpsert(o,{data:$('data').value||today(),origem:'Simulação',custo:+v.custo||0,frete:+v.frete||0,rebate:+v.rebate||0,descFin:+v.descFin||0,verbaFixa:+v.verbaFixa||0,verbaTipo:v.verbaTipo||'rs',verbaBase:+v.verbaBase||0,liq:r.liq,preco:r.ok?r.preco:null});
 pdCalcClose();pdRender();pdMsg(pdEdIx==null?'Item adicionado ao pedido.':'Item atualizado.')});

/* Arquivos salvos: aba de pedidos de compra */
let svTab='sim';
const svSet=t=>{svTab=t;document.querySelectorAll('.svtabs button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.svt===t)));$('svSim').hidden=t!=='sim';$('svPed').hidden=t!=='ped';$('count').hidden=t!=='sim';if(t==='ped')svPedRender()};
document.querySelector('.svtabs').addEventListener('click',e=>{const b=e.target.closest('[data-svt]');if(b)svSet(b.dataset.svt)});
const svPedCnt=()=>{const c=$('svCntP');if(c)c.textContent=PEDS.length?'('+PEDS.length+')':''};
async function svPedRender(){if(!pedsLoaded){$('svPed').innerHTML='<div class="empty">Carregando pedidos…</div>';await pdLoadList()}svPedCnt();
 const box=$('svPed'),q0=box.querySelector('#svQ'),st=(q0&&{q:q0.value,s:box.querySelector('#svS').value,v:box.querySelector('#svV').value})||{q:'',s:'',v:''};
 const fs=[...new Set(PEDS.map(p=>p.forn).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 const qq=slug(st.q.trim()),L=PEDS.filter(p=>(!st.q.trim()||slug([p.numero,p.forn,p.obs,...(p.itens||[]).map(i=>[i.nome,i.erp,i.gtin].join(' '))].join(' ')).includes(qq))&&(!st.s||p.sit===st.s)&&(!st.v||p.vsit===st.v)).sort((a,b)=>(b.emi||'').localeCompare(a.emi||'')||(b.numero||'').localeCompare(a.numero||''));
 const tot=L.reduce((a,p)=>a+(+p.total||0),0);
 box.innerHTML=`<div class="svpf"><div><label for="svQ">Buscar</label><input id="svQ" placeholder="Nº, fornecedor ou produto" value="${esc(st.q)}"></div><div><label for="svS">Situação</label><select id="svS"><option value="">Todas</option>${['Rascunho','Enviado','Confirmado','Recebido','Cancelado'].map(x=>`<option${x===st.s?' selected':''}>${x}</option>`).join('')}</select></div><div><label for="svV">Verbas</label><select id="svV"><option value="">Todas</option>${['A receber','Recebidas em parte','Recebidas','Sem verba'].map(x=>`<option${x===st.v?' selected':''}>${x}</option>`).join('')}</select></div><button type="button" class="sm pri" id="svNovoPed">+ Novo pedido</button></div>
 <p class="nota" style="margin:0 0 8px">${L.length} de ${PEDS.length} pedido(s) · total ${R(tot)}${fs.length?' · '+fs.length+' fornecedor(es)':''}</p>`+
 (L.length?L.map(p=>{const n=(p.itens||[]).length,vb=(p.itens||[]).length?'':'' ;return `<div class="svpc"><div><b>${esc(p.numero)}</b> · ${esc(p.forn||'sem fornecedor')}<small>Emissão ${esc(fmtDate(p.emi))}${p.ent?' · entrega '+esc(fmtDate(p.ent)):''}${p.prazo?' · prazo '+esc(p.prazo):''} · ${n} item(ns) · <b>${R(p.total)}</b>${p.efetivo?' · custo efetivo '+R(p.efetivo):''}</small><span class="tg">${esc(p.sit||'Rascunho')}</span><span class="tg">Verbas: ${esc(p.vsit||'—')}</span></div><div class="ac"><button type="button" class="sm pri" data-svo="${esc(p.id)}">Abrir</button><button type="button" class="sm" data-svd="${esc(p.id)}">Duplicar</button><button type="button" class="sm" data-svx="${esc(p.id)}" aria-label="Excluir ${esc(p.numero)}">Excluir</button></div></div>`}).join(''):`<div class="empty">${PEDS.length?'Nenhum pedido com esses filtros.':'Nenhum pedido salvo ainda. Monte um em “Pedido de compra”.'}</div>`)}
$('svPed').addEventListener('input',e=>{if(e.target.id==='svQ'){const pos=e.target.selectionStart;svPedRender().then(()=>{const q=$('svQ');q.focus();q.setSelectionRange(pos,pos)})}});
$('svPed').addEventListener('change',e=>{if(e.target.id==='svS'||e.target.id==='svV')svPedRender()});
$('svPed').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='svNovoPed'){setView('ped');pdNovo();return}
 const id=b.dataset.svo||b.dataset.svd||b.dataset.svx,p=PEDS.find(x=>x.id===id);if(!p)return;
 if(b.dataset.svx){if(!await ask('Excluir o pedido '+p.numero+'? Esta ação não pode ser desfeita.'))return;try{await pf.delCol('pedidos',p.id);PEDS=PEDS.filter(x=>x!==p);if(PED&&PED.id===p.id){PED=null;try{localStorage.removeItem(PDK)}catch(_){}}svPedRender()}catch(err){avisa('Não foi possível excluir.')}return}
 if(pdSujo&&PED&&PED.itens&&PED.itens.length&&PED.id!==p.id&&!await ask('Abrir outro pedido? As alterações não salvas do pedido atual serão perdidas.'))return;
 PED=JSON.parse(JSON.stringify(p));if(b.dataset.svd){PED.id='p'+Date.now().toString(36);PED.numero=pdNumNovo();PED.emi=today();PED.ent='';PED.sit='Rascunho';PED.vsit='A receber';pdSujo=true}else pdSujo=false;
 setView('ped');pdSet();pdMsg(b.dataset.svd?'Cópia criada com o nº '+PED.numero+'. Ajuste e salve.':'Pedido '+PED.numero+' aberto.')});
window.__svSet=svSet;
pdLoadList().then(svPedCnt);

/* embalagem e paletização */
{const ov=document.createElement('div');ov.className='ov';ov.id='embOv';ov.hidden=true;
 ov.innerHTML='<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="embTit" style="max-width:480px"><h2 id="embTit">Embalagem e paletização</h2><p class="nota" style="margin:0 0 12px">Quantas unidades da simulação vêm em cada embalagem e quantas embalagens formam um palete. Fica salvo no cadastro do produto e permite digitar o pedido por unidade, embalagem ou palete.</p><div class="embg"><div><label for="emb_nome">Embalagem</label><select id="emb_nome"><option>Caixa</option><option>Fardo</option><option>Pacote</option><option>Display</option><option>Engradado</option></select></div><div><label for="emb_un">Unidades por embalagem</label><input id="emb_un" inputmode="decimal" placeholder="Ex.: 12"></div><div><label for="emb_cam">Embalagens por camada (lastro)</label><input id="emb_cam" inputmode="decimal" placeholder="Ex.: 10"></div><div><label for="emb_ncam">Camadas por palete (altura)</label><input id="emb_ncam" inputmode="decimal" placeholder="Ex.: 6"></div><div class="w"><label for="emb_plt">Embalagens por palete</label><input id="emb_plt" inputmode="decimal" placeholder="lastro × altura"></div><p class="nota w" id="embRes" style="margin:0"></p></div><div class="acts"><button type="button" id="embDel">Remover</button><span style="flex:1"></span><button type="button" id="embX">Cancelar</button><button type="button" class="pri" id="embOk">Salvar</button></div></div>';
 document.body.appendChild(ov);let autoPlt=true;
 const upd=()=>{const c=parse($('emb_cam').value),n=parse($('emb_ncam').value);if(autoPlt&&c&&n)$('emb_plt').value=num.format(c*n);const u=parse($('emb_un').value),pl=parse($('emb_plt').value);$('embRes').textContent=u?('1 palete = '+(pl?num.format(pl)+' '+$('emb_nome').value.toLowerCase()+'s = '+num.format(pl*u)+' unidades':'—')):''};
 ['emb_cam','emb_ncam','emb_un','emb_nome'].forEach(id=>$(id).addEventListener('input',upd));$('emb_plt').addEventListener('input',()=>{autoPlt=false;upd()});
 const abrir=()=>{const e=EMB||{};$('emb_nome').value=e.nome||'Caixa';$('emb_un').value=e.un?num.format(e.un):'';$('emb_cam').value=e.cam?num.format(e.cam):'';$('emb_ncam').value=e.ncam?num.format(e.ncam):'';$('emb_plt').value=e.plt?num.format(e.plt):'';autoPlt=!e.plt||(e.cam&&e.ncam&&e.plt===e.cam*e.ncam);$('embDel').hidden=!EMB;upd();ov.hidden=false;$('emb_un').focus()};
 window.__embOpen=abrir;
 document.addEventListener('click',e=>{if(e.target.id==='embEd')abrir()});
 const fechar=()=>ov.hidden=true;$('embX').addEventListener('click',fechar);ov.addEventListener('click',e=>{if(e.target===ov)fechar()});
 $('embOk').addEventListener('click',()=>{const un=parse($('emb_un').value);if(!(un>0)){$('emb_un').focus();return}EMB={nome:$('emb_nome').value,un,cam:parse($('emb_cam').value)||0,ncam:parse($('emb_ncam').value)||0,plt:parse($('emb_plt').value)||0};fechar();render();window.__pbUnUI&&window.__pbUnUI()});
 $('embDel').addEventListener('click',()=>{EMB=null;fechar();render();window.__pbUnUI&&window.__pbUnUI()});
}

let v0='calc';try{v0=localStorage.getItem(VK)||'calc'}catch(e){}
setView(['cad','emp','calc','arq','ped','apo'].includes(v0)?v0:'calc');
/* --- ponte com o React (acrescentada por scripts/importar.mjs) --- */
{const IDC=['produto','industria','marca','grupo','ncm','gtin','erp','data'].filter(k=>$(k));
 window.simulador={pronto:empsReady,
  ler:()=>({valores:getVals(),ident:Object.fromEntries(IDC.map(k=>[k,$(k).value])),atual:current}),
  aplicar:r=>{
   setVals({...defaults,...r.valores});IDC.forEach(k=>{if(r.ident&&r.ident[k]!=null)$(k).value=r.ident[k]});
   window.__codResumo&&window.__codResumo();
   current=items.some(i=>i.id===r.atual)?r.atual:null;dirty=true;$('sample').hidden=true;render();renderList();setEdit()},
  salvas:()=>items.length}}
}

}
