(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Full-screen menu */
  var btn = document.querySelector('.menu-btn');
  var overlay = document.getElementById('nav-overlay');
  function setMenu(open) {
    if (!btn || !overlay) return;
    overlay.classList.toggle('is-open', open);
    overlay.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Chiudi' : 'Menu';
    document.body.classList.toggle('menu-aperto', open);
    if (open) {
      var first = overlay.querySelector('a');
      if (first) first.focus();
    } else {
      btn.focus();
    }
  }
  if (btn && overlay) {
    overlay.hidden = true;
    btn.addEventListener('click', function () { setMenu(!overlay.classList.contains('is-open')); });
    overlay.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) setMenu(false);
    });
  }

  /* Category filter for the service index */
  var filtri = [].slice.call(document.querySelectorAll('.filtro'));
  var righe = [].slice.call(document.querySelectorAll('.voce-riga'));
  function applicaFiltro(cat) {
    filtri.forEach(function (f) {
      var on = f.getAttribute('data-cat') === cat;
      f.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    righe.forEach(function (r) {
      var show = cat === 'tutti' || r.getAttribute('data-cat') === cat;
      r.hidden = !show;
    });
  }
  filtri.forEach(function (f) {
    f.addEventListener('click', function () { applicaFiltro(f.getAttribute('data-cat')); });
  });
  var filtroAttivo = filtri.filter(function (f) { return f.getAttribute('aria-selected') === 'true'; })[0];
  applicaFiltro(filtroAttivo ? filtroAttivo.getAttribute('data-cat') : 'siti');

  /* Scroll-scrubbed word reveal */
  var section = document.getElementById('manifesto');
  var testo = section && section.querySelector('[data-reveal]');
  if (section && testo) {
    if (reduce) {
      section.classList.add('is-static');
    } else {
      var raw = testo.textContent.replace(/\s+/g, ' ').trim();
      var words = raw.split(' ');
      var marca = { '21labs': 1, 'napoli': 1, 'napoli.': 1, 'iva': 1, 'inclusa': 1, 'inclusa,': 1, 'bozza': 1, 'gratuita': 1, 'gratuita:': 1 };
      testo.textContent = '';
      words.forEach(function (w, i) {
        var span = document.createElement('span');
        var key = w.toLowerCase();
        span.className = 'parola' + (marca[key] || key.indexOf('21labs') === 0 ? ' marca' : '');
        span.textContent = w;
        testo.appendChild(span);
        if (i < words.length - 1) testo.appendChild(document.createTextNode(' '));
      });
      var spans = [].slice.call(testo.querySelectorAll('.parola'));
      var running = false;
      function viewportH() {
        return (window.visualViewport && window.visualViewport.height) || window.innerHeight || document.documentElement.clientHeight;
      }
      function paint() {
        var rect = section.getBoundingClientRect();
        var vh = viewportH();
        var total = Math.max(1, section.offsetHeight - vh);
        var p = Math.min(1, Math.max(0, -rect.top / total));
        var n = spans.length;
        for (var i = 0; i < n; i++) {
          var t = p * (n + 1.5) - i;
          if (t < 0) t = 0;
          if (t > 1) t = 1;
          spans[i].style.color = '';
          spans[i].classList.toggle('is-on', t >= 0.92);
          if (t > 0 && t < 0.92) {
            var a = 0.16 + 0.84 * t;
            spans[i].style.color = spans[i].classList.contains('marca')
              ? 'rgba(169,179,127,' + a.toFixed(3) + ')'
              : 'rgba(255,255,255,' + a.toFixed(3) + ')';
          }
        }
      }
      function loop() {
        paint();
        if (running) requestAnimationFrame(loop);
      }
      function start() {
        if (running) return;
        running = true;
        requestAnimationFrame(loop);
      }
      function stop() {
        running = false;
        paint();
      }
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) start();
            else stop();
          });
        }, { threshold: 0 }).observe(section);
      } else {
        start();
      }
      window.addEventListener('resize', paint);
      if (window.visualViewport) window.visualViewport.addEventListener('resize', paint);
      paint();
    }
  }
})();
