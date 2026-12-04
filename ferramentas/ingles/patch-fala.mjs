// Adiciona o teste falado (pronúncia) a cada aula da Galáxia de Inglês.
import fs from "node:fs";
const F = "E:/Claude/Galaxias/Galaxia_Ingles/index.html";
const dir = new URL(".", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1");
let h = fs.readFileSync(F, "utf8");
if (h.includes("Teste falado (pronúncia)")) throw new Error("já aplicado");
const fala = fs.readFileSync(dir + "fala.js", "utf8");
const must = (from, to) => {
  if (!h.includes(from)) throw new Error("Trecho não encontrado: " + from.slice(0, 90));
  h = h.replace(from, () => to);
};

must(`.qo.ok{border-color:var(--done);color:var(--done)}.qo.no{border-color:var(--rose);color:var(--rose)}`,
`.qo.ok{border-color:var(--done);color:var(--done)}.qo.no{border-color:var(--rose);color:var(--rose)}
.fzph{font:600 26px/1.3 'Space Grotesk';text-align:center;margin:18px 0 6px}
.fzpt{text-align:center;color:var(--mute);font-size:14.5px}
.fztip{margin:14px 0 0;padding:9px 12px;border-left:3px solid var(--violet);background:#110f1c;border-radius:6px;font-size:13.5px;color:#c3c8d8}
.fztip b{color:var(--violet);font-weight:600}
.fzbtns{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px}
.fzmic{background:var(--amber);color:#1a1205}.fzmic.on{background:var(--rose);color:#200;animation:fzp 1s ease-in-out infinite}
@keyframes fzp{50%{box-shadow:0 0 0 8px #ff8a8a33}}
@media(prefers-reduced-motion:reduce){.fzmic.on{animation:none}}
.fzres{margin-top:14px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-size:14px;text-align:center}
.fzres.ok{border-color:#0f3229;color:var(--done)}.fzres.no{border-color:#3a2c10;color:var(--amber)}
.fzres b{font:600 18px 'Space Grotesk';margin-right:4px}.fzres small{display:block;color:var(--mute);margin-top:6px;font-size:12.5px}
.fzres audio{width:100%;margin-bottom:6px}
.fzmsg{color:var(--amber);font-size:13.5px;text-align:center;margin:12px 0 0}
.fw-ok{color:var(--done)}.fw-no{color:var(--rose);text-decoration:underline dotted}
.fzlist{font-size:14px;margin-top:8px}.fzlist div{padding:4px 0;border-top:1px solid var(--line)}`);

must(`/* ---------- Busca ---------- */`, fala + `/* ---------- Busca ---------- */`);
must(`function drawCard(){`, `function drawCard(){if(fz){fzStop();fz=null}`);
must(`function drawQuiz(){`, `function drawQuiz(){if(fz){fzStop();fz=null}`);

// Painel da aula
must(`<button class="btn" data-quiz="\${s.id}">\${QS[s.id]?"Refazer o teste":"Fazer o teste"}</button></div>`,
`<button class="btn" data-quiz="\${s.id}">\${QS[s.id]?"Refazer o teste":"Fazer o teste"}</button></div>
 <div class="box op" style="border-left-color:var(--amber);background:#17120a"><div class="t" style="color:var(--amber)">TESTE FALADO · PRONÚNCIA · \${FL[s.id].length} FRASES</div><p style="margin:6px 0 10px;color:var(--mute);font-size:14px">\${FS[s.id]?\`Sua melhor nota: <b style="color:\${FS[s.id].b>=4?"var(--done)":"var(--amber)"}">\${FS[s.id].b}/\${FL[s.id].length}</b> · última: \${FS[s.id].l}/\${FL[s.id].length}\`:"Ouça o modelo e fale a frase no microfone: o navegador confere palavra por palavra. Acerte 4 de 5."}</p><button class="btn fzmic" data-fala="\${s.id}">🎤 \${FS[s.id]?"Refazer o teste falado":"Fazer o teste falado"}</button></div>`);
must(`const qb=e.target.closest("[data-quiz]");if(qb){openQuiz(qb.dataset.quiz);return}`,
`const qb=e.target.closest("[data-quiz]");if(qb){openQuiz(qb.dataset.quiz);return}
 const fb=e.target.closest("[data-fala]");if(fb){openFala(fb.dataset.fala);return}`);

// Depois do teste escrito aprovado, sugerir o falado
must(`<button class="btn\${pass&&!done?" gh":""}" data-q="redo">Refazer</button>`,
 `\${pass?\`<button class="btn gh" data-fala2="\${s.id}">🎤 Agora o teste falado</button>\`:""}<button class="btn\${pass&&!done?" gh":""}" data-q="redo">Refazer</button>`);
must(`DL.addEventListener("click",e=>{
 if(!qz||M.style.display!=="flex")return;`, `DL.addEventListener("click",e=>{const f2=e.target.closest("[data-fala2]");if(f2)openFala(f2.dataset.fala2)});
DL.addEventListener("click",e=>{
 if(!qz||M.style.display!=="flex")return;`);

// Trilha
must(`teste \${QS[s.id].b}/\${QZ[s.id].length}\`:""}</span>`, `teste \${QS[s.id].b}/\${QZ[s.id].length}\`:""}\${FS[s.id]?\` · fala \${FS[s.id].b}/\${FL[s.id].length}\`:""}</span>`);

// Núcleo e Método
must(`3. Faça o treino do termo em voz alta.<br>4. Revise os cartões vencidos.<br>`, `3. Faça o treino do termo em voz alta.<br>4. Revise os cartões vencidos e faça os testes da aula: o escrito e o falado.<br>`);
must(`   </ol>
   <h2>As primeiras oito semanas</h2>`, `    <li><b>Pronúncia melhora com modelo, tentativa e retorno imediato.</b> Por isso cada aula termina com um teste falado: você ouve a frase, fala no microfone e vê na hora quais palavras saíram claras. O reconhecimento de voz não é um professor, mas mostra onde o ouvinte se perderia.<small>Saito e Plonsky, meta-análise sobre ensino de pronúncia, Language Learning (2019)</small></li>
   </ol>
   <h2>As primeiras oito semanas</h2>`);

// Ajustes
must(`<button class="btn warn" data-reset="qz">Zerar notas dos testes</button>`, `<button class="btn warn" data-reset="qz">Zerar notas dos testes</button><button class="btn warn" data-reset="fl">Zerar notas da fala</button>`);
must(`if(k==="qz"){QS={};save("gi2-quiz",QS)}`, `if(k==="qz"){QS={};save("gi2-quiz",QS)}if(k==="fl"){FS={};save("gi2-fala",FS)}`);

fs.writeFileSync(F, h);
console.log("ok", h.length);
