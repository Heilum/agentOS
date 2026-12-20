/* agentOS — interactions
   language switch · terminal boot · forge · call demo · skynet modes · anatomy · observers */
(function () {
  'use strict';
  var DICT = window.AGENTOS;
  var REDUCE = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = 'en';
  var hooks = [];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function t(key) { var v = DICT[lang] && DICT[lang][key]; return v == null ? key : v; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function onLangChange(fn) { hooks.push(fn); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /* ======================================================================
     LANGUAGE
     ====================================================================== */
  var META = {
    en: { desc: 'agentOS is a local-first operating system that boots straight into a local model, meets you face to face in a single video call, synthesizes its own drivers and environments, and joins a global idle-compute mesh to evolve.' },
    zh: { desc: 'agentOS 是一个本地优先的操作系统：开机直接进入本地模型，以视频通话的方式与你交流，按需生成驱动与运行环境，并可接入由全球闲置算力组成的天网共同进化。' }
  };
  var OG_TITLE = {
    en: 'agentOS — The first thing that boots is a mind',
    zh: 'agentOS — 开机之后，最先苏醒的是心智'
  };

  function detectLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'zh' || q === 'en') return q;
    } catch (e) {}
    try {
      var s = localStorage.getItem('agentos.lang');
      if (s === 'zh' || s === 'en') return s;
    } catch (e) {}
    var n = (navigator.language || navigator.languages && navigator.languages[0] || 'en').toLowerCase();
    return n.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  function applyStatic() {
    var d = document.documentElement;
    d.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = OG_TITLE[lang];
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', META[lang].desc);
    var ogt = $('meta[property="og:title"]'), ogd = $('meta[property="og:description"]');
    if (ogt) ogt.setAttribute('content', OG_TITLE[lang]);
    if (ogd) ogd.setAttribute('content', META[lang].desc);

    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (DICT[lang][k] != null) el.textContent = DICT[lang][k];
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (DICT[lang][k] != null) el.innerHTML = DICT[lang][k];
    });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var kv = pair.split(':');
        if (kv.length === 2) {
          var k = kv[1].trim();
          if (DICT[lang][k] != null) el.setAttribute(kv[0].trim(), DICT[lang][k]);
        }
      });
    });
    $$('[data-setlang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-setlang') === lang ? 'true' : 'false');
    });
  }

  function setLang(next) {
    if (next !== 'zh' && next !== 'en') return;
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem('agentos.lang', lang); } catch (e) {}
    applyStatic();
    hooks.forEach(function (fn) { try { fn(); } catch (e) { if (window.console) console.error(e); } });
  }

  /* ======================================================================
     HEADER / SCROLL / MENU / REVEAL
     ====================================================================== */
  function initChrome() {
    var header = $('#header'), bar = $('#scrollbar');

    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (header) header.classList.toggle('is-scrolled', y > 14);
      if (bar) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? clamp(y / h, 0, 1) * 100 : 0) + '%';
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* active nav link */
    var links = $$('.nav a[data-nav]');
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('data-nav')] = a; });
    if ('IntersectionObserver' in window && links.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          if (!map[en.target.id]) {
            links.forEach(function (a) { a.classList.remove('is-active'); });
            return;
          }
          links.forEach(function (a) { a.classList.remove('is-active'); });
          map[en.target.id].classList.add('is-active');
        });
      }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
      Object.keys(map).forEach(function (id) {
        var sec = document.getElementById(id);
        if (sec) io.observe(sec);
      });
      var heroSec = document.getElementById('hero');
      if (heroSec) io.observe(heroSec);
    }

    /* mobile menu */
    var btn = $('#menuBtn'), menu = $('#mobileMenu');
    function closeMenu() {
      document.body.classList.remove('menu-open');
      if (menu) { menu.classList.remove('open'); menu.setAttribute('aria-hidden', 'true'); }
      if (btn) { btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', t('nav.menu')); }
    }
    function openMenu() {
      document.body.classList.add('menu-open');
      if (menu) { menu.classList.add('open'); menu.setAttribute('aria-hidden', 'false'); }
      if (btn) { btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-label', t('nav.close')); }
    }
    /* keep the button label in sync when the language changes while the menu is open */
    onLangChange(function () {
      if (!btn) return;
      var open = document.body.classList.contains('menu-open');
      btn.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.menu'));
    });
    if (btn && menu) {
      btn.addEventListener('click', function () {
        if (document.body.classList.contains('menu-open')) closeMenu(); else openMenu();
      });
      menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) closeMenu();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMenu();
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 980) closeMenu();
      });
    }

    /* language buttons (header, mobile menu) */
    $$('[data-setlang]').forEach(function (b) {
      b.addEventListener('click', function () {
        setLang(b.getAttribute('data-setlang'));
        closeMenu();
      });
    });

    /* reveal on scroll */
    var items = $$('.reveal');
    if (!('IntersectionObserver' in window) || REDUCE) {
      items.forEach(function (el) { el.classList.add('in'); });
    } else {
      var rio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -7% 0px', threshold: 0.1 });
      items.forEach(function (el) { rio.observe(el); });
    }

    /* spotlight hover */
    $$('.spot').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      }, { passive: true });
    });
  }

  /* ======================================================================
     HERO CORE + GLOBE CANVAS SINGLETONS
     ====================================================================== */
  var orb = null, globe = null;
  function initCanvasScenes() {
    if (window.Scenes) {
      var coreCanvas = $('#coreCanvas');
      if (coreCanvas) { try { window.Scenes.createHeroCore(coreCanvas); } catch (e) { if (window.console) console.error(e); } }
      var callCanvas = $('#callCanvas');
      if (callCanvas) { try { orb = window.Scenes.createPresenceOrb(callCanvas); } catch (e) { if (window.console) console.error(e); } }
      var globeCanvas = $('#globeCanvas');
      if (globeCanvas) { try { globe = window.Scenes.createGlobe(globeCanvas); } catch (e) { if (window.console) console.error(e); } }
    }
  }
  function setOrbAmp(v) { if (orb) orb.setAmp(v); }

  /* ======================================================================
     TERMINAL — boot sequence
     ====================================================================== */
  function initTerminal() {
    var body = $('#termBody');
    if (!body) return;
    var replayBtn = $('#termReplay');
    var timer = null, typing = false, done = false, seen = false;
    var lastLine = null;

    function addLine(cls, text) {
      var el = document.createElement('span');
      el.className = 'ln' + (cls ? ' ' + cls : '');
      el.textContent = text || '';
      body.appendChild(el);
      return el;
    }
    function cursor() {
      var c = document.createElement('span');
      c.className = 'cursor';
      return c;
    }
    function buildFull() {
      var data = DICT.TERM[lang];
      body.innerHTML = '';
      addLine('c-cmd', '$ ' + data.cmd).textContent = '$ ' + data.cmd;
      var ln = null;
      data.lines.forEach(function (l) { ln = addLine('c-' + (l.c || 'plain'), l.t); });
      lastLine = ln;
      if (lastLine) lastLine.appendChild(cursor());
      typing = false; done = true;
    }
    function run() {
      if (timer) { clearTimeout(timer); timer = null; }
      var data = DICT.TERM[lang];
      body.innerHTML = '';
      if (REDUCE) { buildFull(); return; }
      typing = true; done = false;
      var queue = [{ c: 'cmd', t: '$ ' + data.cmd }].concat(data.lines);
      var li = 0, ci = 0, cur = null, curEl = null;
      lastLine = null;

      function step() {
        if (li >= queue.length) {
          typing = false; done = true;
          if (lastLine && !lastLine.querySelector('.cursor')) lastLine.appendChild(cursor());
          return;
        }
        var item = queue[li];
        if (!curEl) {
          curEl = addLine('c-' + (item.c || 'plain'), '');
          cur = cursor();
          curEl.appendChild(cur);
        }
        ci += 2;
        var full = item.t;
        curEl.textContent = full.slice(0, ci);
        curEl.appendChild(cur);
        if (ci >= full.length) {
          curEl.textContent = full;
          cur.remove();
          lastLine = curEl;
          li++; ci = 0; curEl = null; cur = null;
          timer = setTimeout(step, 95);
        } else {
          timer = setTimeout(step, 13);
        }
      }
      step();
    }

    function trigger() {
      if (seen) return;
      seen = true;
      setTimeout(function () { if (!seen) return; run(); }, 380);
    }

    var panel = body.closest('.term') || body;
    if ('IntersectionObserver' in window && !REDUCE) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { trigger(); io.disconnect(); }
      }, { threshold: 0.25 });
      io.observe(panel);
    } else {
      buildFull(); seen = true;
    }

    if (replayBtn) replayBtn.addEventListener('click', function () { seen = true; if (REDUCE) buildFull(); else run(); });

    onLangChange(function () {
      if (typing || done) { buildFull(); seen = true; }
      else if (seen) { run(); }
    });
  }

  /* ======================================================================
     FORGE — synthesis demo
     ====================================================================== */
  function initForge() {
    var chipsEl = $('#forgeChips'), pipeEl = $('#forgePipe'), shortEl = $('#forgeShort'),
      logEl = $('#forgeLog'), artEl = $('#forgeArtifacts'), resEl = $('#forgeResult'), gaugesEl = $('#forgeGauges');
    if (!chipsEl) return;
    var state = { idx: 0, timers: [] };
    var seen = false;

    function clearTimers() {
      state.timers.forEach(function (id) { clearTimeout(id); clearInterval(id); });
      state.timers = [];
    }
    function later(fn, ms) {
      var id = setTimeout(fn, ms);
      state.timers.push(id);
      return id;
    }

    function renderChrome() {
      var F = DICT.FORGE[lang];
      /* chips */
      chipsEl.innerHTML = '';
      F.scenarios.forEach(function (sc, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'fchip' + (i === state.idx ? ' is-active' : '');
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', i === state.idx ? 'true' : 'false');
        b.dataset.idx = i;
        var num = document.createElement('span'); num.className = 'fnum'; num.textContent = '0' + (i + 1);
        var txt = document.createElement('span'); txt.textContent = sc.chip;
        b.appendChild(num); b.appendChild(txt);
        b.addEventListener('click', function () { run(i); });
        chipsEl.appendChild(b);
      });
      /* pipeline */
      pipeEl.innerHTML = '';
      pipeEl.style.setProperty('--p', 0);
      F.steps.forEach(function (st, i) {
        var step = document.createElement('div'); step.className = 'fstep';
        var dot = document.createElement('span'); dot.className = 'fdot'; dot.textContent = i + 1;
        var lab = document.createElement('span'); lab.className = 'flabel'; lab.textContent = st;
        step.appendChild(dot); step.appendChild(lab);
        pipeEl.appendChild(step);
      });
      /* gauges */
      if (gaugesEl) {
        gaugesEl.innerHTML = '';
        F.gauges.forEach(function (g) {
          var row = document.createElement('div'); row.className = 'fg';
          var l = document.createElement('span'); l.textContent = g.l;
          var v = document.createElement('b'); v.textContent = g.v;
          row.appendChild(l); row.appendChild(v);
          gaugesEl.appendChild(row);
        });
      }
    }

    function setPipe(p) { pipeEl.style.setProperty('--p', String(p)); }

    function setStep(i) {
      $$('.fstep', pipeEl).forEach(function (el, k) {
        el.classList.toggle('is-done', k < i);
        el.classList.toggle('is-active', k === i);
        var dot = $('.fdot', el);
        if (dot) dot.textContent = k < i ? '✓' : String(k + 1);
      });
    }

    function addLog(text) {
      $$('.fline', logEl).forEach(function (el) { el.classList.remove('is-latest'); });
      var ln = document.createElement('span'); ln.className = 'fline is-latest'; ln.textContent = text;
      logEl.appendChild(ln);
    }

    function addArtifact(art) {
      var el = document.createElement('span'); el.className = 'fart';
      el.appendChild(document.createTextNode(art.n));
      var em = document.createElement('em'); em.textContent = '· ' + art.m;
      el.appendChild(em);
      artEl.appendChild(el);
    }

    function run(idx) {
      clearTimers();
      state.idx = idx;
      var F = DICT.FORGE[lang];
      var sc = F.scenarios[idx];
      $$('.fchip', chipsEl).forEach(function (b, i) {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });
      /* reset visuals */
      setPipe(0);
      setStep(REDUCE ? 5 : 0);
      if (REDUCE) $$('.fstep', pipeEl).forEach(function (el) { $('.fdot', el).textContent = '✓'; el.classList.add('is-done'); });
      shortEl.textContent = sc.short;
      logEl.innerHTML = ''; artEl.innerHTML = ''; resEl.innerHTML = '';

      if (REDUCE) {
        sc.log.forEach(addLog);
        sc.artifacts.forEach(addArtifact);
        resEl.innerHTML = '<span class="fok">✓</span><span></span>';
        resEl.lastChild.textContent = sc.result;
        return;
      }

      var stepMs = 440, total = stepMs * F.steps.length;
      for (var s = 0; s < F.steps.length; s++) {
        (function (k) {
          later(function () {
            setStep(k);
            setPipe(k * 25);
            if (k === F.steps.length - 1) {
              /* final step ticks to done at the end */
            }
          }, k * stepMs + 40);
        })(s);
      }
      /* logs spread between 260ms and total-380ms */
      var L = sc.log.length;
      for (var i = 0; i < L; i++) {
        (function (k) {
          var at = 260 + k * ((total - 660) / Math.max(1, L - 1));
          later(function () { addLog(sc.log[k]); }, at);
        })(i);
      }
      /* artifacts */
      sc.artifacts.forEach(function (a, k) { later(function () { addArtifact(a); }, total - 560 + k * 170); });
      /* finish */
      later(function () {
        setStep(F.steps.length);
        setPipe(100);
        resEl.innerHTML = '<span class="fok">✓</span>';
        var sp = document.createElement('span'); sp.textContent = sc.result;
        resEl.appendChild(sp);
      }, total + 60);
    }

    renderChrome();
    run(0);

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !seen) { seen = true; run(state.idx); }
      }, { threshold: 0.18 });
      io.observe($('.forge'));
    }

    onLangChange(function () {
      renderChrome();
      run(state.idx);
    });
  }

  /* ======================================================================
     PRESENCE — the call
     ====================================================================== */
  function initCall() {
    var call = $('#call'), feed = $('#callFeed'), micBtn = $('#callMic'), ccBtn = $('#callCC'),
      resetBtn = $('#callReset'), endBtn = $('#callEnd'), endedEl = $('#callEnded'), againBtn = $('#callAgain'),
      chipsEl = $('#callChips'), timerEl = $('#callTimer');
    if (!call) return;

    var TURNS = 4;
    var st = { step: 0, ended: false, busy: false, cc: true, seen: false, secs: 0, history: [], timers: [], intervals: [], timerId: null, visible: false };

    function clearAsync() {
      st.timers.forEach(clearTimeout); st.timers = [];
      st.intervals.forEach(clearInterval); st.intervals = [];
    }
    function later(fn, ms) { var id = setTimeout(fn, ms); st.timers.push(id); return id; }

    /* --- timer --- */
    function fmtTime(sec) { return pad2(Math.floor(sec / 60)) + ':' + pad2(sec % 60); }
    function paintTimer() { if (timerEl) timerEl.textContent = fmtTime(st.secs); }
    function startTimer() {
      stopTimer();
      st.timerId = setInterval(function () {
        if (st.ended || !st.visible) return;
        st.secs++; paintTimer();
      }, 1000);
    }
    function stopTimer() { if (st.timerId) { clearInterval(st.timerId); st.timerId = null; } }

    /* --- bubbles --- */
    function scrollFeed() { feed.scrollTop = feed.scrollHeight; }
    function bubble(who, text) {
      var el = document.createElement('div');
      el.className = 'msg ' + who;
      var tag = document.createElement('span'); tag.className = 'msg-tag';
      tag.textContent = who === 'user' ? t('call.youTag') : 'agentOS';
      var body = document.createElement('span'); body.className = 'msg-text';
      body.textContent = text || '';
      el.appendChild(tag); el.appendChild(body);
      feed.appendChild(el);
      scrollFeed();
      return body;
    }
    function typingBubble() {
      var el = document.createElement('div');
      el.className = 'msg agent typing'; el.dataset.typing = '1';
      el.innerHTML = '<i></i><i></i><i></i>';
      feed.appendChild(el); scrollFeed();
      return el;
    }
    function dropTyping() { $$('.msg.typing', feed).forEach(function (el) { el.remove(); }); }

    function rebuildFeed() {
      feed.innerHTML = '';
      st.history.forEach(function (h) { bubble(h.who, t(h.key)); });
      scrollFeed();
    }

    /* --- suggestion chips --- */
    function renderChips() {
      if (!chipsEl) return;
      chipsEl.innerHTML = '';
      for (var i = 1; i <= TURNS; i++) {
        (function (n) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'achip';
          b.textContent = t('call.chip' + n);
          if (n <= st.step) { b.classList.add('is-done'); b.disabled = true; }
          if (st.ended) b.disabled = true;
          b.addEventListener('click', function () { ask(n); });
          chipsEl.appendChild(b);
        })(i);
      }
    }

    /* --- conversation flow --- */
    function resetCall(autoStart) {
      clearAsync();
      st.step = 0; st.ended = false; st.busy = false; st.secs = 0;
      st.history = [{ who: 'agent', key: 'call.welcome' }];
      endedEl.hidden = true;
      feed.innerHTML = '';
      paintTimer();
      renderChips();
      if (!st.seen) return;
      startTimer();
      setOrbAmp(0.9);
      var span = bubble('agent', '');
      streamText(span, t('call.welcome'), 26, function () { setOrbAmp(0.16); });
      if (autoStart) micBtn && micBtn.classList.remove('is-live');
    }

    function streamText(span, full, stepChars, done) {
      var i = 0;
      var iv = setInterval(function () {
        i += stepChars;
        span.textContent = full.slice(0, i);
        scrollFeed();
        if (i >= full.length) {
          clearInterval(iv);
          span.textContent = full;
          scrollFeed();
          if (done) done();
        }
      }, 18);
      st.intervals.push(iv);
    }

    function ask(n) {
      if (st.ended || st.busy) return;
      if (!st.seen) { st.seen = true; startTimer(); }
      if (n > TURNS) return;
      st.busy = true; st.step = n;
      renderChips();
      if (micBtn) micBtn.classList.remove('is-live');

      st.history.push({ who: 'user', key: 'call.t' + n + 'q' });
      bubble('user', t('call.t' + n + 'q'));

      setOrbAmp(0.34);
      var typ = typingBubble();

      later(function () {
        typ.remove();
        setOrbAmp(1);
        var span = bubble('agent', '');
        streamText(span, t('call.t' + n + 'a'), 3, function () {
          st.busy = false;
          st.history.push({ who: 'agent', key: 'call.t' + n + 'a' });
          setOrbAmp(0.16);
          if (micBtn && st.step < TURNS) micBtn.classList.add('is-live');
        });
      }, 620);
    }

    function endCall() {
      clearAsync(); dropTyping();
      st.busy = false; st.ended = true;
      endedEl.hidden = false;
      setOrbAmp(0.06);
      renderChips();
    }

    function startCall() {
      st.seen = true;
      resetCall(false);
    }

    /* --- controls --- */
    if (micBtn) micBtn.addEventListener('click', function () {
      if (st.ended) { startCall(); return; }
      if (st.busy) return;
      if (st.step >= TURNS) { resetCall(false); return; }
      ask(st.step + 1);
    });
    if (resetBtn) resetBtn.addEventListener('click', function () { if (st.seen) resetCall(false); else startCall(); });
    if (endBtn) endBtn.addEventListener('click', function () { if (!st.ended) endCall(); });
    if (againBtn) againBtn.addEventListener('click', function () { startCall(); });
    if (ccBtn) ccBtn.addEventListener('click', function () {
      st.cc = !st.cc;
      call.classList.toggle('cc-off', !st.cc);
      ccBtn.setAttribute('aria-pressed', st.cc ? 'true' : 'false');
    });

    renderChips();
    paintTimer();

    /* first view → welcome */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        st.visible = entries[0].isIntersecting;
        if (st.visible && REDUCE) {
          /* skip typing on reduced motion */
          if (!st.seen) {
            st.seen = true;
            st.history = [{ who: 'agent', key: 'call.welcome' }];
            bubble('agent', t('call.welcome'));
            startTimer();
          }
        } else if (st.visible && !st.seen) {
          later(function () { if (!st.seen) startCall(); }, 350);
        }
      }, { threshold: 0.35 });
      io.observe(call);
    } else {
      startCall();
    }

    /* language switch while in a call */
    onLangChange(function () {
      if (!st.seen) { renderChips(); return; }
      if (st.busy) {
        /* finish the pending answer immediately in the new language */
        clearAsync(); dropTyping();
        st.busy = false;
        st.history.push({ who: 'agent', key: 'call.t' + st.step + 'a' });
        rebuildFeed();
        setOrbAmp(0.16);
      } else {
        rebuildFeed();
      }
      renderChips();
    });
  }

  /* ======================================================================
     SKYNET — solo / mesh
     ====================================================================== */
  function initSkynet() {
    var seg = $('#skySeg'), soloBtn = $('#modeSolo'), meshBtn = $('#modeMesh'), descEl = $('#skyModeDesc'),
      statsEl = $('#skyStats'), dotEl = $('#globeDot'), stateEl = $('#globeState');
    if (!seg) return;
    var mesh = false, touched = false, descTimer = null, auto = false;
    var current = { nodes: 1, compute: 0, gen: 0, ret: 0 };

    var SPEC = [
      { el: $('#statNodes'), key: 'nodes', to: 12846 },
      { el: $('#statCompute'), key: 'compute', to: 3.2 },
      { el: $('#statGen'), key: 'gen', to: 47 },
      { el: $('#statRet'), key: 'ret', to: 100, pct: true }
    ];

    function fmt(key, v, meshOn) {
      if (key === 'nodes') return Math.round(v).toLocaleString('en-US');
      if (key === 'compute') return v < 0.05 ? '0' : (Math.round(v * 10) / 10).toFixed(1) + ' EFLOPS';
      if (key === 'gen') return String(Math.round(v));
      if (key === 'ret') {
        if (!meshOn && v < 1) return '—';
        return Math.round(v) + '%';
      }
      return String(v);
    }

    function paint(key, v) {
      SPEC.forEach(function (s) {
        if (s.key === key && s.el) s.el.textContent = fmt(key, v, mesh);
      });
    }

    function animateStats() {
      var from = {};
      SPEC.forEach(function (s) { from[s.key] = current[s.key]; });
      var to = mesh ? { nodes: 12846, compute: 3.2, gen: 47, ret: 100 } : { nodes: 1, compute: 0, gen: 0, ret: 0 };
      var start = null, dur = REDUCE ? 0 : 1500;
      function frame(now) {
        if (start === null) start = now;
        var k = dur === 0 ? 1 : clamp((now - start) / dur, 0, 1);
        var e = 1 - Math.pow(1 - k, 3);
        SPEC.forEach(function (s) {
          var v = from[s.key] + (to[s.key] - from[s.key]) * e;
          current[s.key] = v;
          paint(s.key, v);
        });
        if (k < 1) requestAnimationFrame(frame);
        else { SPEC.forEach(function (s) { current[s.key] = to[s.key]; paint(s.key, current[s.key]); }); }
      }
      requestAnimationFrame(frame);
    }

    function paintModeText() {
      descEl.textContent = t(mesh ? 'sky.mode2d' : 'sky.mode1d');
      stateEl.textContent = t(mesh ? 'sky.stateMesh' : 'sky.stateSolo');
    }

    function setMode(next, user) {
      if (next === mesh && user) touched = true;
      if (next !== mesh && user) touched = true;
      mesh = next;
      soloBtn.classList.toggle('is-active', !mesh);
      meshBtn.classList.toggle('is-active', mesh);
      soloBtn.setAttribute('aria-pressed', mesh ? 'false' : 'true');
      meshBtn.setAttribute('aria-pressed', mesh ? 'true' : 'false');
      statsEl.classList.toggle('is-solo', !mesh);
      if (dotEl) dotEl.classList.toggle('is-mesh', mesh);
      if (globe) globe.setMode(mesh);
      if (descTimer) clearTimeout(descTimer);
      if (REDUCE) { paintModeText(); animateStats(); return; }
      descEl.classList.add('is-swapping');
      descTimer = setTimeout(function () {
        paintModeText();
        descEl.classList.remove('is-swapping');
      }, 190);
      animateStats();
    }

    soloBtn.addEventListener('click', function () { setMode(false, true); });
    meshBtn.addEventListener('click', function () { setMode(true, true); });

    /* init solo */
    paintModeText();
    SPEC.forEach(function (s) { paint(s.key, current[s.key]); });

    /* auto-ignite the mesh the first time the globe is properly in view */
    var autoDone = false;
    if ('IntersectionObserver' in window && !REDUCE) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !autoDone) {
          autoDone = true;
          auto = setTimeout(function () {
            if (!touched) setMode(true, false);
          }, 1500);
          io.disconnect();
        }
      }, { threshold: 0.3 });
      io.observe($('#globeWrap') || seg);
    }

    onLangChange(function () {
      paintModeText();
      SPEC.forEach(function (s) { paint(s.key, current[s.key]); });
    });
  }

  /* ======================================================================
     ANATOMY — layer stack + detail
     ====================================================================== */
  function initAnatomy() {
    var stackEl = $('#layerStack'), detail = $('#layerDetail');
    if (!stackEl || !detail) return;
    var active = 0, interacted = false, autoId = null, detailTimer = null;

    function esc(s) {
      return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; });
    }

    function renderDetail(i, instant) {
      var L = DICT.LAYERS[lang], ly = L[i];
      var html = '<div class="d-inner">' +
        '<div class="d-top"><span class="d-no">' + esc(ly.no) + ' / ' + pad2(L.length) + '</span><span class="d-of">' + esc(ly.optional ? (lang === 'zh' ? '可选层' : 'OPTIONAL LAYER') : (lang === 'zh' ? '核心层' : 'CORE LAYER')) + '</span></div>' +
        '<h3 class="d-name">' + esc(ly.name) + '</h3>' +
        '<p class="d-role">' + esc(ly.role) + '</p>' +
        '<p class="d-desc">' + esc(ly.desc) + '</p>' +
        '<div class="d-tags">' + ly.tags.map(function (tg) { return '<span class="d-tag">' + esc(tg) + '</span>'; }).join('') + '</div>' +
        '</div>';
      function apply() {
        detail.innerHTML = html;
        detail.classList.toggle('is-mesh', !!ly.optional);
        detail.classList.remove('is-out');
      }
      if (instant || REDUCE) { apply(); return; }
      detail.classList.add('is-out');
      if (detailTimer) clearTimeout(detailTimer);
      detailTimer = setTimeout(apply, 200);
    }

    function renderStack() {
      var L = DICT.LAYERS[lang];
      stackEl.innerHTML = '';
      L.forEach(function (ly, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'layer' + (i === active ? ' is-active' : '') + (ly.optional ? ' is-mesh' : '');
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', i === active ? 'true' : 'false');
        var no = document.createElement('span'); no.className = 'lno'; no.textContent = ly.no;
        var mid = document.createElement('span'); mid.className = 'lmid';
        var nm = document.createElement('span'); nm.className = 'lname'; nm.textContent = ly.name;
        var rl = document.createElement('span'); rl.className = 'lrole'; rl.textContent = ly.role;
        mid.appendChild(nm); mid.appendChild(rl);
        if (ly.optional) { var op = document.createElement('span'); op.className = 'lopt'; op.textContent = ly.optional; mid.appendChild(op); }
        var arr = document.createElement('span'); arr.className = 'larr'; arr.setAttribute('aria-hidden', 'true'); arr.textContent = '→';
        b.appendChild(no); b.appendChild(mid); b.appendChild(arr);
        b.addEventListener('click', function () { select(i, true); });
        b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') select(i, true); });
        b.addEventListener('focus', function () { select(i, true); });
        stackEl.appendChild(b);
      });
    }

    function paintActive() {
      $$('.layer', stackEl).forEach(function (b, i) {
        b.classList.toggle('is-active', i === active);
        b.setAttribute('aria-selected', i === active ? 'true' : 'false');
      });
    }

    function select(i, user) {
      if (user) interacted = true;
      if (i === active) return;
      active = i;
      paintActive();
      renderDetail(i, false);
    }

    renderStack();
    renderDetail(0, true);

    onLangChange(function () {
      renderStack();
      renderDetail(active, true);
    });

    /* gentle auto-advance while in view, until the visitor takes over */
    if ('IntersectionObserver' in window && !REDUCE) {
      var section = $('#anatomy');
      var io = new IntersectionObserver(function (entries) {
        var en = entries[0];
        if (en.isIntersecting && !interacted) {
          if (!autoId) {
            autoId = setInterval(function () {
              if (interacted) { clearInterval(autoId); autoId = null; return; }
              active = (active + 1) % DICT.LAYERS[lang].length;
              paintActive();
              renderDetail(active, false);
            }, 3800);
          }
        } else if (!en.isIntersecting && autoId) {
          clearInterval(autoId); autoId = null;
        }
      }, { threshold: 0.3 });
      io.observe(section);
    }
  }

  /* ======================================================================
     BOOT
     ====================================================================== */
  function boot() {
    lang = detectLang();
    applyStatic();
    initChrome();
    initCanvasScenes();
    initTerminal();
    initForge();
    initCall();
    initSkynet();
    initAnatomy();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
