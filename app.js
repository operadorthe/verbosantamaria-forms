// Início (saudação, Maná Diário, último culto, Acolhe), "Como a igreja está crescendo",
// Perfil e caixa de notificações. Usado por admin.html e lideranca.html.
(function () {
  "use strict";
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var N = function (n) { return Number(n || 0).toLocaleString("pt-BR"); };
  var cap = function (s) { return String(s).replace(/^./, function (c) { return c.toUpperCase(); }); };
  var I = function (d, cls) { return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var IC = {
    livro: '<path d="M2 4.5h6a4 4 0 0 1 4 4V21a3 3 0 0 0-3-3H2zM22 4.5h-6a4 4 0 0 0-4 4V21a3 3 0 0 1 3-3h7z"/>',
    cal: '<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M16 2.5v4M8 2.5v4M3 9.5h18M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/>',
    pessoas: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    seta: '<path d="m9 6 6 6-6 6"/>', dir: '<path d="M5 12h14M13 6l6 6-6 6"/>', volta: '<path d="m15 6-6 6 6 6"/>',
    grafico: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', sobe: '<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',
    microfone: '<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.5"/>',
    coracao: '<path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z"/>',
    perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    senha: '<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    sino: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
    form: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    sobre: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
    sair: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'
  };
  var PAPEL = { admin: "Administrador", lideranca: "Liderança" };
  var A = {
    ymd: function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); },
    hoje: function () { return A.ymd(new Date()); },
    deYmd: function (s) { return new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)); },
    longa: function (s) { return cap(A.deYmd(s).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })); }
  };
  var dataDe = function (r) { var d = String((r.data && r.data.data) || ""); return /^\d{4}-\d\d-\d\d/.test(d) ? d.slice(0, 10) : A.ymd(new Date(r.created_at)); };
  var pres = function (r) { return (+r.data.adultos || 0) + (+r.data.criancas || 0); };
  var memo = {};

  // Texto que vem do site do Maná: só tags de texto, sem nenhum atributo
  var OKTAG = /^(P|BR|STRONG|B|EM|I|H2|H3|H4|BLOCKQUOTE|UL|OL|LI)$/;
  function limpa(html) {
    var doc = new DOMParser().parseFromString(String(html || ""), "text/html");
    doc.querySelectorAll("script,style,iframe,noscript,svg,math,template,form,button,audio,video").forEach(function (e) { e.remove(); });
    var anda = function (no) {
      return Array.prototype.map.call(no.childNodes, function (c) {
        if (c.nodeType == 3) return esc(c.nodeValue);
        if (c.nodeType != 1) return "";
        var t = c.tagName, d = anda(c);
        if (t == "BR") return "<br>";
        return OKTAG.test(t) ? (d.trim() ? "<" + t.toLowerCase() + ">" + d + "</" + t.toLowerCase() + ">" : "") : d;
      }).join("");
    };
    return anda(doc.body);
  }
  var puro = function (html) { return (new DOMParser().parseFromString(String(html || ""), "text/html").body.textContent || "").replace(/\s+/g, " ").trim(); };

  // Maná: dias lidos (marcação discreta, sincronizada por usuário em mana_lido)
  var DS = ["D", "S", "T", "Q", "Q", "S", "S"];
  function semanaMana() {
    var hj = A.hoje(), d0 = A.deYmd(hj), lid = memo.lidos || [];
    var ini = new Date(d0); ini.setDate(d0.getDate() - d0.getDay());
    var h = '<div class="mn-sem" role="group" aria-label="Dias em que li o Maná nesta semana">';
    for (var i = 0; i < 7; i++) {
      var d = new Date(ini); d.setDate(ini.getDate() + i); var k = A.ymd(d), fut = k > hj, ok = lid.indexOf(k) >= 0;
      h += '<button type="button" class="mn-d' + (ok ? " ok" : "") + (k == hj ? " hj" : "") + '" data-mn-dia="' + k + '"' + (fut ? " disabled" : "") + ' aria-pressed="' + ok + '" aria-label="' + (k == hj ? "Hoje" : DS[i]) + (ok ? ", lido" : ", não lido") + '">' + (ok ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>' : DS[i]) + "</button>";
    }
    var seq = 0, c = new Date(d0); if (lid.indexOf(hj) < 0) c.setDate(c.getDate() - 1);
    while (lid.indexOf(A.ymd(c)) >= 0) { seq++; c.setDate(c.getDate() - 1); }
    return h + '<span class="mn-seq">' + (seq >= 2 ? "🔥 " + seq + " dias" : lid.indexOf(hj) >= 0 ? "Lido hoje" : "Leu hoje?") + "</span></div>";
  }
  async function marcarMana(sb, dia) {
    var lid = memo.lidos = memo.lidos || [], i = lid.indexOf(dia), tem = i >= 0;
    if (tem) lid.splice(i, 1); else lid.push(dia);
    var r = tem ? await sb.from("mana_lido").delete().eq("dia", dia) : await sb.from("mana_lido").insert({ dia: dia });
    if (r && r.error) { if (tem) lid.push(dia); else lid.splice(lid.indexOf(dia), 1); }
    document.querySelectorAll(".mn-sem").forEach(function (el) { el.outerHTML = semanaMana(); });
    var b = document.querySelector(".mn-lido"); if (b) atualizaLido(b);
  }
  function atualizaLido(b) { var ok = (memo.lidos || []).indexOf(A.hoje()) >= 0; b.classList.toggle("ok", ok); b.setAttribute("aria-pressed", ok); b.innerHTML = ok ? "✓ Você leu o Maná de hoje" : "Marcar como lido"; }

  // "Como a igreja está crescendo": totais dos relatórios de culto
  var MES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  var pad = function (n) { return String(n).padStart(2, "0"); };
  function crescimento(cr, completo) {
    var M = (cr && cr.meses) || []; if (!M.some(function (x) { return x.c; })) return "";
    var mapa = {}; M.forEach(function (x) { mapa[x.m] = x; });
    var hoje = new Date(), ano = hoje.getFullYear(), mesAt = hoje.getMonth() + 1;
    var junta = function (chaves) {
      var s = { c: 0, pp: 0, pc: 0, v: 0, n: 0, e: 0, k: 0 };
      chaves.forEach(function (ch) { var x = mapa[ch]; if (!x) return; s.c += x.c; if (x.p) { s.pp += x.p * x.c; s.pc += x.c; } s.v += x.v; s.n += x.n; s.e += x.e; s.k += x.k; });
      s.p = s.pc ? Math.round(s.pp / s.pc) : 0; return s;
    };
    var periodo = function (a) { var l = []; for (var i = 1; i <= mesAt; i++) l.push(a + "-" + pad(i)); return l; };
    var at = junta(periodo(ano)), pa = junta(periodo(ano - 1));
    var ate = "";
    if (cr.atual && cr.anterior && cr.atual.c) { at = cr.atual; pa = cr.anterior; var hd = String(cr.hoje || ""); ate = " até " + (+hd.slice(8, 10)) + " de " + MES[+hd.slice(5, 7) - 1]; } // mesmo intervalo de dias nos dois anos
    else if (!at.c) { ano--; mesAt = 12; at = junta(periodo(ano)); pa = junta(periodo(ano - 1)); }
    else if (mesAt < 12) ate = " até " + MES[mesAt - 1];
    var var_ = function (a, b) { if (!b) return ""; var d = Math.round((a - b) / b * 100); return d ? '<em class="' + (d > 0 ? "sobe" : "desce") + '">' + (d > 0 ? "▲ " : "▼ ") + Math.abs(d) + "%</em>" : '<em>= igual</em>'; };
    var tile = function (n, t, a, b, cls) { return '<div class="cr-t ' + cls + '"><b>' + N(n) + "</b><small>" + t + "</small>" + var_(a, b) + "</div>"; };
    var h = completo ? '<section class="cr cr-full">' : '<div class="in-tit"><h3>' + I(IC.grafico, "in-raio ver") + 'Como a igreja está crescendo</h3><button type="button" class="in-link" data-cr-ver>Ver tudo' + I(IC.dir) + '</button></div><section class="card cr">';
    h += '<p class="cr-sub">' + ano + ate + " · comparado ao mesmo período de " + (ano - 1) + "</p>";
    h += '<div class="cr-ts">' + tile(at.c, "cultos", at.c, pa.c, "") + tile(at.p, "pessoas por culto, em média", at.p, pa.p, "") + tile(at.n, "novos nascimentos", at.n, pa.n, "dest") + tile(at.v, "visitantes", at.v, pa.v, "") + "</div>";

    if (!completo) return h + '<button type="button" class="cr-mais" data-cr-ver>' + I(IC.grafico) + "Ver gráficos completos</button></section>";
    // últimos 12 meses
    var ult = []; for (var i = 11; i >= 0; i--) { var d = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1); ult.push({ ch: d.getFullYear() + "-" + pad(d.getMonth() + 1), rot: MES[d.getMonth()] }); }
    var W = 320, H = 120, X = function (i) { return 14 + i * (W - 28) / 11; };
    var ps = ult.map(function (u) { return mapa[u.ch] && mapa[u.ch].p || null; }), val = ps.filter(Boolean);
    if (val.length > 1) {
      var mn = Math.min.apply(0, val), mx = Math.max.apply(0, val), fol = Math.max(8, (mx - mn) * 0.25); mn = Math.max(0, mn - fol); mx += fol;
      var Y = function (v) { return 14 + (H - 34) * (1 - (v - mn) / (mx - mn)); };
      var pts = ps.map(function (v, i) { return v ? [X(i), Y(v), i, v] : null; }).filter(Boolean);
      var linha = pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("");
      var area = linha + "L" + pts[pts.length - 1][0].toFixed(1) + " " + (H - 20) + "L" + pts[0][0].toFixed(1) + " " + (H - 20) + "Z";
      var ul = pts[pts.length - 1], cw = (W - 28) / 11;
      h += '<div class="cr-g"><p class="cr-gt">Pessoas por culto <small>média de cada mês · toque nos pontos</small></p><svg viewBox="0 0 ' + W + " " + H + '" class="cr-linha" role="img" aria-label="Média de pessoas por culto nos últimos 12 meses"><defs><linearGradient id="crA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9C77D" stop-opacity=".45"/><stop offset="1" stop-color="#A9C77D" stop-opacity="0"/></linearGradient></defs>' +
        '<path class="cr-area" d="' + area + '" fill="url(#crA)"/><path class="cr-l" d="' + linha + '" pathLength="1"/>' +
        pts.map(function (p, i) { return '<circle class="cr-p' + (p === ul ? " on" : "") + '" style="--i:' + i + '" data-m="' + p[2] + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2.8"/>'; }).join("") +
        '<text class="cr-vl" x="' + Math.min(ul[0], W - 16).toFixed(1) + '" y="' + (ul[1] - 12).toFixed(1) + '" text-anchor="middle">' + ul[3] + "</text>" +
        pts.map(function (p) { return '<rect class="cr-hit" data-crl="' + p[2] + '" data-v="' + p[3] + '" data-x="' + Math.min(Math.max(p[0], 16), W - 16).toFixed(1) + '" data-y="' + (p[1] - 12).toFixed(1) + '" x="' + (p[0] - cw / 2).toFixed(1) + '" y="0" width="' + cw.toFixed(1) + '" height="' + H + '"/>'; }).join("") +
        ult.map(function (u, i) { return '<text class="cr-x" x="' + X(i).toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle">' + u.rot + "</text>"; }).join("") + "</svg></div>";
    }
    // colheita: novo nascimento, batismo no Espírito e orações por cura
    var bs = ult.map(function (u) { var x = mapa[u.ch] || {}; return [x.n || 0, x.e || 0, x.k || 0]; });
    var tmx = Math.max.apply(0, bs.map(function (b) { return b[0] + b[1] + b[2]; }));
    if (tmx) {
      var bw = (W - 28) / 12 * 0.56, base = H - 20, esc_ = (H - 36) / tmx, cw2 = (W - 28) / 11;
      var NOME = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
      var leg = function (b, i) { var u = ult[i], t = cap(NOME[+u.ch.slice(5) - 1]) + " de " + u.ch.slice(0, 4) + ": "; return t + (b[0] + b[1] + b[2] ? [[b[0], "novo nascimento", "novos nascimentos"], [b[1], "batismo no Espírito", "batismos no Espírito"], [b[2], "oração por cura", "orações por cura"]].map(function (x) { return "<b>" + N(x[0]) + "</b> " + (x[0] == 1 ? x[1] : x[2]); }).join(" · ") : "nenhum registro"); };
      h += '<div class="cr-g"><p class="cr-gt">Colheita <small>por mês · toque nas barras</small></p><svg viewBox="0 0 ' + W + " " + H + '" class="cr-barras" role="img" aria-label="Novos nascimentos, batismos no Espírito e orações por cura nos últimos 12 meses">' +
        bs.map(function (b, i) {
          var y = base, out = "", cx = X(i);
          [["cr-n", b[0]], ["cr-e", b[1]], ["cr-k", b[2]]].forEach(function (s) { if (!s[1]) return; var hh = Math.max(2, s[1] * esc_); y -= hh; out += '<rect class="' + s[0] + '" x="' + (cx - bw / 2).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + hh.toFixed(1) + '" rx="2"/>'; });
          var tot = b[0] + b[1] + b[2];
          return '<g class="cr-b" style="--i:' + i + '">' + out + (tot ? '<text class="cr-bv" x="' + cx.toFixed(1) + '" y="' + (y - 4).toFixed(1) + '" text-anchor="middle">' + tot + "</text>" : "") + "</g>";
        }).join("") +
        ult.map(function (u, i) { return '<text class="cr-x" x="' + X(i).toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle">' + u.rot + "</text>"; }).join("") +
        bs.map(function (b, i) { return '<rect class="cr-hit" data-crb="' + i + '" data-t="' + esc(leg(b, i)) + '" x="' + (X(i) - cw2 / 2).toFixed(1) + '" y="0" width="' + cw2.toFixed(1) + '" height="' + H + '"/>'; }).join("") + "</svg>" +
        '<p class="cr-bsel">Toque em um mês para ver os números.</p><p class="cr-leg"><span><i class="cr-n"></i>Novo nascimento</span><span><i class="cr-e"></i>Batismo no Espírito</span><span><i class="cr-k"></i>Oração por cura</span></p></div>';
    }
    // por ano
    var anos = {}; M.forEach(function (x) { var a = x.m.slice(0, 4); (anos[a] = anos[a] || []).push(x.m); });
    var la = Object.keys(anos).sort().reverse().map(function (a) { return [a, junta(anos[a])]; }).filter(function (x) { return x[1].c; });
    if (la.length > 1) {
      var pmx = Math.max.apply(0, la.map(function (x) { return x[1].p; }));
      h += '<div class="cr-g"><p class="cr-gt">Ano a ano</p><div class="cr-anos">' + la.map(function (x) { var s = x[1]; return '<div class="cr-ano"><span class="cr-an">' + x[0] + '</span><span class="cr-ab"><i style="--w:' + Math.round(s.p / pmx * 100) + '%"></i><b>' + N(s.p) + ' <small>por culto</small></b></span><small class="cr-ai">' + N(s.c) + " cultos · " + N(s.n) + " novos nascimentos · " + N(s.v) + " visitantes</small></div>"; }).join("") + "</div></div>";
    }
    h += '<p class="cr-av">' + I('<path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>') + "<span>Os números deste painel vêm dos relatórios de culto. Quanto mais completos e em dia estiverem os registros do culto e do Acolhe, mais fiel e real fica este retrato da igreja.</span></p>";
    return h + "</section>";
  }
  // Totais por mês e o mesmo intervalo de dias nos dois anos, a partir dos relatórios já carregados
  function calcula(resp) {
    var cultos = resp.filter(function (r) { return r.form_slug == "relatorio-culto"; });
    var soma = function (l) {
      var s = { c: l.length, p: 0, v: 0, n: 0, e: 0, k: 0 };
      l.forEach(function (r) { s.p += pres(r); s.v += +r.data.visitantes || 0; s.n += +r.data.nascimento || 0; s.e += +r.data.espirito || 0; s.k += +r.data.cura || 0; });
      s.p = l.length ? Math.round(s.p / l.length) : 0; return s;
    };
    var por = {}; cultos.forEach(function (r) { var m = dataDe(r).slice(0, 7); (por[m] = por[m] || []).push(r); });
    var hj = A.hoje(), ano = +hj.slice(0, 4);
    var entre = function (a) { return soma(cultos.filter(function (r) { var d = dataDe(r); return d >= a + "-01-01" && d <= a + hj.slice(4); })); };
    return { hoje: hj, atual: entre(ano), anterior: entre(ano - 1), meses: Object.keys(por).sort().map(function (m) { return Object.assign({ m: m }, soma(por[m])); }) };
  }
  var atalhoCres = function () { return '<button type="button" class="cr-atalho" data-cr-ver><span class="cr-atalho-ic">' + I(IC.sobe) + "</span><span><strong>Como a igreja está crescendo</strong><small>Comparação com o ano passado, gráficos por mês e ano a ano</small></span>" + I(IC.seta, "cr-atalho-seta") + "</button>"; };

  // ---------- Início ----------
  var saudacao = function () { var h = new Date().getHours(); return h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite"; };
  async function abrirInicio(ctx) {
    var main = ctx.main, sb = ctx.sb;
    var desenha = function () {
      var hj = A.hoje(), eu = ctx.eu(), resp = ctx.resp(), forms = ctx.forms(), mana = memo.mana;
      var tem = function (s) { return forms.some(function (x) { return x.slug == s; }); };
      var lim = new Date(); lim.setDate(lim.getDate() - 30); var lim30 = A.ymd(lim);
      var de = function (s) { return resp.filter(function (r) { return r.form_slug == s; }); };
      var cultos = de("relatorio-culto").sort(function (a, b) { return dataDe(a) < dataDe(b) ? 1 : -1; }), ult = cultos[0], ant = cultos[1];
      var c30 = cultos.filter(function (r) { return dataDe(r) >= lim30; }), soma = function (k) { return c30.reduce(function (s, r) { return s + (+r.data[k] || 0); }, 0); };
      var media = c30.length ? Math.round(c30.reduce(function (s, r) { return s + pres(r); }, 0) / c30.length) : 0;
      var ac = de("acolhe").sort(function (a, b) { return a.created_at < b.created_at ? 1 : -1; }), ac30 = ac.filter(function (r) { return dataDe(r) >= lim30; });
      var aguardando = ac.filter(function (r) { return r.status == "novo"; }).length;
      var nome = String(eu.nome || "").trim().split(/\s+/)[0];

      var h = '<header class="in-hero"><h1>' + saudacao() + (nome ? ", " + esc(nome) : "") + '!</h1><p class="in-sub">' + esc([eu.cargo || PAPEL[eu.role], "Verbo da Vida Santa Maria"].filter(Boolean).join(" • ")) + '</p><p class="in-hoje">' + I(IC.cal) + esc(A.longa(hj)) + " de " + hj.slice(0, 4) + "</p></header>";

      if (mana && /^https:\/\/verbodavida\.org\.br\//.test(mana.url)) {
        var mt = String(mana.titulo).split(/\s+[-–]\s+/), mdia = mt.length > 1 ? cap(mt[0].toLowerCase()) : "", mnome = mt.length > 1 ? mt.slice(1).join(" – ") : mana.titulo;
        h += '<div class="in-mana-box"><button type="button" class="in-mana" data-in-mana><span class="in-mana-ic">' + I(IC.livro) + '</span><span class="in-mana-tx"><small>Maná Diário' + (mdia ? " · " + esc(mdia) : "") + "</small><strong>" + esc(mnome) + '</strong><span class="in-mana-ler">Ler devocional' + I(IC.dir) + "</span></span></button>" + semanaMana() + "</div>";
      }

      var cartao = function (cls, ic, t, n, leg, ir, pct) { return '<button type="button" class="in-dest ' + cls + '" data-in-ir="' + ir + '"><span class="in-dest-cab">' + I(ic, "in-dest-ic") + "<span>" + t + "</span>" + I(IC.seta, "in-chev") + "</span><b>" + N(n) + "</b><small>" + leg + '</small><i style="--p:' + Math.round(Math.max(6, Math.min(100, pct || 0))) + '%"></i></button>'; };
      var dd = [];
      if (tem("acolhe")) dd.push(cartao("lar", IC.pessoas, "Acolhe", aguardando, aguardando == 1 ? "Visitante aguardando contato" : "Visitantes aguardando contato", "contatos", ac.length ? 100 - aguardando / ac.length * 100 : 100));
      if (tem("relatorio-culto")) dd.push(cartao("ver", IC.grafico, "Cultos", ult ? pres(ult) : 0, ult ? "Presentes no último culto" : "Nenhum relatório ainda", "painel", media && ult ? pres(ult) / (media * 1.25) * 100 : 0));
      if (dd.length) h += '<div class="in-dests' + (dd.length == 1 ? " um" : "") + '">' + dd.join("") + "</div>";

      if (tem("relatorio-culto")) {
        var V = function (t, k, comp) { var d = comp && ant ? (+ult.data[k] || 0) - (+ant.data[k] || 0) : 0; return '<span class="in-v"><b>' + N(ult.data[k]) + (d ? '<em class="' + (d > 0 ? "sobe" : "desce") + '">' + (d > 0 ? "+" : "") + N(d) + "</em>" : "") + "</b><small>" + t + "</small></span>"; };
        h += '<div class="in-tit"><h3>' + I(IC.microfone, "in-raio ver") + 'Último culto</h3><button type="button" class="in-link" data-in-ir="painel">Ver relatórios' + I(IC.dir) + "</button></div>";
        h += ult ? '<button type="button" class="in-bloco" data-in-ir="painel"><span class="in-bcab"><strong>' + esc(String(ult.data.dia || "Culto").split(" - ").join(" · ")) + "</strong><small>" + esc(A.longa(dataDe(ult))) + (ult.data.ministro ? " · Ministrou: " + esc(ult.data.ministro) : "") + '</small></span><span class="in-vs">' +
          V("Adultos", "adultos", 1) + V("Crianças", "criancas", 1) + V("Visitantes", "visitantes", 1) + V("Novos nascimentos", "nascimento") + V("Batismos no Espírito", "espirito") + V("Orações por cura", "cura") +
          '</span><span class="in-rod">Últimos 30 dias: <b>' + N(c30.length) + "</b> cultos · média de <b>" + N(media) + "</b> pessoas · <b>" + N(soma("visitantes")) + "</b> visitantes · <b>" + N(soma("nascimento")) + "</b> novos nascimentos</span></button>" + atalhoCres()
          : '<p class="mu in-nada">Nenhum relatório de culto enviado ainda.</p>';
      }

      if (tem("acolhe")) {
        var sim = function (k) { return N(ac30.filter(function (r) { return r.data[k] == "Sim"; }).length); };
        h += '<div class="in-tit"><h3>' + I(IC.coracao, "in-raio") + 'Acolhe</h3><button type="button" class="in-link" data-in-ir="contatos">Contatados' + I(IC.dir) + "</button></div>" +
          '<div class="in-mini"><div><b>' + N(ac30.length) + "</b><small>visitantes em 30 dias</small></div><div><b>" + N(aguardando) + "</b><small>aguardando contato</small></div><div><b>" + sim("entregou") + "</b><small>decisões por Jesus</small></div><div><b>" + sim("visitando") + "</b><small>apenas visitando</small></div></div>";
        if (ac.length) h += '<div class="in-lista">' + ac.slice(0, 4).map(function (r) {
          var nm = String(r.data.nome || "Sem nome"), ini = nm.trim().split(/\s+/).map(function (p) { return p.charAt(0); }).slice(0, 2).join("").toUpperCase();
          return '<button type="button" class="in-pess" data-in-resp="' + esc(r.id) + '"><span class="in-av">' + esc(ini) + '</span><span class="in-ptx"><strong>' + esc(nm) + "</strong><small>" + esc(A.longa(dataDe(r))) + '</small></span><span class="in-ptags">' + (r.data.entregou == "Sim" ? '<span class="in-tag dec">Decisão</span>' : "") + '<span class="in-tag ' + (r.status == "novo" ? "ag" : "ok") + '">' + (r.status == "novo" ? "Aguardando" : "Contatado") + "</span></span></button>";
        }).join("") + "</div>";
      }
      if (!forms.length) h += '<p class="mu" style="margin-top:20px">Seu acesso ainda não tem formulários liberados. Peça a um administrador.</p>';
      main.innerHTML = '<div class="in-wrap">' + h + "</div>";
    };
    desenha();
    main.onclick = function (ev) {
      if (!main.querySelector(".in-wrap")) return;
      var t = ev.target, x;
      if ((x = t.closest("[data-mn-dia]"))) return marcarMana(sb, x.dataset.mnDia);
      if (t.closest("[data-in-mana]")) return lerMana(memo.mana, sb);
      if (t.closest("[data-cr-ver]")) return verCrescimento(calcula(ctx.resp()));
      if ((x = t.closest("[data-in-resp]"))) return ctx.abrirResposta(+x.dataset.inResp);
      if ((x = t.closest("[data-in-ir]"))) ctx.ir(x.dataset.inIr);
    };
    var antes = JSON.stringify([memo.mana, memo.lidos]);
    var r = await Promise.all([
      sb.from("mana").select("url,titulo,texto").order("created_at", { ascending: false }).limit(1),
      sb.from("mana_lido").select("dia").gte("dia", A.ymd(new Date(Date.now() - 60 * 864e5)))
    ]).catch(function () { return []; });
    if (r[0] && r[0].data && r[0].data[0]) { memo.mana = r[0].data[0]; memo.mana.titulo = puro(memo.mana.titulo); }
    if (r[1] && r[1].data) memo.lidos = r[1].data.map(function (x) { return x.dia; });
    if (main.querySelector(".in-wrap") && JSON.stringify([memo.mana, memo.lidos]) != antes) { var y = main.scrollTop; desenha(); main.scrollTop = y; }
  }
  // Leitura do Maná Diário dentro do app (texto vem limpo do servidor: só tags de texto, sem atributos)
  function lerMana(m, sb) {
    if (!m || document.querySelector(".mana-ler")) return;
    var mt = String(m.titulo).split(/\s+[-–]\s+/), dia = mt.length > 1 ? cap(mt[0].toLowerCase()) : "", nome = mt.length > 1 ? mt.slice(1).join(" – ") : m.titulo;
    var d = document.createElement("div"); d.className = "dr mana-ler"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Maná Diário");
    d.innerHTML = '<div class="dh"><div><small class="mu">Maná Diário' + (dia ? " · " + esc(dia) : "") + "</small><h2>" + esc(nome) + '</h2></div><button class="x" type="button" aria-label="Fechar">✕</button></div><article class="mana-tx">' + limpa(m.texto) + '</article><p class="mana-fonte">Fonte: Ministério Verbo da Vida · <a href="' + esc(m.url) + '" target="_blank" rel="noopener">ver no site</a></p><button type="button" class="mn-lido"></button>';
    var bl = d.querySelector(".mn-lido"); atualizaLido(bl); bl.onclick = function () { marcarMana(sb, A.hoje()); };
    var fechar = function () { removeEventListener("popstate", volta); d.remove(); };
    var volta = function () { fechar(); };
    d.querySelector(".x").onclick = function () { history.back(); };
    document.body.appendChild(d); d.scrollTop = 0;
    history.pushState(Object.assign({}, history.state, { mana: 1 }), "", location.hash);
    addEventListener("popstate", volta);
  }
  function verCrescimento(cr) {
    if (!cr || document.querySelector(".cres-ler")) return;
    var d = document.createElement("div"); d.className = "dr cres-ler"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Crescimento da igreja");
    d.innerHTML = '<div class="dh"><div><small class="mu">Verbo da Vida Santa Maria</small><h2>Como a igreja está crescendo</h2></div><button class="x" type="button" aria-label="Fechar">✕</button></div>' + crescimento(cr, true);
    var fechar = function () { removeEventListener("popstate", fechar); d.remove(); };
    d.querySelector(".x").onclick = function () { history.back(); };
    d.addEventListener("click", function (ev) {
      var t = ev.target.closest(".cr-hit"); if (!t) return;
      var svg = t.ownerSVGElement;
      if (t.dataset.crl != null) {
        var vl = svg.querySelector(".cr-vl"); vl.setAttribute("x", t.dataset.x); vl.setAttribute("y", t.dataset.y); vl.textContent = t.dataset.v;
        svg.querySelectorAll(".cr-p").forEach(function (c) { c.classList.toggle("on", c.dataset.m == t.dataset.crl); });
      } else {
        svg.classList.add("sel");
        svg.querySelectorAll(".cr-b").forEach(function (g, i) { g.classList.toggle("on", i == t.dataset.crb); });
        svg.parentNode.querySelector(".cr-bsel").innerHTML = t.dataset.t;
      }
    });
    document.body.appendChild(d); d.scrollTop = 0;
    history.pushState(Object.assign({}, history.state, { cres: 1 }), "", location.hash);
    addEventListener("popstate", fechar);
  }
  // ---------- Perfil ----------
  var urlFoto = function (p) { return self.CFG.url + "/storage/v1/object/public/avatares/" + String(p).split("/").map(encodeURIComponent).join("/"); };
  function av(m, cls) {
    return '<span class="pf-av' + (cls ? " " + cls : "") + '" aria-hidden="true">' + (m && m.foto ? '<img src="' + esc(urlFoto(m.foto)) + '" alt="">' : esc(String((m && (m.nome || m.email)) || "?").trim().charAt(0).toUpperCase())) + "</span>";
  }
  var pfVolta = null;
  addEventListener("popstate", function () { if (pfVolta) pfVolta(); }); // botão voltar do celular fecha a tela interna do Perfil
  var sinoOn = function () { return document.getElementById("sino").classList.contains("on"); };
  var item = function (id, ic, t, v, cls) { return '<button type="button" class="pf-it' + (cls ? " " + cls : "") + '" data-pf="' + id + '"><span class="pf-ic">' + I(ic) + '</span><span class="pf-tx">' + t + "</span>" + (v ? '<span class="pf-v" data-pfv="' + id + '">' + v + "</span>" : "") + (cls ? "" : '<span class="pf-sta">' + I(IC.seta) + "</span>") + "</button>"; };
  var grupo = function (t, h) { return '<p class="pf-gt">' + t + '</p><div class="pf-grupo">' + h + "</div>"; };

  function abrirPerfil(ctx) {
    var main = ctx.main, sb = ctx.sb, eu = ctx.eu(), sub = null;
    var admin = eu.role == "admin", fs = ctx.forms();
    function lista() {
      sub = null; var pend = ctx.pendentes();
      main.innerHTML = '<div class="bar"><h1>Perfil</h1></div>' +
        '<button type="button" class="pf-topo-card" data-pf="editar">' + av(eu, "grande") + '<span class="pf-id"><strong>' + esc(eu.nome || "Sem nome") + "</strong><small>" + esc(eu.email) + '</small><span class="pf-papel ' + esc(eu.role) + '">' + esc(PAPEL[eu.role] || "") + '</span></span><span class="pf-sta">' + I(IC.seta) + "</span></button>" +
        grupo("Conta", item("editar", IC.perfil, "Editar perfil") + item("senha", IC.senha, "Senha e segurança") + item("avisos", IC.sino, "Notificações", sinoOn() ? "Ativadas" : "Desligadas") + item("forms", IC.form, "Meus formulários", admin ? "Todos" : String(fs.length))) +
        (admin && !ctx.lite ? grupo("Gestão", item("acessos", IC.pessoas, "Gerenciar acessos", pend ? '<b class="pf-bolha">' + pend + "</b>" : "") + item("aviso", IC.sino, "Enviar notificação")) : "") +
        grupo("App", item("sobre", IC.sobre, "Sobre o app")) +
        '<div class="pf-grupo pf-g-sair">' + item("sair", IC.sair, "Sair da conta", "", "perigo") + "</div>";
    }
    function tela(id, titulo, corpo) {
      sub = id;
      if (!(history.state && history.state.pf)) history.pushState(Object.assign({}, history.state, { t: "perfil", pf: id }), "", "#perfil");
      main.innerHTML = '<div class="bar pf-bar"><button type="button" class="pf-volta" data-pf="voltar" aria-label="Voltar">' + I(IC.volta) + "</button><h1>" + titulo + "</h1></div>" + corpo + '<p class="msg" id="pf-msg" role="status"></p>';
      main.scrollTop = 0;
    }
    var $q = function (x) { return main.querySelector(x); };
    var aviso = function (t, ruim) { var m = $q("#pf-msg"); if (!m) return; m.textContent = t; m.className = "msg" + (ruim ? "" : " ok"); m.scrollIntoView({ behavior: "smooth", block: "nearest" }); };

    function editar() {
      tela("editar", "Editar perfil",
        '<section class="card pf-cab"><label class="pf-foto" title="Alterar foto">' + av(eu, "grande") + '<span class="pf-cam" aria-hidden="true">' + I(IC.camera) + '</span><input type="file" id="pf-arq" accept="image/*" aria-label="Alterar foto" hidden></label><div class="pf-id"><strong>' + esc(eu.nome || "Sem nome") + "</strong><small>Toque na foto para trocar</small></div></section>" +
        '<section class="card pf-sec"><div class="f"><label class="q" for="pf-nome">Nome</label><div class="pf-linha"><input id="pf-nome" maxlength="80" value="' + esc(eu.nome || "") + '" autocomplete="name"><button class="btn sm" id="pf-salvar" type="button">Salvar</button></div></div>' +
        '<div class="pf-ver"><span>E-mail</span><b>' + esc(eu.email || "—") + '</b></div><div class="pf-ver"><span>Função</span><b>' + esc(eu.cargo || "—") + '</b></div><div class="pf-ver"><span>Acesso</span><b>' + esc(PAPEL[eu.role] || "—") + '</b></div><p class="mu pf-nota">Função e acesso são definidos por um administrador.</p></section>');
      $q("#pf-salvar").onclick = async function () {
        var n = $q("#pf-nome").value.trim(); if (n.length < 2) return aviso("Digite seu nome.", 1);
        var r = await sb.rpc("atualizar_perfil", { p_nome: n, p_foto: null });
        if (r.error) return aviso("Não foi possível salvar o nome. " + (r.error.message || ""), 1);
        eu.nome = n; $q(".pf-id strong").textContent = n; ctx.avatar(); aviso("Nome atualizado.");
      };
      $q("#pf-arq").onchange = async function (e) {
        var file = e.target.files[0]; if (!file) return;
        aviso("Enviando foto…");
        try {
          var p = ctx.meuId() + "/" + Date.now().toString(36) + ".jpg", antiga = eu.foto;
          var up = await sb.storage.from("avatares").upload(p, await quadrado(file, 400), { contentType: "image/jpeg", upsert: false });
          if (up.error) throw up.error;
          var r = await sb.rpc("atualizar_perfil", { p_nome: null, p_foto: p });
          if (r.error) throw r.error;
          eu.foto = p; if (antiga) sb.storage.from("avatares").remove([antiga]).catch(function () {});
          ctx.avatar(); var f = $q(".pf-foto .pf-av"); if (f) f.outerHTML = av(eu, "grande"); aviso("Foto atualizada.");
        } catch (x) { aviso("Não foi possível trocar a foto. " + ((x && x.message) || "Tente outra imagem."), 1); }
        e.target.value = "";
      };
    }
    function senha() {
      tela("senha", "Senha e segurança", '<section class="card pf-sec"><div class="f"><label class="q" for="pf-s1">Nova senha</label><input id="pf-s1" type="password" autocomplete="new-password" minlength="8"></div><div class="f"><label class="q" for="pf-s2">Repita a nova senha</label><input id="pf-s2" type="password" autocomplete="new-password" minlength="8"></div><button class="btn" id="pf-senha" type="button">Alterar senha</button></section>');
      $q("#pf-senha").onclick = async function () {
        var a = $q("#pf-s1").value, b = $q("#pf-s2").value, bt = $q("#pf-senha");
        if (a.length < 8) return aviso("A senha precisa ter pelo menos 8 caracteres.", 1);
        if (a != b) return aviso("As duas senhas não são iguais.", 1);
        bt.disabled = true; var r = await sb.auth.updateUser({ password: a }); bt.disabled = false;
        if (r.error) return aviso("Não foi possível alterar a senha. " + (r.error.message || ""), 1);
        $q("#pf-s1").value = $q("#pf-s2").value = ""; aviso("Senha alterada.");
      };
    }
    function enviarAviso() {
      var MOD = [["📢 Aviso", "📢 Aviso da igreja", ""], ["🙏 Oração", "🙏 Pedido de oração", ""], ["✨ App", "✨ App atualizado", "Tem novidade no app. Toque para conferir!"]];
      tela("aviso", "Enviar notificação", '<section class="card pf-sec"><p class="mu" style="margin-bottom:12px">Aparece no sino de todos que têm acesso ao app e chega no celular de quem ativou as notificações.</p><div class="pf-mods">' + MOD.map(function (m, i) { return '<button type="button" class="pf-mod" data-mod="' + i + '">' + m[0] + "</button>"; }).join("") + "</div>" +
        '<div class="f"><label class="q" for="pf-avt">Título</label><input id="pf-avt" maxlength="80"></div><div class="f"><label class="q" for="pf-avm">Mensagem</label><textarea id="pf-avm" rows="3" maxlength="240"></textarea></div><p class="q">Prévia</p><div class="pf-prev"><span class="pf-prev-app">A Estação · agora</span><b id="pf-pvt"></b><span id="pf-pvm"></span></div><button class="btn" id="pf-avok" type="button">Enviar para todos</button></section>');
      var t = $q("#pf-avt"), tx = $q("#pf-avm"), bt = $q("#pf-avok");
      var prev = function () { $q("#pf-pvt").textContent = t.value.trim() || "Título"; $q("#pf-pvm").textContent = tx.value.trim() || "Mensagem"; };
      var usa = function (i) { t.value = MOD[i][1]; tx.value = MOD[i][2]; main.querySelectorAll(".pf-mod").forEach(function (b) { b.classList.toggle("on", b.dataset.mod == i); }); prev(); };
      $q(".pf-mods").onclick = function (e) { var b = e.target.closest("[data-mod]"); if (b) usa(+b.dataset.mod); };
      t.oninput = tx.oninput = prev; usa(0);
      bt.onclick = async function () {
        var m = { titulo: t.value.trim(), msg: tx.value.trim() };
        if (!m.titulo || !m.msg) return aviso("Preencha o título e a mensagem.", 1);
        if (!confirm("Enviar esta notificação para todos do app?")) return;
        bt.disabled = true;
        var r = await sb.rpc("enviar_aviso", { p_titulo: m.titulo, p_msg: m.msg });
        if (r.error) { bt.disabled = false; return aviso("Não foi possível enviar. " + (r.error.message || ""), 1); }
        var p = await sb.functions.invoke("notificar", { body: { aviso: m } }).catch(function (e) { return { error: e }; });
        bt.disabled = false; ctx.contaSino();
        if (p.error) aviso("O aviso já está no sino de todos, mas não chegou como notificação no celular. Confira se a função “notificar” foi atualizada no Supabase.", 1);
        else aviso("Notificação enviada!");
      };
    }
    function meusForms() {
      tela("forms", "Meus formulários", '<section class="card pf-sec"><div class="pf-chips">' + (fs.length ? fs.map(function (f) { return '<span class="pf-chip">' + esc(f.title) + "</span>"; }).join("") : '<span class="mu">Nenhum formulário liberado ainda.</span>') + '</div><p class="mu pf-nota">Os formulários são liberados por um administrador.</p></section>');
    }
    function sobre() {
      tela("sobre", "Sobre o app", '<section class="card pf-sobre"><img src="icon-192.png" alt="" width="72" height="72"><strong>A Estação</strong><small>Verbo da Vida Santa Maria</small><span class="pf-chip">Versão ' + esc(ctx.ver) + '</span><p class="mu">Maná Diário, avisos e formulários da igreja num só lugar. O app se atualiza sozinho.</p></section>');
    }
    main.onclick = function (e) {
      var t = e.target.closest("[data-pf]"); if (!t || !main.contains(t)) return;
      ({ voltar: function () { history.back(); }, editar: editar, senha: senha, forms: meusForms, sobre: sobre, aviso: enviarAviso, avisos: function () { document.getElementById("sino").click(); }, acessos: function () { ctx.ir("acessos"); }, sair: function () { if (confirm("Sair da conta neste aparelho?")) ctx.sair(); } })[t.dataset.pf]();
    };
    pfVolta = function () { if (sub && main.querySelector(".pf-bar") && !(history.state || {}).pf && (history.state || {}).t == "perfil") lista(); };
    lista();
  }
  // O estado do sino muda depois do toque (pede permissão ao aparelho); o app avisa por aqui
  function sinoMudou() { var el = document.querySelector('[data-pfv="avisos"]'); if (el) el.textContent = sinoOn() ? "Ativadas" : "Desligadas"; }
  function quadrado(file, lado) {
    return new Promise(function (ok, falha) {
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () {
        var w = img.naturalWidth, h = img.naturalHeight, m = Math.min(w, h);
        var cv = document.createElement("canvas"); cv.width = cv.height = lado;
        cv.getContext("2d").drawImage(img, (w - m) / 2, (h - m) / 2, m, m, 0, 0, lado, lado);
        URL.revokeObjectURL(u); cv.toBlob(function (b) { b ? ok(b) : falha(new Error("imagem")); }, "image/jpeg", 0.86);
      };
      img.onerror = function () { URL.revokeObjectURL(u); falha(new Error("imagem")); };
      img.src = u;
    });
  }

  // ---------- Caixa de notificações (sino do topo) ----------
  async function contaSino(sb) {
    var r = await sb.from("notificacoes").select("id", { count: "exact", head: true }).eq("lida", false), n = document.getElementById("notn");
    if (r.error) return; n.hidden = !r.count; n.textContent = r.count > 9 ? "9+" : String(r.count || "");
  }
  var quando = function (d) { var m = Math.floor((Date.now() - new Date(d)) / 6e4); return m < 1 ? "agora" : m < 60 ? "há " + m + " min" : m < 1440 ? "há " + Math.floor(m / 60) + " h" : new Date(d).toLocaleDateString("pt-BR", { day: "numeric", month: "short" }); };
  async function abrirSino(ctx) {
    if (document.querySelector(".nt-fundo")) return;
    var sb = ctx.sb, f = document.createElement("div"); f.className = "nt-fundo";
    f.innerHTML = '<div class="nt-pain" role="dialog" aria-modal="true" aria-label="Notificações"><div class="nt-cab"><h2>Notificações</h2><button type="button" class="nt-todas" hidden>Marcar todas como lidas</button><button type="button" class="x" aria-label="Fechar">✕</button></div><div class="nt-ls"><p class="mu nt-vz">Carregando…</p></div></div>';
    document.body.appendChild(f); f.querySelector(".x").focus();
    var ls = f.querySelector(".nt-ls"), todas = f.querySelector(".nt-todas");
    var tecla = function (e) { if (e.key == "Escape") fecha(); }, fecha = function () { f.remove(); document.removeEventListener("keydown", tecla); };
    document.addEventListener("keydown", tecla);
    f.onclick = async function (e) {
      if (e.target == f || e.target.closest(".x")) return fecha();
      if (e.target.closest(".nt-todas")) { var u = await sb.from("notificacoes").update({ lida: true }).eq("lida", false); if (!u.error) { ls.querySelectorAll(".nova").forEach(function (x) { x.classList.remove("nova"); }); todas.hidden = true; contaSino(sb); } return; }
      var b = e.target.closest("[data-nt]"); if (!b) return;
      if (b.classList.contains("nova")) sb.from("notificacoes").update({ lida: true }).eq("id", b.dataset.nt).then(function () { contaSino(sb); });
      fecha(); ctx.ir(b.dataset.ir);
    };
    var r = await sb.from("notificacoes").select("id,titulo,corpo,ir,lida,created_at").order("created_at", { ascending: false }).limit(60);
    if (r.error) { ls.innerHTML = '<p class="mu nt-vz">Não foi possível carregar as notificações.</p>'; return; }
    todas.hidden = !r.data.some(function (n) { return !n.lida; });
    ls.innerHTML = r.data.length ? r.data.map(function (n) { return '<button type="button" class="nt-it' + (n.lida ? "" : " nova") + '" data-nt="' + esc(n.id) + '" data-ir="' + (n.ir == "caixa" ? "caixa" : "inicio") + '"><i class="nt-pt"></i><span class="nt-tx"><strong>' + esc(n.titulo) + "</strong>" + (n.corpo ? "<span>" + esc(n.corpo) + "</span>" : "") + "<small>" + quando(n.created_at) + "</small></span></button>"; }).join("") : '<p class="mu nt-vz">Nenhuma notificação por enquanto.</p>';
  }

  self.Estacao = { inicio: abrirInicio, perfil: abrirPerfil, av: av, sino: abrirSino, contaSino: contaSino, sinoMudou: sinoMudou, atalhoCres: atalhoCres, crescimento: function (resp) { verCrescimento(calcula(resp)); }, _calcula: calcula, _limpa: limpa };
})();
