/* قفل المجموعات — يوضع في كل لعبة/كنز قبل </body> بهذا السطر:  <script src="lock.js"></script>
   يفتح الملف فقط إذا كان الكود في الرابط (?k=) كود المعلمة، أو كود مجموعة ملفاتها تضم هذا الملف. */
(function () {
  var st = document.createElement('style');
  st.id = 'lk-hide';
  st.textContent = 'body>*:not(#lk-box){visibility:hidden!important}';
  document.head.appendChild(st);

  function show(msg) {
    var d = document.createElement('div');
    d.id = 'lk-box';
    d.setAttribute('translate', 'no');
    d.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#076fec;font-family:"Baloo Bhaijaan 2",Tahoma,sans-serif;direction:rtl';
    d.innerHTML = '<div style="background:#fff6e2;border:3px solid #ffd600;border-radius:22px;padding:28px 34px;max-width:86vw;text-align:center;color:#053fad;font-size:22px;line-height:1.7">' + msg + '</div>';
    document.body.appendChild(d);
  }

  var k = new URLSearchParams(location.search).get('k') || '';
  var file = decodeURIComponent(location.pathname.split('/').pop() || '');
  var root = location.pathname.replace(/[^\/]*$/, '');

  fetch(root + 'groups_codes.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (c) {
      var ok = k && (k === c.teacher || (c.groups || []).some(function (g) {
        return g.code === k && (g.files || []).indexOf(file) > -1;
      }));
      if (ok) { var h = document.getElementById('lk-hide'); if (h) h.remove(); }
      else show('هذه المادة غير متاحة بهذا الرابط 🔒<br>اطلب من معلمتك الرابط الصحيح');
    })
    .catch(function () { show('تعذّر التحقق، حاول مرة أخرى'); });
})();
