/* ---------- Ponto de partida (diagnóstico: Aula 0) ---------- */
const DGP=[
 ["m","Em que momento da liderança você está?",[["pre","Ainda não lidero e quero me preparar"],["novo","Virei líder há pouco tempo (menos de 1 ano)"],["exp","Já lidero há mais tempo e quero melhorar"],["lid","Lidero outros líderes"]]],
 ["e","Quantas pessoas você lidera hoje?",[["0","Nenhuma"],["5","De 1 a 5"],["15","De 6 a 15"],["16","Mais de 15"]]],
 ["t","Quanto tempo por dia você pode dedicar ao curso?",[["10","Cerca de 10 minutos"],["25","Cerca de 25 minutos"],["45","45 minutos ou mais"]]]];
const DGS={
 conhecer:"Sei dizer quais são meus pontos fortes e fracos e como eu reajo sob pressão.",
 autogestao:"Consigo controlar minhas emoções e organizar meu tempo, mesmo em dias de crise.",
 falarbem:"Falo em reuniões ou em público com clareza e segurança.",
 comunicar:"Escuto até o fim antes de responder e consigo discordar sem atacar a pessoa.",
 serlider:"Ajusto meu jeito de liderar à experiência de cada pessoa.",
 delegarfb:"Delego tarefas com clareza e dou feedback, inclusive o difícil, na hora certa.",
 motivar:"Sei o que motiva cada pessoa da equipe e reconheço o bom trabalho.",
 confianca:"A equipe me conta erros e problemas sem medo, e eu resolvo conflitos de frente.",
 metas:"Defino metas claras e acompanho os resultados com indicadores.",
 resolver:"Conduzo reuniões objetivas e tomo decisões buscando a causa real dos problemas.",
 influenciar:"Consigo convencer e negociar sem impor, chegando a acordos bons para os dois lados.",
 conduzir:"Sei contar uma história que engaja e conduzir a equipe por uma mudança.",
 visao:"Penso no médio prazo e sei que meu exemplo forma a cultura da equipe.",
 legado:"Estou preparando pessoas para crescer e, um dia, ocupar o meu lugar."};
const DGE=["Nunca","Raramente","Às vezes","Quase sempre","Sempre"];
const DGM={
 pre:"Siga a ordem das fases: F1 e F2 são a base e dá para praticar mesmo sem equipe — em reuniões, com colegas e em casa. Nos exercícios que pedem uma equipe, pense em como faria e anote no Diário.",
 novo:"O primeiro ano costuma pesar mais em delegar e dar feedback (F3). Siga a ordem, mas reserve tempo extra para essa fase e aplique cada exercício com a equipe na mesma semana.",
 exp:"Você pode acelerar o que já domina: nas aulas marcadas como ponto forte, faça o teste direto e, se passar, siga em frente. Gaste o tempo nas aulas de foco.",
 lid:"Faça sua trilha e use as fases F6 e F7 — principalmente a aula Formar líderes — para desenvolver os líderes da sua equipe. Vale aplicar este mesmo diagnóstico com eles."};
