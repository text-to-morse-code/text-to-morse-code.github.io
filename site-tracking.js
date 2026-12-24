/* ==========================================================================
   Morse. — analytics + advertising loader
   --------------------------------------------------------------------------
   Reads window.MORSE_CONFIG (site-config.js) and only loads third-party
   scripts when a valid ID is present. With empty IDs nothing is loaded.

   - Google Tag Manager: container script + dataLayer gtm.start event
   - GA4: gtag.js page view + window.morseTrack(name, params) helper
   - AdSense: Auto ads script + optional manual <ins class="adsbygoogle">
     units mounted into .ad-slot[data-ad-slot] containers.

   Tracking is skipped on localhost, 127.0.0.1 and file:// URLs so local
   previews and automated tests do not send hits to your analytics property.
   Set forceTracking: true in site-config.js only when you want to test
   tags locally.
   ========================================================================== */
(function () {
  'use strict';

  var cfg = window.MORSE_CONFIG || {};

  /* Safe helper: does nothing when GA4 is not configured. */
  window.morseTrack = function morseTrack(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params || {});
    }
  };

  /* Do not send analytics or ad requests from local previews / file://. */
  var isLocalHost = /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(window.location.hostname) || window.location.protocol === 'file:';
  if (isLocalHost && cfg.forceTracking !== true) return;

  /* Shared dataLayer + gtag helper (used by GTM and GA4). */
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  /* ------------------------------------------- Google Tag Manager (GTM) */
  var gtmId = String(cfg.gtmContainerId || '').trim();
  if (/^GTM-[A-Z0-9]{5,}$/i.test(gtmId)) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(gtmId);
    document.head.appendChild(gtmScript);
  }

  /* ---------------------------------------------------------------- GA4 */
  var gaId = String(cfg.ga4MeasurementId || '').trim();
  if (/^G-[A-Z0-9]{6,}$/i.test(gaId)) {
    window.gtag('js', new Date());
    window.gtag('config', gaId);
    var gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
    document.head.appendChild(gaScript);
  }

  /* ------------------------------------------------------------ AdSense */
  var pubId = String(cfg.adsensePublisherId || '').trim();
  /* Accept either "ca-pub-123…" or the bare "pub-123…" form. */
  if (/^pub-\d{10,}$/.test(pubId)) pubId = 'ca-' + pubId;
  if (!/^ca-pub-\d{10,}$/.test(pubId)) return;

  if (cfg.adsenseAutoAds !== false) {
    var adsScript = document.createElement('script');
    adsScript.async = true;
    adsScript.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(pubId);
    adsScript.crossOrigin = 'anonymous';
    document.head.appendChild(adsScript);
  }

  var slotIds = cfg.adsenseSlots || {};

  function mountAds() {
    var boxes = document.querySelectorAll('.ad-slot[data-ad-slot]');
    Array.prototype.forEach.call(boxes, function (box) {
      var slotKey = box.getAttribute('data-ad-slot');
      var slotId = String(slotIds[slotKey] || '').trim();
      if (!/^\d{6,}$/.test(slotId)) return;

      var ins = document.createElement('ins');
      ins.className = 'adsbygoogle';
      ins.style.display = 'block';
      ins.setAttribute('data-ad-client', pubId);
      ins.setAttribute('data-ad-slot', slotId);
      ins.setAttribute('data-ad-format', 'auto');
      ins.setAttribute('data-full-width-responsive', 'true');
      box.appendChild(ins);
      box.hidden = false;
      box.classList.add('is-live');

      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (error) {
        /* Ad blockers or blocked scripts should never break the tool. */
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAds);
  } else {
    mountAds();
  }
})();
