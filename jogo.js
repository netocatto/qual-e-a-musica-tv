// Regras do jogo. Roda na TV; não sabe nada de tela, som ou internet.
// d (dependências): sorteia(cfg) → música | null, toca(seg, aoAcabar), para(), som(nome), mudou()
(function (G) {
  'use strict';
  const B = G.Base;
  const EXECS = 3, MAX = 30, PTS_BOTAO = 10;
  const T = { pronta: 3000, pausa: 2500, errou: 2400, pedindo: 25000, revelada: 14000, admFora: 45000, qr: 45000, pulou: 5000 }, QUORUM = .75;
  const CORES = ['#f2b233', '#7fc6c2', '#f08a6b', '#b9d16f', '#e7a0c4', '#8fb4e8', '#d9c3a0', '#c9a3ee', '#6fcf97', '#f4d35e', '#ee9b9b', '#a5b1bd'];
  const ALVOS = { musica: 'Nome da música', artista: 'Nome do artista', filme: 'Filmes e séries' };
  const mistura = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  class Jogo {
    constructor(d) {
      this.d = d; this.x = d.acel || 1; this.fase = 'lobby'; this.jog = []; this.adm = null;
      this.cfg = { formato: 'ind', estilo: 'botao', alvo: 'musica', cats: [], decs: [], playlist: null, rodadas: 10, tempo: 15, dicas: true, dif: 'todas' };
      this.rod = 0; this.eqPts = [0, 0]; this.rep = [0, 0]; this.chat = []; this.k = 0; this.zera();
    }
    zera() { this.m = null; this.vez = null; this.atual = null; this.bloq = null; this.execs = 0; this.erros = 0; this.dicas = 0; this.min = 1; this.seg = null; this.fila = []; this.res = null; this.chat = []; this.votos = []; this.pulada = false; }
    espera(ms, f) { clearTimeout(this._t); ms *= this.x; this.ate = Date.now() + ms; this.dura = ms; this._t = setTimeout(f, ms); }
    semTempo() { clearTimeout(this._t); this.ate = null; }
    vai(f) { this.fase = f; this.d.mudou(); setTimeout(() => this.confereVotos()); }
    j(uid) { return this.jog.find((x) => x.uid === uid); }
    on() { return this.jog.filter((x) => x.on); }
    unidade(j) { return this.cfg.formato === 'eq' ? 'eq' + j.eq : j.uid; }
    // quem chega no meio da partida espera: só entra de verdade na próxima música
    ativos() { return this.jog.filter((x) => x.on && !x.esp); }
    libera() { this.jog.forEach((j) => { j.esp = false; }); }
    mostraQR(on) { clearTimeout(this._qr); this.qr = !!on; if (on) this._qr = setTimeout(() => { this.qr = false; this.d.mudou(); }, T.qr); this.d.mudou(); }
    unidadesOn() { return new Set(this.ativos().map((j) => this.unidade(j))); }
    // votação para pular: com 75% de quem está jogando, a música muda e a rodada não é gasta
    podeVotar() { return !!this.m && this.emJogo() && this.fase !== 'preparando' && this.fase !== 'revelada'; }
    placarVotos() { const l = this.ativos(); return { l: l.filter((j) => this.votos.includes(j.uid)), p: Math.max(1, Math.ceil(l.length * QUORUM)) }; }
    vota(j, k) {
      if (k !== this.k || j.esp || !this.podeVotar()) return;
      if (this.votos.includes(j.uid)) this.votos = this.votos.filter((u) => u !== j.uid); else this.votos.push(j.uid);
      this.d.mudou(); this.confereVotos();
    }
    confereVotos() {                                   // quem está respondendo termina antes
      if (!this.podeVotar() || this.atual || !this.votos.length) return; const v = this.placarVotos(); if (v.l.length < v.p) return;
      this.pulada = true; this.revela(null);
    }
    emJogo() { return this.fase !== 'lobby' && this.fase !== 'fim'; }

    // ------------------------------------------------------------ pessoas
    entra(uid, nome) {
      nome = String(nome || '').replace(/\s+/g, ' ').trim().slice(0, 14);
      if (!nome) return { erro: 'Digite seu nome.' };
      let j = this.j(uid);
      if (this.jog.some((x) => x !== j && B.norm(x.nome) === B.norm(nome))) return { erro: 'Já tem alguém com esse nome na sala.' };
      if (!j) {
        if (this.jog.length >= 16) return { erro: 'A sala está cheia.' };
        const cor = CORES.find((c) => !this.jog.some((x) => x.cor === c)) || CORES[this.jog.length % CORES.length];
        j = { uid, pts: 0, eq: null, cor, esp: this.emJogo() && this.fase !== 'preparando' }; this.jog.push(j);
        if (this.emJogo() && this.cfg.formato === 'eq') j.eq = this.conta(0) <= this.conta(1) ? 0 : 1;
      }
      j.nome = nome; j.on = true;
      const O = this.d.ordem, meu = O ? O(uid) : 0;      // quem chegou primeiro na sessão é o administrador, em todos os jogos
      if (!this.adm || !this.j(this.adm) || (O && !this.emJogo() && meu < O(this.adm))) this.adm = uid;
      this.d.mudou(); return { ok: 1 };
    }
    conta(e) { return this.jog.filter((x) => x.eq === e).length; }
    presenca(uid, on) {
      const j = this.j(uid); if (!j || j.on === on) return;
      j.on = on; setTimeout(() => this.confereVotos());
      if (uid === this.adm) { clearTimeout(this._adm); if (!on) this._adm = setTimeout(() => { const o = this.on()[0]; if (o && !(this.j(this.adm) || {}).on) { this.adm = o.uid; this.d.mudou(); } }, T.admFora * this.x); }
      this.d.mudou();
    }
    tira(uid) {
      const j = this.j(uid); if (!j) return;
      this.jog = this.jog.filter((x) => x !== j); this.fila = this.fila.filter((u) => u !== uid);
      if (this.adm === uid) this.adm = (this.on()[0] || this.jog[0] || {}).uid || null;
      setTimeout(() => this.confereVotos());
      if (this.bloq === uid) this.bloq = null;
      if (this.vez === uid) { if (this.fase === 'pedindo' || this.fase === 'respondendo' || (this.fase === 'tocando' && this.cfg.estilo === 'leilao')) return this.erra('tempo'); this.vez = null; }
      this.d.mudou();
    }

    // ------------------------------------------------------------ preparação
    configura(c) {
      if (this.fase !== 'lobby' || !c) return;
      const g = this.cfg, um = (k, ops) => { if (ops.includes(c[k])) g[k] = c[k]; };
      const antes = g.formato;
      um('formato', ['ind', 'eq']); um('estilo', ['botao', 'leilao']); um('alvo', Object.keys(ALVOS)); um('tempo', [10, 15, 20, 30]); um('dif', ['todas', 'facil', 'medio', 'dificil']);
      if (typeof c.dicas === 'boolean') g.dicas = c.dicas;
      if (Number.isFinite(+c.rodadas) && c.rodadas) g.rodadas = Math.max(1, Math.min(50, Math.round(+c.rodadas)));
      const A = G.ACERVO;
      if (Array.isArray(c.cats)) g.cats = Object.keys(A.cats).filter((k) => c.cats.includes(k));
      if (Array.isArray(c.decs)) g.decs = Object.keys(A.decadas).filter((k) => c.decs.includes(k));
      if (c.playlist === null) g.playlist = null;
      else if (c.playlist && /^\d{3,20}$/.test(String(c.playlist.id))) g.playlist = { id: String(c.playlist.id), nome: String(c.playlist.nome || 'Playlist').slice(0, 50) };
      if (g.formato !== antes) this.jog.forEach((j) => { j.eq = null; });
      this.aviso = ''; this.d.mudou();
    }
    sorteiaEquipes() {
      const v = Math.random() < .5 ? 0 : 1;
      mistura(this.jog).forEach((j, i) => { j.eq = (i + v) % 2; });
    }
    inicia() {
      if (this.fase !== 'lobby' && this.fase !== 'fim') return;
      this.jog = this.jog.filter((j) => j.on);
      if (this.cfg.formato === 'eq') {
        if (this.jog.length < 2) { this.aviso = 'Para jogar em equipes é preciso ter pelo menos 2 pessoas.'; return this.d.mudou(); }
        if (!this.jog.every((j) => j.eq === 0 || j.eq === 1) || !this.conta(0) || !this.conta(1)) this.sorteiaEquipes();
      } else if (!this.jog.length) return;
      this.aviso = ''; this.mostraQR(false); this.rod = 0; this.eqPts = [0, 0]; this.rep = [0, 0]; this.jog.forEach((j) => { j.pts = 0; });
      this.proxima();
    }
    lobby() { this.semTempo(); this.d.para(); this.k++; this.zera(); this.fase = 'lobby'; this.rod = 0; this.libera(); this.mostraQR(false); }
    async proxima() {
      this.semTempo(); this.d.para(); const pulou = this.pulada; if (pulou) { this.pulada = false; this.rod--; }      // música pulada pela turma não gasta a rodada
      if (this.rod >= this.cfg.rodadas) return this.acaba();
      this.rod++; this.libera(); this.zera(); const k = ++this.k; this.vai('preparando');
      let m = null, fim = false; try { m = await this.d.sorteia(this.cfg, this.rod === 1 && !pulou); } catch (e) { this._erro = e && e.message; fim = !!(e && e.fim); }
      if (k !== this.k) return;
      if (!m && fim && this.rod > 1) { this.aviso = this._erro; this._erro = ''; this.rod--; return this.acaba(); }       // acabaram as músicas no meio: vale o placar
      if (!m) { const e = this._erro || 'Não encontrei músicas com essas escolhas.'; this._erro = ''; this.lobby(); this.aviso = e; return this.d.mudou(); }
      this.m = m; this.vai('pronta'); this.d.som('pronta');
      this.espera(T.pronta, () => { if (this.cfg.estilo === 'botao') this.tocaBotao(); else { this.fila = this.montaFila(); this.passaVez(); } });
    }
    acaba() { this.semTempo(); this.libera(); this.k++; this.vez = null; this.d.para(); this.d.som('fim'); this.vai('fim'); }

    // ------------------------------------------------------------ chat da TV
    fala(j, o) { const b = Object.assign({ id: ++Jogo.n, uid: j.uid, nome: j.nome, cor: j.cor, eq: this.cfg.formato === 'eq' ? j.eq : null }, o); this.chat.push(b); return b; }
    recado(txt) { this.chat.push({ id: ++Jogo.n, sis: true, txt }); }

    // ------------------------------------------------------------ estilo Botão
    tocaBotao() {
      const k = this.k; this.vez = null; this.semTempo(); this.vai('tocando');
      this.d.toca(MAX, () => {
        if (k !== this.k || this.fase !== 'tocando') return;
        this.execs++; this.bloq = null;
        if (this.execs >= EXECS) return this.revela(null);
        this.vai('pausa'); this.espera(T.pausa, () => this.tocaBotao());
      });
    }
    podeApertar(j) {
      if (j.esp || this.cfg.estilo !== 'botao' || (this.fase !== 'tocando' && this.fase !== 'pausa')) return false;
      return this.unidade(j) !== this.bloq || this.unidadesOn().size < 2;
    }
    aperta(j, k) {
      if (k !== this.k || !this.podeApertar(j)) return;
      this.d.para(); this.d.som('botao'); this.vez = j.uid; this.atual = this.fala(j, { est: 'digitando' });
      this.vai('respondendo'); this.espera(this.cfg.tempo * 1000 + 700, () => this.erra('tempo')); this.d.mudou();
    }

    // ------------------------------------------------------------ estilo Leilão de tempo
    montaFila() {
      const r = this.rod - 1;
      if (this.cfg.formato === 'eq') return [r % 2, (r + 1) % 2].map((e) => { const t = this.ativos().filter((j) => j.eq === e); return t.length ? t[this.rep[e]++ % t.length].uid : null; }).filter(Boolean);
      const o = this.ativos(); return o.map((_, i) => o[(i + r) % o.length].uid);
    }
    passaVez() {
      let u; do { u = this.fila.shift(); } while (u && !(this.j(u) || {}).on);
      if (!u) return this.revela(null);
      this.vez = u; this.seg = null; this.atual = null; this.vai('pedindo'); this.d.som('vez');
      this.espera(T.pedindo, () => { this.fala(this.j(u), { txt: 'Não pediu a tempo', est: 'tempo' }); this.erros++; this.passaVez(); }); this.d.mudou();
    }
    pede(j, s, k) {
      if (k !== this.k || this.fase !== 'pedindo' || this.vez !== j.uid) return;
      s = Math.max(this.min, Math.min(MAX, Math.round(+s) || MAX)); this.min = s; this.seg = s; this.semTempo();
      this.fala(j, { txt: 'Quero ' + s + (s === 1 ? ' segundo' : ' segundos') }); this.atual = this.fala(j, { est: 'digitando' });
      this.vai('tocando');
      this.d.toca(s, () => { if (k !== this.k || this.fase !== 'tocando' || this.vez !== j.uid) return; this.vai('respondendo'); this.espera(this.cfg.tempo * 1000 + 700, () => this.erra('tempo')); this.d.mudou(); });
    }

    // ------------------------------------------------------------ respostas
    responde(j, txt, k) {
      if (k !== this.k || this.vez !== j.uid || !this.atual) return;
      if (this.fase !== 'respondendo' && !(this.fase === 'tocando' && this.cfg.estilo === 'leilao')) return;
      txt = String(txt || '').trim().slice(0, 90); if (!txt) return;
      this.atual.txt = txt;
      if (!B.acertou(txt, this.m.aceitos)) return this.erra();
      this.atual.est = 'certo'; const p = this.vale(); j.pts += p; if (this.cfg.formato === 'eq') this.eqPts[j.eq] += p;
      this.revela(j, p);
    }
    erra(motivo) {
      this.semTempo(); this.d.para(); this.d.som('errado'); const j = this.j(this.vez);
      if (this.atual) { if (motivo) { this.atual.txt = 'O tempo acabou'; this.atual.est = 'tempo'; } else this.atual.est = 'errado'; }
      this.atual = null; this.erros++; this.vez = null; if (j) this.bloq = this.unidade(j);
      this.vai('errou'); this.espera(T.errou, () => this.cfg.estilo === 'botao' ? this.tocaBotao() : this.passaVez());
    }
    vale(seg) { const s = seg || this.seg || this.min; return Math.max(1, Math.ceil((this.cfg.estilo === 'botao' ? PTS_BOTAO : MAX + 1 - s) / Math.pow(2, this.dicas))); }
    revela(j, p) {
      this.semTempo(); this.vez = null; this.atual = null; this.d.para(); this.d.som(j ? 'certo' : 'ninguem');
      const m = this.m; this.res = { ok: !!j, quem: j && j.nome, eq: j && this.cfg.formato === 'eq' ? j.eq : null, p: p || 0, t: m.titulo, a: m.artista, f: m.filme || null, ano: m.ano || null, capa: m.capa || null, filme: !!m.filme, pulou: this.pulada };
      this.vai('revelada'); const k = this.k;
      setTimeout(() => { if (k === this.k && this.fase === 'revelada') this.d.toca(MAX, () => { }); }, 900 * this.x);
      this.espera(this.pulada ? T.pulou : T.revelada, () => this.proxima()); this.d.mudou();
    }

    // ------------------------------------------------------------ dicas
    podeDica(j) {
      if (j.esp || !this.cfg.dicas || this.dicas >= 2 || !this.m) return false;
      if (this.cfg.estilo === 'leilao') return this.vez === j.uid && ['pedindo', 'tocando', 'respondendo'].includes(this.fase);
      return (this.fase === 'tocando' || this.fase === 'pausa') && (this.execs > 0 || this.erros > 0) && this.podeApertar(j);
    }
    dica(j, k) {
      if (k !== this.k || !this.podeDica(j)) return;
      this.dicas++; const m = this.m, oq = { musica: 'a música', artista: 'o artista', filme: 'o título' }[this.cfg.alvo];
      if (this.dicas === 1 && m.ano) this.recado(`Dica para ${j.nome}: ${this.cfg.alvo === 'filme' ? 'estreou' : m.anoAlbum ? 'o álbum é' : 'é'} de ${m.ano}`);
      else { this.dicas = 2; this.recado(`Dica para ${j.nome}: ${oq} começa com “${m.aceitos[0].replace(/^[^\p{L}\d]+/u, '').charAt(0).toUpperCase()}”`); }
      this.d.som('dica'); this.d.mudou();
    }

    // ------------------------------------------------------------ pedidos dos celulares
    acao(uid, b) {
      const j = this.j(uid); if (!j || !b) return;
      if (!j.on) j.on = true;
      if (b.a === 'aperta') return this.aperta(j, b.k);
      if (b.a === 'pede') return this.pede(j, b.s, b.k);
      if (b.a === 'resp') return this.responde(j, b.v, b.k);
      if (b.a === 'dica') return this.dica(j, b.k);
      if (b.a === 'vota') return this.vota(j, b.k);
      if (b.a === 'sai') return this.tira(uid);
      if (uid !== this.adm) return;
      if (b.a === 'cfg') return this.configura(b.c);
      if (b.a === 'equipes' && this.fase === 'lobby' && this.cfg.formato === 'eq') { this.sorteiaEquipes(); this.d.som('vez'); return this.d.mudou(); }
      if (b.a === 'inicia') return this.inicia();
      if (b.a === 'lobby') return this.lobby();
      if (b.a === 'qr' && this.fase !== 'lobby') return this.mostraQR(!this.qr);
      if (b.a === 'menu') return this.d.menu && this.d.menu();
      if (b.a === 'tira' && this.jog[b.i] && this.jog[b.i].uid !== uid) return this.tira(this.jog[b.i].uid);
      if (b.k !== this.k) return;
      if (b.a === 'pula' && this.m && this.fase !== 'revelada' && this.emJogo()) return this.revela(null);
      if (b.a === 'prox' && this.fase === 'revelada') return this.proxima();
    }

    // ------------------------------------------------------------ o que cada celular vê (nunca leva a resposta)
    ve(uid) {
      const j = this.j(uid); if (!j) return { f: 'fora' };
      const vt = this.podeVotar() && !j.esp ? this.placarVotos() : null, v = this.vez && this.j(this.vez), adm = this.j(this.adm);
      return {
        f: this.fase, k: this.k, cfg: this.cfg, rod: this.rod, aviso: uid === this.adm ? this.aviso || '' : '',
        eu: { nome: j.nome, cor: j.cor, eq: j.eq, pts: j.pts, adm: uid === this.adm, esp: !!j.esp }, adm: adm && adm.nome,
        jog: this.jog.map((x) => ({ n: x.nome, c: x.cor, e: x.eq, p: x.pts, on: !!x.on, eu: x === j ? 1 : 0 })), eqp: this.eqPts,
        vez: v ? { n: v.nome, e: v.eq, eu: v === j } : null, min: this.min, seg: this.seg, dicas: this.dicas,
        ap: this.podeApertar(j), dica: this.podeDica(j), bloq: this.cfg.estilo === 'botao' && this.bloq === this.unidade(j) && this.unidadesOn().size > 1,
        vt: vt && { n: vt.l.length, p: vt.p, eu: vt.l.includes(j) ? 1 : 0 }, qr: !!this.qr, falta: this.ate ? Math.max(0, this.ate - Date.now()) : null, res: this.res,
      };
    }
    guarda() { return { cfg: this.cfg, jog: this.jog.map((j) => Object.assign({}, j, { on: false })), adm: this.adm, rod: this.rod - (this.pulada ? 1 : 0), eqPts: this.eqPts, rep: this.rep, fase: this.fase }; }
    retoma(s) {
      this.cfg = s.cfg; if (!this.cfg.dif) this.cfg.dif = 'todas'; this.cfg.cats = this.cfg.cats.filter((k) => G.ACERVO.cats[k]); this.jog = s.jog; this.adm = s.adm; this.eqPts = s.eqPts; this.rep = s.rep;
      if (s.fase === 'lobby') return;
      if (s.fase === 'fim') { this.rod = s.rod; this.fase = 'fim'; return; }
      this.rod = s.fase === 'revelada' ? s.rod : s.rod - 1; this.fase = 'preparando';
      setTimeout(() => this.proxima(), 2500 * this.x);
    }
  }
  Jogo.n = 0;
  G.Jogo = Jogo; G.ALVOS = ALVOS;
})(typeof window !== 'undefined' ? window : globalThis);
