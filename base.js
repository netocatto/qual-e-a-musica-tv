// Peças usadas pela TV e pelo celular: comparação de nomes, Deezer e Firebase.
(function (G) {
  'use strict';

  // ------------------------------------------------------------ comparar nomes
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/&/g, ' e ').replace(/['’`´]/g, '').replace(/[^a-z0-9%]+/g, ' ').trim();
  // "Evidências (Ao Vivo)" vale como "Evidências"; "(I Can't Get No) Satisfaction" vale com e sem o parêntese
  function variantes(t) {
    t = String(t || '');
    const semPar = t.replace(/\([^)]*\)|\[[^\]]*\]/g, ' '), semFeat = semPar.replace(/\b(feat|ft|part)\b\.?.*$/i, ' ');
    const r = [t, semPar, semFeat, semFeat.split(/\s[-–]\s/)[0]].concat(/\s\/\s/.test(semFeat) ? semFeat.split(/\s\/\s/) : []);
    return [...new Set(r.map(norm).filter(Boolean))];
  }
  function lev(a, b) {
    if (a === b) return 0;
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = c;
    }
    return p[b.length];
  }
  const semelhanca = (a, b) => { const n = Math.max(a.length, b.length); return n ? 1 - lev(a, b) / n : 0; };
  const CORTE = 0.9;
  // resposta inteira contra os nomes aceitos
  const acertou = (txt, aceitos) => variantes(txt).some((v) => aceitos.some((a) => variantes(a).some((b) => semelhanca(v, b) >= CORTE)));
  // quanto o que foi digitado combina com um nome já normalizado: 5 igual, 4 começa assim, 3 uma palavra do meio começa assim,
  // 2 tem todas as palavras digitadas ("chitao xororo"), 1 parecido (tolera um erro de digitação), 0 nada a ver
  const LIGA = /^(e|de|da|do|the|a|o|os|as|and|y)$/;
  function nivel(q, nome, torto) {
    if (!q || !nome) return 0;
    if (nome === q) return 5;
    if (q.length < 3) return 0;
    if (nome.startsWith(q)) return 4;
    if ((' ' + nome).includes(' ' + q)) return 3;
    const junto = q.replace(/ /g, ''); if (junto.length >= 4 && nome.replace(/ /g, '').startsWith(junto)) return 3;
    const pal = q.split(' ').filter((p) => !LIGA.test(p)), no = nome.split(' ');
    if (pal.length > 1 && pal.every((p) => { const i = no.findIndex((x) => x.startsWith(p)); if (i < 0) return false; no.splice(i, 1); return true; })) return 2;
    if (!torto || q.length < 5) return 0;
    for (let i = 0; i < nome.length; i++) {
      if (i && nome[i - 1] !== ' ') continue;
      if (nome[i] !== q[0] && nome[i + 1] !== q[1] && nome[i] !== q[1] && nome[i + 1] !== q[0]) continue;
      for (let d = -1; d <= 1; d++) { const p = nome.substr(i, q.length + d); if (p.length >= q.length - 1 && lev(q, p) <= 1) return 1; }
    }
    return 0;
  }
  // "Evidências" e "Evidências (Ao Vivo)" são a mesma opção
  const raiz = (n) => { const v = variantes(n); return v.reduce((a, b) => b.length < a.length ? b : a, v[0] || ''); };
  // itens: [{n: nome mostrado, al: [outros nomes], p: popularidade}]. Quanto mais perto de um nome, menos opções sobram.
  function procura(txt, itens, mais) { const q = norm(txt); if (!q) return []; const l = acha1(q, itens, false, mais); return l.length ? l : acha1(q, itens, true, mais); }
  function acha1(q, itens, torto, mais) {
    const por = new Map();
    for (const it of itens) {
      const no = it.no || (it.no = [norm(it.n)].concat((it.al || []).map(norm))), nv = Math.max(...no.map((a) => nivel(q, a, torto))); if (!nv) continue;
      const r = it.r || (it.r = raiz(it.n)), a = por.get(r), x = { n: it.n, r, nv, p: it.p || 0 };
      if (!a || nv > a.nv || (nv === a.nv && x.p > a.p)) por.set(r, x);
    }
    let l = [...por.values()], max = 10; const top = Math.max(0, ...l.map((x) => x.nv));
    if (top >= 2) l = l.filter((x) => x.nv >= 2);                                // há opções boas: some com as só parecidas
    if (top >= 4 && q.length >= 6) { l = l.filter((x) => x.nv >= 3); max = 8; }   // já dá para reconhecer o nome
    if (top === 5) { l = l.filter((x) => x.nv >= 4); max = 5; }                    // digitou o nome inteiro
    return l.sort((a, b) => b.nv - a.nv || b.p - a.p || a.n.length - b.n.length).slice(0, max + (mais || 0));
  }
  const limpaTitulo = (t) => { const s = String(t).replace(/\s*[([](ao vivo|live|acoustic|acústico|remaster|feat|ft\.|part|mono|stereo|radio|single|album|versão|deluxe|from|theme from|bonus|\d{4})[^)\]]*[)\]]/gi, '').replace(/\s[-–]\s.*(remaster|live|ao vivo|mix|edit|version|versão).*$/i, '').trim(); return s || t; };

  // ------------------------------------------------------------ Deezer (JSONP: o navegador pede direto, sem servidor)
  let seq = 0;
  function dzUma(caminho, par) {
    return new Promise((ok, nao) => {
      const cb = '__dz' + (++seq) + '_' + Math.random().toString(36).slice(2, 7), s = document.createElement('script');
      const fim = () => { clearTimeout(t); s.remove(); G[cb] = () => { }; setTimeout(() => { delete G[cb]; }, 20000); };
      const t = setTimeout(() => { fim(); nao(new Error('O Deezer demorou para responder.')); }, 9000);
      G[cb] = (r) => { fim(); if (r && r.error) { const e = new Error(r.error.message || 'erro no Deezer'); e.cota = r.error.code === 4; nao(e); } else ok(r); };
      s.onerror = () => { fim(); nao(new Error('Sem acesso ao Deezer. Confira a internet.')); };
      s.src = 'https://api.deezer.com/' + caminho + '?' + new URLSearchParams(Object.assign({}, par, { output: 'jsonp', callback: cb }));
      document.head.appendChild(s);
    });
  }
  async function dz(caminho, par) {
    for (let i = 0; ; i++) {
      try { return await dzUma(caminho, par); } catch (e) { if (i >= 2) throw e; await new Promise((r) => setTimeout(r, e.cota ? 2500 : 500)); }
    }
  }
  const RUIM = /karaok|cover|tribut|instrumental|remix|lullaby|made famous|in the style|8.?bit|playback|sped up|slowed|nightcore|piano version|music box|medley|pot.?pourri|prel[uú]dio/i;
  const VIVO = /ao vivo|live|acoustic|ac[uú]stic/i;
  // acha no Deezer a melhor versão de um item do acervo
  async function acha(item) {
    const art = norm(item.a), tits = variantes(item.t);
    const serve = (x) => {
      if (!x.preview || x.readable === false || /\s\/\s/.test(x.title.replace(/\([^)]*\)|\[[^\]]*\]/g, '')) || RUIM.test(x.title) || RUIM.test(x.album && x.album.title)) return 0;
      const a = norm(x.artist.name), v = variantes(x.title);
      if (!(a.includes(art) || art.includes(a))) return 0;
      const igual = v.some((y) => tits.some((z) => semelhanca(y, z) >= CORTE));
      if (!igual && !(item.f && v.some((y) => tits.some((z) => y.includes(z))))) return 0;
      return 1 + (igual ? 4 : 0) + (VIVO.test(x.title + ' ' + (x.album && x.album.title)) ? 0 : 2) + (x.rank || 0) / 1e6;
    };
    for (const q of [`artist:"${item.a}" track:"${item.t.replace(/"/g, '')}"`, item.t.replace(/[()"]/g, ' ') + ' ' + item.a]) {
      const r = await dz('search', { q, limit: 25 });
      const bons = (r.data || []).map((x) => ({ x, p: serve(x) })).filter((o) => o.p).sort((a, b) => b.p - a.p);
      if (bons.length) return bons[0].x;
    }
    return null;
  }
  // link novo da prévia (vence em minutos) e os dados completos da faixa
  const faixa = (id) => dz('track/' + id, {});
  async function playlist(id) {
    const r = await dz('playlist/' + id + '/tracks', { limit: 400 });
    return (r.data || []).filter((x) => x.preview && x.readable !== false).map((x) => ({ id: x.id, t: limpaTitulo(x.title_short || x.title), a: x.artist.name }));
  }
  const idPlaylist = (s) => { const m = /playlist\/(\d+)/.exec(s) || /^\s*(\d{5,})\s*$/.exec(s); return m ? m[1] : null; };

  // ------------------------------------------------------------ Firebase (mesma estrutura do Desenha Aí e do Truco)
  let pronto = null;
  function banco() {
    if (pronto) return pronto;
    pronto = G.__bancoTeste ? G.__bancoTeste() : new Promise((ok, nao) => {
      const fb = G.firebase, par = new URLSearchParams(location.search);
      if (!fb) return nao(new Error('Sem internet para abrir a sala. Confira a conexão.'));
      const nome = par.has('aba') ? 'aba' : '[DEFAULT]';   // login separado: a aba de teste não mexe no login da TV
      const app = fb.apps.find((a) => a.name === nome) || fb.initializeApp(G.FIREBASE_CONFIG, nome), auth = fb.auth(app), db = fb.database(app), P = fb.auth.Auth.Persistence;
      // ?aba=1 trata a aba como outra pessoa (para testar no mesmo computador)
      auth.setPersistence(par.has('aba') ? P.SESSION : P.LOCAL).catch(() => { })
        .then(() => new Promise((r) => { const u = auth.onAuthStateChanged((x) => { u(); r(x); }); }))
        .then((u) => u || auth.signInAnonymously().then((c) => c.user))
        .then((u) => {
          const ref = (p) => db.ref(p), w = (p) => (e) => console.warn('[sala]', p, e && e.message);
          const ouve = (ev, f) => (p, cb) => { const r = ref(p), h = r.on(ev, (s) => f(cb, s), w(p)); return () => r.off(ev, h); };
          ok({
            uid: u.uid, TS: fb.database.ServerValue.TIMESTAMP,
            set: (p, v) => ref(p).set(v), update: (p, v) => ref(p).update(v), push: (p, v) => ref(p).push(v), remove: (p) => ref(p).remove(),
            get: (p) => ref(p).get().then((s) => s.val()),
            onValue: ouve('value', (cb, s) => cb(s.val())), onChildAdded: ouve('child_added', (cb, s) => cb(s.key, s.val())), onChildRemoved: ouve('child_removed', (cb, s) => cb(s.key)),
            onDisconnectRemove: (p) => ref(p).onDisconnect().remove(), onDisconnectUpdate: (p, v) => ref(p).onDisconnect().update(v), cancelOnDisconnect: (p) => ref(p).onDisconnect().cancel(),
            onConnected: (cb) => ouve('value', (c, s) => c(s.val() === true))('.info/connected', cb),
          });
        }).catch((e) => { pronto = null; nao(new Error('Não consegui conectar: ' + (e && e.message || 'erro'))); });
    });
    return pronto;
  }

  const lembra = (k, v) => { try { if (v === undefined) return localStorage.getItem('qm_' + k); if (v === null) localStorage.removeItem('qm_' + k); else localStorage.setItem('qm_' + k, v); } catch { } return null; };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  G.Base = { norm, variantes, raiz, semelhanca, acertou, procura, RUIM, limpaTitulo, dz, acha, faixa, playlist, idPlaylist, banco, lembra, esc };
})(typeof window !== 'undefined' ? window : globalThis);
