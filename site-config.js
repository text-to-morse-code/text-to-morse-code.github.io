/* ==========================================================================
   Morse. — site configuration
   --------------------------------------------------------------------------
   Edit the values below once and redeploy. Every page loads this file, so
   GA4, Google AdSense and the ad slots turn on everywhere at once.

   Leave a value as "" (empty) to keep that integration completely off —
   no third-party script is loaded while its ID is empty.
   ========================================================================== */
window.MORSE_CONFIG = {
  /* Google Analytics 4 measurement ID, e.g. "G-ABC123DEF4".
     Find it in GA4 → Admin → Data streams → your web stream. */
  ga4MeasurementId: "G-6T2DVHLLBP",

  /* Google Tag Manager container ID, e.g. "GTM-XXXXXXX".
     Set to "" to disable GTM (GTM handles its own noscript fallback in pages). */
  gtmContainerId: "GTM-55L2NL8Z",

  /* Local previews (localhost, 127.0.0.1, file://) never send analytics or
     ad requests unless this is true. Leave false in production. */
  forceTracking: false,

  /* Google AdSense publisher ID, e.g. "ca-pub-1234567890123456".
     Find it in AdSense → Account → Settings → Account information. */
  adsensePublisherId: "",

  /* Load the AdSense Auto ads script (recommended) when a publisher ID is set.
     Auto ads place ads across the site automatically; manual slots below can
     be used at the same time for fixed placements. */
  adsenseAutoAds: true,

  /* Optional manual ad unit slot IDs (AdSense → Ads → By ad unit → create a
     display ad and copy its data-ad-slot value). Each key matches a hidden
     <div class="ad-slot" data-ad-slot="KEY"> container in the pages.
     Leave a slot as "" to keep it hidden. */
  adsenseSlots: {
    homeTop: "",       // home page, after the Audio Generator section
    homeMid: "",       // home page, between History and Guide
    homeBottom: "",    // home page, after the Guide / FAQ
    converterTop: "",  // audio converter, after the upload tool
    converterBottom: "", // audio converter, after the FAQ
    legalBottom: ""    // privacy / terms / disclaimer pages, after the content
  }
};
