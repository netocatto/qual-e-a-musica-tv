// Uso: node gera_popular.js niveis.txt  →  escreve popular.js (ferramenta de manutenção, não é carregada pelo jogo)
// niveis.txt é o texto "N=..." que ranks.html mostra no fim.
const fs = require('fs');
require('./musicas.js');
const A = globalThis.ACERVO, l = A.musicas.concat(A.filmes);
const ALF = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const s = fs.readFileSync(process.argv[2], 'utf8').trim().replace(/^N=/, ''), niv = [];
for (const c of s) { const v = ALF.indexOf(c); if (v < 0) throw new Error('letra estranha: ' + c); niv.push(v >> 4, (v >> 2) & 3, v & 3); }
if (Math.ceil(l.length / 3) !== s.length) throw new Error(`tamanhos diferentes: ${s.length * 3} níveis, ${l.length} itens`);
const grupos = { facil: [], medio: [], dificil: [] }, nomes = [null, 'facil', 'medio', 'dificil'];
l.forEach((m, i) => { if (niv[i]) grupos[nomes[niv[i]]].push((m.f ? m.f + '|' : '') + m.t + '|' + m.a); });
fs.writeFileSync('popular.js', `// Fácil, médio e difícil de cada item, pela fama dentro do seu estilo, de qualquer época (medida com ranks.html: ouvintes no Deezer,
// regravações, fãs do artista e artigos da música e do artista na Wikipédia).
// Itens que não estão aqui (incluídos depois) entram em todas as dificuldades.
(function (G) {
  'use strict';
  const N = ${JSON.stringify(grupos)};
  const niv = {}; Object.keys(N).forEach((k) => N[k].forEach((c) => { niv[c] = k; }));
  G.ACERVO.musicas.concat(G.ACERVO.filmes).forEach((m) => { const k = niv[(m.f ? m.f + '|' : '') + m.t + '|' + m.a]; if (k) m.niv = k; });
})(typeof window !== 'undefined' ? window : globalThis);
`);
console.log(Object.keys(grupos).map((k) => k + ': ' + grupos[k].length).join(', '), '· sem nível:', niv.slice(0, l.length).filter((v) => !v).length);
