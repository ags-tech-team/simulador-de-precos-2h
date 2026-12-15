// Regras de cálculo. Portadas do app original sem mudar nenhuma fórmula.
export const EXCAT=[['','Escolha o regime',null],['z-cesta','Alíquota zero – Cesta Básica Nacional (Anexo I, art. 125)',100],['z-hort','Alíquota zero – Hortícolas, frutas e ovos (Anexo XV, art. 148)',100],['z-med','Alíquota zero – Medicamentos do art. 146 (raras, oncologia, diabetes…)',100],['z-dmed','Alíquota zero – Dispositivos médicos (Anexo XII, art. 144)',100],['z-aces','Alíquota zero – Acessibilidade PcD (Anexo XIII, art. 145)',100],['z-menst','Alíquota zero – Saúde menstrual (art. 147)',100],['r60-alim','Redução 60% – Alimentos (Anexo VII, art. 135: bebidas lácteas, sucos naturais…)',60],['r60-hig','Redução 60% – Higiene pessoal e limpeza (Anexo VIII, art. 136)',60],['r60-agro','Redução 60% – Produtos agropecuários in natura (art. 137)',60],['r60-ins','Redução 60% – Insumos agropecuários (Anexo IX, art. 138)',60],['r60-med','Redução 60% – Demais medicamentos (art. 133)',60],['r60-dmed','Redução 60% – Dispositivos médicos (Anexo IV, art. 131)',60],['r60-aces','Redução 60% – Acessibilidade PcD (Anexo V, art. 132)',60],['outro','Outra redução (informar %)',null]];
export const ISCAT=[['','Categoria (MP 1.399/2026)',null,0],['ref','Refrigerantes e águas c/ açúcar – 2,6%',2.6,0],['cer','Cervejas de malte – 4,2%',4.2,0],['vin','Vinhos, sidras e fermentados – 8%',8,0],['ver','Vermutes – 12%',12,0],['ice','Ice, Porto/Madeira/Xerez, ferm. >14% – 16%',16,0],['cac','Cachaça e aguardentes de cana – 20%',20,0],['des','Uísque, vodca, gim, rum e destilados – 24%',24,0],['cig','Cigarros e cigarrilhas – 66,7% + R$ 3,50/vintena',66.7,3.5],['fum','Charutos, fumo, cig. eletrônicos – 37,5%',37.5,0]];
export const S=[
 {t:'Custo do produto',h:'Valores por unidade.',f:[
  ['custo','Custo líquido (valor da nota)','R$',50],['frete','Frete de compra (transporte)','R$',2.5],['outrosCusto','Outros custos (seguro, embalagem)','R$',0.5]]},
 {t:'Impostos na compra',h:'IPI e ICMS sobre o custo líquido; PIS e COFINS sobre o custo líquido sem ICMS; CBS e IBS sem ICMS, PIS e COFINS (com o IS, quando houver); IS sem ICMS, PIS e COFINS, sempre somando ao custo. O ICMS-ST recolhido na fonte sai dessas bases. Para cada imposto, escolha se ele soma ao custo, é crédito (abate) ou já está incluso no valor da nota.',f:[
  ['ipiC','IPI','%',5,'soma'],['st','ICMS-ST a pagar','R$',0,'soma'],['icmsC','ICMS','%',12,'credito'],['pisC','PIS','%',1.65,'credito'],['cofinsC','COFINS','%',7.6,'credito'],['cbsC','CBS','%',0.9,'credito'],['ibsC','IBS','%',0.1,'credito'],['isC','IS – Imposto Seletivo','%',0],['isFix','IS fixo por unidade','R$',0]]},
 {t:'Verbas da indústria',h:'Reduzem o custo: percentuais sobre o custo líquido ou valor fixo por unidade.',f:[
  ['rebate','Rebate / bonificação','%',3],['descFin','Desconto financeiro','%',2],['verbaFixa','Verba fixa por unidade','R$',0]]},
 {t:'Impostos sobre a venda',h:'ICMS e outros sobre o preço de venda; PIS e COFINS sobre o preço sem ICMS; CBS e IBS sobre o preço sem ICMS, PIS e COFINS. A base do ICMS pode incluir ou não o CBS e o IBS (opção abaixo do ICMS).',f:[
  ['icms','ICMS (venda dentro do estado)','%',18],['pis','PIS','%',1.65],['cofins','COFINS','%',7.6],['cbs','CBS','%',0.9],['ibs','IBS','%',0.1],['outrosImp','Outros (IRPJ/CSLL, DAS)','%',3]]},
 {t:'Custos de venda',h:'Percentuais sobre o preço de venda.',f:[
  ['comissao','Comissão','%',5],['freteVenda','Frete de entrega','%',3],['cartao','Taxa de cartão / antecipação','%',2],['inadimp','Inadimplência','%',1],['mkt','Marketing / verba de PDV','%',1],['adm','Despesas administrativas','%',4]]},
 {t:'Margem',h:'A margem líquida é calculada sobre o preço. Informe o preço praticado para ver a margem real.',f:[
  ['margem','Margem líquida desejada','%',10],['pp','Preço praticado (opcional)','R$','']]}
];
export const F=S.flatMap(s=>s.f);
export const brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
export const num=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:4});
export const pct=v=>new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2}).format(v)+'%';
export const R=v=>isFinite(v)?brl.format(v):'—';
export const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
export const fmtDate=s=>s?s.split('-').reverse().join('/'):'';
// "1.500" é mil e quinhentos no formato brasileiro (no app antigo virava 1,5).
export const parse=v=>{v=String(v??'').trim();if(!v)return 0;if(v.includes(',')||/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(v))v=v.replace(/\./g,'').replace(',','.');const n=parseFloat(v);return isFinite(n)?n:0};
export const slug=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'x';
export const norm=t=>String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
export const keyOf=(p,i,d)=>slug(p)+'__'+slug(i)+'__'+d;
export const TR=F.filter(f=>f[4]);
export const UF12=['RS','PR','SP','MG','RJ'],UF7=['AC','AL','AM','AP','BA','CE','DF','ES','GO','MA','MT','MS','PA','PB','PE','PI','RN','RO','RR','SE','TO'];
export const TAB={AC:19,AL:20.5,AM:20,AP:18,BA:20.5,CE:20,DF:20,ES:17,GO:19,MA:23,MG:18,MS:17,MT:17,PA:19,PB:20,PE:20.5,PI:22.5,PR:19.5,RJ:22,RN:20,RO:19.5,RR:20,RS:17,SC:17,SE:19,SP:18,TO:20};
export const aliqUF=(v,uf)=>uf==='SC'||!uf?(+v.icms||0):v.origem==='imp'?4:UF12.includes(uf)?12:7;
export const defaults={...Object.fromEntries(F.map(f=>[f[0],f[3]])),...Object.fromEntries(TR.map(f=>['t_'+f[0],f[4]]))};

