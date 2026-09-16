(function () {
  var KEY = 'parscend_cookie_consent';
  if (localStorage.getItem(KEY)) return;

  var banner = document.createElement('div');
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Cookie notice');
  banner.setAttribute('aria-live', 'polite');
  banner.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:999;background:#12294d;color:#fff;padding:18px 24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px;font-family:Sora,sans-serif;font-size:13px;border-top:1px solid rgba(111,191,150,.25);';

  var text = document.createElement('span');
  text.style.cssText = 'color:rgba(255,255,255,.75);max-width:520px;line-height:1.5;';
  text.innerHTML = 'We use a minimal set of cookies to run this site and understand traffic. <a href="privacy-policy.html" style="color:#6fbf96;">Learn more</a>.';

  var btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;';

  function makeBtn(label, primary) {
    var b = document.createElement('button');
    b.textContent = label;
    b.style.cssText = 'padding:9px 18px;border-radius:6px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid ' + (primary ? '#6fbf96' : 'rgba(255,255,255,.3)') + ';background:' + (primary ? '#6fbf96' : 'transparent') + ';color:' + (primary ? '#1a3a6b' : '#fff') + ';';
    return b;
  }

  var accept = makeBtn('Accept', true);
  var decline = makeBtn('Decline', false);

  function dismiss(choice) {
    localStorage.setItem(KEY, choice);
    banner.remove();
  }
  accept.addEventListener('click', function () { dismiss('accepted'); });
  decline.addEventListener('click', function () { dismiss('declined'); });

  btnRow.appendChild(decline);
  btnRow.appendChild(accept);
  banner.appendChild(text);
  banner.appendChild(btnRow);

  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(banner);
  });
  if (document.readyState !== 'loading') {
    document.body.appendChild(banner);
  }
})();