# Ferramentas

Scripts usados para montar as galáxias. As páginas (`index.html` de cada galáxia) já estão prontas; estes arquivos servem de histórico e de base para mudanças grandes.

- `lideranca/build.mjs` + `dados.js`: geraram a Galáxia da Liderança a partir do motor da Galáxia de Inglês (fases, aulas, termos, vídeos e questões ficam em `dados.js`).
- `lideranca/diag.js` + `patch-diag.mjs`: acrescentaram a Aula 0 · Ponto de partida (diagnóstico).
- `ingles/fala.js` + `patch-fala.mjs`: acrescentaram o teste falado de pronúncia (as 70 frases ficam em `fala.js`).

Os scripts de patch recusam rodar duas vezes no mesmo arquivo. Para rodar: `node ferramentas/lideranca/build.mjs` (Node 18+); os caminhos são absolutos para `E:/Claude/Galaxias`.