const DGT={"10":"Com 10 minutos por dia, conte com cerca de uma aula por semana: a trilha completa leva uns 4 meses.","25":"Com 25 minutos por dia, dá para fazer uma ou duas aulas por semana: a trilha completa leva uns 3 meses.","45":"Com 45 minutos ou mais por dia, dá para fazer duas a três aulas por semana: a trilha completa leva umas 6 semanas."};
let DG=load("gl1-diag",{}),dg=null;
const dgSc=(r,id)=>((r.self[id]||1)-1)/4*.5+(r.know[id]?.5:0);
const dgCat=(r,id)=>{const s=dgSc(r,id);return s>=.75?"forte":s<.45?"foco":"dev"};
const dgLast=()=>DG.fim||DG.ini;
function openDiag(mode){
 if(mode==="ver"){if(!dgLast())return openDiag("ini");dg={mode:"ver"};M.style.display="flex";return drawDiag()}
 dg={mode,step:mode==="fim"&&DG.ini?"s":"intro",i:0,perfil:mode==="fim"&&DG.ini?{...DG.ini.perfil}:{},self:{},know:{},
  qs:SB.map(s=>{const q=QZ[s.id][Math.floor(Math.random()*QZ[s.id].length)];return{id:s.id,p:q[0],o:[...shuf(q[1].map((t,k)=>({t,c:k===0}))),{t:"Não sei",c:false,ns:true}]}})};
 M.style.display="flex";drawDiag();
}
function dgHead(t,i,n){return`<div class="mono" style="font-size:11px;color:var(--mute);text-align:center">AULA 0 · PONTO DE PARTIDA · ${t}${n?` · ${i+1} DE ${n}`:""}</div>${n?`<div class="prog" style="margin:10px 0 0"><i style="width:${(i/n*100).toFixed(1)}%"></i></div>`:""}`}
function drawDiag(){
 DL.classList.add("wide");
 if(dg.mode==="ver"){DL.innerHTML=dgResult(dgLast(),DG.fim?DG.ini:null);return}
 const fim=dg.mode==="fim";
 if(dg.step==="intro"){
  DL.innerHTML=`${dgHead(fim?"DIAGNÓSTICO FINAL":"ANTES DA PRIMEIRA ÓRBITA")}
  <h3 style="font:600 24px 'Space Grotesk';margin:14px 0 8px">${fim?"Quanto você evoluiu?":"De onde você está partindo?"}</h3>
  <p style="color:#c3c8d8;margin:0 0 10px">Esta é a primeira aula do curso. Em cerca de 10 minutos você responde três etapas, e a galáxia monta o seu mapa: onde você já é forte, onde focar e em que ritmo seguir.</p>
  <ol style="color:#c3c8d8;padding-left:20px;margin:0 0 10px;font-size:15px"><li><b style="color:var(--ink)">Perfil</b> — 3 perguntas sobre seu momento e seu tempo.</li><li><b style="color:var(--ink)">Autoavaliação</b> — 14 frases: com que frequência isso acontece com você?</li><li><b style="color:var(--ink)">Conhecimento</b> — 14 questões rápidas, uma de cada aula.</li></ol>
  <p style="color:var(--mute);font-size:13.5px;margin:0">Não é prova e ninguém reprova. Responda pensando no que você faz hoje, não no que gostaria de fazer. Se não souber uma questão, marque “Não sei” — chutar atrapalha o diagnóstico. No fim do curso, você refaz para ver a evolução.</p>
  <div class="acts"><button class="btn" data-dg="go">Começar</button><button class="btn gh" data-r="close">Depois</button></div>`;return}
 if(dg.step==="p"){
  const[k,p,ops]=DGP[dg.i];
  DL.innerHTML=`${dgHead("1 · PERFIL",dg.i,DGP.length)}<h3 class="dgq">${esc(p)}</h3>${ops.map(([v,t])=>`<button class="qo${dg.perfil[k]===v?" ok":""}" data-dga="${v}">${esc(t)}</button>`).join("")}
  <div class="acts">${dg.i?`<button class="btn gh" data-dg="back">Voltar</button>`:""}<button class="btn gh" data-r="close">Sair</button></div>`;return}
 if(dg.step==="s"){
  const s=SB[dg.i];
  DL.innerHTML=`${dgHead("2 · AUTOAVALIAÇÃO",dg.i,SB.length)}<div class="tag" style="margin-top:16px;color:var(--amber)">${s.lv} · ${esc(s.n.toUpperCase())}</div><h3 class="dgq" style="margin-top:6px">${esc(DGS[s.id])}</h3>
  <div class="dgscale">${DGE.map((t,k)=>`<button class="${dg.self[s.id]===k+1?"on":""}" data-dga="${k+1}"><b>${k+1}</b>${t}</button>`).join("")}</div>
  <div class="acts">${dg.i||!fim?`<button class="btn gh" data-dg="back">Voltar</button>`:""}<button class="btn gh" data-r="close">Sair</button></div>`;return}
 if(dg.step==="k"){
  const q=dg.qs[dg.i];
  DL.innerHTML=`${dgHead("3 · CONHECIMENTO",dg.i,dg.qs.length)}<div class="tag" style="margin-top:16px">${SBI[q.id].lv} · ${esc(SBI[q.id].n.toUpperCase())}</div><h3 class="dgq" style="margin-top:6px">${esc(q.p)}</h3>
  ${q.o.map((o,k)=>`<button class="qo${o.ns?" ns":""}" data-dga="${k}">${esc(o.t)}</button>`).join("")}
  <p style="color:var(--mute);font-size:13px;margin:10px 0 0">O gabarito aparece no fim, junto com o seu mapa.</p>
  <div class="acts"><button class="btn gh" data-dg="back">Voltar</button><button class="btn gh" data-r="close">Sair</button></div>`;return}
}
function dgBars(r,b){
 return LV.map(l=>{const ss=SB.filter(s=>s.lv===l.id),v=ss.reduce((a,s)=>a+dgSc(r,s.id),0)/ss.length,bv=b?ss.reduce((a,s)=>a+dgSc(b,s.id),0)/ss.length:null,c=v>=.75?"var(--done)":v<.45?"var(--amber)":"#8fa2ff";
  return`<div class="dgrow"><span><em>${l.id}</em>${esc(l.n)}</span><div class="dgbar">${b?`<i class="was" style="width:${bv*100}%"></i>`:""}<i style="width:${v*100}%;background:${c}"></i></div><b>${Math.round(v*100)}%${b?`<small>${v-bv>=0?"+":""}${Math.round((v-bv)*100)}</small>`:""}</b></div>`}).join("");
}
function dgResult(r,b){
 const ids=SB.map(s=>s.id),foco=ids.filter(id=>dgCat(r,id)==="foco").sort((a,c)=>dgSc(r,a)-dgSc(r,c)),forte=ids.filter(id=>dgCat(r,id)==="forte"),cego=ids.filter(id=>r.self[id]>=4&&!r.know[id]);
 const kn=ids.filter(id=>r.know[id]).length,pill=id=>`<button class="pill" data-open="s:${id}"><i></i>${esc(SBI[id].n)}</button>`;
 const tot=Math.round(ids.reduce((a,id)=>a+dgSc(r,id),0)/ids.length*100),btot=b?Math.round(ids.reduce((a,id)=>a+dgSc(b,id),0)/ids.length*100):0;
 return`${dgHead(b?"DIAGNÓSTICO FINAL":"SEU MAPA")}
 <h3 style="font:600 24px 'Space Grotesk';margin:14px 0 4px">${b?"Sua evolução":"Seu ponto de partida"}</h3>
 <p style="color:var(--mute);font-size:13.5px;margin:0 0 14px">${new Date(r.ts).toLocaleDateString("pt-BR")} · índice geral <b style="color:var(--ink)">${tot}%</b>${b?` (antes: ${btot}%)`:""} · conhecimento ${kn}/${ids.length} · metade do índice vem da autoavaliação e metade do teste</p>
 ${dgBars(r,b)}
 ${b?`<p class="note" style="margin-top:6px">A faixa clara mostra onde você estava no diagnóstico inicial.</p>`:""}
 ${!b&&r.perfil.m?`<div class="box op"><div class="t">COMO SEGUIR</div><p style="margin:6px 0 0;font-size:14.5px">${esc(DGM[r.perfil.m])} ${esc(DGT[r.perfil.t]||"")}</p></div>`:""}
 ${foco.length?`<h4>${b?"AINDA PEDEM ATENÇÃO":"SEU FOCO"} (${foco.length})</h4><p class="dgp">Aulas com índice mais baixo. Assista a todos os vídeos e faça os exercícios com calma.</p>${foco.map(pill).join("")}`:""}
 ${forte.length?`<h4>${b?"PONTOS FORTES":"PODE ACELERAR"} (${forte.length})</h4><p class="dgp">${b?"Aulas em que você está bem na autoavaliação e no teste.":"Você já vai bem aqui: faça o teste da aula direto e, se passar, siga em frente."}</p>${forte.map(pill).join("")}`:""}
 ${cego.length?`<h4>PONTOS CEGOS (${cego.length})</h4><p class="dgp">Você se deu nota 4 ou 5, mas errou a questão. Vale conferir se o que você faz bate com o que a aula ensina.</p>${cego.map(pill).join("")}`:""}
 <h4>GABARITO DO TESTE</h4><div class="dggab">${ids.map(id=>`<span class="${r.know[id]?"ok":"no"}">${r.know[id]?"✓":"✕"} ${esc(SBI[id].n)}</span>`).join("")}</div>
 <div class="acts">${b?"":`<button class="btn" data-open="s:${foco[0]&&r.perfil.m==="exp"?foco[0]:"conhecer"}">${foco[0]&&r.perfil.m==="exp"?"Ir para o primeiro foco":"Começar a Aula 1"}</button>`}<button class="btn gh" data-r="close">Fechar</button></div>`;
}
function dgFinish(){
 const r={ts:Date.now(),perfil:dg.perfil,self:dg.self,know:dg.know};
 if(dg.mode==="fim")DG.fim=r;else{DG.ini=r;delete DG.fim}
 save("gl1-diag",DG);dg={mode:"ver"};drawDiag();renderSide();if(cur==="trilha")renderTrail();if(sel)select(sel.k,sel.id);
}
DL.addEventListener("click",e=>{
 if(!dg||dg.mode==="ver"||M.style.display!=="flex")return;
 const g=e.target.closest("[data-dg]");
 if(g){const v=g.dataset.dg;
  if(v==="go"){dg.step=dg.mode==="fim"&&DG.ini?"s":"p";dg.i=0}
  if(v==="back"){if(dg.i>0)dg.i--;else if(dg.step==="k"){dg.step="s";dg.i=SB.length-1}else if(dg.step==="s"&&dg.mode!=="fim"){dg.step="p";dg.i=DGP.length-1}}
  return drawDiag()}
 const a=e.target.closest("[data-dga]");if(!a)return;const v=a.dataset.dga;
 if(dg.step==="p"){dg.perfil[DGP[dg.i][0]]=v;if(++dg.i>=DGP.length){dg.step="s";dg.i=0}}
 else if(dg.step==="s"){dg.self[SB[dg.i].id]=+v;if(++dg.i>=SB.length){dg.step="k";dg.i=0}}
 else if(dg.step==="k"){const q=dg.qs[dg.i];dg.know[q.id]=q.o[+v].c?1:0;if(++dg.i>=dg.qs.length)return dgFinish()}
 drawDiag();
});
DL.addEventListener("click",e=>{if(dg&&e.target.closest("[data-open]")){M.style.display="none";renderSide()}});

