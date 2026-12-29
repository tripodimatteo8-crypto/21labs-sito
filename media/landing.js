(function () {
  var barra = document.querySelector('.cta-fissa');
  var principale = document.querySelector('.offerta .btn');
  if (!barra || !principale) return;

  function aggiorna() {
    if (window.matchMedia('(max-width: 640px)').matches) {
      var r = principale.getBoundingClientRect();
      var visibile = r.bottom > 0 && r.top < window.innerHeight;
      barra.hidden = visibile;
      document.body.classList.toggle('cta-fissa-attiva', !visibile);
    } else {
      barra.hidden = true;
      document.body.classList.remove('cta-fissa-attiva');
    }
  }

  aggiorna();
  window.addEventListener('scroll', aggiorna, { passive: true });
  window.addEventListener('resize', aggiorna);
})();
