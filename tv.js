// A TV: cria a sala, toca a música e desenha o jogo.
(function () {
  'use strict';
  const B = window.Base, $ = (i) => document.getElementById(i), esc = B.esc;
  const par = new URLSearchParams(location.search), local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const ACEL = local && +par.get('acel') || 1;
  let db = null, cod = null, jogo = null, ctx = null;

  // ------------------------------------------------------------ som
  const audio = new Audio(); audio.preload = 'auto';
  let tocando = null, limite = 0;
  function para() { tocando = null; audio.pause(); }
  function toca(seg, fim) {
    para(); const eu = tocando = {}; limite = seg; let ult = -1, parado = Date.now();
    const acaba = () => { if (tocando !== eu) return; para(); fim(); };
    try { audio.currentTime = 0; } catch { }
    audio.volume = 1; const p = audio.play(); if (p) p.catch(() => setTimeout(acaba, 1500));
    (function olha() {
      if (tocando !== eu) return;
      const t = audio.currentTime;
      if (t !== ult) { ult = t; parado = Date.now(); }
      if (t >= seg || audio.ended || Date.now() - parado > 9000) return acaba();
      setTimeout(olha, 15);
    })();
  }
  function carrega(src) {
    return new Promise((ok, nao) => {
      const fim = (e) => { clearTimeout(t); audio.oncanplaythrough = audio.onerror = null; e ? nao(e) : ok(); };
      const t = setTimeout(() => audio.readyState >= 3 ? fim() : fim(new Error('A música demorou para carregar.')), 10000);
      audio.oncanplaythrough = () => fim(); audio.onerror = () => fim(new Error('A prévia não abriu.'));
      audio.src = src; audio.load();
    });
  }
  function bip(notas, tipo, vol) {
    if (!ctx) return; let t = ctx.currentTime + .01;
    notas.forEach(([f, d]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo || 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol || .22, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + d + .02); t += d * .7;
    });
  }
  const SONS = {
    pronta: () => bip([[440, .12], [660, .18]]), botao: () => bip([[880, .1], [1320, .22]], 'square', .12), vez: () => bip([[523, .14], [784, .2]]),
    certo: () => bip([[523, .14], [659, .14], [784, .14], [1047, .45]]), errado: () => bip([[220, .2], [165, .4]], 'sawtooth', .14),
    ninguem: () => bip([[392, .2], [330, .2], [262, .4]]), dica: () => bip([[988, .1], [988, .16]]), fim: () => bip([[523, .16], [523, .16], [784, .2], [1047, .6]]),
  };

  // ------------------------------------------------------------ escolha das músicas
  // usadas: o que já tocou nesta TV, em qualquer dia (evita enquanto houver música nova).
  // sessao: o que já tocou nesta sala, que não volta de jeito nenhum, e quantas vezes cada artista apareceu nesta partida.
  let usadas = []; try { usadas = JSON.parse(B.lembra('usadas')) || []; } catch { }
  let sessao = { cod: '', t: [], f: [], art: {} }; try { const s = JSON.parse(B.lembra('sessao')); if (s && s.art) sessao = s; } catch { }
  const titulo = (t) => B.raiz(t), chave = (x) => x._k || (x._k = titulo(x.t)), nq = new Map(), quem = (a) => { let n = nq.get(a); if (n === undefined) nq.set(a, n = B.norm(a)); return n; };
  const marca = (k) => { usadas = usadas.filter((x) => x !== k).concat(k).slice(-3000); B.lembra('usadas', JSON.stringify(usadas)); };
  const listas = {};
  async function candidatas(cfg) {
    const A = window.ACERVO;
    if (cfg.alvo === 'filme') return A.filmes.filter((m) => A.nivel(m, cfg.dif));
    if (cfg.playlist) {
      const id = cfg.playlist.id; if (!listas[id]) listas[id] = await B.playlist(id);
      if (!listas[id].length) throw new Error('Essa playlist não tem músicas com prévia disponível.');
      return listas[id];
    }
    return A.musicas.filter((m) => A.tem(m, cfg.cats) && (!cfg.decs.length || cfg.decs.includes(A.decada(m.ep))) && A.nivel(m, cfg.dif));
  }
  const acabou = () => Object.assign(new Error('Acabaram as músicas novas dessas escolhas nesta sala. Escolha outros estilos, épocas ou outra dificuldade.'), { fim: true });
  async function sorteia(cfg, nova) {
    if (sessao.cod !== cod) sessao = { cod, t: [], f: [], art: {} }; if (nova) sessao.art = {};
    const todas = await candidatas(cfg), filme = cfg.alvo === 'filme'; if (!todas.length) return null;
    const vez = (nomes) => Math.max(0, ...nomes.map((a) => sessao.art[quem(a)] || 0)), fora = new Set(), adiada = [];
    let erro = null; const jaT = new Set(sessao.t), jaU = new Map(usadas.map((k, i) => [k, i]));      // consultas rápidas: o acervo tem milhares de músicas
    const pronta = (o) => {
      const l = [...new Set(o.nomes.map(quem))]; l.forEach((a) => { sessao.art[a] = (sessao.art[a] || 0) + 1; });
      sessao.t = [...new Set(sessao.t.concat(o.titulos.map(titulo)))]; if (o.m.filme) sessao.f.push(B.norm(o.m.filme)); B.lembra('sessao', JSON.stringify(sessao)); marca(chave(o.x)); return o.m;
    };
    for (let i = 0; i < 14; i++) {
      const livres = todas.filter((x) => !fora.has(x) && !jaT.has(chave(x)) && !(filme && sessao.f.includes(quem(x.f))));
      if (!livres.length) break;
      // primeiro quem ainda não apareceu na partida; entre esses, o que nunca tocou nesta TV; se tudo já tocou um dia, o mais antigo
      const men = livres.reduce((m, x) => Math.min(m, vez([x.a])), 99); if (adiada.length && men >= adiada[0].n) break;
      let l = livres.filter((x) => vez([x.a]) === men); const novas = l.filter((x) => !jaU.has(chave(x)));
      if (novas.length) l = novas; else l = l.sort((a, b) => jaU.get(chave(a)) - jaU.get(chave(b))).slice(0, Math.ceil(l.length / 3));
      // quem tem mais músicas no acervo é mais conhecido e aparece mais, mas até um limite
      const por = {}; l.forEach((x) => { const a = quem(x.a); (por[a] = por[a] || []).push(x); }); const bolsa = []; Object.keys(por).forEach((a) => { for (let n = Math.min(5, por[a].length); n--;) bolsa.push(a); });
      l = por[bolsa[Math.floor(Math.random() * bolsa.length)]];
      const x = l[Math.floor(Math.random() * l.length)]; fora.add(x);
      try {
        let id = x.id; if (!id) { const r = await B.acha(x); if (!r) { console.warn('não achei no Deezer:', x.t, x.a); continue; } id = r.id; }
        const f = await B.faixa(id); if (!f.preview) continue;
        const artistas = [...new Set([f.artist.name, x.a].concat((f.contributors || []).map((c) => c.name)).filter(Boolean))];
        const tit = x.id ? B.limpaTitulo(f.title_short || f.title) : x.t; if (sessao.t.includes(titulo(tit))) continue;
        const o = { x, nomes: artistas, titulos: [x.t, tit], url: f.preview, n: vez(artistas), m: {
          titulo: tit, artista: x.id ? f.artist.name : x.a, filme: filme ? x.f : null,
          ano: x.ano || (x.ep ? null : +(f.release_date || '').slice(0, 4) || null), anoAlbum: !x.ano, capa: f.album && (f.album.cover_big || f.album.cover_medium) || null,
          aceitos: filme ? [x.f].concat(x.al) : cfg.alvo === 'artista' ? [x.a].concat(artistas) : [tit, f.title],
        } };
        if (o.n > men) { adiada.push(o); adiada.sort((p, q) => p.n - q.n); continue; }                  // participação de quem já apareceu: só se não houver outra
        await carrega(o.url); return pronta(o);
      } catch (e) { erro = e; console.warn('música pulada:', x.t, e && e.message); }
    }
    for (const o of adiada) try { await carrega(o.url); return pronta(o); } catch (e) { erro = e; }
    if (!todas.some((x) => !fora.has(x) && !sessao.t.includes(chave(x)) && !(filme && sessao.f.includes(B.norm(x.f)))) && !erro) throw acabou();
    throw erro || new Error('Não consegui encontrar essas músicas no Deezer.');
  }

  // ------------------------------------------------------------ sala
  const base = () => 'salas/' + cod;
  let fila = {}, marcado = false; const enviado = {};
  function envia(p, v) {
    fila[p] = v; if (marcado) return; marcado = true;
    setTimeout(() => { marcado = false; const u = fila; fila = {}; if (saindo) return; db.update(base() + '/views', u).catch((e) => console.warn('[sala] envio', e && e.message)); });
  }
  let pend = false, saindo = false;
  function mudou() {
    if (pend || saindo) return; pend = true;
    Promise.resolve().then(() => {
      pend = false; if (!jogo || saindo) return;
      jogo.jog.forEach((j) => manda(j.uid));
      desenha(); B.lembra('sala', JSON.stringify({ cod, uid: db.uid, em: Date.now(), s: jogo.guarda() }));
    });
  }
  function manda(uid, forca) {
    const v = jogo.ve(uid), semT = JSON.stringify(Object.assign({}, v, { falta: v.falta ? Math.round(v.falta / 1500) : v.falta }));
    if (!forca && enviado[uid] === semT) return; enviado[uid] = semT; v.n = Date.now(); envia(uid + '/s', JSON.stringify(v));
  }
  function antiga() { let s = null; try { s = JSON.parse(B.lembra('sala')); } catch { } return s && s.cod && s.cod === 'M' + window.Sessao.tv() && Date.now() - s.em < 3 * 3600e3 ? s : null; }

  async function abre(volta) {
    $('erro').textContent = 'Abrindo a sala…'; $('nova').disabled = $('volta').disabled = true;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
      db = await B.banco(); const s = antiga();
      if (volta && s && s.uid === db.uid) { const h = await db.get('salas/' + s.cod + '/host'); if (h && h.uid === db.uid) cod = s.cod; }
      if (!cod) volta = false;
      cod = await window.Sessao.abre(db, 'M', !volta);      // o código é o da sessão, igual em todos os jogos
    } catch (e) { $('erro').textContent = e.message || 'Não consegui abrir a sala.'; $('nova').disabled = $('volta').disabled = false; return; }
    jogo = window.__jogo = new window.Jogo({ sorteia, toca, para, som: (n) => SONS[n] && SONS[n](), mudou, menu: irMenu, ordem: (u) => window.Sessao.ordem(u), acel: ACEL });
    if (volta) jogo.retoma(antiga().s);
    const site = new URL('./', location.href).href, link = site + '?sala=' + cod;
    const q = window.qrcode(0, 'M'); q.addData(link); q.make(); $('qr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }).replace(/fill="white"/g, 'fill="none"').replace(/fill="black"/g, 'fill="#17110f"');
    const ent = new URL('../entrar', site).href.replace(/^https?:\/\//, ''), q2 = window.qrcode(0, 'L'); q2.addData(link); q2.make(); $('canto').innerHTML = q2.createSvgTag({ cellSize: 4, margin: 0, scalable: true }) + '<b>' + cod.slice(1) + '</b><span>' + esc(ent) + '</span>';
    $('url').textContent = ent; $('cod').textContent = cod.slice(1); $('sala').innerHTML = 'Para entrar, código <b>' + cod.slice(1) + '</b>';

    db.onChildAdded(base() + '/presenca', (u) => jogo.presenca(u, true));
    db.onChildRemoved(base() + '/presenca', (u) => jogo.presenca(u, false));
    db.onChildAdded(base() + '/inbox', (k, m) => {
      db.remove(base() + '/inbox/' + k);
      if (!m || !m.uid) return; let b; try { b = JSON.parse(m.corpo || '{}'); } catch { return; }
      if (!b || b.jogo !== 'musica') return;
      if (m.tipo === 'join') { const r = jogo.entra(m.uid, b.nome); envia(m.uid + '/r', JSON.stringify({ req: m.req, r })); if (r.ok) manda(m.uid, true); }
      else if (m.tipo === 'action') { if (b.a === 'oi') { if (jogo.j(m.uid)) jogo.presenca(m.uid, true); manda(m.uid, true); } else jogo.acao(m.uid, b); }
    });
    db.onConnected((on) => { $('rede').hidden = on; if (on) { db.onDisconnectUpdate(base() + '/host', { online: false }); db.update(base() + '/host', { online: true }); } });
    try { if (navigator.wakeLock) { const trava = () => document.visibilityState === 'visible' && navigator.wakeLock.request('screen').catch(() => { }); trava(); document.addEventListener('visibilitychange', trava); } } catch { }
    mudou(); anima();
  }

  // ------------------------------------------------------------ tela
  const V = '<svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 6"/></svg>', X = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const av = (j) => `<i class="av" style="background:${j.cor}">${esc([...j.nome][0].toUpperCase())}</i>`;
  const pes = (j, ex) => `<span class="pes ${j.eq === 0 ? 'A' : ''} ${j.on ? '' : 'off'} ${ex || ''}">${av(j)}${esc(j.nome)}`;
  const LADO = ['Lado A', 'Lado B'];
  // relógio analógico: uma volta = 30 s. Claro = até onde o ponteiro pode ir; coral = o que já tocou.
  const xy = (seg, r) => { const a = seg / 30 * 2 * Math.PI; return `${(Math.sin(a) * r).toFixed(2)} ${(-Math.cos(a) * r).toFixed(2)}`; };
  const fatia = (a, b, r) => b - a <= 0 ? '' : b - a >= 29.99 ? `M0 ${-r}A${r} ${r} 0 1 1 0 ${r}A${r} ${r} 0 1 1 0 ${-r}Z` : `M0 0L${xy(a, r)}A${r} ${r} 0 ${b - a > 15 ? 1 : 0} 1 ${xy(b, r)}Z`;
  $('mostrador').innerHTML = '<circle r="99" fill="#17110f"/><circle r="90" fill="#b98372"/><path id="mZona" fill="#f7ecd8"/><path id="mFoi" fill="#f0917a"/>'
    + Array.from({ length: 30 }, (_, i) => `<path d="M${xy(i, 88)}L${xy(i, i % 5 ? 82 : 76)}" stroke="#17110f" stroke-width="${i % 5 ? 2 : 4.5}"/>`).join('')
    + [5, 10, 15, 20, 25, 30].map((n) => { const [x, y] = xy(n, 61).split(' '); return `<text x="${x}" y="${+y + 6}">${n}</text>`; }).join('')
    + '<path id="mFim" stroke="#c22a1c" stroke-width="6" stroke-linecap="round"/><g id="mPont"><path d="M0 17V-74" stroke="#17110f" stroke-width="5.500" stroke-linecap="round"/></g><circle r="8.500" fill="#17110f"/><circle r="3" fill="#f7ecd8"/>';
  const pt = (n) => n + (n === 1 ? ' ponto' : ' pontos');
  let chatK = -1; const msgs = new Map();

  function desenha() {
    const g = jogo, c = g.cfg, f = g.fase, eq = c.formato === 'eq', A = window.ACERVO;
    $('tela').dataset.fase = f; $('canto').hidden = !g.qr; $('abrir').hidden = true; $('lobby').hidden = f !== 'lobby'; $('fim').hidden = f !== 'fim'; $('jogo').hidden = f === 'lobby' || f === 'fim';
    if (f === 'lobby') {
      const que = c.alvo === 'filme' ? '' : c.playlist ? 'playlist ' + c.playlist.nome : [c.cats.length > 6 ? c.cats.length + ' estilos' : c.cats.map((k) => A.cats[k]).join(', ') || 'todos os estilos', c.decs.map((k) => A.decadas[k]).join(', ')].filter(Boolean).join(' · ');
      $('resumo').innerHTML = g.jog.length ? `<b>${c.estilo === 'botao' ? 'Botão' : 'Leilão de tempo'}</b> · ${esc(window.ALVOS[c.alvo])} · ${eq ? 'duas equipes' : 'cada um por si'} · ${c.rodadas} ${c.rodadas === 1 ? 'rodada' : 'rodadas'}${c.dif && c.dif !== 'todas' && !(c.playlist && c.alvo !== 'filme') ? ' · ' + A.dificuldades[c.dif].toLowerCase() : ''}<br>${esc(que)}${g.aviso ? '<br><b>' + esc(g.aviso) + '</b>' : ''}` : 'O primeiro a entrar é o administrador e escolhe como vai ser a partida.';
      const bl = (l) => l.map((j) => pes(j) + (j.uid === g.adm ? ' · administrador' : '') + '</span>').join('');
      $('gente').innerHTML = eq && g.jog.some((j) => j.eq !== null) ? [0, 1].map((e) => `<div class="lado">${LADO[e]}</div>` + bl(g.jog.filter((j) => j.eq === e))).join('') + bl(g.jog.filter((j) => j.eq === null)) : bl(g.jog);
      return;
    }
    if (f === 'fim') return fim();
    const v = g.vez && g.j(g.vez), r = g.res, rev = f === 'revelada';
    $('rod').textContent = `Rodada ${g.rod} de ${c.rodadas}`;
    $('modo').textContent = `${c.estilo === 'botao' ? 'Botão' : 'Leilão de tempo'} · ${window.ALVOS[c.alvo]}`;
    $('mostrador').style.display = rev ? 'none' : ''; $('capa').hidden = !rev; if (rev) $('capa').style.backgroundImage = r.capa ? `url("${r.capa}")` : '';
    const oq = { musica: 'Qual é a música?', artista: 'Quem está cantando?', filme: 'De que filme ou série?' }[c.alvo];
    let t = '', s = '';
    if (f === 'preparando') { t = 'Escolhendo a música…'; }
    else if (f === 'pronta') { t = oq; s = c.estilo === 'botao' ? 'Quem souber, aperta o botão no celular' : 'Quanto menos tempo pedir, mais pontos vale'; }
    else if (f === 'tocando' && c.estilo === 'botao') { t = oq; s = `Vale ${pt(g.vale())} · toque ${g.execs + 1} de 3`; }
    else if (f === 'pausa') { t = 'Vai tocar de novo'; s = 'Ainda dá para apertar o botão'; }
    else if (f === 'pedindo') { t = `${v.nome}, quantos segundos?`; s = g.min > 1 ? `No mínimo ${g.min} s · vale até ${pt(g.vale(g.min))}` : `1 s vale ${pt(g.vale(1))} · 30 s vale ${pt(g.vale(30))}`; }
    else if (f === 'tocando') { t = oq; s = `${v.nome} pediu ${g.seg} s · vale ${pt(g.vale())}`; }
    else if (f === 'respondendo') { t = `${v.nome} está respondendo`; s = `Vale ${pt(g.vale())}`; }
    else if (f === 'errou') { t = 'Não foi dessa vez'; s = c.estilo === 'botao' ? 'A música volta do começo' : g.fila.length ? 'Passa a vez' : 'Ninguém acertou'; }
    else if (rev) { t = r.filme ? r.f : r.t; s = (r.filme ? r.t + ' · ' : '') + r.a + (r.ano ? ' · ' + r.ano : '') + (r.ok ? `<br><b>${esc(r.quem)} fez ${pt(r.p)}${r.eq !== null ? ' para o ' + LADO[r.eq] : ''}</b>` : r.pulou ? '<br><b>A turma pulou. Esta rodada não conta.</b>' : '<br>Ninguém acertou'); }
    $('tit').textContent = t;
    if (rev) { const [a, b] = s.split('<br>'); $('sub').innerHTML = esc(a) + '<br>' + b; } else $('sub').textContent = s;
    $('tit').style.fontSize = t.length > 46 ? '3rem' : t.length > 26 ? '3.8rem' : '';
    const vt = g.podeVotar() ? g.placarVotos() : null; $('voto').hidden = !vt || !vt.l.length;
    if (vt && vt.l.length) $('voto').innerHTML = `<b>${vt.l.length >= vt.p ? 'Vai pular depois desta resposta' : 'Pular a música?'}</b><span>${vt.l.map(av).join('')}${'<i class="av falta"></i>'.repeat(Math.max(0, vt.p - vt.l.length))}</span><em>${vt.l.length} de ${vt.p} ${vt.p === 1 ? 'voto' : 'votos'}</em>`;
    $('relogio').hidden = !(g.ate && (f === 'respondendo' || f === 'pedindo'));
    // mensagens: só mexe no que mudou, para a animação não recomeçar
    if (chatK !== g.k) { chatK = g.k; msgs.clear(); $('chat').innerHTML = ''; }
    g.chat.forEach((m) => {
      const a = JSON.stringify([m.est, m.txt]); let e = msgs.get(m.id); if (e && e.a === a) return;
      if (!e) { e = { el: document.createElement('div') }; msgs.set(m.id, e); $('chat').append(e.el); }
      e.a = a;
      if (m.sis) { e.el.className = 'sis'; e.el.textContent = m.txt; return; }
      const dir = m.eq === null ? g.jog.findIndex((j) => j.uid === m.uid) % 2 === 1 : m.eq === 1;
      e.el.className = `msg ${dir ? 'dir' : ''} ${m.est || ''}`;
      e.el.innerHTML = `<div class="corpo"><div class="quem">${av(m)}${esc(m.nome)}</div>${m.est === 'digitando' ? '<div class="dig"><i></i><i></i><i></i></div>' : `<div class="txt">${esc(m.txt)}</div>`}${m.est === 'certo' ? `<span class="reac">${V}</span>` : m.est === 'errado' ? `<span class="reac">${X}</span>` : ''}</div>`;
    });
    if (eq) $('placar').innerHTML = [0, 1].map((e) => `<div class="equipe ${e ? 'B' : 'A'} ${v && v.eq === e ? 'vez' : ''}"><strong>${LADO[e]}</strong><span>${esc(g.jog.filter((j) => j.eq === e).map((j) => j.nome).join(', '))}</span><b>${g.eqPts[e]}</b></div>`).join('');
    else $('placar').innerHTML = g.jog.slice().sort((a, b) => b.pts - a.pts).map((j) => pes(Object.assign({}, j, { eq: null }), j === v ? 'vez' : '') + ` <b>${j.pts}</b></span>`).join('');
  }
  function fim() {
    const g = jogo, eq = g.cfg.formato === 'eq', ord = g.jog.slice().sort((a, b) => b.pts - a.pts);
    const tops = ord.filter((j) => ord[0] && j.pts === ord[0].pts);
    $('venc').innerHTML = eq ? (g.eqPts[0] === g.eqPts[1] ? 'Deu<br>empate!' : LADO[g.eqPts[0] > g.eqPts[1] ? 0 : 1] + '<br>venceu!') : !ord.length || !ord[0].pts ? 'Ninguém<br>pontuou' : tops.length > 1 ? 'Deu<br>empate!' : esc(ord[0].nome) + '<br>venceu!';
    $('venc').style.fontSize = !eq && ord[0] && ord[0].nome.length > 9 ? '7.4rem' : '';
    $('rank').innerHTML = (eq ? [0, 1].sort((a, b) => g.eqPts[b] - g.eqPts[a]).map((e) => `<li><i class="av" style="background:${e ? '#8b8178' : '#f2b233'}">${'AB'[e]}</i>${LADO[e]}<b>${g.eqPts[e]}</b></li>`).join('') : '')
      + ord.slice(0, eq ? 6 : 9).map((j) => `<li>${av(j)}${esc(j.nome)}<b>${j.pts}</b></li>`).join('');
  }
  let antesB = '';
  function anima() {
    const g = jogo, f = g.fase;
    if (f !== 'lobby' && f !== 'fim' && f !== 'revelada') {
      const toc = f === 'tocando' && tocando, lei = g.cfg.estilo === 'leilao', t = toc ? Math.min(limite, audio.currentTime) : f === 'respondendo' || f === 'errou' ? Math.min(30, audio.currentTime) : 0;
      const de = lei && f === 'pedindo' && g.min > 1 ? g.min : 0, ate = lei && f !== 'pedindo' && g.seg ? g.seg : 30, s = t.toFixed(2) + '|' + de + '|' + ate;   // pedindo: claro = o que ainda dá para pedir
      if (s !== antesB) {
        antesB = s; $('mPont').setAttribute('transform', `rotate(${(t * 12).toFixed(2)})`); $('mFoi').setAttribute('d', fatia(0, t, 90)); $('mZona').setAttribute('d', fatia(de, ate, 90));
        const m = de || (ate < 30 ? ate : 0); $('mFim').setAttribute('d', m ? `M0 0L${xy(m, 88)}` : '');
      }
    }
    if (g.ate) $('relogio').firstElementChild.style.transform = `scaleX(${Math.max(0, Math.min(1, (g.ate - Date.now()) / g.dura))})`;
    requestAnimationFrame(anima);
  }

  // ------------------------------------------------------------ voltar ao menu de jogos
  // na sala e no fim fica à vista; durante a partida só aparece ao mexer no controle ou no mouse
  async function irMenu() {
    const ir = () => { location.href = new URL('../', location.href).href; };
    saindo = true; window.Sessao.fecha(); setTimeout(ir, 1500); para(); if (jogo) { jogo.semTempo(); jogo.k++; } B.lembra('sala', null);
    try { if (db && cod) { await db.cancelOnDisconnect(base() + '/host'); await db.remove(base()); } } catch { }
    ir();
  }
  const bm = $('menu'); let some = null, conf = false;
  const parado = () => !jogo || jogo.fase === 'lobby' || jogo.fase === 'fim';
  const mostra = () => { bm.hidden = false; clearTimeout(some); some = setTimeout(() => { some = null; conf = false; bm.textContent = '☰ Menu de jogos'; }, 5000); };
  setInterval(() => { bm.hidden = !parado() && !some; }, 400);
  ['mousemove', 'keydown', 'touchstart'].forEach((e) => document.addEventListener(e, mostra));
  document.addEventListener('keydown', (e) => { if (!/^Arrow/.test(e.key)) return; const l = [$('volta'), $('nova'), bm].filter((x) => !x.disabled && x.offsetParent); const i = l.indexOf(document.activeElement); if (l.length) l[i < 0 ? 0 : (i + (/Right|Down/.test(e.key) ? 1 : l.length - 1)) % l.length].focus(); });
  bm.onclick = () => { if (!jogo || !jogo.jog.length || conf) return irMenu(); conf = true; bm.textContent = 'Fechar a sala? Aperte de novo'; mostra(); };

  const s = antiga(); if (s) { $('volta').hidden = false; $('volta').textContent = 'Continuar a partida'; $('nova').textContent = 'Começar do zero'; }
  $('nova').onclick = () => abre(false); $('volta').onclick = () => abre(true); (s ? $('volta') : $('nova')).focus();
  // vindo do menu de jogos, já abre a sala com o QR code (a não ser que haja uma partida para continuar)
  if (par.has('abrir') && !s) abre(false);
  // sem um toque antes, alguns navegadores seguram o som: avisa e libera no primeiro OK ou clique
  setInterval(() => { $('som').hidden = !jogo || !ctx || ctx.state === 'running'; }, 500);
  ['keydown', 'pointerdown'].forEach((e) => document.addEventListener(e, () => { if (ctx && ctx.state !== 'running') ctx.resume(); }));
  B.banco().catch(() => { });
})();
