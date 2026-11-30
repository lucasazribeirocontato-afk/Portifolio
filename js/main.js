(function () {
  'use strict';
  var root = document.documentElement;

  // Tema claro/escuro
  var temaBtn = document.getElementById('tema');
  temaBtn.addEventListener('click', function () {
    var novo = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', novo);
    try { localStorage.setItem('tema', novo); } catch (e) {}
  });

  // Menu mobile
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  function fechar() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menu'); }
  burger.addEventListener('click', function () {
    var aberto = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(aberto));
    burger.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') fechar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(); });

  // Voltar ao topo
  var topo = document.getElementById('totop');
  function onScroll() { topo.hidden = window.scrollY < 600; }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  topo.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // Animação de entrada
  var itens = document.querySelectorAll('.reveal');
  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduz) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    itens.forEach(function (el) { io.observe(el); });
  } else {
    itens.forEach(function (el) { el.classList.add('in'); });
  }

  // Estatísticas: calculadas a partir do próprio conteúdo da página
  var techs = {};
  document.querySelectorAll('.proj .tags li').forEach(function (li) { techs[li.textContent.trim().toLowerCase()] = 1; });
  var valores = {
    projects: document.querySelectorAll('.proj').length,
    techs: Object.keys(techs).length,
    services: document.querySelectorAll('#servicos .serv > div').length
  };
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var alvo = valores[el.getAttribute('data-count')] || 0;
    if (reduz) { el.textContent = alvo; return; }
    var inicio = null;
    function passo(t) {
      if (inicio === null) inicio = t;
      var p = Math.min((t - inicio) / 900, 1);
      el.textContent = Math.round(alvo * p);
      if (p < 1) requestAnimationFrame(passo);
    }
    var obs = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { requestAnimationFrame(passo); obs.disconnect(); }
    });
    obs.observe(el);
  });
})();
