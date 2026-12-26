(() => {
  'use strict';
  const analyticsId = 'G-PJR9E7HB77';
  const consentKey = 'fnc.analytics.v2';
  const consent = document.getElementById('consent');
  const deny = document.getElementById('denyAnalytics');
  const accept = document.getElementById('acceptAnalytics');
  const settings = document.getElementById('cookieSettings');
  let choice;
  let loaded = false;
  let settingsOpened = false;
  try { choice = localStorage.getItem(consentKey); } catch { choice = null; }
  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + analyticsId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', analyticsId, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + analyticsId;
    document.head.appendChild(script);
    const metricool = document.createElement('script');
    metricool.async = true;
    metricool.src = 'https://tracker.metricool.com/resources/be.js';
    metricool.onload = () => {
      if (choice === 'yes' && window.beTracker && typeof window.beTracker.t === 'function') {
        window.beTracker.t({ hash: '61e7fbcb290be65f8849b2a8a1f278b5' });
      }
    };
    document.head.appendChild(metricool);
  }
  function removeAnalyticsCookies() {
    const names = document.cookie.split(';').map(x => x.trim().split('=')[0]).filter(x => x === '_ga' || x.startsWith('_ga_'));
    for (const name of names) {
      for (const domain of ['', location.hostname, '.fnc-autoaufbereitung.de']) {
        document.cookie = name + '=; Max-Age=0; Path=/' + (domain ? '; Domain=' + domain : '');
      }
    }
  }
  function choose(value) {
    choice = value;
    try { localStorage.setItem(consentKey, value); } catch {}
    consent.hidden = true;
    if (value === 'yes') loadAnalytics();
    else {
      window['ga-disable-' + analyticsId] = true;
      removeAnalyticsCookies();
      if (loaded) { location.reload(); return; }
    }
    if (settingsOpened) { settings.focus({ preventScroll: true }); settingsOpened = false; }
  }
  if (choice === 'yes') loadAnalytics();
  else if (choice !== 'no') consent.hidden = false;
  accept.addEventListener('click', () => choose('yes'));
  deny.addEventListener('click', () => choose('no'));
  settings.addEventListener('click', () => { settingsOpened = true; consent.hidden = false; deny.focus(); });
  document.addEventListener('click', e => {
    const link = e.target.closest('a[data-track]');
    if (link && choice === 'yes' && typeof window.gtag === 'function') {
      window.gtag('event', link.dataset.track, { event_label: link.dataset.label, transport_type: 'beacon' });
    }
  });
  const slider = document.getElementById('compareRange');
  const compare = document.getElementById('compare');
  if (slider && compare) slider.addEventListener('input', () => compare.style.setProperty('--split', slider.value + '%'));
  for (const link of document.querySelectorAll('.mobile-nav a')) {
    link.addEventListener('click', () => { document.querySelector('.mobile-nav').open = false; });
  }
  function openLegal(id) {
    if (id !== '#impressum' && id !== '#datenschutz') return;
    const detail = document.querySelector(id);
    if (detail) detail.open = true;
  }
  for (const link of document.querySelectorAll('a[href="#impressum"],a[href="#datenschutz"]')) {
    link.addEventListener('click', () => openLegal(link.getAttribute('href')));
  }
  window.addEventListener('hashchange', () => openLegal(location.hash));
  openLegal(location.hash);
})();
