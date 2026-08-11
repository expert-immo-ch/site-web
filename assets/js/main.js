/* =============================================================
   ANALYSES & DÉVELOPPEMENTS IMMOBILIERS — interactions
   ============================================================= */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Header : compact + masquage au scroll ---------- */
  (function header() {
    var el = $('.header');
    if (!el) return;
    var last = 0;
    var onScroll = function () {
      var y = window.scrollY;
      el.classList.toggle('is-stuck', y > 40);
      el.classList.toggle('is-hidden', y > 420 && y > last && !document.body.classList.contains('menu-open'));
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();

  /* ---------- Menu plein écran ---------- */
  (function menu() {
    var burger = $('.burger');
    var panel = $('.menu');
    if (!burger || !panel) return;
    var toggle = function (force) {
      var open = force !== undefined ? force : !document.body.classList.contains('menu-open');
      document.body.classList.toggle('menu-open', open);
      document.body.classList.toggle('is-locked', open);
      burger.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
    };
    burger.addEventListener('click', function () { toggle(); });
    $$('.menu a').forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) toggle(false);
    });
  })();

  /* ---------- Révélations au scroll ---------- */
  (function reveal() {
    var targets = $$('[data-rise], [data-reveal], .line-mask');
    if (!targets.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach(function (t) { t.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { threshold: 0, rootMargin: '120px 0px -40px 0px' });

    targets.forEach(function (t, i) {
      // décalage automatique entre frères d'un même groupe
      if (!t.style.getPropertyValue('--d') && t.hasAttribute('data-stagger')) {
        t.style.setProperty('--d', (i % 8) * 0.07 + 's');
      }
      io.observe(t);
    });

    // Filet de sécurité : si l'observer n'a pas déclenché (images tardives, viewport
    // atypique, moteur de rendu sans scroll), on révèle tout ce qui est déjà à l'écran.
    var sweep = function () {
      targets.forEach(function (t) {
        if (t.classList.contains('is-in')) return;
        var r = t.getBoundingClientRect();
        if (r.top < window.innerHeight + 120 && r.bottom > -120) {
          t.classList.add('is-in');
          io.unobserve(t);
        }
      });
    };
    window.addEventListener('load', function () { setTimeout(sweep, 250); });
    window.addEventListener('scroll', sweep, { passive: true });
    window.addEventListener('resize', sweep);
    setTimeout(sweep, 1500);

    // stagger déclaré sur un conteneur : data-stagger-group
    $$('[data-stagger-group]').forEach(function (group) {
      var step = parseFloat(group.getAttribute('data-stagger-group')) || 0.08;
      $$('[data-rise], [data-reveal]', group).forEach(function (child, i) {
        child.style.setProperty('--d', (i * step).toFixed(2) + 's');
      });
    });
  })();

  /* ---------- Hero : slider « cliquez et maintenez » (patron capstan) ---------- */
  (function hero() {
    var root = $('.hero');
    if (!root) return;
    var slides = $$('.hero__slide', root);
    if (slides.length < 2) return;

    var counter  = $('[data-hero-index]', root);
    var total    = $('[data-hero-total]', root);
    var progress = $('.hero__progress i', root);
    var dots     = $$('.hero__dots button', root);
    var cursor   = $('.cursor');
    var ring     = cursor ? $('.cursor__ring', cursor) : null;
    var i = 0, holding = false, raf = null, t0 = 0;
    var HOLD = 900, AUTO = 6500;
    var timer = null;

    if (total) total.textContent = String(slides.length).padStart(2, '0');

    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', String(k === i)); });
      if (counter) counter.textContent = String(i + 1).padStart(2, '0');
      if (progress && !holding) {
        progress.style.transition = 'transform ' + (AUTO / 1000) + 's linear';
        progress.style.transform = 'scaleX(0)';
        requestAnimationFrame(function () { progress.style.transform = 'scaleX(1)'; });
      }
    }
    function auto() { clearInterval(timer); if (!reduced) timer = setInterval(function () { go(i + 1); }, AUTO); }

    function tick(now) {
      if (!holding) return;
      if (!t0) t0 = now;
      var p = Math.min((now - t0) / HOLD, 1);
      if (ring) ring.style.strokeDashoffset = String(239 - 239 * p);
      if (progress) { progress.style.transition = 'none'; progress.style.transform = 'scaleX(' + p + ')'; }
      if (p >= 1) { t0 = now; go(i + 1); }
      raf = requestAnimationFrame(tick);
    }
    function startHold(e) {
      if (e.target.closest('a, button')) return;
      holding = true; t0 = 0;
      clearInterval(timer);
      if (cursor) cursor.classList.add('is-hold');
      raf = requestAnimationFrame(tick);
    }
    function endHold() {
      if (!holding) return;
      holding = false;
      cancelAnimationFrame(raf);
      if (ring) ring.style.strokeDashoffset = '239';
      if (cursor) cursor.classList.remove('is-hold');
      go(i); auto();
    }

    root.addEventListener('pointerdown', startHold);
    window.addEventListener('pointerup', endHold);
    window.addEventListener('pointercancel', endHold);
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { go(k); auto(); });
    });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go(i + 1); auto(); }
      if (e.key === 'ArrowLeft') { go(i - 1); auto(); }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) clearInterval(timer); else auto();
    });

    go(0); auto();

    /* curseur personnalisé, limité au hero */
    if (cursor && window.matchMedia('(hover: hover)').matches) {
      var x = 0, y = 0, cx = 0, cy = 0, on = false;
      root.addEventListener('pointerenter', function () { on = true; cursor.classList.add('is-on'); });
      root.addEventListener('pointerleave', function () { on = false; cursor.classList.remove('is-on'); endHold(); });
      root.addEventListener('pointermove', function (e) { x = e.clientX; y = e.clientY; });
      (function loop() {
        cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
        cursor.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%) scale(' + (on ? 1 : 0.4) + ')';
        requestAnimationFrame(loop);
      })();
    }
  })();

  /* ---------- Compteurs ---------- */
  (function counters() {
    var nodes = $$('[data-count]');
    if (!nodes.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.textContent = n.getAttribute('data-count'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var n = en.target;
        io.unobserve(n);
        var end = parseInt(n.getAttribute('data-count'), 10);
        var dur = 1400, t0 = null;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          n.textContent = Math.round(end * eased).toLocaleString('fr-CH');
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    nodes.forEach(function (n) { n.textContent = '0'; io.observe(n); });
  })();

  /* ---------- Colonnes obliques (patron consilium « écosystème ») ---------- */
  (function eco() {
    $$('.eco').forEach(function (row) {
      var cols = $$('.eco__col', row);
      if (!cols.length) return;
      cols[0].classList.add('is-open');
      cols.forEach(function (c) {
        var open = function () {
          cols.forEach(function (o) { o.classList.remove('is-open'); });
          c.classList.add('is-open');
        };
        c.addEventListener('pointerenter', open);
        c.addEventListener('focusin', open);
      });
    });
  })();

  /* ---------- Accordéons ---------- */
  (function accordion() {
    $$('.acc').forEach(function (acc) {
      var items = $$('.acc__item', acc);
      items.forEach(function (item) {
        var btn = $('.acc__btn', item);
        if (!btn) return;
        btn.addEventListener('click', function () {
          var open = item.classList.contains('is-open');
          if (!acc.hasAttribute('data-multi')) {
            items.forEach(function (o) {
              o.classList.remove('is-open');
              var b = $('.acc__btn', o); if (b) b.setAttribute('aria-expanded', 'false');
            });
          }
          item.classList.toggle('is-open', !open);
          btn.setAttribute('aria-expanded', String(!open));
        });
      });
    });
  })();

  /* ---------- Bandeaux défilants : duplication du contenu ---------- */
  (function marquees() {
    $$('.marquee__track, .tmq__track').forEach(function (track) {
      if (track.dataset.cloned) return;
      track.dataset.cloned = '1';
      track.innerHTML += track.innerHTML;
    });
  })();

  /* ---------- Lightbox galeries ---------- */
  (function lightbox() {
    var triggers = $$('[data-gallery]');
    if (!triggers.length) return;

    var lb = document.createElement('div');
    lb.className = 'lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Galerie du projet');
    lb.innerHTML =
      '<button class="lb__close" aria-label="Fermer"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 2l12 12M14 2L2 14"/></svg></button>' +
      '<button class="lb__nav lb__nav--prev" aria-label="Image précédente"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M10 2L4 8l6 6"/></svg></button>' +
      '<button class="lb__nav lb__nav--next" aria-label="Image suivante"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 2l6 6-6 6"/></svg></button>' +
      '<div><img alt=""><p class="lb__cap"></p></div>';
    document.body.appendChild(lb);

    var img = $('img', lb), cap = $('.lb__cap', lb);
    var list = [], idx = 0, label = '';

    function show(n) {
      idx = (n + list.length) % list.length;
      img.src = list[idx];
      img.alt = label + ' — vue ' + (idx + 1);
      cap.textContent = label + ' — ' + (idx + 1) + ' / ' + list.length;
    }
    function open(t) {
      list = (t.getAttribute('data-gallery') || '').split('|').filter(Boolean);
      label = t.getAttribute('data-title') || '';
      if (!list.length) return;
      show(0);
      lb.classList.add('is-open');
      document.body.classList.add('is-locked');
      $('.lb__close', lb).focus();
    }
    function close() {
      lb.classList.remove('is-open');
      document.body.classList.remove('is-locked');
    }

    triggers.forEach(function (t) {
      t.addEventListener('click', function (e) { e.preventDefault(); open(t); });
      t.setAttribute('tabindex', '0');
      t.setAttribute('role', 'button');
      t.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(t); }
      });
    });
    $('.lb__close', lb).addEventListener('click', close);
    $('.lb__nav--prev', lb).addEventListener('click', function () { show(idx - 1); });
    $('.lb__nav--next', lb).addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
  })();

  /* ---------- Filtres (page réalisations) ---------- */
  (function filters() {
    var bar = $('[data-filter-bar]');
    if (!bar) return;
    var items = $$('[data-cat]');
    $$('button', bar).forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-f');
        $$('button', bar).forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        items.forEach(function (it) {
          var ok = f === 'all' || it.getAttribute('data-cat') === f;
          it.style.display = ok ? '' : 'none';
        });
      });
    });
  })();

  /* ---------- Année courante ---------- */
  $$('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });

  /* ---------- Formulaire de contact (mailto, sans backend) ---------- */
  (function contactForm() {
    var form = $('[data-mailto]');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var body = [
        'Nom : ' + (d.get('nom') || ''),
        'Prénom : ' + (d.get('prenom') || ''),
        'Société : ' + (d.get('societe') || ''),
        'Téléphone : ' + (d.get('tel') || ''),
        'E-mail : ' + (d.get('email') || ''),
        'Objet de la demande : ' + (d.get('objet') || ''),
        '',
        d.get('message') || ''
      ].join('\n');
      window.location.href = 'mailto:info@expert-immo.ch'
        + '?subject=' + encodeURIComponent('Demande via le site — ' + (d.get('objet') || 'Contact'))
        + '&body=' + encodeURIComponent(body);
    });
  })();
})();
