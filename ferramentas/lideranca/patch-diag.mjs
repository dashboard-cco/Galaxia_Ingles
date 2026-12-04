// Adiciona a "Aula 0 · Ponto de partida" (diagnóstico) à Galáxia da Liderança.
import fs from "node:fs";
const F = "E:/Claude/Galaxias/Galaxia_DesenvolvimentoPessoal/index.html";
const dir = new URL(".", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1");
let h = fs.readFileSync(F, "utf8");
if (h.includes("Ponto de partida (diagnóstico")) throw new Error("já aplicado");
const diag = fs.readFileSync(dir + "diag.js", "utf8");
const must = (from, to) => {
  if (!h.includes(from)) throw new Error("Trecho não encontrado: " + from.slice(0, 90));
  h = h.replace(from, () => to);
};

// CSS
must(`.note{font-size:12px;color:var(--mute);margin-top:22px}`, `.note{font-size:12px;color:var(--mute);margin-top:22px}
#modal .dlg.wide{width:min(640px,100%);max-height:calc(100vh - 32px);overflow:auto}
.dlg h4{font:500 11px "JetBrains Mono";color:var(--mute);margin:18px 0 4px}
.dgq{font:600 19px 'Space Grotesk';margin:14px 0 12px;line-height:1.35}
.dgp{color:#c3c8d8;font-size:13.5px;margin:0 0 4px}
.dgscale{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.dgscale button{background:#141826;border:1px solid var(--line);border-radius:10px;padding:10px 4px;color:#c3c8d8;font-size:12.5px;line-height:1.25;min-height:64px}
.dgscale button b{display:block;font:600 20px 'Space Grotesk';color:var(--ink)}
.dgscale button:hover,.dgscale button.on{border-color:var(--amber);color:var(--amber)}
.qo.ns{color:var(--mute);border-style:dashed}
.dgrow{display:grid;grid-template-columns:minmax(0,200px) minmax(0,1fr) 64px;gap:10px;align-items:center;margin:7px 0;font-size:13.5px}
.dgrow em{font:500 11px "JetBrains Mono";color:var(--amber);font-style:normal;margin-right:6px}
.dgbar{position:relative;height:10px;background:#1a1e2b;border-radius:5px;overflow:hidden}
.dgbar i{position:absolute;left:0;top:0;bottom:0;border-radius:5px}.dgbar i.was{background:#ffffff22}
.dgrow b{font:500 12.5px "JetBrains Mono";text-align:right}.dgrow b small{display:block;color:var(--done);font-size:10.5px}
.dggab{display:flex;flex-wrap:wrap;gap:6px}.dggab span{font-size:12.5px;border:1px solid var(--line);border-radius:6px;padding:3px 8px}
.dggab .ok{color:var(--done)}.dggab .no{color:var(--rose)}
.tg-foco{color:var(--amber)}.tg-forte{color:var(--done)}
@media(max-width:560px){.dgrow{grid-template-columns:minmax(0,1fr) 56px}.dgrow .dgbar{grid-column:1/-1;grid-row:2}.dgscale{grid-template-columns:repeat(5,minmax(0,1fr))}.dgscale button{font-size:10.5px;padding:8px 2px}}`);

// Módulo
must(`/* ---------- Busca ---------- */`, diag + `/* ---------- Busca ---------- */`);

// Diálogos antigos não usam a largura extra
must(`function drawCard(){`, `function drawCard(){DL.classList.remove("wide");dg=null;`);
must(`function drawQuiz(){`, `function drawQuiz(){DL.classList.remove("wide");dg=null;`);

// Cliques globais
must(`const g=e.target.closest("[data-go]");if(g){location.hash=g.dataset.go;return}`,
 `const g=e.target.closest("[data-go]");if(g){location.hash=g.dataset.go;return}
 const dgo=e.target.closest("[data-dgo]");if(dgo){e.preventDefault();openDiag(dgo.dataset.dgo);return}`);

// Hoje: Aula 0 em primeiro lugar até ser feita; diagnóstico final ao concluir tudo
must(` let h="";
 if(next&&nv)`, ` let h="";
 const nd=SB.filter(s=>stOf(s.id)==="done").length;
 if(!DG.ini)h+=\`<button class="card am" data-dgo="ini"><div class="k">COMECE AQUI · AULA 0</div><b>Ponto de partida</b><span>Diagnóstico de 10 minutos: perfil, autoavaliação e teste rápido</span></button>\`;
 else if(nd===SB.length&&!DG.fim)h+=\`<button class="card am" data-dgo="fim"><div class="k">FIM DA TRILHA · DIAGNÓSTICO FINAL</div><b>Quanto você evoluiu?</b><span>Refaça o diagnóstico e compare com o ponto de partida</span></button>\`;
 if(next&&nv)`);

// Painel da aula: recado do diagnóstico
must(` <div class="seg" data-sub="\${s.id}">`, ` \${dgLast()?{forte:\`<div class="box" style="border-color:#0f3229"><div class="t" style="color:var(--done)">PONTO FORTE NO DIAGNÓSTICO</div><p style="margin:4px 0 0;font-size:14px">Você já vai bem aqui. Se quiser acelerar, faça o teste da aula direto e, se passar, siga em frente.</p></div>\`,foco:\`<div class="box" style="border-color:#3a2c10"><div class="t" style="color:var(--amber)">FOCO DO SEU DIAGNÓSTICO</div><p style="margin:4px 0 0;font-size:14px">Esta é uma das suas prioridades: assista a todos os vídeos e faça os exercícios com calma.</p></div>\`}[dgCat(dgLast(),s.id)]||"":""}
 <div class="seg" data-sub="\${s.id}">`);

// Núcleo: atalho para o diagnóstico
must(`<button class="btn" data-play="EoYYDYec8WQ">▶ Primeira aula</button>`,
 `<button class="btn" data-dgo="\${DG.ini?"ver":"ini"}">\${DG.ini?"Meu diagnóstico":"Aula 0 · Ponto de partida"}</button><button class="btn gh" data-play="EoYYDYec8WQ">▶ Primeira aula</button>`);

// Trilha: card da Aula 0 e etiquetas foco/ponto forte
must(`function renderTrail(){
 $("#tlist").innerHTML=LV.map(`, `function renderTrail(){
 const r0=dgLast(),nd=SB.filter(s=>stOf(s.id)==="done").length;
 const c0=\`<div class="lvcard" style="border-color:#3a2c10"><div class="lvhead"><span class="tag" style="color:var(--amber)">AULA 0 · ANTES DE COMEÇAR</span><h3>Ponto de partida</h3><span style="color:var(--mute);font-size:13px;margin-left:auto">\${DG.fim?"inicial e final feitos":DG.ini?"feito em "+new Date(DG.ini.ts).toLocaleDateString("pt-BR"):"a fazer"}</span></div><p style="color:var(--mute);margin:4px 0 10px;font-size:14px">Diagnóstico de 10 minutos — perfil, autoavaliação e teste rápido — que mostra onde focar e o que dá para acelerar. No fim da trilha, refaça para medir a evolução.</p><div style="display:flex;gap:8px;flex-wrap:wrap">\${DG.ini?\`<button class="btn" data-dgo="ver">\${DG.fim?"Ver minha evolução":"Ver meu mapa"}</button><button class="btn gh" data-dgo="fim">Diagnóstico final\${nd<SB.length?" (\${nd}/\${SB.length} aulas)":""}</button><button class="btn gh" data-dgo="ini">Refazer do zero</button>\`:\`<button class="btn" data-dgo="ini">Fazer o diagnóstico</button>\`}</div></div>\`;
 const tg=id=>{if(!r0)return"";const c=dgCat(r0,id);return c==="foco"?' · <span class="tg-foco">foco</span>':c==="forte"?' · <span class="tg-forte">ponto forte</span>':""};
 $("#tlist").innerHTML=c0+LV.map(`);
must(`teste \${QS[s.id].b}/\${QZ[s.id].length}\`:""}</span>`, `teste \${QS[s.id].b}/\${QZ[s.id].length}\`:""}\${tg(s.id)}</span>`);
must(`<p class="sub">As sete fases do método. Marque cada aula como a fazer, cursando ou concluída — os planetas mudam de cor.</p>`,
 `<p class="sub">Comece pela Aula 0 e siga as sete fases. Marque cada aula como a fazer, cursando ou concluída — os planetas mudam de cor.</p>`);

// Método
must(`<tr><td>Semanas 1–2</td><td>Autoconhecimento`, `<tr><td>Antes de começar</td><td>Aula 0: diagnóstico de 10 minutos (perfil, autoavaliação e teste). Repita no fim para ver a evolução.</td><td>Ponto de partida</td></tr>
    <tr><td>Semanas 1–2</td><td>Autoconhecimento`);
must(`<div style="margin-top:22px"><button class="btn" data-open="t:autoconhecimento">Começar pela primeira aula</button></div>`,
 `<div style="margin-top:22px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-dgo="ini">Começar pela Aula 0</button><button class="btn gh" data-open="t:autoconhecimento">Ir direto para a Aula 1</button></div>`);
must(`5. Escreva no Diário o que funcionou.</p>`, `5. Escreva no Diário o que funcionou.</p>`);

// Ajustes
must(`<button class="btn warn" data-reset="di">Apagar diário</button>`, `<button class="btn warn" data-reset="dg">Apagar diagnóstico</button><button class="btn warn" data-reset="di">Apagar diário</button>`);
must(`if(k==="qz"){QS={};save("gl1-quiz",QS)}`, `if(k==="qz"){QS={};save("gl1-quiz",QS)}if(k==="dg"){DG={};save("gl1-diag",DG)}`);

fs.writeFileSync(F, h);
console.log("ok", h.length);
