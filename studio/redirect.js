(function () {
  var q = window.location.search || '?preview=1';
  window.location.replace('../app/' + q + window.location.hash);
})();
