/* ============================================================
   ORBITRA v2 — interactions
   ============================================================ */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Starfield ── */
  var sf = document.getElementById('starfield');
  if (sf) {
    var html = '';
    for (var i = 0; i < 60; i++) {
      var o = (Math.random() * .55 + .2).toFixed(2);
      var tw = (Math.random() * 4 + 2.5).toFixed(1);
      var dl = (Math.random() * 5).toFixed(1);
      var sz = Math.random() > .88 ? 3 : 2;
      html += '<i style="top:' + (Math.random()*100).toFixed(1) + '%;left:' + (Math.random()*100).toFixed(1) +
        '%;width:' + sz + 'px;height:' + sz + 'px;--o:' + o + ';--tw:' + tw + 's;--dl:' + dl + 's"></i>';
    }
    sf.innerHTML = html;
  }

  /* ── Nav blur on scroll ── */
  var nav = document.getElementById('nav');
  function checkNav() { nav.classList.toggle('scrolled', window.scrollY > 50); }
  window.addEventListener('scroll', checkNav, { passive: true });
  checkNav();

  /* ── Reveal on scroll (JS inline styles) ── */
  var rvs = [].slice.call(document.querySelectorAll('.rv'));
  function showRv(el, delay) {
    el.style.transitionDelay = (delay || 0) + 's';
    el.style.opacity = '1';
    el.style.transform = 'none';
    el._shown = true;
  }
  if (reduce) {
    rvs.forEach(function (el) { el.style.opacity = '1'; el.style.transform = 'none'; el._shown = true; });
  } else {
    rvs.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity .55s ease, transform .55s cubic-bezier(.16,1,.3,1)';
    });
    if ('IntersectionObserver' in window) {
      var rio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            var sibs = [].slice.call(e.target.parentNode.children).filter(function (c) { return c.classList.contains('rv'); });
            showRv(e.target, Math.min(sibs.indexOf(e.target), 6) * .06);
            rio.unobserve(e.target);
          }
        });
      }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
      rvs.forEach(function (el) { rio.observe(el); });
    } else {
      rvs.forEach(function (el) { showRv(el, 0); });
    }
    // safety
    setTimeout(function () { rvs.forEach(function (el) { if (!el._shown) showRv(el, 0); }); }, 2200);
  }

  /* ── Manifesto line-by-line lighting ── */
  var mlines = [].slice.call(document.querySelectorAll('[data-reveal-line]'));
  if (mlines.length && 'IntersectionObserver' in window && !reduce) {
    var mio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('lit');
          mio.unobserve(e.target);
        }
      });
    }, { threshold: .6, rootMargin: '0px 0px -10% 0px' });
    mlines.forEach(function (el) { mio.observe(el); });
  } else {
    mlines.forEach(function (el) { el.classList.add('lit'); });
  }

  /* ── Card stack stagger animation (fully JS-driven) ── */
  var cardStack = document.getElementById('cardStack');
  if (cardStack) {
    var scards = [].slice.call(cardStack.querySelectorAll('.scard'));
    // set initial hidden state inline
    if (!reduce) {
      scards.forEach(function (c) {
        c.style.opacity = '0';
        c.style.transform = 'translateY(20px)';
        c.style.transition = 'opacity .5s ease, transform .5s cubic-bezier(.16,1,.3,1), box-shadow .35s ease';
      });
    }
    function showCards() {
      scards.forEach(function (c, i) {
        c.style.transitionDelay = (i * 0.12) + 's';
        c.style.opacity = '1';
        c.style.transform = 'translateY(0)';
      });
      cardStack.classList.add('animated');
    }
    if ('IntersectionObserver' in window && !reduce) {
      var csio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { showCards(); csio.unobserve(e.target); }
        });
      }, { threshold: .15 });
      csio.observe(cardStack);
    } else {
      showCards();
    }
    setTimeout(function () { if (!cardStack.classList.contains('animated')) showCards(); }, 2500);
  }

  /* ── Comparison bars animation ── */
  var cbars = [].slice.call(document.querySelectorAll('[data-bar]'));
  if (cbars.length && 'IntersectionObserver' in window && !reduce) {
    var bio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('animated');
          bio.unobserve(e.target);
        }
      });
    }, { threshold: .4 });
    cbars.forEach(function (el) { bio.observe(el); });
  } else {
    cbars.forEach(function (el) { el.classList.add('animated'); });
  }
})();
