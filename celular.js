// O celular: entra na sala, configura (administrador), aperta o botão, pede tempo e responde.
(function () {
  'use strict';
  const B = window.Base, A = window.ACERVO, esc = B.esc, $ = (i) => document.getElementById(i), app = $('app');
  const par = new URLSearchParams(location.search);
  const ALVOS = { musica: 'Nome da música', artista: 'Nome do artista', filme: 'Filmes e séries' }, LADO = ['Lado A', 'Lado B'];
  let db = null, cod = limpa(par.get('sala')), v = null, desde = 0, host, seg = null, texto = '', enviando = null, extras = [], poolPl = { id: null, l: [] }, telaK = '', unsub = [], entrou = false, plRes = null, ultN = 0, confirma = null;
  function limpa(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5); }
  const status = (t) => { $('status').textContent = t || ''; };
  const av = (n, c) => `<i class="av" style="background:${esc(c)}">${esc([...n][0].toUpperCase())}</i>`;
  const pt = (n) => n + (n === 1 ? ' ponto' : ' pontos');
  const noh = () => 'salas/' + cod;
  const pede = (tipo, b) => { b.jogo = 'musica'; const m = { uid: db.uid, tipo, corpo: JSON.stringify(b) }; if (tipo === 'join') m.req = Math.random().toString(36).slice(2, 10); db.push(noh() + '/inbox', m).catch(() => status('Não consegui enviar. Confira a internet.')); return m.req; };
  const acao = (b) => { if (v && b.k === undefined) b.k = v.k; pede('action', b); };
  const vibra = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch { } };

  // ------------------------------------------------------------ entrar
  const nomeSalvo = () => window.Sessao.nome();
  function telaEntrar(erro) {
    entrou = false; telaK = 'entrar'; $('topo').hidden = true;
    app.innerHTML = `<h1>Qual é<br>a música?</h1>
      <form id="f" style="display:grid;gap:14px">
        <div ${cod.length === 5 && !erro ? 'hidden' : ''}><label for="cod">Código que aparece na TV</label><input id="cod" type="text" maxlength="4" autocomplete="off" autocapitalize="characters" value="${esc(cod.slice(-4))}"></div>
        <div><label for="nome">Seu nome</label><input id="nome" type="text" maxlength="14" autocomplete="off" value="${esc(nomeSalvo())}"></div>
        <p class="erro" id="er" role="alert">${esc(erro || '')}</p>
        <button class="pri">Entrar</button></form>
      <div class="pe"><a href="../entrar/"><button class="lin" type="button" tabindex="-1">Digitar outro código</button></a><a href="tv.html"><button class="lin" type="button" tabindex="-1">Esta tela é a TV</button></a></div>`;
    $('f').onsubmit = async (e) => {
      e.preventDefault(); const nome = $('nome').value.trim(), dig = limpa($('cod').value), c = cod.length === 5 && dig === cod.slice(1) ? cod : dig, bt = $('f').querySelector('.pri');
      if (c.length < 4) return $('er').textContent = 'Digite o código de 4 letras que aparece na TV.';
      if (!nome) return $('er').textContent = 'Digite seu nome.';
      if (c.length === 4) { window.Sessao.nome(nome); return window.Sessao.entrar(c); }
      window.Sessao.nome(nome); bt.disabled = true; bt.textContent = 'Entrando…'; $('er').textContent = '';
      try { await entra(c, nome); } catch (x) { if (telaK === 'entrar') telaEntrar(x.message); }
    };
  }
  async function entra(c, nome) {
    db = await B.banco();
    const h = await db.get('salas/' + c + '/host').catch(() => null);
    if (!h) throw new Error('Sala ' + c.slice(1) + ' não encontrada. Confira o código na TV.');
    cod = c; unsub.forEach((u) => u()); unsub = []; v = null; ultN = 0; const eu = noh() + '/views/' + db.uid;
    const req = pede('join', { nome });
    await new Promise((ok, nao) => {
      const t = setTimeout(() => { u(); nao(new Error('A TV não respondeu. O jogo está aberto nela?')); }, 12000);
      const u = db.onValue(eu + '/r', (s) => { let r; try { r = JSON.parse(s); } catch { } if (!r || r.req !== req) return; clearTimeout(t); setTimeout(() => u()); r.r.erro ? nao(new Error(r.r.erro)) : ok(); });
    });
    entrou = true; window.Sessao.lembra(cod); B.lembra('cel', JSON.stringify({ cod, em: Date.now() })); try { const q = new URLSearchParams(location.search); q.set('sala', cod); history.replaceState(null, '', '?' + q); } catch { }
    const pres = () => { const p = noh() + '/presenca/' + db.uid; db.onDisconnectRemove(p); db.set(p, true); };
    unsub.push(db.onValue(eu + '/s', (s) => { let n; try { n = JSON.parse(s); } catch { } if (!n || n.n < ultN) return; ultN = n.n; desde = Date.now(); const a = v; v = n; novo(a); }));
    unsub.push(db.onValue(noh() + '/host', (x) => { host = x; if (!x) { fora('A sala foi fechada na TV.'); } else status(x.online === false ? 'A TV está desconectada. Esperando voltar…' : ''); }));
    unsub.push(db.onConnected((on) => { if (on) { pres(); pede('action', { a: 'oi' }); if (host && host.online !== false) status(''); } else status('Sem internet. Tentando voltar…'); }));
    trava();
  }
  function fora(msg) { if (!entrou) return; unsub.forEach((u) => u()); unsub = []; B.lembra('cel', null); status(''); v = null; telaEntrar(msg); }
  const trava = () => { try { if (document.visibilityState === 'visible' && navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => { }); } catch { } };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && entrou) { trava(); pede('action', { a: 'oi' }); } });

  // ------------------------------------------------------------ nomes para a lista de respostas
  function pool() {
    const a = v.cfg.alvo; if (a === 'filme') return A.nomesFilmes;
    if (fixos.a !== a || fixos.l !== poolPl.l) { const n = (x) => ({ n: a === 'artista' ? x.a : x.t, p: 1e9 }); fixos = { a, l: poolPl.l, v: A.musicas.map(n).concat(poolPl.l.map(n)) }; }
    return fixos.v.concat(extras);
  }
  function carregaPlaylist() {
    const p = v.cfg.playlist; if (!p || poolPl.id === p.id) return; poolPl = { id: p.id, l: [] };
    B.playlist(p.id).then((l) => { if (poolPl.id === p.id) poolPl.l = l; }).catch(() => { poolPl.id = null; });
  }
  // A lista só muda de ordem quando a pessoa digita. O que chega depois do Deezer entra embaixo, sem mexer no que já está na tela.
  let tb = null, pedido = 0, naTela = [], dedo = false, espera = null, fixos = {}; const achados = {};
  function buscaFora() {
    clearTimeout(tb); const n = ++pedido, q = B.norm(texto), al = v.cfg.alvo, ch = al + '|' + q; buscando(false); if (al === 'filme' || q.length < 3 || achados[ch]) return;
    buscando(true);
    tb = setTimeout(async () => {
      let l = [];
      try {
        const r = await B.dz(al === 'artista' ? 'search/artist' : 'search/track', { q: texto.trim(), limit: 40 });
        l = (r.data || []).map((x) => al === 'artista' ? { n: x.name, p: x.nb_fan || 0, ok: x.nb_fan === undefined || x.nb_fan >= 300 } : { n: B.limpaTitulo(x.title_short || x.title), p: x.rank || 0, ok: !/\s\/\s/.test(x.title) && !B.RUIM.test(x.title + ' ' + (x.artist && x.artist.name)) && (x.rank === undefined || x.rank >= 50000) })
          .filter((x) => x.ok && x.n && !B.RUIM.test(x.n)); achados[ch] = 1;
      } catch { }
      extras = extras.concat(l).slice(-600); if (n !== pedido) return;
      buscando(false); if (dedo) espera = completa; else completa();
    }, 250);
  }
  const buscando = (s) => { const e = $('bus'); if (e) e.textContent = s ? 'Procurando mais opções…' : B.norm(texto).length >= 3 && !naTela.length ? 'Nada parecido. Confira a escrita ou toque em Enviar assim.' : ''; };
  const opcao = (x) => `<button type="button" data-r="${esc(x.n)}">${esc(x.n)}</button>`;
  function lista() {                                   // a pessoa digitou: monta de novo
    const el = $('lista'); if (!el) return; naTela = B.procura(texto, pool()); el.innerHTML = naTela.map(opcao).join(''); $('env').disabled = B.norm(texto).length < 2; $('env').dataset.r = texto.trim();
  }
  function completa() {                                // chegou resultado novo: só acrescenta no fim
    const el = $('lista'); if (!el) return; const ja = new Set(naTela.map((x) => x.r)), l = B.procura(texto, pool(), 60).filter((x) => !ja.has(x.r)).slice(0, Math.max(3, 10 - naTela.length));
    naTela = naTela.concat(l); el.insertAdjacentHTML('beforeend', l.map(opcao).join('')); buscando(false);
  }
  const soltou = () => { dedo = false; const f = espera; espera = null; if (f) setTimeout(() => { if (!dedo) f(); }, 60); };
  ['pointerup', 'pointercancel'].forEach((e) => document.addEventListener(e, soltou));

  // ------------------------------------------------------------ telas
  function novo(antes) {
    if (v.f === 'fora') return fora('Você saiu da sala. Entre de novo se quiser.');
    carregaPlaylist();
    if (!antes || antes.k !== v.k) { seg = null; extras = []; texto = ''; enviando = null; confirma = null; }
    if (v.vez && v.vez.eu && !(antes && antes.vez && antes.vez.eu)) vibra(80);
    if (v.f === 'revelada' && antes && antes.f !== 'revelada' && v.res.quem === v.eu.nome) vibra([60, 60, 160]);
    if (!v.vez || !v.vez.eu) { enviando = null; texto = ''; }
    desenha();
  }
  function desenha() {
    const e = v.eu, c = v.cfg, eq = c.formato === 'eq';
    $('topo').hidden = false;
    $('topo').innerHTML = `${av(e.nome, e.cor)}<span>${esc(e.nome)}${eq && e.eq !== null ? ' · ' + LADO[e.eq] : ''}</span>${v.f === 'lobby' ? '' : `<b>${eq && e.eq !== null ? v.eqp[e.eq] : e.pts}</b>`}`;
    const minha = v.vez && v.vez.eu, responde = minha && (v.f === 'respondendo' || (v.f === 'tocando' && c.estilo === 'leilao'));
    if (v.f === 'lobby') return telaLobby();
    if (v.f === 'fim') return telaFim();
    if (responde && !enviando) return telaResponde();
    if (minha && v.f === 'pedindo') return telaPede();
    telaK = v.f; let h = '';
    if (v.f === 'revelada') {
      const r = v.res;
      h = `<div class="meio">${r.capa ? `<div class="capa" style="background-image:url('${esc(r.capa)}')"></div>` : ''}<h2>${esc(r.filme ? r.f : r.t)}</h2><p>${esc((r.filme ? r.t + ' · ' : '') + r.a)}</p><p><b>${r.ok ? (r.quem === e.nome ? 'Você acertou e fez ' : esc(r.quem) + ' fez ') + pt(r.p) : r.pulou ? 'A turma pulou. Esta rodada não conta.' : 'Ninguém acertou'}</b></p>${e.adm ? `<button class="pri" data-a="prox">${v.rod >= c.rodadas && !r.pulou ? 'Ver o resultado' : 'Próxima música'}</button>` : ''}</div>`;
    } else if (e.esp) {
      h = `<div class="meio"><h2>Você já está na sala!</h2><p>A partida já começou. Você entra ${v.rod >= c.rodadas ? 'na próxima partida' : 'na próxima música'}.</p></div>`;
    } else if (c.estilo === 'botao') {
      const t = v.ap ? 'Eu sei!' : v.f === 'respondendo' ? (minha ? 'Conferindo…' : esc(v.vez.n) + ' está respondendo') : v.bloq && v.f !== 'preparando' ? 'Espere outro tentar' : v.f === 'errou' ? 'Vai tocar de novo' : 'Prepare-se';
      h = `<div class="meio"><button id="apertar" ${v.ap ? '' : 'disabled'}>${t}</button>${v.dica ? botaoDica() : ''}</div>`;
    } else {
      h = `<div class="meio"><h2>${minha ? 'Conferindo…' : v.vez ? (v.f === 'pedindo' ? `${esc(v.vez.n)} está escolhendo o tempo` : `${esc(v.vez.n)} está tentando com ${v.seg} s`) : v.f === 'errou' ? 'Não foi dessa vez' : 'Prepare-se'}</h2><p>Fique de olho na TV.</p></div>`;
    }
    app.innerHTML = h + btVoto() + (e.adm && v.f !== 'revelada' ? `<div class="pe">${btQR()}${v.f === 'preparando' ? '' : '<button class="lin" data-a="pula">Pular agora, sem votação</button>'}${sair()}</div>` : e.adm ? `<div class="pe">${btQR()}${sair()}</div>` : '');
    const b = $('apertar'); if (b) b.onpointerdown = (ev) => { ev.preventDefault(); if (b.disabled) return; b.disabled = true; b.textContent = 'Foi!'; vibra(40); acao({ a: 'aperta' }); setTimeout(() => { if (v && v.ap && $('apertar') === b) desenha(); }, 2500); };
    if (b) b.onclick = (ev) => { if (ev.detail === 0) b.onpointerdown(ev); };   // teclado
  }
  const sair = () => confirma === 'lobby' ? '<button data-a="lobby">Encerrar mesmo</button><button class="lin" data-x="nao">Continuar jogando</button>' : '<button class="lin" data-x="lobby">Encerrar partida</button>';
  const btQR = () => `<button class="lin" data-a="qr">${v.qr ? 'Esconder QR code da TV' : 'Mostrar QR code na TV'}</button>`;
  const btVoto = () => v.vt ? `<button class="voto" data-a="vota" aria-pressed="${!!v.vt.eu}">${v.vt.eu ? 'Você votou para pular' : 'Votar para pular a música'}<small>${v.vt.n} de ${v.vt.p} ${v.vt.p === 1 ? 'voto' : 'votos'}${v.vt.eu ? ' · toque para tirar o seu' : ''}</small></button>` : '';
  const btMenu = () => confirma === 'menu' ? '<button data-a="menu">Fechar a sala e ir ao menu</button><button class="lin" data-x="nao">Ficar aqui</button>' : '<button class="lin" data-x="menu">Voltar ao menu de jogos na TV</button>';
  const botaoDica = () => `<button data-a="dica">Pedir dica (vale metade dos pontos)</button>`;
  const relogio = () => v.falta !== null ? '<div class="relogio"><i></i></div>' : '';

  function telaResponde() {
    const al = v.cfg.alvo, t = { musica: 'Qual é a música?', artista: 'Quem está cantando?', filme: 'Qual filme ou série?' }[al];
    if (telaK !== 'resp') {
      telaK = 'resp';
      app.innerHTML = `<h2>${t}</h2><div id="rl"></div><div class="lin-r"><input id="r" type="text" aria-label="Sua resposta" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Digite 3 letras e escolha"><button type="button" id="env" disabled>Enviar assim</button></div><div id="dk"></div><div id="lista"></div><p id="bus" role="status"></p>`;
      $('r').value = texto; $('r').oninput = () => { if ($('r').value === texto) return; texto = $('r').value; lista(); buscaFora(); };   // o teclado do Android repete o aviso ao fechar
      $('lista').onpointerdown = () => { dedo = true; }; $('lista').onmousedown = (ev) => ev.preventDefault();      // tocar numa opção não fecha o teclado, que mudaria tudo de lugar
      lista(); buscaFora(); $('r').focus();
    }
    $('rl').innerHTML = relogio(); const dk = v.dica ? botaoDica() : ''; if ($('dk').dataset.h !== dk) { $('dk').dataset.h = dk; $('dk').innerHTML = dk; }
  }
  function telaPede() {
    telaK = 'pede'; if (seg === null || seg < v.min) seg = Math.max(v.min, seg || 0) || 1;
    app.innerHTML = `${relogio()}<div class="meio"><h2>Quantos segundos você precisa?</h2><div class="segs"><span id="sg"></span><small>s</small></div><p id="vale"></p>
      <div class="ajusta"><button data-d="-1" aria-label="Menos um segundo">−</button><input id="faixa" type="range" aria-label="Segundos" min="${v.min}" max="30" step="1" ${v.min >= 30 ? 'disabled' : ''}><button data-d="1" aria-label="Mais um segundo">+</button></div>
      ${v.min > 1 ? `<p>Quem veio antes pediu ${v.min} s. Não dá para pedir menos.</p>` : ''}<button class="pri" id="ouvir"></button>${v.dica ? botaoDica() : ''}</div>${btVoto()}`;
    const p = () => { $('sg').textContent = seg; $('faixa').value = seg; $('vale').textContent = 'Vale ' + pt(Math.max(1, Math.ceil((31 - seg) / Math.pow(2, v.dicas)))); $('ouvir').textContent = `Ouvir ${seg} ${seg === 1 ? 'segundo' : 'segundos'}`; };
    $('faixa').oninput = () => { seg = +$('faixa').value; p(); };
    app.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { seg = Math.max(v.min, Math.min(30, seg + +b.dataset.d)); p(); }; });
    $('ouvir').onclick = () => { $('ouvir').disabled = true; acao({ a: 'pede', s: seg }); }; p();
  }
  const gente = (tira) => `<ul class="gente">${v.jog.map((j, i) => `<li class="${j.on ? '' : 'off'}">${av(j.n, j.c)}${esc(j.n)}${j.e !== null && v.cfg.formato === 'eq' ? ' · ' + LADO[j.e] : ''}${tira && !j.eu ? `<button class="lin" data-t="${i}">Tirar</button>` : ''}</li>`).join('')}</ul>`;
  const op = (k, val, rot, sub) => `<button type="button" data-c="${k}" data-v="${val}" aria-pressed="${v.cfg[k] === val}">${rot}${sub ? `<small>${sub}</small>` : ''}</button>`;
  const chip = (k, val, rot) => `<button type="button" data-m="${k}" data-v="${val}" aria-pressed="${v.cfg[k].includes(val)}">${rot}</button>`;
  function quantas() {                                 // quanta música há com o que foi marcado
    const c = v.cfg, l = A.musicas.filter((m) => A.tem(m, c.cats) && (!c.decs.length || c.decs.includes(A.decada(m.ep))) && A.nivel(m, c.dif)), ar = new Set(l.map((m) => m.a)).size;
    const t = !l.length ? 'Nenhuma música com essas escolhas. Marque mais um estilo ou época, ou mude a dificuldade.' : l.length < c.rodadas ? `Só ${l.length} ${l.length === 1 ? 'música' : 'músicas'} para ${c.rodadas} rodadas. Marque mais um estilo ou época, ou mude a dificuldade.` : `${l.length} músicas de ${ar} artistas.` + (ar < c.rodadas ? ' Com tantas rodadas, alguns artistas vão se repetir.' : '');
    return `<p class="quantas" role="status">${t}</p>`;
  }
  function telaLobby() {
    const c = v.cfg, rola = window.scrollY, foco = document.activeElement && document.activeElement.id, pq = $('pl') ? $('pl').value : '';
    if (!v.eu.adm) {
      telaK = 'lobby'; app.innerHTML = `<div class="meio"><h2>Você entrou!</h2><p>${esc(v.adm || 'O administrador')} está escolhendo como vai ser a partida.</p></div>${gente()}<div class="pe"><button class="lin" data-a="sai">Sair da sala</button></div>`; return;
    }
    telaK = 'adm';
    app.innerHTML = `<h2>Você é o administrador</h2>
      <div><span class="rot">Quem joga contra quem</span><div class="dois">${op('formato', 'ind', 'Individual', 'Cada um por si')}${op('formato', 'eq', 'Equipes', 'Sorteio em dois lados')}</div></div>
      <div><span class="rot">Estilo</span><div class="dois">${op('estilo', 'botao', 'Botão', 'Quem apertar primeiro responde')}${op('estilo', 'leilao', 'Leilão de tempo', 'Menos segundos, mais pontos')}</div></div>
      <div><span class="rot">O que adivinhar</span><div class="ops">${Object.keys(ALVOS).map((k) => op('alvo', k, ALVOS[k])).join('')}</div></div>
      ${c.alvo === 'filme' ? '' : c.playlist ? `<div><span class="rot">Músicas</span><p>Playlist “${esc(c.playlist.nome)}”</p><div class="ops"><button type="button" data-x="semPl">Voltar para as categorias</button></div></div>`
        : `<div><span class="rot">Categorias</span><p>Sem marcar nada, entram todas.</p>${Object.keys(A.grupos).map((g) => `<div class="grupo"><b>${g}</b>${A.grupos[g].length > 1 ? `<button type="button" class="lin" data-g="${g}">${A.grupos[g].every((k) => c.cats.includes(k)) ? 'Desmarcar todas' : 'Marcar todas'}</button>` : ''}</div><div class="ops">${A.grupos[g].map((k) => chip('cats', k, A.cats[k])).join('')}</div>`).join('')}<div class="grupo"><b>Época</b></div><div class="ops">${Object.keys(A.decadas).map((k) => chip('decs', k, A.decadas[k])).join('')}</div>${quantas()}</div>
        <div><label for="pl">Ou use uma playlist do Deezer</label><input id="pl" type="text" autocomplete="off" placeholder="Cole o link ou busque pelo nome"><div class="ops"><button type="button" data-x="busca">Procurar playlist</button></div><div id="plr"></div></div>`}
      ${c.playlist && c.alvo !== 'filme' ? '' : `<div><span class="rot">Dificuldade</span><p>Pela fama de cada ${c.alvo === 'filme' ? 'filme' : 'música'}, de qualquer época.</p><div class="ops">${Object.keys(A.dificuldades).map((k) => op('dif', k, A.dificuldades[k])).join('')}</div></div>`}
      <div><span class="rot">Rodadas</span><div class="num"><button type="button" data-r1="-1" aria-label="Menos uma rodada">−</button><output>${c.rodadas}</output><button type="button" data-r1="1" aria-label="Mais uma rodada">+</button></div></div>
      <div><span class="rot">Tempo para responder</span><div class="ops">${[10, 15, 20, 30].map((n) => op('tempo', n, n + ' s')).join('')}</div></div>
      <div><span class="rot">Dicas</span><div class="ops">${op('dicas', true, 'Com dicas')}${op('dicas', false, 'Sem dicas')}</div></div>
      <div><span class="rot">Na sala</span>${gente(true)}${c.formato === 'eq' ? '<div class="ops"><button type="button" data-a="equipes">Sortear equipes</button></div>' : ''}</div>
      ${v.aviso ? `<p class="erro" role="alert">${esc(v.aviso)}</p>` : ''}
      <button class="pri" data-a="inicia">Começar a partida</button>${btMenu()}`;
    if ($('pl')) { $('pl').value = pq; if (foco === 'pl') $('pl').focus(); mostraPl(); }
    window.scrollTo(0, rola);
  }
  function mostraPl() { const el = $('plr'); if (!el || !plRes) return; el.innerHTML = plRes.msg ? `<p class="erro">${esc(plRes.msg)}</p>` : `<div class="ops">${plRes.l.map((p, i) => `<button type="button" data-p="${i}">${esc(p.nome)} · ${p.n} músicas</button>`).join('')}</div>`; }
  async function buscaPl() {
    const t = $('pl').value.trim(); if (!t) return; plRes = { msg: 'Procurando…' }; mostraPl();
    try {
      const id = B.idPlaylist(t);
      if (id) { const p = await B.dz('playlist/' + id, { limit: 1 }); plRes = null; $('pl').value = ''; return acao({ a: 'cfg', c: { playlist: { id: p.id, nome: p.title } } }); }
      if (/deezer\.|https?:/i.test(t)) plRes = { msg: 'Esse link é encurtado ou não é de playlist. Busque a playlist pelo nome, ou abra o link e copie o endereço que tem “/playlist/”.' };
      else { const r = await B.dz('search/playlist', { q: t, limit: 8 }); const l = (r.data || []).filter((p) => p.nb_tracks >= 5).map((p) => ({ id: p.id, nome: p.title, n: p.nb_tracks })); plRes = l.length ? { l } : { msg: 'Não achei nenhuma playlist com esse nome.' }; }
    } catch (e) { plRes = { msg: 'Não consegui abrir essa playlist. Ela é pública?' }; }
    mostraPl();
  }
  function telaFim() {
    telaK = 'fim'; const eq = v.cfg.formato === 'eq', o = v.jog.slice().sort((a, b) => b.p - a.p), emp = v.eqp[0] === v.eqp[1];
    const t = eq ? (emp ? 'Deu empate!' : LADO[v.eqp[0] > v.eqp[1] ? 0 : 1] + ' venceu!') : !o[0].p ? 'Ninguém pontuou' : o[1] && o[1].p === o[0].p ? 'Deu empate!' : o[0].eu ? 'Você venceu!' : esc(o[0].n) + ' venceu!';
    app.innerHTML = `<h2>${t}</h2>${v.aviso ? `<p class="erro" role="alert">${esc(v.aviso)}</p>` : ''}${eq ? `<p><b>Lado A ${v.eqp[0]} × ${v.eqp[1]} Lado B</b></p>` : ''}<ul class="gente">${o.map((j) => `<li>${av(j.n, j.c)}${esc(j.n)}<b>${j.p}</b></li>`).join('')}</ul>${v.eu.adm ? '<button class="pri" data-a="inicia">Jogar de novo</button><button data-a="lobby">Mudar as regras</button>' + btQR() + btMenu() : '<p>O administrador pode começar outra partida.</p>'}`;
  }

  app.addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b || !v) return; const d = b.dataset;
    if (d.r !== undefined && (b.closest('#lista') || b.id === 'env')) { enviando = d.r; acao({ a: 'resp', v: d.r }); const k = v.k; desenha(); setTimeout(() => { if (enviando === d.r && v && v.k === k && v.vez && v.vez.eu) { enviando = null; desenha(); } }, 3000); return; }
    if (d.a) { if (d.a !== 'equipes') b.disabled = true; confirma = null; acao({ a: d.a }); return; }
    if (d.t) return acao({ a: 'tira', i: +d.t });
    if (d.c) { const val = d.c === 'dicas' ? d.v === 'true' : d.c === 'tempo' ? +d.v : d.v; v.cfg[d.c] = val; telaLobby(); return acao({ a: 'cfg', c: { [d.c]: val } }); }
    if (d.g) { const g = A.grupos[d.g], l = v.cfg.cats, n = g.every((k) => l.includes(k)) ? l.filter((k) => !g.includes(k)) : l.concat(g.filter((k) => !l.includes(k))); v.cfg.cats = n; telaLobby(); return acao({ a: 'cfg', c: { cats: n } }); }
    if (d.m) { const l = v.cfg[d.m]; v.cfg[d.m] = l.includes(d.v) ? l.filter((x) => x !== d.v) : l.concat(d.v); const n = v.cfg[d.m]; telaLobby(); return acao({ a: 'cfg', c: { [d.m]: n } }); }
    if (d.r1) { v.cfg.rodadas = Math.max(1, Math.min(50, v.cfg.rodadas + +d.r1)); telaLobby(); return acao({ a: 'cfg', c: { rodadas: v.cfg.rodadas } }); }
    if (d.p) { const p = plRes.l[d.p]; plRes = null; return acao({ a: 'cfg', c: { playlist: { id: p.id, nome: p.nome } } }); }
    if (d.x === 'busca') return buscaPl();
    if (d.x === 'semPl') return acao({ a: 'cfg', c: { playlist: null } });
    if (d.x === 'lobby') { confirma = 'lobby'; return desenha(); }
    if (d.x === 'menu') { confirma = 'menu'; return desenha(); }
    if (d.x === 'nao') { confirma = null; return desenha(); }
  });
  app.addEventListener('keydown', (e) => { if (e.target.id === 'pl' && e.key === 'Enter') buscaPl(); });
  setInterval(() => { const i = app.querySelector('.relogio i'); if (i && v && v.falta !== null) { const tot = v.f === 'pedindo' ? 25000 : v.cfg.tempo * 1000 + 700; i.style.transform = `scaleX(${Math.max(0, Math.min(1, (v.falta - (Date.now() - desde)) / tot))})`; } }, 100);

  // volta sozinho se a página recarregar no meio do jogo
  let ant = null; try { ant = JSON.parse(B.lembra('cel')); } catch { }
  if (cod.length === 4) return window.Sessao.entrar(cod);
  telaEntrar(); if (cod) B.banco().then((d) => window.Sessao.segue(d, cod)).catch(() => { });
  if (cod && window.Sessao.conhece(cod) && nomeSalvo()) { status('Entrando…'); entra(cod, nomeSalvo()).then(() => { if (host) status(''); }).catch((e) => { status(''); if (telaK === 'entrar') telaEntrar(e.message); }); } else
  if (ant && Date.now() - ant.em < 3 * 3600e3 && nomeSalvo() && ant.cod.length === 5 && (!cod || cod === ant.cod) && !par.has('aba')) {
    status('Voltando para a sala…'); entra(ant.cod, nomeSalvo()).then(() => { if (host) status(''); }).catch(() => { status(''); B.lembra('cel', null); });
  } else B.banco().catch(() => { });
})();
