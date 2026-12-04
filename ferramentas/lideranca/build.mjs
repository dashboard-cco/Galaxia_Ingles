// Monta a Galáxia da Liderança a partir do motor da Galáxia de Inglês.
import fs from "node:fs";
const SRC = "E:/Claude/Galaxias/Galaxia_Ingles/index.html";
const OUT = "E:/Claude/Galaxias/Galaxia_DesenvolvimentoPessoal/index.html";
const dir = new URL(".", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1");
let h = fs.readFileSync(SRC, "utf8");
const dados = fs.readFileSync(dir + "dados.js", "utf8").trim();

const must = (from, to, all = false) => {
  if (!h.includes(from)) throw new Error("Trecho não encontrado: " + from.slice(0, 80));
  h = all ? h.split(from).join(to) : h.replace(from, () => to);
};

// 1) Bloco de dados: de "Fases (órbitas)" até o fim do QZ
const a = h.indexOf("/* ---------- Fases (órbitas) ---------- */");
const b = h.indexOf("/* ---------- Estado ---------- */");
if (a < 0 || b < 0) throw new Error("marcadores de dados não encontrados");
h = h.slice(0, a) + dados + "\n\n" + h.slice(b);

// 2) Seção Método
const m1 = h.indexOf('<section class="page" id="v-metodo">');
const m2 = h.indexOf("</section>", m1) + "</section>".length;
const metodo = `<section class="page" id="v-metodo"><div class="wrap">
   <h1>O caminho do líder</h1>
   <p class="sub">Liderança se aprende como qualquer habilidade: entender o conceito, praticar com pessoas reais e refletir sobre o que aconteceu. A galáxia vai de liderar a si mesmo até formar novos líderes.</p>
   <div class="cycle">
    <div><span>1 · APRENDER</span><b>15 min</b><p>Um vídeo curto e o termo da aula: o que é e como funciona.</p></div>
    <div><span>2 · REVISAR</span><b>5 min</b><p>Cartões de revisão espaçada dos termos já estudados.</p></div>
    <div><span>3 · PRATICAR</span><b>no trabalho</b><p>O exercício “como treinar” de cada termo, aplicado com a equipe de verdade.</p></div>
    <div><span>4 · REFLETIR</span><b>5 min</b><p>No Diário: o que aconteceu, o que funcionou e o que muda amanhã.</p></div>
   </div>
   <p class="note" style="margin-top:4px">Cerca de 25 minutos de estudo por dia, mais a prática durante o trabalho. Com uma ou duas aulas por semana, a trilha completa leva cerca de três meses.</p>
   <h2>Por que essa ordem</h2>
   <ol class="pr">
    <li><b>Liderar começa por liderar a si mesmo.</b> As competências emocionais — autoconsciência, autocontrole, empatia — aparecem como o que distingue os líderes mais eficazes.<small>Daniel Goleman, “What Makes a Leader?”, Harvard Business Review (1998)</small></li>
    <li><b>Comunicação é a ferramenta de todo o resto.</b> Dar feedback, delegar, negociar e conduzir mudanças são, no fundo, conversas; por isso o modo de falar e de ouvir vem logo no início.<small>Marshall Rosenberg, Comunicação Não Violenta</small></li>
    <li><b>Não existe um estilo único.</b> O mesmo líder precisa dirigir quem está começando e dar autonomia a quem já domina a tarefa.<small>Paul Hersey e Ken Blanchard, liderança situacional</small></li>
    <li><b>Confiança vem antes de desempenho.</b> Equipes em que as pessoas podem errar e discordar sem medo aprendem mais e contam os problemas cedo.<small>Amy Edmondson (1999); Google, Projeto Aristóteles</small></li>
    <li><b>A maior parte do aprendizado vem da prática.</b> O modelo 70-20-10 atribui cerca de 70% do desenvolvimento a desafios no trabalho, 20% às relações e ao feedback e 10% a cursos — por isso cada termo traz um exercício para fazer com a equipe.<small>McCall, Lombardo e Eichinger, Center for Creative Leadership</small></li>
    <li><b>Revisar espaçado fixa mais com o mesmo tempo.</b> Revisões distribuídas ao longo dos dias rendem mais do que estudar tudo de uma vez.<small>Cepeda e colegas, meta-análise sobre prática distribuída, Psychological Bulletin (2006)</small></li>
    <li><b>Mudança precisa de método.</b> O avançado trata de influência e de conduzir pessoas por mudanças, seguindo etapas como criar urgência e consolidar na cultura.<small>John Kotter, Leading Change (1996)</small></li>
   </ol>
   <h2>As fases</h2>
   <table class="wk"><tr><th>Quando</th><th>Foco</th><th>Órbitas</th></tr>
    <tr><td>Semanas 1–2</td><td>Autoconhecimento, emoções, tempo e hábitos.</td><td>F1 Liderar a si mesmo</td></tr>
    <tr><td>Semanas 2–4</td><td>Falar em público, voz, corpo, escuta, CNV e assertividade.</td><td>F2 Comunicação</td></tr>
    <tr><td>Semanas 4–5</td><td>Líder × chefe, liderança situacional, delegar e dar feedback.</td><td>F3 Primeiros passos</td></tr>
    <tr><td>Semanas 6–7</td><td>Motivação, reconhecimento, reunião 1:1, confiança e conflitos.</td><td>F4 Liderar equipes</td></tr>
    <tr><td>Semanas 8–9</td><td>Metas SMART, indicadores, reuniões, decisão e PDCA.</td><td>F5 Gestão e resultados</td></tr>
    <tr><td>Avançado · semanas 10–11</td><td>Persuasão ética, negociação, storytelling e gestão da mudança.</td><td>F6 Influência</td></tr>
    <tr><td>Avançado · semana 12 em diante</td><td>Estratégia, cultura, desenvolver sucessores e liderar pelo exemplo.</td><td>F7 Visão e legado</td></tr>
   </table>
   <div style="margin-top:22px"><button class="btn" data-open="t:autoconhecimento">Começar pela primeira aula</button></div>
  </div></section>`;
h = h.slice(0, m1) + metodo + h.slice(m2);

// 3) Textos fixos
must("<title>Galáxia de Inglês</title>", "<title>Galáxia da Liderança</title>");
must(`<div class="logo"><i></i>Galáxia de Inglês</div>`, `<div class="logo"><i></i>Galáxia da Liderança</div>`);
must(`/* VOICE: calm night-sky study console for a beginner, warm and direct
   IDEA: a star chart — the fastest method as orbits, from "preparar" to "ajustar"
   PICTURE: live canvas galaxy: sun = daily cycle, 7 phase orbits, lesson planets, term moons, teacher stars`,
 `/* VOICE: calm night-sky study console for a new or growing leader, warm and direct
   IDEA: a star chart — leadership from "liderar a si mesmo" to "visão e legado"
   PICTURE: live canvas galaxy: sun = daily cycle, 7 phase orbits, lesson planets, term moons, channel stars`);
must("Buscar aula, termo, professor…", "Buscar aula, termo, canal…");
must(`<span><i style="background:var(--violet)"></i>Professor</span>`, `<span><i style="background:var(--violet)"></i>Canal</span>`);
must("Cada termo tem o que é, como funciona, como treinar e videoaulas de professores brasileiros que tocam aqui mesmo.", "Cada termo tem o que é, como funciona, como treinar e vídeos em português que tocam aqui mesmo.");
must(`<h1>Professores</h1><p class="sub">Quem ensina inglês em português para brasileiros e aparece nas aulas desta galáxia. Clique numa aula para assistir sem sair da página.</p>`,
 `<h1>Canais</h1><p class="sub">Quem ensina liderança e comunicação nos vídeos desta galáxia. Clique num vídeo para assistir sem sair da página.</p>`);
must(`Escreva em inglês o que estudou hoje: três frases já são treino de produção. Fica salvo só neste navegador.`,
 `Escreva o que aprendeu hoje e o que vai aplicar com a equipe. Três linhas já fazem diferença. Fica salvo só neste navegador.`);
must(`placeholder="Today I learned…"`, `placeholder="Hoje aprendi… / Amanhã vou aplicar…"`);
must(`["professores","Professores"]`, `["professores","Canais"]`);
must(`<b>Ouvir · revisar · falar · ajustar</b><span>Cerca de 55 minutos por dia</span>`, `<b>Aprender · revisar · praticar · refletir</b><span>Cerca de 25 minutos por dia + prática</span>`);
must(`<div class="k">PROFESSOR DO DIA</div>`, `<div class="k">CANAL DO DIA</div>`);
must(`>PROFESSOR · ${"${"}esc(c.ch.toUpperCase())}`, `>CANAL · ${"${"}esc(c.ch.toUpperCase())}`);
must(`Aulas em português · ${"${"}vs.length} vídeo`, `${"${"}vs.length} vídeo`);
must(`AULAS PARA ASSISTIR AQUI`, `VÍDEOS PARA ASSISTIR AQUI`);
must(`<h2>Ouvir, revisar, falar, ajustar</h2><div class="aka">O jeito mais rápido de sair do zero</div>`, `<h2>Aprender, revisar, praticar, refletir</h2><div class="aka">Da liderança de si mesmo à formação de novos líderes</div>`);
must(`os planetas são aulas, as luas são termos e as estrelas violeta são os professores.`, `os planetas são aulas, as luas são termos e as estrelas violeta são os canais.`);
must(`<p>1. No painel Hoje, assista à próxima aula.<br>2. Marque como assistido — o termo entra no baralho.<br>3. Faça o treino do termo em voz alta.<br>4. Revise os cartões vencidos.<br>5. Escreva 3 frases no Diário.</p>`,
 `<p>1. No painel Hoje, assista à próxima aula.<br>2. Marque como assistido — o termo entra no baralho.<br>3. Aplique o “como treinar” com a equipe.<br>4. Revise os cartões vencidos e faça o teste da aula.<br>5. Escreva no Diário o que funcionou.</p>`);
must(`data-play="pvx7K3oGbaw">▶ Primeira aula`, `data-play="EoYYDYec8WQ">▶ Primeira aula`);
must(`select("t","rotina",true)`, `select("t","autoconhecimento",true)`);
must(`["c",c.id,c.n,"Professor"]`, `["c",c.id,c.n,"Canal"]`);
must(`<p class="note">Vídeos escolhidos entre os mais vistos de cada tema no YouTube em novembro de 2026, priorizando professores que ensinam em português para brasileiros.</p>`,
 `<p class="note">Vídeos escolhidos entre os mais vistos de cada tema no YouTube em dezembro de 2026, em português (a palestra do TED é em inglês, com legenda).</p>`);
must(`${"${"}vs.length} aula${"${"}vs.length>1?"s":""}</div><h3>`, `${"${"}vs.length} vídeo${"${"}vs.length>1?"s":""}</div><h3>`);
must(`"NEBULOSA DOS PROFESSORES"`, `"NEBULOSA DOS CANAIS"`);
must(`const NOEMB=new Set([]);`, `const NOEMB=new Set([]);`);

// 4) Armazenamento separado (as duas galáxias ficam no mesmo endereço do GitHub Pages)
const n = h.split('"gi2-').length - 1;
h = h.split('"gi2-').join('"gl1-');

fs.mkdirSync(OUT.replace(/\/[^/]+$/, ""), { recursive: true });
fs.writeFileSync(OUT, h);
console.log("ok, chaves trocadas:", n, "tamanho:", h.length);
