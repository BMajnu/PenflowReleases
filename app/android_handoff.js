// Instant Android Chrome Custom Tabs OAuth handoff BEFORE any WASM/JS download.
(function () {
  try {
    var sp = new URLSearchParams(window.location.search);
    var h = window.location.hash || '';
    if (sp.get('android_oauth') === '1' && (sp.has('code') || h.indexOf('access_token=') !== -1 || /error=/i.test(window.location.href))) {
      var qs = new URLSearchParams(sp);
      qs.delete('android_oauth');
      var nextQuery = qs.toString() ? ('?' + qs.toString()) : '';
      var deepLink = 'penflow://auth/callback' + nextQuery + h;
      window.__PENFLOW_ANDROID_HANDOFF__ = deepLink;
      window.location.replace(deepLink);
    }
  } catch (_) {}
})();
