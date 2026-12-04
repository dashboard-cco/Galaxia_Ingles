/* ---------- Teste falado (pronúncia) ----------
   Cada frase: [inglês, tradução, dica de pronúncia]. O navegador ouve pelo microfone (reconhecimento de voz em inglês)
   e compara palavra por palavra. Sem reconhecimento (Firefox), a pessoa grava, ouve a própria voz e se autoavalia. */
const FL={
 comoaprender:[
  ["I understand almost everything.","Eu entendo quase tudo.","Under-STAND: a força vai no fim. O “th” de everything é com a língua entre os dentes."],
  ["I learn English every day.","Eu aprendo inglês todo dia.","Learn soa “lârn”, com R americano, sem vibrar."],
  ["Little by little, I understand more.","Pouco a pouco, eu entendo mais.","O T de little vira um toque rápido: “lirol”."],
  ["This video is easy to understand.","Este vídeo é fácil de entender.","Easy tem o “i” longo: “íizi”."],
  ["Listening comes before speaking.","Ouvir vem antes de falar.","Listen não pronuncia o T: “lis-sen”."]],
 montarrotina:[
  ["I study English for thirty minutes a day.","Eu estudo inglês trinta minutos por dia.","Thirty: língua entre os dentes no TH, e o T vira um toque: “thirdy”."],
  ["First I listen, then I review.","Primeiro eu ouço, depois eu reviso.","Then começa com o TH com voz, como um “d” vibrando entre os dentes."],
  ["I review my cards every morning.","Eu reviso meus cartões toda manhã.","Re-VIEW: força no fim."],
  ["Practice makes perfect.","A prática leva à perfeição.","Practice termina em “tis”, não em “ce” do português."],
  ["I speak out loud every day.","Eu falo em voz alta todo dia.","Speak começa com S direto, sem “is” antes."]],
 letras:[
  ["The ship is very big.","O navio é muito grande.","Ship tem o “i” curto e aberto, entre “i” e “ê”."],
  ["The sheep is cheap.","A ovelha é barata.","Sheep e cheap têm o “i” longo: “xiip”, “tchiip”."],
  ["I live here, but I want to leave.","Eu moro aqui, mas quero ir embora.","Live é curto; leave é longo. Essa diferença muda a palavra."],
  ["Please sit in this seat.","Por favor, sente neste assento.","Sit curto, seat longo."],
  ["Can you spell that, please?","Pode soletrar isso, por favor?","Spell: o L do fim é escuro, com a língua no céu da boca, quase um “ou”."]],
 sonsdificeis:[
  ["Thank you very much.","Muito obrigado.","Thank: ponta da língua entre os dentes, sopro sem voz — não é “f” nem “t”."],
  ["I think this is the right thing.","Eu acho que isso é a coisa certa.","Think e thing sem voz; this e the com voz."],
  ["I need a bottle of water.","Preciso de uma garrafa de água.","Water e bottle: o T entre vogais vira um toque rápido: “wader”, “bodol”."],
  ["Her brother is a teacher.","O irmão dela é professor.","As sílabas fracas viram schwa: “bró-dher”, “tí-tcher”."],
  ["The weather is better today.","O tempo está melhor hoje.","R americano no fim de weather e better: a língua se curva para trás, sem encostar."]],
 primeirocontato:[
  ["Hi, nice to meet you.","Oi, prazer em conhecer você.","Meet you se junta: “mii-tchu”."],
  ["My name is Ana and I'm from Brazil.","Meu nome é Ana e sou do Brasil.","Brazil com força no fim: “bra-ZIL”."],
  ["How are you doing today?","Como você está hoje?","Na fala corrida: “hau-âr-iu”."],
  ["I'm fine, thanks. And you?","Estou bem, obrigado. E você?","Thanks com TH sem voz e o S no fim."],
  ["I'm thirty years old.","Tenho trinta anos.","Thirty tem força no começo (THIR-ty); thirteen, no fim (thir-TEEN)."]],
 palavrasouro:[
  ["I have a lot of things to do.","Tenho muitas coisas para fazer.","A lot of se junta: “alóróv”."],
  ["Actually, I'm not sure.","Na verdade, não tenho certeza.","Actually não é “atualmente”: “ék-tchu-ali”."],
  ["Push the door, don't pull it.","Empurre a porta, não puxe.","Push é empurrar. O L de pull é escuro."],
  ["This information is very important.","Esta informação é muito importante.","In-for-MA-tion: força no “mei”."],
  ["She is a very good friend of mine.","Ela é uma ótima amiga minha.","Friend sem o “i” no fim: “frénd”."]],
 quemequem:[
  ["I'm a teacher and she's a doctor.","Sou professor e ela é médica.","Use a forma curta: I'm, she's."],
  ["They're at home right now.","Eles estão em casa agora.","They're soa como “dhér”."],
  ["We are happy to see you.","Estamos felizes em ver você.","Happy: o H é aspirado, como um “rr” suave."],
  ["Is he your brother?","Ele é seu irmão?","Na pergunta, a voz sobe no fim."],
  ["It's cold today.","Está frio hoje.","Não esqueça o it: o inglês não deixa a frase sem sujeito."]],
 diaadia:[
  ["I wake up at seven every day.","Eu acordo às sete todo dia.","Wake up se junta: “uei-kâp”."],
  ["She works in an office.","Ela trabalha num escritório.","Works: o S da terceira pessoa precisa aparecer."],
  ["Where do you live?","Onde você mora?","Where começa com “u”: “uér”."],
  ["Does he like coffee?","Ele gosta de café?","Does soa “dâz”, curto."],
  ["What time do you have lunch?","Que horas você almoça?","What time: o T do what quase some: “uó-taim”."]],
 descrever:[
  ["There is a bank near here.","Tem um banco aqui perto.","There is se junta: “dhé-riz”."],
  ["There are two cats in the garden.","Tem dois gatos no jardim.","Cats termina em “ts” bem claro."],
  ["I need an umbrella.","Preciso de um guarda-chuva.","An antes de som de vogal: “ã-nâm-bré-la”."],
  ["Can you help me, please?","Você pode me ajudar, por favor?","Na pergunta, can é fraco: “kân”."],
  ["You should drink more water.","Você deveria beber mais água.","Should não pronuncia o L: “xud”."]],
 ouvir:[
  ["Could you repeat that, please?","Pode repetir, por favor?","Could não pronuncia o L: “kud”."],
  ["Sorry, I didn't catch that.","Desculpe, não entendi.","Catch that: “két-dhét”."],
  ["Can you speak more slowly?","Pode falar mais devagar?","Slowly: “slou-li”."],
  ["What does that mean?","O que isso significa?","Mean tem o “i” longo: “miin”."],
  ["I see what you mean.","Entendo o que você quer dizer.","What you se junta: “uó-tchu”."]],
 assistirler:[
  ["I watch series with English subtitles.","Assisto séries com legenda em inglês.","Subtitles: “sâb-tai-dols”."],
  ["This book is easier than I thought.","Este livro é mais fácil do que pensei.","Thought: TH sem voz, “thót”."],
  ["I like to sing along to music.","Gosto de cantar junto com as músicas.","Music: “miú-zik”."],
  ["Let me read it again.","Deixa eu ler de novo.","Read it se junta: “rii-dit”."],
  ["The story was really interesting.","A história era muito interessante.","Interesting tem 3 sílabas na fala: “IN-tres-ting”."]],
 falarcedo:[
  ["Can I have a coffee, please?","Pode me ver um café, por favor?","Bloco pronto: aprenda a frase inteira, no ritmo."],
  ["I'm looking for the train station.","Estou procurando a estação de trem.","Station: “stei-xân”, sem “is” no começo."],
  ["It depends on the weather.","Depende do tempo.","De-PENDS: força no meio."],
  ["How much is it?","Quanto custa?","Much is it se junta: “mâ-tchi-zit”."],
  ["I'd like to order now.","Eu gostaria de pedir agora.","I'd like: o D quase some, “aid-laik”."]],
 conversar:[
  ["Let me think about it.","Deixa eu pensar nisso.","Think about it: “think-a-bau-dit”."],
  ["What do you mean by that?","O que você quer dizer com isso?","Na fala: “uó-dju-miin”."],
  ["In my opinion, it's a good idea.","Na minha opinião, é uma boa ideia.","Idea tem força no meio: “ai-DÍ-a”."],
  ["I'm going to make dinner now.","Vou fazer o jantar agora.","Going to pode virar “gonna”."],
  ["That sounds great!","Parece ótimo!","Great: “grêit”, com R americano."]],
 corrigir:[
  ["I went to the beach yesterday.","Fui à praia ontem.","Beach tem o “i” longo — cuidado para não virar outra palavra."],
  ["I am thirty years old.","Tenho trinta anos.","Em inglês se diz “sou 30 anos velho”, nunca “I have 30 years”."],
  ["People are very friendly here.","As pessoas são muito simpáticas aqui.","People é plural: are, não is."],
  ["Did you see the game last night?","Você viu o jogo ontem à noite?","Did you se junta: “di-dju”."],
  ["I worked a lot last week.","Trabalhei muito na semana passada.","O -ed de worked soa “t”: “uórkt”, uma sílaba só."]]
};
let FS=load("gi2-fala",{}),fz=null;
const FZOK=.85; /* fração mínima de palavras reconhecidas para a frase valer */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const N1=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],N10=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
const numW=n=>n<20?N1[n]:n<100?N10[Math.floor(n/10)]+(n%10?" "+N1[n%10]:""):n<1000?N1[Math.floor(n/100)]+" hundred"+(n%100?" "+numW(n%100):""):String(n);
const CTR={"i'm":"i am","you're":"you are","we're":"we are","they're":"they are","he's":"he is","she's":"she is","it's":"it is","that's":"that is","there's":"there is","what's":"what is","don't":"do not","doesn't":"does not","didn't":"did not","can't":"can not","cannot":"can not","isn't":"is not","aren't":"are not","i'd":"i would","i'll":"i will","let's":"let us"};
const CTR2=Object.fromEntries(Object.entries(CTR).map(([k,v])=>[k.replace(/'/g,""),v]));delete CTR2.cant;delete CTR2.well;delete CTR2.id;delete CTR2.ill;delete CTR2.lets;delete CTR2.hes;delete CTR2.shes;delete CTR2.its;delete CTR2.were;
const words=s=>s.toLowerCase().replace(/[’`]/g,"'").replace(/[^a-z0-9' ]+/g," ").split(/\s+/).filter(Boolean).flatMap(w=>/^\d+$/.test(w)?numW(+w).split(" "):(CTR[w]||CTR2[w.replace(/'/g,"")]||w.replace(/'/g,"")).split(" "));
function fzMatch(target,heard){
 const t=words(target),h=words(heard),L=Array.from({length:t.length+1},()=>new Array(h.length+1).fill(0));
 for(let i=t.length-1;i>=0;i--)for(let j=h.length-1;j>=0;j--)L[i][j]=t[i]===h[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const ok=new Set();let i=0,j=0;while(i<t.length&&j<h.length){if(t[i]===h[j]){ok.add(i);i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
 return{score:t.length?ok.size/t.length:0,ok,t};
}
/* mostra a frase original marcando cada palavra que o microfone reconheceu */
function fzMark(target,m){
 let k=0;return target.split(/\s+/).map(tok=>{const n=words(tok).length;let all=n>0;for(let x=0;x<n;x++)if(!m.ok.has(k+x))all=false;k+=n;return`<span class="${n===0?"":all?"fw-ok":"fw-no"}">${esc(tok)}</span>`}).join(" ");
}
let fzVoice=null;
function fzVoices(){const vs=speechSynthesis.getVoices().filter(v=>/^en[-_]US/i.test(v.lang));fzVoice=vs.find(v=>/google|natural|aria|jenny|samantha/i.test(v.name))||vs[0]||null}
if("speechSynthesis"in window){fzVoices();speechSynthesis.onvoiceschanged=fzVoices}
function fzSay(txt,rate){if(!("speechSynthesis"in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang="en-US";u.rate=rate;if(fzVoice)u.voice=fzVoice;speechSynthesis.speak(u)}
function openFala(id){fz={id,i:0,best:FL[id].map(()=>0),st:"idle",heard:"",m:null,msg:"",rec:null,audio:null,self:null};M.style.display="flex";drawFala()}
function fzStop(){try{fz&&fz.rec&&fz.rec.abort&&fz.rec.abort()}catch(e){}try{fz&&fz.rec&&fz.rec.state==="recording"&&fz.rec.stop()}catch(e){}if("speechSynthesis"in window)speechSynthesis.cancel()}
function drawFala(){
 const s=SBI[fz.id],L=FL[fz.id],n=L.length;
 if(fz.i>=n){
  const ok=fz.best.filter(b=>b>=FZOK).length,pass=ok>=4;
  DL.innerHTML=`<div class="flash"><div class="mono" style="font-size:11px;color:var(--mute)">TESTE FALADO · ${esc(s.n.toUpperCase())}</div><h3 style="color:${pass?"var(--done)":"var(--amber)"}">${ok}/${n}</h3><p>${pass?(ok===n?"Pronúncia excelente em todas as frases!":"Muito bem, pronúncia aprovada."):"Ouça o modelo de novo, imite o ritmo e tente mais uma vez. Shadowing ajuda muito."}</p>${FS[s.id]?`<p style="color:var(--mute);font-size:13px">Melhor nota: ${FS[s.id].b}/${n}</p>`:""}</div>
  <div class="fzlist">${L.map((f,k)=>`<div><span class="${fz.best[k]>=FZOK?"fw-ok":"fw-no"}">${fz.best[k]>=FZOK?"✓":"✕"}</span> ${esc(f[0])}</div>`).join("")}</div>
  <div class="acts"><button class="btn" data-fz="redo">Refazer</button><button class="btn gh" data-r="close">Fechar</button></div>`;return}
 const f=L[fz.i],att=fz.st==="done"||fz.st==="self",good=fz.m&&fz.m.score>=FZOK;
 const mic=SR?`<button class="btn fzmic${fz.st==="listen"?" on":""}" data-fz="${fz.st==="listen"?"stop":"talk"}">${fz.st==="listen"?"● Ouvindo… fale agora":att?"🎤 Falar de novo":"🎤 Falar"}</button>`
  :`<button class="btn fzmic${fz.st==="rec"?" on":""}" data-fz="${fz.st==="rec"?"recstop":"rec"}">${fz.st==="rec"?"■ Parar gravação":"🎤 Gravar minha voz"}</button>`;
 DL.innerHTML=`<div class="mono" style="font-size:11px;color:var(--mute);text-align:center">TESTE FALADO · ${esc(s.n.toUpperCase())} · ${fz.i+1} DE ${n}</div>
 <div class="fzph">${fz.m?fzMark(f[0],fz.m):esc(f[0])}</div>
 <div class="fzpt">${esc(f[1])}</div>
 <div class="fztip"><b>Dica:</b> ${esc(f[2])}</div>
 <div class="fzbtns"><button class="btn gh" data-fz="say">🔊 Ouvir</button><button class="btn gh" data-fz="slow">🐢 Devagar</button>${mic}</div>
 ${fz.st==="done"&&fz.m?`<div class="fzres ${good?"ok":"no"}"><b>${Math.round(fz.m.score*100)}%</b> ${good?"Muito bem! O microfone entendeu a frase.":"Quase lá. As palavras em vermelho não foram reconhecidas — ouça o modelo e tente de novo."}<small>O microfone ouviu: “${esc(fz.heard||"…")}”</small></div>`:""}
 ${fz.st==="self"?`<div class="fzres"><audio controls src="${fz.audio}"></audio><small>Ouça a sua gravação e depois o modelo. Ficou parecido?</small><div class="fzbtns" style="margin-top:8px"><button class="btn" data-fz="selfok">Ficou parecido</button><button class="btn gh" data-fz="selfno">Preciso treinar</button></div></div>`:""}
 ${fz.msg?`<p class="fzmsg">${esc(fz.msg)}</p>`:""}
 ${!SR&&fz.i===0&&fz.st==="idle"?`<p class="fzmsg" style="color:var(--mute)">Este navegador não reconhece fala. Grave a sua voz e compare com o modelo — ou abra no Chrome ou no Edge para a correção automática.</p>`:""}
 <div class="acts">${att||fz.best[fz.i]?`<button class="btn${good||fz.self!==null?"":" gh"}" data-fz="next">${fz.i+1<n?"Próxima frase":"Ver resultado"}</button>`:`<button class="btn gh" data-fz="next">Pular</button>`}<button class="btn gh" data-r="close">Sair</button></div>`;
}
function fzListen(){
 const r=new SR();r.lang="en-US";r.interimResults=false;r.maxAlternatives=5;fz.rec=r;fz.st="listen";fz.msg="";fz.m=null;let got=false;
 const idx=fz.i,me=fz;
 r.onresult=e=>{got=true;if(fz!==me||fz.i!==idx)return;const target=FL[fz.id][fz.i][0];let best=null,txt="";for(const a of e.results[0]){const m=fzMatch(target,a.transcript);if(!best||m.score>best.score){best=m;txt=a.transcript}}fz.m=best;fz.heard=txt;fz.st="done";fz.best[fz.i]=Math.max(fz.best[fz.i],best.score);drawFala()};
 r.onerror=e=>{if(fz!==me||fz.i!==idx)return;fz.st=fz.m?"done":"idle";fz.msg=e.error==="not-allowed"||e.error==="service-not-allowed"?"O navegador bloqueou o microfone. Clique no cadeado ao lado do endereço e permita o microfone.":e.error==="no-speech"?"Não ouvi nada. Fale mais perto do microfone, logo depois de clicar.":e.error==="network"?"O reconhecimento de voz precisa de internet.":e.error==="aborted"?"":"Não deu para ouvir ("+e.error+"). Tente de novo.";drawFala()};
 r.onend=()=>{if(!got&&fz===me&&fz.i===idx&&fz.st==="listen"){fz.st="idle";if(!fz.msg)fz.msg="Não entendi. Tente de novo, falando com calma.";drawFala()}};
 try{r.start()}catch(e){fz.st="idle";fz.msg="Não consegui ligar o microfone."}
 drawFala();
}
async function fzRecord(){
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(st),ch=[];fz.rec=mr;
  mr.ondataavailable=e=>ch.push(e.data);mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());fz.audio=URL.createObjectURL(new Blob(ch,{type:mr.mimeType}));fz.st="self";drawFala()};
  mr.start();fz.st="rec";fz.msg="";drawFala();setTimeout(()=>{if(mr.state==="recording")mr.stop()},8000)}
 catch(e){fz.msg="Não consegui acessar o microfone. Permita o microfone no navegador.";drawFala()}
}
DL.addEventListener("click",e=>{
 if(!fz||M.style.display!=="flex")return;
 const b=e.target.closest("[data-fz]");if(!b)return;const v=b.dataset.fz,f=FL[fz.id][fz.i];
 if(v==="say")return fzSay(f[0],.9);
 if(v==="slow")return fzSay(f[0],.6);
 if(v==="talk"){fzStop();return fzListen()}
 if(v==="stop"){try{fz.rec.stop()}catch(_){}return}
 if(v==="rec"){fzStop();return fzRecord()}
 if(v==="recstop"){try{fz.rec.stop()}catch(_){}return}
 if(v==="selfok"||v==="selfno"){fz.self=v==="selfok";fz.best[fz.i]=Math.max(fz.best[fz.i],fz.self?1:0);return drawFala()}
 if(v==="next"){fzStop();fz.i++;fz.st="idle";fz.m=null;fz.heard="";fz.msg="";fz.self=null;fz.audio=null;
  if(fz.i>=FL[fz.id].length){const ok=fz.best.filter(x=>x>=FZOK).length,o=FS[fz.id];FS[fz.id]={b:Math.max(o?o.b:0,ok),l:ok,ts:Date.now()};save("gi2-fala",FS);if(sel&&sel.k==="s"&&sel.id===fz.id)select("s",fz.id);if(cur==="trilha")renderTrail()}
  return drawFala()}
 if(v==="redo")return openFala(fz.id);
});
/* fechar o diálogo desliga microfone e voz */
DL.addEventListener("click",e=>{if(fz&&e.target.closest('[data-r="close"]')){fzStop();fz=null}});
M.addEventListener("click",e=>{if(fz&&e.target===M){fzStop();fz=null}});
document.addEventListener("keydown",e=>{if(fz&&e.key==="Escape"){fzStop();fz=null}});

