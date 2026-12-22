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
    urna: '<path d="M4 13v6.5a1.5 1.5 0 0 0 1.5 1.5h13a1.5 1.5 0 0 0 1.5-1.5V13M2.5 13h19M8 13V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V13M10.3 8l1.4 1.4L14 7"/>',
    balao: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/>',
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

  // ---------- "Como a igreja está crescendo": relatórios de culto e fichas do Acolhe, desde o primeiro registro ----------
  var MES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  var plural = function (n, um, muitos) { return "<b>" + N(n) + "</b> " + (n == 1 ? um : muitos); };
  var diaDe = function (r) { return String(r.data.dia || "Culto").split(" - ")[0]; };
  // Mais antigo primeiro; no mesmo dia vale a hora de início e, sem ela, a ordem de envio
  var ordem = function (a, b) {
    var x = dataDe(a), y = dataDe(b); if (x != y) return x < y ? -1 : 1;
    var h = a.data.inicio, k = b.data.inicio; if (h && k && h != k) return h < k ? -1 : 1;
    return a.created_at < b.created_at ? -1 : 1;
  };
  var soma = function (l) {
    var s = { c: l.length, p: 0, v: 0, n: 0, e: 0, k: 0 };
    l.forEach(function (r) { s.p += pres(r); s.v += +r.data.visitantes || 0; s.n += +r.data.nascimento || 0; s.e += +r.data.espirito || 0; s.k += +r.data.cura || 0; });
    s.p = l.length ? Math.round(s.p / l.length) : 0; return s;
  };
  function calcula(resp) {
    var hj = A.hoje(), ano = +hj.slice(0, 4), mesHj = hj.slice(0, 7);
    var de = function (slug) { return resp.filter(function (r) { return r.form_slug == slug && dataDe(r) <= hj; }).sort(ordem); };
    var cultos = de("relatorio-culto"), acolhe = de("acolhe");
    if (!cultos.length && !acolhe.length) return null;
    var ini = [cultos[0], acolhe[0]].filter(Boolean).map(dataDe).sort()[0];
    var entre = function (a) { return cultos.filter(function (r) { var d = dataDe(r); return d >= a + "-01-01" && d <= a + hj.slice(4); }); };
    var antes = entre(ano - 1), compara = antes.length > 0 && entre(ano).length > 0;
    // Com menos de 3 meses de registros mostra culto a culto; depois passa sozinho para mês a mês (até 12)
    var meses = [], d = new Date(+ini.slice(0, 4), +ini.slice(5, 7) - 1, 1);
    for (; A.ymd(d).slice(0, 7) <= mesHj; d.setMonth(d.getMonth() + 1)) meses.push(A.ymd(d).slice(0, 7));
    var porMes = meses.length >= 3; meses = meses.slice(-12);
    var dm = function (x) { return x.slice(8, 10) + "/" + x.slice(5, 7); }, nomeMes = function (m) { return cap(A.deYmd(m + "-01").toLocaleDateString("pt-BR", { month: "long", year: "numeric" })); };
    var doMes = function (l, m) { return l.filter(function (r) { return dataDe(r).slice(0, 7) == m; }); };
    var gC = porMes ? meses.map(function (m) { return { rot: MES[+m.slice(5) - 1], nome: nomeMes(m), l: doMes(cultos, m) }; })
      : cultos.slice(-12).map(function (r) { return { rot: dm(dataDe(r)), nome: diaDe(r) + ", " + dm(dataDe(r)), l: [r] }; });
    var dias = acolhe.map(dataDe).filter(function (x, i, l) { return l.indexOf(x) == i; }).slice(-12);
    var gA = porMes ? meses.map(function (m) { return { rot: MES[+m.slice(5) - 1], nome: nomeMes(m), l: doMes(acolhe, m) }; })
      : dias.map(function (x) { return { rot: dm(x), nome: A.longa(x), l: acolhe.filter(function (r) { return dataDe(r) == x; }) }; });
    var tipos = {}; cultos.forEach(function (r) { var k = diaDe(r); (tipos[k] = tipos[k] || []).push(r); });
    var anos = {}; cultos.forEach(function (r) { var k = dataDe(r).slice(0, 4); (anos[k] = anos[k] || []).push(r); });
    return {
      ini: ini, hoje: hj, porMes: porMes, compara: compara, total: soma(compara ? entre(ano) : cultos), antes: soma(antes),
      cultos: gC.map(function (g) { return Object.assign({ rot: g.rot, nome: g.nome, ad: g.l.reduce(function (s, r) { return s + (+r.data.adultos || 0); }, 0) }, soma(g.l)); }),
      acolhe: gA.map(function (g) { return Object.assign({ rot: g.rot, nome: g.nome }, fichas(g.l)); }), ac: fichas(acolhe),
      tipos: Object.keys(tipos).map(function (k) { return [k, soma(tipos[k])]; }).sort(function (a, b) { return b[1].p - a[1].p; }),
      anos: Object.keys(anos).sort().reverse().map(function (k) { return [k, soma(anos[k])]; })
    };
  }
  function fichas(l) {
    var c = function (f) { return l.filter(f).length; };
    return { t: l.length, j: c(function (r) { return r.data.entregou == "Sim"; }), v: c(function (r) { return r.data.visitando == "Sim"; }), novo: c(function (r) { return r.status == "novo"; }), feito: c(function (r) { return r.status == "feito"; }) };
  }
  var W = 320, H = 120;
  var eixo = function (l) { return l.map(function (g, i) { return '<text class="cr-x" x="' + xis(i, l.length) + '" y="' + (H - 4) + '" text-anchor="middle">' + esc(g.rot) + "</text>"; }).join(""); };
  var xis = function (i, n) { return (n < 2 ? W / 2 : 16 + i * (W - 32) / (n - 1)).toFixed(1); };
  var toques = function (l) { var c = l.length < 2 ? W : (W - 32) / (l.length - 1); return l.map(function (g, i) { return '<rect class="cr-hit" data-i="' + i + '" data-t="' + esc(g.txt) + '" x="' + (xis(i, l.length) - c / 2).toFixed(1) + '" y="0" width="' + c.toFixed(1) + '" height="' + H + '"/>'; }).join(""); };
  var quadro = function (tit, sub, svg, leg, ultimo) { return '<div class="cr-g"><p class="cr-gt">' + tit + " <small>" + sub + "</small></p>" + svg + '<p class="cr-bsel" aria-live="polite">' + ultimo + "</p>" + (leg || "") + "</div>"; };
  function linha(tit, sub, l) {
    var vs = l.filter(function (g) { return g.c; }).map(function (g) { return g.p; }); if (!vs.length) return "";
    var mn = Math.min.apply(0, vs), mx = Math.max.apply(0, vs), fol = Math.max(8, (mx - mn) * .25); mn = Math.max(0, mn - fol); mx += fol;
    var pts = []; l.forEach(function (g, i) { if (g.c) pts.push([+xis(i, l.length), 18 + (H - 42) * (1 - (g.p - mn) / (mx - mn)), i, g.p]); });
    var tr = pts.map(function (p, i) { return (i ? "L" : "M") + p[0] + " " + p[1].toFixed(1); }).join(""), u = pts[pts.length - 1];
    var svg = '<svg viewBox="0 0 ' + W + " " + H + '" class="cr-linha" role="img" aria-label="' + esc(tit) + '"><defs><linearGradient id="crA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9C77D" stop-opacity=".45"/><stop offset="1" stop-color="#A9C77D" stop-opacity="0"/></linearGradient></defs>' +
      (pts.length > 1 ? '<path class="cr-area" d="' + tr + "L" + u[0] + " " + (H - 20) + "L" + pts[0][0] + " " + (H - 20) + 'Z" fill="url(#crA)"/><path class="cr-l" d="' + tr + '" pathLength="1"/>' : "") +
      pts.map(function (p, i) { return '<circle class="cr-p" style="--i:' + i + '" data-i="' + p[2] + '" cx="' + p[0] + '" cy="' + p[1].toFixed(1) + '" r="2.8"/><text class="cr-pv" x="' + p[0] + '" y="' + (p[1] - 8).toFixed(1) + '" text-anchor="middle">' + N(p[3]) + "</text>"; }).join("") + eixo(l) + toques(l) + "</svg>";
    return quadro(tit, sub, svg, "", l[u[2]].txt);
  }
  // cores: [classe, campo, legenda]
  function barras(tit, sub, l, cores) {
    var tot = function (g) { return cores.reduce(function (s, c) { return s + g[c[1]]; }, 0); }, mx = Math.max.apply(0, l.map(tot).concat(0));
    if (!mx) return "";
    var bw = Math.min(26, (W - 32) / Math.max(l.length, 2) * .56), k = (H - 40) / mx, u = l.length - 1; while (u > 0 && !tot(l[u])) u--;
    var svg = '<svg viewBox="0 0 ' + W + " " + H + '" class="cr-barras" role="img" aria-label="' + esc(tit) + '">' + l.map(function (g, i) {
      var y = H - 20, x = +xis(i, l.length), o = "";
      cores.forEach(function (c) { if (!g[c[1]]) return; var h = Math.max(2, g[c[1]] * k); y -= h; o += '<rect class="' + c[0] + '" x="' + (x - bw / 2).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="2"/>'; });
      return '<g class="cr-b" style="--i:' + i + '" data-i="' + i + '">' + o + (tot(g) ? '<text class="cr-bv" x="' + x + '" y="' + (y - 4).toFixed(1) + '" text-anchor="middle">' + N(tot(g)) + "</text>" : "") + "</g>";
    }).join("") + eixo(l) + toques(l) + "</svg>";
    return quadro(tit, sub, svg, '<p class="cr-leg">' + cores.map(function (c) { return '<span><i class="' + c[0] + '"></i>' + c[2] + "</span>"; }).join("") + "</p>", l[u].txt);
  }
  function crescimento(cr) {
    var bloco = function (n, t, ant, cls) {
      var v = ""; if (cr.compara && ant) { var d = Math.round((n - ant) / ant * 100); v = d ? '<em class="' + (d > 0 ? "sobe" : "desce") + '">' + (d > 0 ? "▲ " : "▼ ") + Math.abs(d) + "%</em>" : "<em>= igual</em>"; }
      return '<div class="cr-t' + (cls || "") + '"><b>' + N(n) + "</b><small>" + t + "</small>" + v + "</div>";
    };
    var T = cr.total, P = cr.antes, i = cr.ini, h = cr.hoje, un = cr.porMes ? "por mês" : "culto a culto";
    var data = function (x) { return +x.slice(8, 10) + " de " + MES[+x.slice(5, 7) - 1] + " de " + x.slice(0, 4); };
    var s = '<section class="cr cr-full"><p class="cr-sub">' + (cr.compara ? h.slice(0, 4) + " até hoje · comparado ao mesmo período de " + (h.slice(0, 4) - 1) : "Desde o primeiro registro, em " + data(i) + ", até hoje") + "</p>";
    if (T.c) {
      s += '<h3 class="cr-h">Cultos</h3><div class="cr-ts tres">' + bloco(T.c, T.c == 1 ? "culto" : "cultos", P.c) + bloco(T.p, "pessoas por culto", P.p) + bloco(T.v, "visitantes", P.v) + bloco(T.n, "novos nascimentos", P.n, " dest") + bloco(T.e, "batismos no Espírito", P.e) + bloco(T.k, "orações por cura", P.k) + "</div>";
      cr.cultos.forEach(function (g) {
        g.txt = "<b>" + esc(g.nome) + ":</b> " + (g.c ? (cr.porMes ? plural(g.c, "culto", "cultos") + " · média de <b>" + N(g.p) + "</b> pessoas" : "<b>" + N(g.p) + "</b> pessoas (" + N(g.ad) + " adultos e " + N(g.p - g.ad) + " crianças)") + " · " + plural(g.v, "visitante", "visitantes") : "nenhum culto registrado");
      });
      s += linha(cr.porMes ? "Pessoas por culto" : "Presença em cada culto", un + " · toque nos pontos", cr.cultos);
      if (cr.tipos.length > 1) {
        var mt = Math.max.apply(0, cr.tipos.map(function (x) { return x[1].p; })) || 1;
        s += '<div class="cr-g"><p class="cr-gt">Média por tipo de culto</p><div class="cr-anos">' + cr.tipos.map(function (x) { return '<div class="cr-tp"><span>' + esc(x[0]) + " <small>" + N(x[1].c) + (x[1].c == 1 ? " culto" : " cultos") + '</small></span><span class="cr-ab"><i style="--w:' + Math.round(x[1].p / mt * 100) + '%"></i><b>' + N(x[1].p) + " <small>pessoas</small></b></span></div>"; }).join("") + "</div></div>";
      }
      s += barras("Colheita", un + " · toque nas barras", cr.cultos.map(function (g) { return Object.assign({}, g, { txt: "<b>" + esc(g.nome) + ":</b> " + [plural(g.n, "novo nascimento", "novos nascimentos"), plural(g.e, "batismo no Espírito", "batismos no Espírito"), plural(g.k, "oração por cura", "orações por cura")].join(" · ") }); }), [["cr-n", "n", "Novo nascimento"], ["cr-e", "e", "Batismo no Espírito"], ["cr-k", "k", "Oração por cura"]]);
    }
    if (cr.ac.t) {
      var a = cr.ac;
      s += '<h3 class="cr-h">Acolhe</h3><p class="cr-sub">Todas as fichas recebidas até hoje</p><div class="cr-ts tres">' + [[a.t, a.t == 1 ? "ficha de visitante" : "fichas de visitantes"], [a.j, "se entregaram a Jesus", 1], [a.v, "apenas visitando"], [a.feito, a.feito == 1 ? "contatada" : "contatadas"], [a.novo, "aguardando contato"]].map(function (x) { return '<div class="cr-t' + (x[2] ? " dest" : "") + '"><b>' + N(x[0]) + "</b><small>" + x[1] + "</small></div>"; }).join("") + "</div>" +
        barras("Visitantes recebidos", (cr.porMes ? "por mês" : "por dia") + " · toque nas barras", cr.acolhe.map(function (g) { return Object.assign({}, g, { o: g.t - g.j, txt: "<b>" + esc(g.nome) + ":</b> " + plural(g.t, "ficha", "fichas") + " · " + plural(g.j, "decisão por Jesus", "decisões por Jesus") + " · " + plural(g.feito, "contatada", "contatadas") }); }), [["cr-n", "j", "Decisão por Jesus"], ["cr-k", "o", "Outros visitantes"]]);
    }
    if (cr.anos.length > 1) {
      var mx = Math.max.apply(0, cr.anos.map(function (x) { return x[1].p; })) || 1;
      s += '<div class="cr-g"><p class="cr-gt">Ano a ano</p><div class="cr-anos">' + cr.anos.map(function (x) { var y = x[1]; return '<div class="cr-ano"><span class="cr-an">' + x[0] + '</span><span class="cr-ab"><i style="--w:' + Math.round(y.p / mx * 100) + '%"></i><b>' + N(y.p) + ' <small>por culto</small></b></span><small class="cr-ai">' + N(y.c) + " cultos · " + N(y.n) + " novos nascimentos · " + N(y.v) + " visitantes</small></div>"; }).join("") + "</div></div>";
    }
    return s + '<p class="cr-av">' + I('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>') + "<span>Atualiza sozinho com cada relatório de culto e cada ficha do Acolhe." + (cr.porMes ? "" : " Quando houver 3 meses de registros, os gráficos passam a ser por mês.") + "</span></p></section>";
  }
  function verCrescimento(cr) {
    if (!cr || document.querySelector(".cres-ler")) return;
    var d = document.createElement("div"); d.className = "dr cres-ler"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Como a igreja está crescendo");
    d.innerHTML = '<div class="dh"><div><small class="mu">Verbo da Vida Santa Maria</small><h2>Como a igreja está crescendo</h2></div><button class="x" type="button" aria-label="Fechar">✕</button></div>' + crescimento(cr);
    var fechar = function () { removeEventListener("popstate", fechar); d.remove(); };
    d.querySelector(".x").onclick = function () { history.back(); };
    d.addEventListener("click", function (ev) {
      var t = ev.target.closest(".cr-hit"); if (!t) return;
      var svg = t.ownerSVGElement; svg.classList.add("sel");
      svg.querySelectorAll(".cr-p,.cr-b").forEach(function (g) { g.classList.toggle("on", g.dataset.i == t.dataset.i); });
      svg.parentNode.querySelector(".cr-bsel").innerHTML = t.dataset.t;
    });
    document.body.appendChild(d); d.scrollTop = 0;
    history.pushState(Object.assign({}, history.state, { cres: 1 }), "", location.hash);
    addEventListener("popstate", fechar);
  }
  var atalhoCres = function () { return '<button type="button" class="cr-atalho" data-cr-ver><span class="cr-atalho-ic">' + I(IC.sobe) + "</span><span><strong>Como a igreja está crescendo</strong><small>Cultos e Acolhe desde o primeiro registro até hoje</small></span>" + I(IC.seta, "cr-atalho-seta") + "</button>"; };

  // ---------- Esqueletos de carregamento ----------
  var SK = function (l, a, x) { return '<span class="sk" style="width:' + l + ";height:" + a + "px" + (x || "") + '"></span>'; };
  var SK_MANA = '<div class="in-mana-box sk-cx" aria-hidden="true"><div class="sk-l">' + SK("40px", 40, ";flex:none") + '<div class="sk-c">' + SK("45%", 11) + SK("70%", 15) + SK("34%", 12) + '</div></div><div class="sk-ds">' + SK("26px", 26, ";border-radius:50%").repeat(7) + "</div></div>";
  // Ao abrir com o login feito, a moldura do app aparece na hora, com os blocos no lugar do conteúdo
  function esqueleto() {
    var sp = document.getElementById("sp"), top = document.querySelector("#shell>.top").cloneNode(true);
    top.querySelectorAll("[id]").forEach(function (e) { e.removeAttribute("id"); });
    top.querySelectorAll(".nav-ind,.nt-n").forEach(function (e) { e.remove(); });
    top.querySelectorAll("nav button").forEach(function (e, i) { e.classList.toggle("on", !i); e.removeAttribute("data-t"); });
    var m = document.createElement("div"); m.className = "main";
    m.innerHTML = '<div class="in-wrap"><div class="in-hero sk-c">' + SK("62%", 27) + SK("78%", 14) + SK("66%", 14) + "</div>" + SK_MANA + '<div class="in-dests"><div class="in-dest sk-c sk-cx">' + SK("60%", 16) + SK("34%", 22) + SK("90%", 12) + '</div><div class="in-dest sk-c sk-cx">' + SK("60%", 16) + SK("34%", 22) + SK("90%", 12) + '</div></div><div class="in-tit">' + SK("42%", 18) + '</div><div class="in-bloco sk-cx">' + SK("64%", 14) + SK("80%", 12) + '<div class="in-vs">' + SK("100%", 54).repeat(6) + "</div></div></div>";
    sp.innerHTML = ""; sp.classList.add("esq"); sp.inert = true; sp.appendChild(top); sp.appendChild(m);
    new MutationObserver(function (_, o) { if (sp.hidden) { o.disconnect(); setTimeout(function () { sp.innerHTML = ""; }, 700); } }).observe(sp, { attributes: true, attributeFilter: ["hidden"] });
  }
  var chaveMana = "";
  function guardaMana() { try { localStorage.setItem(chaveMana, JSON.stringify({ mana: memo.mana, lidos: memo.lidos })); } catch (e) {} }
  function cartaoMana() {
    var mana = memo.mana;
    if (!(mana && /^https:\/\/verbodavida\.org\.br\//.test(mana.url))) return "";
    var mt = String(mana.titulo).split(/\s+[-–]\s+/), mdia = mt.length > 1 ? cap(mt[0].toLowerCase()) : "", mnome = mt.length > 1 ? mt.slice(1).join(" – ") : mana.titulo;
    return '<div class="in-mana-box"><button type="button" class="in-mana" data-in-mana><span class="in-mana-ic">' + I(IC.livro) + '</span><span class="in-mana-tx"><small>Maná Diário' + (mdia ? " · " + esc(mdia) : "") + "</small><strong>" + esc(mnome) + '</strong><span class="in-mana-ler">Ler devocional' + I(IC.dir) + "</span></span></button>" + semanaMana() + "</div>";
  }

  // ---------- Início ----------
  var saudacao = function () { var h = new Date().getHours(); return h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite"; };
  // ---------- Urna: usada no Início (resumo) e no Perfil (painel) ----------
  var URNAS = { lideres: "Liderados → Líderes", voluntarios: "Líderes → Voluntários" }, memoUrna = { qual: "lideres" };
  async function buscaUrna(sb, excluir) {
    var r = await sb.functions.invoke("quick-api", { body: { urna: true, excluir: excluir } }), tx = "";
    if (r.error) { try { tx = (await r.error.context.json()).erro; } catch (e) {} throw new Error(tx && tx != "proibido" ? tx : "Não foi possível carregar a votação. Confira a internet e tente de novo."); }
    memoUrna.d = r.data; memoUrna.t = Date.now();
  }
  function resumoUrna(erro) {
    return '<div class="in-tit"><h3>' + I(IC.urna, "in-raio") + 'Votação</h3><button type="button" class="in-link" data-in-urna="' + memoUrna.qual + '">Ver painel' + I(IC.dir) + '</button></div><div class="ur-in">' + Object.keys(URNAS).map(function (k, i) {
      var d = memoUrna.d && memoUrna.d[k], p = d && d.rank[0] && d.rank[0].votos ? d.rank[0] : null, tot = d && (d.eleitores || []).length;
      return '<button type="button" class="in-dest ' + (i ? "ver" : "lar") + '" data-in-urna="' + k + '"><span class="in-dest-cab"><span>' + (i ? "Voluntários" : "Líderes") + "</span>" + I(IC.seta, "in-chev") + "</span><b>" + (d ? N(d.participantes) + (tot ? " de " + N(tot) : "") : "–") + "</b><small>" + (d ? (d.participantes == 1 ? "já votou" : "já votaram") : erro ? "Não carregou agora" : "Carregando…") + '</small><small class="ur-1">' + (p ? "1º " + esc(p.nome) + " · " + N(p.votos) + (p.votos == 1 ? " voto" : " votos") : d ? "Ainda sem votos" : "&nbsp;") + "</small></button>";
    }).join("") + "</div>";
  }
  async function abrirInicio(ctx) {
    var main = ctx.main, sb = ctx.sb;
    // O último Maná fica guardado no aparelho: nas próximas aberturas ele já aparece junto com o resto
    if (!chaveMana) { chaveMana = "est_mana_" + ctx.meuId(); try { var g = JSON.parse(localStorage.getItem(chaveMana) || "{}"); memo.mana = g.mana; memo.lidos = g.lidos || []; } catch (e) {} }
    var desenha = function () {
      var hj = A.hoje(), eu = ctx.eu(), resp = ctx.resp(), forms = ctx.forms(), mana = memo.mana;
      var tem = function (s) { return forms.some(function (x) { return x.slug == s; }); };
      var lim = new Date(); lim.setDate(lim.getDate() - 30); var lim30 = A.ymd(lim);
      var de = function (s) { return resp.filter(function (r) { return r.form_slug == s; }); };
      var cultos = de("relatorio-culto").sort(ordem).reverse(), ult = cultos[0];
      // compara com o culto anterior do mesmo tipo (Escola Dominical com Escola Dominical)
      var ant = ult && cultos.slice(1).find(function (r) { return r.data.dia == ult.data.dia; });
      var c30 = cultos.filter(function (r) { return dataDe(r) >= lim30; }), soma = function (k) { return c30.reduce(function (s, r) { return s + (+r.data[k] || 0); }, 0); };
      var media = c30.length ? Math.round(c30.reduce(function (s, r) { return s + pres(r); }, 0) / c30.length) : 0;
      var ac = de("acolhe").sort(function (a, b) { return a.created_at < b.created_at ? 1 : -1; }), ac30 = ac.filter(function (r) { return dataDe(r) >= lim30; });
      var aguardando = ac.filter(function (r) { return r.status == "novo"; }).length;
      var nome = String(eu.nome || "").trim().split(/\s+/)[0];

      var h = '<header class="in-hero"><h1>' + saudacao() + (nome ? ", " + esc(nome) : "") + '!</h1><p class="in-sub">' + esc([eu.cargo || PAPEL[eu.role], "Verbo da Vida Santa Maria"].filter(Boolean).join(" • ")) + '</p><p class="in-hoje">' + I(IC.cal) + esc(A.longa(hj)) + " de " + hj.slice(0, 4) + "</p></header>";

      // Enquanto o Maná não chega, o esqueleto guarda o lugar: nada pula na tela
      h += '<div id="mn-lugar">' + (mana || memo.buscou ? cartaoMana() : SK_MANA) + "</div>";

      var cartao = function (cls, ic, t, n, leg, ir, pct) { return '<button type="button" class="in-dest ' + cls + '" data-in-ir="' + ir + '"><span class="in-dest-cab">' + I(ic, "in-dest-ic") + "<span>" + t + "</span>" + I(IC.seta, "in-chev") + "</span><b>" + N(n) + "</b><small>" + leg + '</small><i style="--p:' + Math.round(Math.max(6, Math.min(100, pct || 0))) + '%"></i></button>'; };
      var dd = [];
      if (tem("acolhe")) dd.push(cartao("lar", IC.pessoas, "Acolhe", aguardando, aguardando == 1 ? "Visitante aguardando contato" : "Visitantes aguardando contato", "contatos", ac.length ? 100 - aguardando / ac.length * 100 : 100));
      if (tem("relatorio-culto")) dd.push(cartao("ver", IC.grafico, "Cultos", ult ? pres(ult) : 0, ult ? "Presentes no último culto" : "Nenhum relatório ainda", "painel", media && ult ? pres(ult) / (media * 1.25) * 100 : 0));
      if (dd.length) h += '<div class="in-dests' + (dd.length == 1 ? " um" : "") + '">' + dd.join("") + "</div>";
      if (eu.urna) h += '<div id="ur-ini">' + resumoUrna() + "</div>";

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
    // Volta ao Início dentro de 1 minuto usa a última apuração
    if (ctx.eu().urna && !(Date.now() - memoUrna.t < 6e4)) buscaUrna(sb).then(function () {}, function () { return 1; }).then(function (erro) { var l = document.getElementById("ur-ini"); if (l) l.innerHTML = resumoUrna(erro); });
    main.onclick = function (ev) {
      if (!main.querySelector(".in-wrap")) return;
      var t = ev.target, x;
      if ((x = t.closest("[data-mn-dia]"))) return marcarMana(sb, x.dataset.mnDia).then(guardaMana);
      if (t.closest("[data-in-mana]")) return lerMana(memo.mana, sb);
      if (t.closest("[data-cr-ver]")) return verCrescimento(calcula(ctx.resp()));
      if ((x = t.closest("[data-in-urna]"))) { memoUrna.qual = x.dataset.inUrna; ctx.ir("perfil"); return main.querySelector("[data-pf=urna]").click(); }
      if ((x = t.closest("[data-in-resp]"))) return ctx.abrirResposta(+x.dataset.inResp);
      if ((x = t.closest("[data-in-ir]"))) ctx.ir(x.dataset.inIr);
    };
    var antes = cartaoMana();
    var r = await Promise.all([
      sb.from("mana").select("url,titulo,texto").order("created_at", { ascending: false }).limit(1),
      sb.from("mana_lido").select("dia").gte("dia", A.ymd(new Date(Date.now() - 60 * 864e5)))
    ]).catch(function () { return []; });
    if (r[0] && r[0].data && r[0].data[0]) { memo.mana = r[0].data[0]; memo.mana.titulo = puro(memo.mana.titulo); }
    if (r[1] && r[1].data) memo.lidos = r[1].data.map(function (x) { return x.dia; });
    memo.buscou = true; if (memo.mana) guardaMana();
    // Troca só o cartão do Maná, com transição; o resto da tela não é redesenhado
    var lugar = document.getElementById("mn-lugar"), novo = cartaoMana();
    if (!lugar || (novo && novo == antes)) return;
    if (!novo) { lugar.style.height = lugar.offsetHeight + "px"; lugar.offsetHeight; lugar.classList.add("some"); lugar.style.height = "0px"; return; }
    lugar.innerHTML = novo; lugar.firstElementChild.classList.add("surge");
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
        (eu.urna ? grupo("Votação", item("urna", IC.urna, "Painel da urna")) : "") +
        grupo("App", item("contato", IC.balao, "Falar com o administrador") + item("sobre", IC.sobre, "Sobre o app")) +
        '<div class="pf-grupo pf-g-sair">' + item("sair", IC.sair, "Sair da conta", "", "perigo") + "</div>";
    }
    function tela(id, titulo, corpo) {
      sub = id;
      if (!(history.state && history.state.pf)) history.pushState(Object.assign({}, history.state, { t: "perfil", pf: id }), "", "#perfil");
      main.innerHTML = '<div class="bar pf-bar"><button type="button" class="pf-volta" data-pf="voltar" aria-label="Voltar">' + I(IC.volta) + "</button><h1>" + titulo + "</h1></div>" + corpo + '<p class="msg" id="pf-msg" role="status"></p>';
      main.scrollTop = 0;
    }
    var $q = function (x) { return main.querySelector(x); };
    var aviso = function (t, ruim, parado) { var m = $q("#pf-msg"); if (!m) return; m.textContent = t; m.className = "msg" + (ruim ? "" : " ok"); if (!parado) m.scrollIntoView({ behavior: "smooth", block: "nearest" }); };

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
        '<div class="f"><label class="q" for="pf-avt">Título</label><input id="pf-avt" maxlength="80"></div><div class="f"><label class="q" for="pf-avm">Mensagem</label><textarea id="pf-avm" rows="3" maxlength="240"></textarea></div><p class="q">Prévia</p><div class="pf-prev"><span class="pf-prev-app">VerboSantaMaria · agora</span><b id="pf-pvt"></b><span id="pf-pvm"></span></div><p class="q" style="margin-top:20px">Quando</p><div class="pf-mods" id="pf-avq"><button type="button" class="pf-mod on" data-q="ja" aria-pressed="true">Enviar agora</button><button type="button" class="pf-mod" data-q="prog" aria-pressed="false">🕒 Programar</button></div>' +
        '<div id="pf-avp" hidden><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"><div class="f"><label class="q" for="pf-avd">Data</label><input id="pf-avd" type="date"></div><div class="f"><label class="q" for="pf-avh">Horário</label><input id="pf-avh" type="time"></div></div><div class="f"><label class="q" for="pf-avr">Repetir</label><select id="pf-avr"><option value="uma">Não repetir</option><option value="dia">Todo dia</option><option value="semana">Toda semana, nesse dia</option></select></div></div>' +
        '<button class="btn" id="pf-avok" type="button">Enviar para todos</button></section><div id="pf-progs"></div>');
      var t = $q("#pf-avt"), tx = $q("#pf-avm"), bt = $q("#pf-avok");
      var prev = function () { $q("#pf-pvt").textContent = t.value.trim() || "Título"; $q("#pf-pvm").textContent = tx.value.trim() || "Mensagem"; };
      var usa = function (i) { t.value = MOD[i][1]; tx.value = MOD[i][2]; main.querySelectorAll(".pf-mod").forEach(function (b) { b.classList.toggle("on", b.dataset.mod == i); }); prev(); };
      $q(".pf-mods").onclick = function (e) { var b = e.target.closest("[data-mod]"); if (b) usa(+b.dataset.mod); };
      t.oninput = tx.oninput = prev; usa(0);
      var prog = false, dia = $q("#pf-avd"), hora = $q("#pf-avh"), rep = $q("#pf-avr");
      var daqui = new Date(Date.now() + 36e5); dia.min = A.hoje(); dia.value = A.ymd(daqui); hora.value = String(daqui.getHours()).padStart(2, "0") + ":00";
      $q("#pf-avq").onclick = function (e) {
        var b = e.target.closest("[data-q]"); if (!b) return; prog = b.dataset.q == "prog";
        this.querySelectorAll("[data-q]").forEach(function (x) { x.classList.toggle("on", x == b); x.setAttribute("aria-pressed", x == b); });
        $q("#pf-avp").hidden = !prog; bt.textContent = prog ? "Programar aviso" : "Enviar para todos"; aviso("");
      };
      var quandoTx = function (p) {
        var d = new Date(p.proximo), h = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
        if (p.repete == "dia") return "Todo dia às " + h;
        var sem = d.toLocaleDateString("pt-BR", { weekday: "long" });
        if (p.repete == "semana") return (/^(s.bado|domingo)$/.test(sem) ? "Todo " : "Toda ") + sem + " às " + h;
        return A.longa(A.ymd(d)) + " às " + h;
      };
      var progs = async function () {
        var r = await sb.from("avisos_programados").select("id,titulo,msg,proximo,repete").order("proximo", { ascending: true }), el = $q("#pf-progs");
        if (!el || r.error) return;
        el.innerHTML = r.data.length ? '<p class="pf-gt">Programadas</p>' + r.data.map(function (p) { return '<div class="mb"><div class="mi"><strong>' + esc(p.titulo) + "</strong><small>" + esc(p.msg) + '</small></div><button type="button" class="btn sec sm" data-prog="' + esc(p.id) + '">Cancelar</button><small class="ma" style="color:var(--laranja)">🕒 ' + esc(quandoTx(p)) + "</small></div>"; }).join("") : "";
      };
      $q("#pf-progs").onclick = async function (e) {
        var b = e.target.closest("[data-prog]"); if (!b || !confirm("Cancelar este aviso programado?")) return;
        b.disabled = true; var r = await sb.from("avisos_programados").delete().eq("id", b.dataset.prog);
        if (r.error) { b.disabled = false; return aviso("Não foi possível cancelar. " + (r.error.message || ""), 1); }
        aviso("Aviso cancelado."); progs();
      };
      progs();
      var programar = async function (m) {
        var d = new Date(dia.value + "T" + hora.value);
        if (isNaN(d)) return aviso("Escolha a data e o horário.", 1);
        if (d <= new Date()) return aviso("Esse horário já passou. Escolha outro.", 1);
        var p = { proximo: d.toISOString(), repete: rep.value };
        if (!confirm("Programar para todos do app?\n\n" + quandoTx(p))) return;
        bt.disabled = true; aviso("Programando…");
        var r = await sb.rpc("programar_aviso", { p_titulo: m.titulo, p_msg: m.msg, p_quando: p.proximo, p_repete: p.repete });
        bt.disabled = false;
        if (r.error) return aviso("Não foi possível programar. " + (r.error.message || ""), 1);
        aviso("Aviso programado: " + quandoTx(p) + "."); progs();
      };
      bt.onclick = async function () {
        var m = { titulo: t.value.trim(), msg: tx.value.trim() };
        if (!m.titulo || !m.msg) return aviso("Preencha o título e a mensagem.", 1);
        if (prog) return programar(m);
        if (!confirm("Enviar esta notificação para todos do app?")) return;
        bt.disabled = true; aviso("Enviando…");
        var r = await sb.rpc("enviar_aviso", { p_titulo: m.titulo, p_msg: m.msg });
        bt.disabled = false;
        if (r.error) { return aviso("Não foi possível enviar. " + (r.error.message || ""), 1); }
        ctx.contaSino(); var q = r.data || 0;
        aviso(q ? "Notificação enviada para " + q + (q == 1 ? " aparelho." : " aparelhos.") : "O aviso está no sino de todos, mas ninguém ativou as notificações no celular ainda.", !q);
      };
    }
    function meusForms() {
      tela("forms", "Meus formulários", '<section class="card pf-sec"><div class="pf-chips">' + (fs.length ? fs.map(function (f) { return '<span class="pf-chip">' + esc(f.title) + "</span>"; }).join("") : '<span class="mu">Nenhum formulário liberado ainda.</span>') + '</div><p class="mu pf-nota">Os formulários são liberados por um administrador.</p></section>');
    }
    // Nome e telefone ficam no banco (est_contato): só quem tem login vê
    async function contato() {
      tela("contato", "Falar com o administrador", '<div id="pf-cont"><section class="card pf-cab" aria-hidden="true">' + SK("92px", 92, ";border-radius:50%;flex:none") + '<div class="sk-c">' + SK("70%", 20) + SK("50%", 13) + '</div></section><section class="card pf-sec sk-c" aria-hidden="true">' + SK("90%", 14) + SK("100%", 50, ";border-radius:999px") + SK("100%", 20) + "</section></div>");
      var r = await sb.from("est_contato").select("nome,telefone").limit(1), c = r.data && r.data[0], el = $q("#pf-cont");
      if (!el) return;
      if (!c) { el.innerHTML = ""; return aviso("Não foi possível carregar o contato agora.", 1); }
      var n = String(c.telefone).replace(/\D/g, ""), wa = esc("https://wa.me/55" + n + "?text=" + encodeURIComponent("Olá, " + c.nome.split(" ")[0] + "! Preciso de ajuda com o app VerboSantaMaria."));
      el.className = "surge";
      el.innerHTML = '<section class="card pf-cab">' + av({ nome: c.nome }, "grande") + '<div class="pf-id"><strong>' + esc(c.nome) + '</strong><small>Administrador do app</small></div></section><section class="card pf-sec"><p class="mu" style="margin-bottom:14px">Dúvida, problema no app ou acesso a um formulário? Chame por aqui.</p><a class="btn wa" style="width:100%;gap:8px;margin-bottom:16px" href="' + wa + '" target="_blank" rel="noopener"><span style="width:20px;height:20px;display:grid" aria-hidden="true">' + I(IC.balao) + '</span>Chamar no WhatsApp</a><div class="pf-ver"><span>Telefone</span><b><a href="' + wa + '" target="_blank" rel="noopener">' + esc(n.replace(/^(\d\d)(\d{4,5})(\d{4})$/, "($1) $2-$3")) + "</a></b></div></section>";
    }
    // Os votos ficam no Firebase da urna; a função do Supabase confere o acesso e entrega
    async function urna() {
      var SITE = "https://operadorthe.github.io/UrnaSantaMaria/", dados = memoUrna.d, qual = memoUrna.qual, aba = "apuracao", busca = "", todos = false, esp = {};
      try { esp = JSON.parse(localStorage.getItem("est_urna_esp") || "{}"); } catch (e) {}
      var LINK = { lideres: "liderados.html", voluntarios: "" };
      var chips = function (id, lista, at) { return '<div class="pf-mods" id="' + id + '">' + lista.map(function (x) { return '<button type="button" class="pf-mod' + (x[0] == at ? " on" : "") + '" data-ur="' + x[0] + '" aria-pressed="' + (x[0] == at) + '">' + x[1] + "</button>"; }).join("") + "</div>"; };
      tela("urna", "Painel da urna", chips("ur-q", Object.entries(URNAS), qual) + chips("ur-abas", [["apuracao", "Apuração"], ["part", "Participação"], ["reg", "Registros"], ["conf", "Conferência"]], aba) + '<div id="ur-c"></div>');
      var el = $q("#ur-c"), nv = function (s) { return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); };
      var pct = function (a, b) { return (b ? a / b * 100 : 0).toFixed(1).replace(".", ",") + "%"; };
      var kpi = function (n, t) { return '<div class="kpi"><span class="num">' + n + "</span><small>" + t + "</small></div>"; };
      var card = function (t, corpo) { return '<section class="card pf-sec"><h2 class="ur-t">' + t + "</h2>" + corpo + "</section>"; };
      var barra = function (nome, sub, v, max, tot) { return '<div class="cr-tp"><span>' + nome + (sub ? " <small>· " + esc(sub) + "</small>" : "") + '</span><div class="cr-ab" style="--w:' + (v ? Math.max(3, v / max * 100) : 0) + '%"><i></i><b>' + N(v) + (tot ? " <small>· " + pct(v, tot) + "</small>" : "") + "</b></div></div>"; };
      var quando = function (s) { return s.quando ? new Date(s.quando).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : ""; };
      var esperado = function (d) { return +esp[qual] || (d.eleitores || []).length; };
      var regs = function (lista) {
        var q = nv(busca), r = lista.filter(function (s) { return nv(s.quem + " " + s.dep + " " + s.votos.join(" ")).includes(q); });
        return r.length ? r.map(function (s) { return '<div class="ur-r"><strong>' + esc(s.quem) + "</strong><small>" + esc([s.dep, quando(s)].filter(Boolean).join(" · ")) + "</small><ol>" + s.votos.map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ol>" + s.avisos.map(function (x) { return '<span class="bd">' + esc(x) + "</span>"; }).join(" ") + '<button type="button" class="btn sec sm ur-x" data-ur-x="' + esc(s.id) + '">Excluir voto</button></div>'; }).join("") : '<p class="mu">Nenhum registro.</p>';
      };
      var ABA = {
        apuracao: function (d) {
          var tot = d.validos + d.brancos + d.nulos, max = d.rank.length && d.rank[0].votos, lista = todos ? d.rank : d.rank.slice(0, 10), e = esperado(d);
          return '<div class="kpis">' + kpi(N(d.participantes), d.participantes == 1 ? "participante" : "participantes") + kpi(N(d.validos), "votos válidos") + kpi(N(d.brancos), "em branco") + kpi(N(d.nulos), "nulos") + (e ? kpi(pct(d.participantes, e), "participação (" + N(d.participantes) + " de " + N(e) + ")") : "") + "</div>" +
            card("Mais votados", '<p class="mu">Porcentagem sobre os votos válidos.</p><div class="ur-l">' + lista.map(function (c, i) { return barra("<b>" + (i + 1) + "º</b> " + esc(c.n + " " + c.nome), c.dep, c.votos, max, d.validos); }).join("") + "</div>" + (d.rank.length > 10 ? '<button type="button" class="btn sec sm" id="ur-mais" style="margin-top:14px">' + (todos ? "Mostrar só os 10 primeiros" : "Ver todos os " + N(d.rank.length)) + "</button>" : "")) +
            card("Composição dos votos", '<div class="ur-l">' + [["Válidos", d.validos], ["Em branco", d.brancos], ["Nulos", d.nulos]].map(function (x) { return barra(x[0], "", x[1], tot, tot); }).join("") + "</div>");
        },
        part: function (d) {
          var h = card("Total esperado", '<label class="mu" for="ur-e">Quantas pessoas devem votar? O app calcula a porcentagem na Apuração.</label><input id="ur-e" type="number" inputmode="numeric" min="0" value="' + (esperado(d) || "") + '">');
          if (d.eleitores && d.eleitores.length) { var ok = d.eleitores.filter(function (x) { return x.votou; }).length; h += card("Líderes que já votaram", '<p class="mu">' + ok + " de " + d.eleitores.length + " (" + pct(ok, d.eleitores.length) + ')</p><div class="pf-chips" style="margin-top:12px">' + d.eleitores.map(function (x) { return '<span class="pf-chip' + (x.votou ? "" : " ur-falta") + '">' + (x.votou ? "✓ " : "⏳ ") + esc(x.nome) + "</span>"; }).join("") + "</div>"); }
          if (d.deps.length) h += card("Participantes por departamento", '<div class="ur-l">' + d.deps.map(function (x) { return barra(esc(x[0]), "", x[1], d.deps[0][1]); }).join("") + "</div>");
          return h;
        },
        reg: function (d) { return card("Registros (" + N(d.registros.length) + ")", '<p class="mu">Informação confidencial: mostra quem votou em quem. Quem tiver o voto excluído pode votar de novo.</p><button type="button" class="btn sec sm" id="ur-csv" style="margin-top:12px">Baixar planilha</button><input id="ur-b" type="search" placeholder="Buscar nome, departamento ou voto" aria-label="Buscar nos registros" value="' + esc(busca) + '"><div id="ur-r">' + regs(d.registros) + "</div>"); },
        conf: function (d) { var w = d.registros.filter(function (s) { return s.avisos.length; }); return card("Conferência (" + N(w.length) + ")", '<p class="mu" style="margin-bottom:12px">Mesmo candidato em dois votos, votos incompletos ou voto em si mesmo. Nada é anulado sozinho.</p>' + (w.length ? regs(w) : '<p class="mu">Nada a conferir.</p>')); }
      };
      var pinta = function () {
        el.innerHTML = (dados ? ABA[aba](dados[qual]) : '<div class="kpis" aria-hidden="true">' + [1, 2, 3, 4].map(function () { return SK("100%", 84, ";border-radius:16px"); }).join("") + '</div><section class="card pf-sec sk-c" aria-hidden="true">' + SK("50%", 20) + SK("100%", 24) + SK("100%", 24) + SK("100%", 24) + "</section>") +
          card("Urna para votar", '<p class="mu">Envie este link para quem vai votar. Não precisa de login.</p><div class="ur-a"><button type="button" class="btn sm" id="ur-link">Enviar link</button><a class="btn sec sm" href="' + SITE + LINK[qual] + '" target="_blank" rel="noopener">Abrir urna</a></div>') + '<button type="button" class="btn sec" id="ur-at" style="width:100%;margin-top:14px">Atualizar apuração</button>';
      };
      var carrega = async function () {
        $q("#ur-at").disabled = true; aviso(dados ? "Atualizando…" : "", 0, 1);
        try { await buscaUrna(sb); } catch (e) { if (el.isConnected) { aviso(e.message, 1); $q("#ur-at").disabled = false; } return; }
        if (!el.isConnected) return;
        dados = memoUrna.d; pinta(); aviso("Atualizado às " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) + ".", 0, 1);
      };
      var marca = function (cx, b) { cx.querySelectorAll("[data-ur]").forEach(function (x) { x.classList.toggle("on", x == b); x.setAttribute("aria-pressed", x == b); }); busca = ""; pinta(); };
      $q("#ur-q").onclick = function (e) { var b = e.target.closest("[data-ur]"); if (b) { qual = memoUrna.qual = b.dataset.ur; todos = false; marca(this, b); } };
      $q("#ur-abas").onclick = function (e) { var b = e.target.closest("[data-ur]"); if (b) { aba = b.dataset.ur; marca(this, b); } };
      el.oninput = function (e) { if (e.target.id == "ur-b") { busca = e.target.value; $q("#ur-r").innerHTML = regs(dados[qual].registros); } };
      el.onchange = function (e) { if (e.target.id == "ur-e") { esp[qual] = Math.max(0, +e.target.value || 0); try { localStorage.setItem("est_urna_esp", JSON.stringify(esp)); } catch (x) {} } };
      var baixa = function () {
        // O nome é digitado por quem vota: o apóstrofo impede que a planilha o leia como fórmula
        var c = function (v) { v = String(v || ""); return '"' + (/^[=+\-@\t\r]/.test(v) ? "'" : "") + v.replace(/"/g, '""') + '"'; };
        var rows = [["Data", "Quem votou", "Departamento", "Voto 1", "Voto 2", "Voto 3", "Conferência"]].concat(dados[qual].registros.map(function (s) { return [quando(s), s.quem, s.dep, s.votos[0], s.votos[1], s.votos[2], s.avisos.join(", ")]; }));
        var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + rows.map(function (r) { return r.map(c).join(";"); }).join("\r\n")], { type: "text/csv;charset=utf-8" })); a.download = "votos-" + qual + "-" + A.hoje() + ".csv"; a.click();
      };
      el.onclick = async function (e) {
        var b = e.target.closest("button"); if (!b) return;
        if (b.id == "ur-at") return carrega();
        if (b.id == "ur-mais") { todos = !todos; return pinta(); }
        if (b.id == "ur-csv") return baixa();
        if (b.dataset.urX) {
          var s = dados[qual].registros.find(function (x) { return x.id == b.dataset.urX; });
          if (!s || !confirm("Excluir o voto de " + s.quem + "? Não dá para desfazer.")) return;
          b.disabled = true; b.textContent = "Excluindo…";
          try { await buscaUrna(sb, { tipo: qual, id: s.id }); } catch (x) { b.disabled = false; b.textContent = "Excluir voto"; return alert(x.message); }
          dados = memoUrna.d; if (el.isConnected) pinta(); return;
        }
        if (b.id != "ur-link") return;
        var l = SITE + LINK[qual];
        try { if (navigator.share) await navigator.share({ title: "Urna · " + URNAS[qual], url: l }); else { await navigator.clipboard.writeText(l); aviso("Link copiado."); } } catch (x) { if (x.name != "AbortError") prompt("Copie o link:", l); }
      };
      main.insertAdjacentHTML("beforeend", '<div class="ur-topo" hidden><button type="button" aria-label="Voltar ao topo">' + I('<path d="m6 15 6-6 6 6"/>') + "</button></div>");
      var topo = main.lastElementChild; topo.onclick = function () { main.scrollTo({ top: 0, behavior: "smooth" }); };
      new IntersectionObserver(function (es) { topo.hidden = es[es.length - 1].isIntersecting; }, { root: main }).observe($q("#ur-q"));
      pinta(); carrega();
    }
    function sobre() {
      tela("sobre", "Sobre o app", '<section class="card pf-sobre"><img src="icon-192.png" alt="" width="72" height="72"><strong>VerboSantaMaria</strong><small>Verbo da Vida Santa Maria</small><span class="pf-chip">Versão ' + esc(ctx.ver) + '</span><p class="mu">Maná Diário, avisos e formulários da igreja num só lugar. O app se atualiza sozinho.</p></section>');
    }
    main.onclick = function (e) {
      var t = e.target.closest("[data-pf]"); if (!t || !main.contains(t)) return;
      ({ voltar: function () { history.back(); }, editar: editar, senha: senha, forms: meusForms, contato: contato, urna: urna, sobre: sobre, aviso: enviarAviso, avisos: function () { document.getElementById("sino").click(); }, acessos: function () { ctx.ir("acessos"); }, sair: function () { if (confirm("Sair da conta neste aparelho?")) ctx.sair(); } })[t.dataset.pf]();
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
    f.innerHTML = '<div class="nt-pain" role="dialog" aria-modal="true" aria-label="Notificações"><div class="nt-cab"><h2>Notificações</h2><button type="button" class="nt-todas" hidden>Marcar todas como lidas</button><button type="button" class="x" aria-label="Fechar">✕</button></div><div class="nt-ls">' + ('<div class="nt-it" aria-hidden="true"><span class="sk-c">' + SK("55%", 14) + SK("85%", 12) + SK("22%", 10) + "</span></div>").repeat(3) + "</div></div>";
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
    ls.classList.add("surge"); ls.innerHTML = r.data.length ? r.data.map(function (n) { return '<button type="button" class="nt-it' + (n.lida ? "" : " nova") + '" data-nt="' + esc(n.id) + '" data-ir="' + (n.ir == "caixa" ? "caixa" : "inicio") + '"><i class="nt-pt"></i><span class="nt-tx"><strong>' + esc(n.titulo) + "</strong>" + (n.corpo ? "<span>" + esc(n.corpo) + "</span>" : "") + "<small>" + quando(n.created_at) + "</small></span></button>"; }).join("") : '<p class="mu nt-vz">Nenhuma notificação por enquanto.</p>';
  }

  // Menu: a marcação desliza até a aba tocada e a página acompanha
  function menuDeslizante() {
    var nav = document.querySelector("#shell>.top nav");
    if (!nav) return;
    var ind = document.createElement("span");
    ind.className = "nav-ind";
    ind.setAttribute("aria-hidden", "true");
    nav.insertBefore(ind, nav.firstChild);
    var primeira = true, atual = null, voltou = 0;
    var IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    addEventListener("popstate", function () { voltou = Date.now(); });
    // A página desliza para o lado da aba tocada. No gesto de voltar do iPhone o próprio aparelho já anima.
    function deslizar(on) {
      var antes = atual; atual = on;
      if (!antes || !on || antes === on || (IOS && Date.now() - voltou < 500) || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      var main = document.getElementById("main"), lado = antes.compareDocumentPosition(on) & 4 ? 1 : -1;
      main.getAnimations().forEach(function (a) { a.cancel(); });
      main.animate([{ opacity: 0, transform: "translateX(" + lado * 48 + "px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.22,.8,.24,1)" });
    }

    function mover() {
      var on = nav.querySelector("button.on");
      if (!on || !on.offsetWidth) { ind.style.opacity = "0"; return; }
      if (primeira) ind.style.transition = "none";
      ind.style.opacity = "1";
      ind.style.width = on.offsetWidth + "px";
      ind.style.height = on.offsetHeight + "px";
      ind.style.transform = "translate(" + on.offsetLeft + "px," + on.offsetTop + "px)";
      if (primeira) { ind.offsetWidth; ind.style.transition = ""; primeira = false; }
    }

    new MutationObserver(function (lista) {
      for (var i = 0; i < lista.length; i++) {
        var b = lista[i].target;
        if (b.tagName === "BUTTON" && b.classList.contains("on") && lista[i].oldValue && lista[i].oldValue.indexOf("on") < 0) {
          b.classList.remove("pulo"); b.offsetWidth; b.classList.add("pulo");
        }
      }
      mover(); deslizar(nav.querySelector("button.on"));
    }).observe(nav, { attributes: true, attributeFilter: ["class"], attributeOldValue: true, subtree: true });

    window.addEventListener("resize", mover);
    var shell = document.getElementById("shell");
    if (shell) new MutationObserver(function () { requestAnimationFrame(mover); }).observe(shell, { attributes: true, attributeFilter: ["hidden"] });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(mover);
    requestAnimationFrame(mover);
  }
  // Só no Início e na Caixa de entrada (no celular): a barra desce ao rolar a página e volta assim que rola de volta
  function esconderAoRolar() {
    var top = document.querySelector("#shell>.top"), main = document.getElementById("main");
    if (!top || !main) return;
    var tela = function () { return main.querySelector(":scope>.in-wrap") ? "inicio" : top.querySelector('nav button.on[data-t="caixa"]') ? "caixa" : ""; };
    var ultimo = 0, era = tela(), trocou = 0;
    var ocultar = function (sim) { top.classList.toggle("nav-oculta", sim); };
    main.addEventListener("scroll", function () {
      // Limita ao conteúdo: o "elástico" do iPhone no topo e no fim não conta como rolagem
      var y = Math.max(0, Math.min(main.scrollTop, main.scrollHeight - main.clientHeight));
      if (y > 8 && Math.abs(y - ultimo) < 5) return;
      // Ao trocar de tela a posição é restaurada pelo app, não pelo dedo: não esconde
      ocultar(y > 8 && y > ultimo && tela() && Date.now() - trocou > 400);
      ultimo = y;
    }, { passive: true });
    new MutationObserver(function () {
      var agora = tela();
      if (agora === era) return;
      era = agora; trocou = Date.now(); ultimo = main.scrollTop; ocultar(false);
    }).observe(main, { childList: true });
    top.querySelector("nav").addEventListener("focusin", function () { ocultar(false); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", menu); else menu();
  function menu() { menuDeslizante(); esconderAoRolar(); }

  self.Estacao = { esqueleto: esqueleto, inicio: abrirInicio, perfil: abrirPerfil, av: av, sino: abrirSino, contaSino: contaSino, sinoMudou: sinoMudou, atalhoCres: atalhoCres, crescimento: function (resp) { verCrescimento(calcula(resp)); }, _calcula: calcula };
})();
