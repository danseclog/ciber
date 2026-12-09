/*
 * Comportamentos do site. Sem dependências; tudo é melhoria progressiva:
 * se o JavaScript falhar, o conteúdo continua legível.
 *
 *  1. Tema claro/escuro        5. Botão "copiar" nos blocos de código
 *  2. Menu no celular          6. Diagramas Mermaid (carregados sob demanda)
 *  3. Âncoras nos títulos      7. Sumário com destaque + barra de progresso
 *  4. Tabelas com rolagem      8. Busca e filtros do Blog
 *                              9. Comentários (Giscus)
 */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var self = doc.currentScript;
  var MERMAID_URL = self && self.getAttribute('data-mermaid');

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function el(tag, cls, html) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  }
  function currentTheme() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

  /* ---------- 1. Tema ---------- */
  var themeBtn = $('#theme-toggle');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) {}
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#e9efe7' : '#050805');
    syncGiscus(t);
    renderMermaid();
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      setTheme(currentTheme() === 'light' ? 'dark' : 'light');
    });
  }

  /* ---------- 2. Menu no celular ---------- */
  var header = $('#site-header');
  var navBtn = $('#nav-toggle');
  function setNav(open) {
    if (!header || !navBtn) return;
    header.classList.toggle('nav-open', open);
    navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    navBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  if (navBtn) {
    navBtn.addEventListener('click', function () { setNav(!header.classList.contains('nav-open')); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
    $$('#site-nav a').forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });
  }

  /* ---------- 2b. Janela: largura total ---------- */
  var maxBtn = $('#max-toggle');
  var win = $('#window');
  if (maxBtn && win) {
    try { if (localStorage.getItem('window-max') === '1') { win.classList.add('is-max'); maxBtn.setAttribute('aria-pressed', 'true'); } } catch (e) {}
    maxBtn.addEventListener('click', function () {
      var on = win.classList.toggle('is-max');
      maxBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      try { localStorage.setItem('window-max', on ? '1' : '0'); } catch (e) {}
    });
  }

  /* ---------- 2c. Fundo: chuva de caracteres (discreta) ---------- */
  var rain = $('#rain');
  if (rain && rain.getContext && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var ctx = rain.getContext('2d');
    var chars = (rain.getAttribute('data-chars') || '01').split('');

    // Textos adicionais que entram no sorteio junto com os caracteres base
    var extraWords = ['segurança cibernética', 'cybersec'];
    var tokens = chars.concat(extraWords);

    var size = 14, drops = [], last = 0;
    var resize = function () {
      rain.width = window.innerWidth; rain.height = window.innerHeight;
      var cols = Math.ceil(rain.width / size);
      while (drops.length < cols) drops.push(Math.random() * -50);
      drops.length = cols;
    };
    resize();
    window.addEventListener('resize', resize);
    var frame = function (t) {
      window.requestAnimationFrame(frame);
      if (doc.hidden || t - last < 60 || currentTheme() === 'light') return;
      last = t;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, rain.width, rain.height);
      ctx.fillStyle = '#2f9e3a';
      ctx.font = size + 'px "Fira Code", monospace';
      for (var i = 0; i < drops.length; i++) {
        var token = tokens[Math.floor(Math.random() * tokens.length)];
        ctx.fillText(token, i * size, drops[i] * size);
        if (drops[i] * size > rain.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    };
    window.requestAnimationFrame(frame);
  }

  /* ---------- 3. Âncoras nos títulos ---------- */
  $$('.prose h2[id], .prose h3[id], .prose h4[id]').forEach(function (h) {
    var a = el('a', 'heading-anchor', '#');
    a.href = '#' + h.id;
    a.setAttribute('aria-label', 'Link direto para esta seção');
    h.appendChild(a);
  });

  /* ---------- 4. Tabelas com rolagem horizontal ---------- */
  $$('.prose table').forEach(function (t) {
    if (t.parentNode.classList.contains('table-wrap')) return;
    var w = el('div', 'table-wrap');
    t.parentNode.insertBefore(w, t);
    w.appendChild(t);
  });

  /* ---------- 5. Copiar código ---------- */
  var ICON_COPY = '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  var ICON_OK = '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>';
  var LANG_LABEL = { plaintext: 'texto', console: 'terminal', shell: 'shell', sh: 'shell', bash: 'bash', zsh: 'zsh', powershell: 'powershell', js: 'javascript', py: 'python', yml: 'yaml' };

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = el('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;opacity:0';
      doc.body.appendChild(ta); ta.select();
      try { doc.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      doc.body.removeChild(ta);
    });
  }

  // Em sessões de terminal (```console), copia só os comandos: sem o "$ " e sem a saída.
  function codeToCopy(block) {
    var code = $('code', block);
    if (!code) return '';
    if (!$('.gp', code)) return code.textContent.replace(/\n+$/, '');
    var clone = code.cloneNode(true);
    $$('.go, .gp, .gt', clone).forEach(function (n) { n.parentNode.removeChild(n); });
    return clone.textContent.split('\n').map(function (l) { return l.replace(/^\s+/, ''); })
      .join('\n').replace(/\n{3,}/g, '\n\n').replace(/^\s+|\s+$/g, '');
  }

  $$('.prose div.highlighter-rouge').forEach(function (block) {
    if ($('.code-head', block) || block.classList.contains('language-mermaid')) return;
    var m = /language-([\w+-]+)/.exec(block.className);
    var lang = m ? m[1] : 'plaintext';
    var head = el('div', 'code-head');
    head.appendChild(el('span', 'code-lang', LANG_LABEL[lang] || lang));

    var btn = el('button', 'copy-btn',
      '<span class="when-copy">' + ICON_COPY + 'Copiar</span><span class="when-copied">' + ICON_OK + 'Copiado</span>');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Copiar código');
    var timer;
    btn.addEventListener('click', function () {
      copyText(codeToCopy(block)).then(function () {
        btn.classList.add('is-copied');
        clearTimeout(timer);
        timer = setTimeout(function () { btn.classList.remove('is-copied'); }, 1800);
      }, function () { /* sem permissão de área de transferência: nada a fazer */ });
    });
    head.appendChild(btn);
    block.insertBefore(head, block.firstChild);

    var pre = $('pre', block);
    if (pre) pre.setAttribute('tabindex', '0'); // permite rolar com o teclado
  });

  /* ---------- 6. Mermaid sob demanda ---------- */
  var mermaidNodes = [];
  var mermaidLoading = false;

  $$('div.language-mermaid').forEach(function (block) {
    var code = $('code', block);
    var pre = el('pre', 'mermaid');
    pre.setAttribute('data-src', code ? code.textContent : block.textContent);
    pre.textContent = pre.getAttribute('data-src');
    block.parentNode.replaceChild(pre, block);
    mermaidNodes.push(pre);
  });

  function renderMermaid() {
    if (!mermaidNodes.length || !window.mermaid) return;
    mermaidNodes.forEach(function (n) {
      n.removeAttribute('data-processed');
      n.textContent = n.getAttribute('data-src');
    });
    window.mermaid.initialize({
      startOnLoad: false, securityLevel: 'strict',
      theme: currentTheme() === 'light' ? 'neutral' : 'dark',
      fontFamily: 'Fira Code, monospace'
    });
    window.mermaid.run({ nodes: mermaidNodes });
  }

  if (mermaidNodes.length && MERMAID_URL && !mermaidLoading) {
    mermaidLoading = true;
    var s = el('script');
    s.src = MERMAID_URL;
    s.onload = renderMermaid;
    doc.head.appendChild(s);
  }

  /* ---------- 7. Sumário e progresso de leitura ---------- */
  var prose = $('.post .prose');
  var tocLinks = $$('.toc-list a[href^="#"]');
  var progress = $('#read-progress');

  var spy = [];
  tocLinks.forEach(function (a) {
    var id = decodeURIComponent(a.getAttribute('href').slice(1));
    var h = doc.getElementById(id);
    if (h) spy.push({ id: id, el: h, link: a });
  });

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;

      if (progress && prose) {
        var r = prose.getBoundingClientRect();
        var total = r.height - window.innerHeight * 0.6;
        var done = Math.min(Math.max(-r.top + window.innerHeight * 0.1, 0), Math.max(total, 1));
        progress.style.width = (total > 0 ? (done / total) * 100 : 100) + '%';
      }

      if (spy.length) {
        var current = null;
        for (var i = 0; i < spy.length; i++) {
          if (spy[i].el.getBoundingClientRect().top <= 120) current = spy[i].id; else break;
        }
        tocLinks.forEach(function (a) {
          var on = current && decodeURIComponent(a.getAttribute('href').slice(1)) === current;
          a.classList.toggle('is-active', !!on);
          if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
      }
    });
  }
  if (progress || spy.length) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* ---------- 8. Busca e filtros do Blog ---------- */
  var list = $('#entries');
  if (list) {
    var items = $$('.entry', list);
    var input = $('#busca');
    var selCat = $('#f-cat');
    var selTag = $('#f-tag');
    var tabs = $$('.type-tabs button');
    var counter = $('#result-count');
    var empty = $('#empty');
    var clearBtn = $('#f-clear');
    var state = { q: '', type: 'all', cat: '', tag: '' };

    var norm = function (s) {
      return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    };
    items.forEach(function (it) { it._s = norm(it.getAttribute('data-search')); });

    var params = new URLSearchParams(window.location.search);
    state.q = params.get('q') || '';
    state.type = params.get('tipo') || 'all';
    state.cat = params.get('cat') || '';
    state.tag = params.get('tag') || '';
    if (input) input.value = state.q;
    if (selCat) selCat.value = state.cat;
    if (selTag) selTag.value = state.tag;
    // Valores desconhecidos na URL voltam ao padrão
    if (selCat && selCat.value !== state.cat) state.cat = '';
    if (selTag && selTag.value !== state.tag) state.tag = '';
    if (!tabs.some(function (b) { return b.getAttribute('data-type') === state.type; })) state.type = 'all';

    var apply = function () {
      var words = norm(state.q).split(/\s+/).filter(Boolean);
      var shown = 0;
      items.forEach(function (it) {
        var ok = true;
        if (state.type !== 'all' && it.getAttribute('data-type') !== state.type) ok = false;
        if (ok && state.cat && it.getAttribute('data-cat') !== state.cat) ok = false;
        if (ok && state.tag && (' ' + it.getAttribute('data-tags') + ' ').indexOf(' ' + state.tag + ' ') === -1) ok = false;
        if (ok) for (var i = 0; i < words.length; i++) { if (it._s.indexOf(words[i]) === -1) { ok = false; break; } }
        it.hidden = !ok;
        if (ok) shown++;
      });

      tabs.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-type') === state.type ? 'true' : 'false'); });
      var filtered = words.length || state.type !== 'all' || state.cat || state.tag;
      if (counter) {
        var noun = (filtered ? items.length : shown) === 1 ? 'publicação' : 'publicações';
        counter.textContent = filtered ? shown + ' de ' + items.length + ' ' + noun : items.length + ' ' + noun;
      }
      if (empty) empty.hidden = shown !== 0;
      if (clearBtn) clearBtn.hidden = !filtered;

      var qs = new URLSearchParams();
      if (state.q) qs.set('q', state.q);
      if (state.type !== 'all') qs.set('tipo', state.type);
      if (state.cat) qs.set('cat', state.cat);
      if (state.tag) qs.set('tag', state.tag);
      var url = window.location.pathname + (qs.toString() ? '?' + qs.toString() : '');
      try { window.history.replaceState(null, '', url); } catch (e) {}
    };

    if (input) input.addEventListener('input', function () { state.q = input.value; apply(); });
    if (selCat) selCat.addEventListener('change', function () { state.cat = selCat.value; apply(); });
    if (selTag) selTag.addEventListener('change', function () { state.tag = selTag.value; apply(); });
    tabs.forEach(function (b) {
      b.addEventListener('click', function () { state.type = b.getAttribute('data-type'); apply(); });
    });
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state = { q: '', type: 'all', cat: '', tag: '' };
        if (input) input.value = '';
        if (selCat) selCat.value = '';
        if (selTag) selTag.value = '';
        apply();
      });
    }
    apply();

    if (input && (params.get('foco') === 'busca' || window.location.hash === '#busca')) input.focus();
    // Atalho: "/" foca a busca (fora de campos de texto)
    doc.addEventListener('keydown', function (e) {
      var t = e.target && e.target.tagName;
      if (e.key === '/' && input && t !== 'INPUT' && t !== 'TEXTAREA' && t !== 'SELECT') {
        e.preventDefault(); input.focus();
      }
    });
  }

  /* ---------- 9. Comentários (Giscus) ---------- */
  function syncGiscus(t) {
    var frame = $('iframe.giscus-frame');
    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage({ giscus: { setConfig: { theme: t } } }, 'https://giscus.app');
    }
  }
  var host = $('#giscus-host');
  if (host) {
    var g = el('script');
    g.src = 'https://giscus.app/client.js';
    g.async = true;
    g.crossOrigin = 'anonymous';
    g.setAttribute('data-repo', host.getAttribute('data-repo'));
    g.setAttribute('data-repo-id', host.getAttribute('data-repo-id'));
    g.setAttribute('data-category', host.getAttribute('data-category'));
    g.setAttribute('data-category-id', host.getAttribute('data-category-id'));
    g.setAttribute('data-mapping', 'pathname');
    g.setAttribute('data-strict', '1');
    g.setAttribute('data-reactions-enabled', '1');
    g.setAttribute('data-emit-metadata', '0');
    g.setAttribute('data-input-position', 'top');
    g.setAttribute('data-theme', currentTheme());
    g.setAttribute('data-lang', 'pt');
    g.setAttribute('data-loading', 'lazy');
    host.appendChild(g);
  }
})();