export function icmsCompra(v){const c=+v.custo||0,a=(+v.icmsC||0)/100,pC=v.pc==='nao'?0:((+v.pisC||0)+(+v.cofinsC||0))/100,k=((+v.cbsC||0)+(+v.ibsC||0))/100*(1-pC)*(v.exOn==='sim'?Math.max(0,1-(+v.exRed||0)/100):1),use=(v.temST!=='sim'||v.stForma==='compra')&&v.icmsCBase==='sem';return use?c*a*(1-k)/(1-a*k):c*a}
export function calc(v,aliq,uf){
 const pcOn=v.pc!=='nao',isOn=v.isOn==='sim';
 const exF=v.exOn==='sim'?Math.max(0,1-(+v.exRed||0)/100):1;
 const n=k=>(!pcOn&&['pis','cofins','pisC','cofinsC'].includes(k))||(!isOn&&['isC','isFix'].includes(k))?0:['cbs','ibs','cbsC','ibsC'].includes(k)?(+v[k]||0)*exF:+v[k]||0,c=n('custo'),comST=v.temST==='sim',cpf=v.cli==='cpf';
 if(uf==null)uf=v.uf;
 const fora=!comST&&!!uf&&uf!=='SC';
 if(aliq==null)aliq=comST?0:aliqUF(v,uf);
 const di=uf===v.uf?n('aliqDest'):(TAB[uf]||0);
 const dif=cpf&&fora&&v.difOn!=='nao'?Math.max(0,v.difBase==='dupla'?(1-aliq/100)*di/(100-di)*100-aliq:di-aliq):0;
 const cr=cpf?(fora?12:17):0,freteCred=n('freteVenda')*cr/100;
 const stFonte=comST&&v.stForma==='fonte',icmsV=icmsCompra(v),base=c-icmsV-(stFonte?n('st'):0);
 const pisV=base*n('pisC')/100,cofV=base*n('cofinsC')/100;
 const isV=n('isC')/100*Math.max(0,c-icmsV-pisV-cofV)+n('isFix'),baseCI=base-pisV-cofV+isV;
 const tx=[['IPI',c*n('ipiC')/100,'ipiC'],['IS',isV,'is'],['ICMS-ST',comST?n('st'):0,'st'],['ICMS',icmsV,'icmsC'],['PIS',pisV,'pisC'],['COFINS',cofV,'cofinsC'],['CBS',baseCI*n('cbsC')/100,'cbsC'],['IBS',baseCI*n('ibsC')/100,'ibsC']]
  .map(([l,x,k])=>({l,x,t:k==='is'?'soma':comST&&k==='icmsC'?'incluso':(v['t_'+k]||defaults['t_'+k])})).filter(o=>o.x);
 const soma=tx.filter(o=>o.t==='soma').reduce((a,o)=>a+o.x,0),cred=tx.filter(o=>o.t==='credito').reduce((a,o)=>a+o.x,0);
 const bruto=c+soma+n('frete')+n('outrosCusto');
 const verb=c*(n('rebate')+n('descFin'))/100+n('verbaFixa');
 const liq=bruto-cred-verb;
 const imp=['icms','pis','cofins','cbs','ibs','outrosImp'],ven=['comissao','freteVenda','cartao','inadimp','mkt','adm'];
 const pV=(n('pis')+n('cofins'))/100,cI=(n('cbs')+n('ibs'))/100*(1-pV),aI=aliq/100,aliqEf=v.icmsBase==='sem'?aI*(1-cI)/(1-aI*cI)*100:aliq;
 const fIcms=1-aliqEf/100;
 const ef=k=>k==='icms'?aliqEf:['pis','cofins'].includes(k)?n(k)*fIcms:['cbs','ibs'].includes(k)?n(k)*fIcms*(1-pV):n(k);
 const pImp=imp.reduce((a,k)=>a+ef(k),0)+dif,pVen=ven.reduce((a,k)=>a+n(k),0)-freteCred,pM=n('margem');
 const tot=pImp+pVen+pM;
 const ok=tot<100&&liq>0;
 const preco=ok?liq/(1-tot/100):NaN;
 const eq=pImp+pVen<100?liq/(1-(pImp+pVen)/100):NaN;
 return {isV,aliq,comST,cpf,fora,uf,di,dif,cr,freteCred,c,tx,soma,bruto,cred,verb,liq,imp,ven,ef,pImp,pVen,pM,tot,ok,preco,eq,lucro:preco*pM/100,n};
}
export const lab=k=>F.find(f=>f[0]===k)[1];

// Com um preço praticado digitado, o resultado passa a mostrar esse preço, com o lucro e a margem reais dele.
export function resumo(v,r){
 const pp=+v.pp||0,digitado=r.ok&&pp>0;
 if(!digitado)return {digitado,P:r.preco,lucro:r.lucro,margem:r.pM};
 const lucro=pp-r.liq-pp*(r.pImp+r.pVen)/100;
 return {digitado,P:pp,lucro,margem:lucro/pp*100};
}
