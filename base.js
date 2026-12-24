/* ============================================================================
   ROUND 1 REBUILD — SHARED BASE SCRIPT (v1, 2026-12-23)
   Implements the kit behaviour ONCE for all 68 waves 1–7 rebuilds:
   1. Adds .js to <html> — reveal animations are .js-scoped in base.css, so
      no-JS visitors and crawlers always see full content (no-JS fallback).
   2. Mobile nav toggle with aria-expanded.
   3. Reveal-on-scroll via IntersectionObserver (with an instant fallback
      when IntersectionObserver or reduced-motion says so).
   4. Proposal-form gating: the submit handler runs form.reportValidity()
      FIRST — a blank/invalid submit is stopped by native validation and the
      note is NOT touched. Only a valid submit reaches the honest demo note
      ("does not send anywhere yet"). No thank-you on a blank submit, ever.
   See SYSTEM.md in this folder. Do not edit per business — extend via the
   archetype/business script only for a documented, business-specific need.
   ========================================================================== */
(function () {
  'use strict';

  /* 1 — mark JS available (gates the reveal hidden state in base.css) */
  document.documentElement.classList.add('js');

  /* 2 — mobile nav toggle */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    /* close the panel when a link inside it is tapped */
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* 3 — reveal on scroll */
  var revealEls = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (revealEls.length && 'IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* 4 — proposal-form validity gating */
  document.querySelectorAll('.contact-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      /* Gate FIRST: invalid/blank submits stop here with native bubbles;
         the note below is only reached by a fully valid form. */
      if (!form.reportValidity()) return;
      var note = form.querySelector('.form-note');
      if (note) {
        note.textContent = 'Thank you — this sample form does not send anywhere yet. ' +
          'In the live build it delivers straight to the business.';
        note.classList.add('sent');
      }
      form.reset();
    });
  });
})();
