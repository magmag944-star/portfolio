/* Language switch, category disclosure, Drive players. */

(function () {
  var STORE = 'mae-portfolio-lang';
  var html = document.documentElement;
  var pages = Array.prototype.slice.call(document.querySelectorAll('[data-lang-page]'));
  var openIndex = -1;

  function stored() {
    try { return localStorage.getItem(STORE); } catch (e) { return null; }
  }

  function panels(lang) {
    var page = document.querySelector('[data-lang-page="' + lang + '"]');
    return page ? Array.prototype.slice.call(page.querySelectorAll('.pf-item')) : [];
  }

  function setOpen(item, on) {
    var row = item.querySelector('.pf-row');
    var panel = item.querySelector('.pf-panel');
    row.setAttribute('aria-expanded', on ? 'true' : 'false');
    row.classList.toggle('is-open', on);
    panel.hidden = !on;
  }

  function applyLang(lang) {
    if (lang !== 'ar' && lang !== 'en') lang = 'ar';
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    pages.forEach(function (page) {
      page.hidden = page.getAttribute('data-lang-page') !== lang;
    });
    panels(lang).forEach(function (item, i) { setOpen(item, i === openIndex); });
    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('[data-set-lang]') : null;
    if (button) { applyLang(button.getAttribute('data-set-lang')); }
  });

  /* One open section per page; opening a second closes the first. */
  document.querySelectorAll('.pf-item').forEach(function (item) {
    item.querySelector('.pf-row').addEventListener('click', function () {
      var lang = item.closest('[data-lang-page]').getAttribute('data-lang-page');
      var list = panels(lang);
      var index = list.indexOf(item);
      var wasOpen = item.querySelector('.pf-row').getAttribute('aria-expanded') === 'true';
      openIndex = wasOpen ? -1 : index;
      list.forEach(function (other, i) { setOpen(other, i === openIndex); });
      if (!wasOpen) {
        item.querySelector('.pf-works').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  /* A poster loads the Drive player in place; the button under it stays as the fallback link. */
  document.querySelectorAll('.pf-poster[data-drive]').forEach(function (poster) {
    poster.addEventListener('click', function () {
      var frame = document.createElement('iframe');
      frame.src = 'https://drive.google.com/file/d/' + poster.getAttribute('data-drive') + '/preview';
      frame.title = poster.getAttribute('data-title') || '';
      frame.setAttribute('allow', 'autoplay; encrypted-media; fullscreen');
      frame.setAttribute('allowfullscreen', '');
      var box = document.createElement('div');
      box.className = 'pf-embed';
      box.appendChild(frame);
      poster.replaceWith(box);
    });
  });

  applyLang(stored() || 'ar');
})();
