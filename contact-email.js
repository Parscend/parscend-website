(function () {
  // Assembled at runtime rather than written as a literal mailto: string,
  // so simple source-scraping bots don't pick up a plain-text address.
  var user = 'info';
  var domain = 'parscend' + '.' + 'com';
  var address = user + '@' + domain;

  var links = document.querySelectorAll('.js-mailto');
  links.forEach(function (el) {
    el.setAttribute('href', 'mailto:' + address);
    if (el.classList.contains('js-mailto-text')) {
      el.textContent = address;
    }
  });
})();
