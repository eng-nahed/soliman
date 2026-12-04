/* قفل المجموعات — يوضع في كل لعبة/كنز/ورقة عمل قبل </body> بهذا السطر:  <script src="lock.js"></script>
   يفتح الملف فقط إذا كان الكود في الرابط (?k=) كود المعلمة، أو كود مجموعة ملفاتها تضم هذا الملف.
   وإذا لم يصح الكود تظهر شاشة لطيفة فيها رسالة للطالب. */
(function () {
  var st = document.createElement('style');
  st.id = 'lk-hide';
  st.textContent = 'body>*:not(#lk-box){visibility:hidden!important}';
  document.head.appendChild(st);

  var LOCK_SVG = '<svg viewBox="-14 -8 148 128" width="165" height="143" aria-hidden="true"><path d="M60 106C22 77 8 54 8 37 8 21 20 10 35 10c10 0 20 6 25 15 5-9 15-15 25-15 15 0 27 11 27 27 0 17-14 40-52 69z" fill="#ff2d46" stroke="#ffd600" stroke-width="4" stroke-linejoin="round"/><path d="M28 34c0-8 6-13 13-13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75"/><path d="M118 6l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffd600"/><path d="M-4 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#05abff"/></svg>';

  function show(title, text) {
    var d = document.createElement('div');
    d.id = 'lk-box';
    d.setAttribute('translate', 'no');
    d.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#076fec;font-family:"Baloo Bhaijaan 2",Tahoma,sans-serif;direction:rtl;padding:14px';
    d.innerHTML = '<style>@keyframes lkf{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}#lk-ic{animation:lkf 1.6s ease-in-out infinite}</style>' +
      '<div style="background:#fff6e2;border:3px solid #ffd600;border-radius:26px;padding:26px 32px;max-width:520px;width:100%;text-align:center;color:#053fad">' +
      '<div id="lk-ic">' + LOCK_SVG + '</div>' +
      '<div style="font-size:28px;font-weight:800;margin:6px 0 8px">' + title + '</div>' +
      '<div style="font-size:19px;line-height:1.8">' + text + '</div>' +
      '<div style="margin-top:16px;font-size:15px;font-weight:700">المعلمة ناهد سليمان · نتعلم . نبدع . نتفوق</div></div>';
    document.body.appendChild(d);
  }
  var ENDED_T = 'هذا الرابط انتهت مدته';
  var ENDED_X = 'لمزيد من المعلومات تواصل مع المعلمة ناهد.';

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
      else if (!k) show('هذه المادة تحتاج رابطك الخاص', 'اطلب رابطك من المعلمة ناهد.');
      else show(ENDED_T, ENDED_X);
    })
    .catch(function () { show('تعذّر الفتح', 'تأكد من الإنترنت وأعد المحاولة بعد قليل.'); });
})();
