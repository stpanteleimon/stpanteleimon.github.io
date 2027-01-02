/* Сайт Свято-Пантелеимонова монастыря — «Список для архондарика» в PDF на телефоне (Папа 09.12, 08:14).
   Каждый лист (section.al-pg, тот же вид, что и для печати) снимается картинкой (html2canvas), PDF собирается здесь же:
   страница A4, поля 10 мм, на ней картинка листа. Файл сохраняется (в приложении службы — в «Загрузки» и сразу открывается);
   в браузере телефона, если он умеет, рядом — кнопка «Отправить PDF».
   Версия 3 (Папа 14.12): r.fname, r.title — лист для одного архондарика (Царский и др.).
   Версия 4 (02.01.2027): снимается только лист, без остальной страницы.
   Версия 2 (Папа 09.12, 11:10: «PDF уже будет готовым при нажатии»): sptArchPre готовит PDF заранее, пока на телефоне смотрят день;
   при нажатии, если список тот же, файл отдаётся сразу; если PDF ещё готовится — ждём его, а не начинаем заново. */
(function () {
  'use strict';
  function pdfOfJpegs(imgs) {
    var enc = new TextEncoder(), parts = [], offs = [], len = 0;
    function add(x) { var u = typeof x === 'string' ? enc.encode(x) : x; parts.push(u); len += u.length; }
    function obj(n, body, st) { offs[n] = len; add(n + ' 0 obj\n' + body); if (st) { add('stream\n'); add(st); add('\nendstream'); } add('\nendobj\n'); }
    var W = 595.28, H = 841.89, M = 28.35, n = 3 + imgs.length * 3;
    add('%PDF-1.4\n'); add(new Uint8Array([37, 226, 227, 207, 211, 10]));
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [' + imgs.map(function (m, i) { return (3 + i * 3) + ' 0 R'; }).join(' ') + '] /Count ' + imgs.length + ' >>');
    imgs.forEach(function (m, i) {
      var p = 3 + i * 3, cw = W - 2 * M, ch = Math.min(H - 2 * M, cw * m.h / m.w);
      var cs = enc.encode('q ' + cw.toFixed(2) + ' 0 0 ' + ch.toFixed(2) + ' ' + M + ' ' + (H - M - ch).toFixed(2) + ' cm /I Do Q');
      obj(p, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /XObject << /I ' + (p + 2) + ' 0 R >> >> /Contents ' + (p + 1) + ' 0 R >>');
      obj(p + 1, '<< /Length ' + cs.length + ' >>\n', cs);
      obj(p + 2, '<< /Type /XObject /Subtype /Image /Width ' + m.w + ' /Height ' + m.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + m.b.length + ' >>\n', m.b);
    });
    var x0 = len;
    add('xref\n0 ' + n + '\n0000000000 65535 f \n' + offs.slice(1).map(function (o) { return String(o).padStart(10, '0') + ' 00000 n \n'; }).join('') +
      'trailer\n<< /Size ' + n + ' /Root 1 0 R >>\nstartxref\n' + x0 + '\n%%EOF\n');
    return new Blob(parts, { type: 'application/pdf' });
  }
  async function shots(el) {
    var imgs = [], pages = el.querySelectorAll('.al-pg');
    el.classList.add('al-shot');
    try {
      for (var i = 0; i < pages.length; i++) {
        var pg = pages[i];
        /* Папа 02.01.2027: «виснет, не могу пролистнуть» — снимок копировал всю страницу службы (тысячи строк). Теперь — только сам лист. */
        var c = await window.html2canvas(pg, { scale: 2, backgroundColor: '#fff', logging: false,
          ignoreElements: function (e) { return !(pg.contains(e) || e.contains(pg) || (e.closest && e.closest('head')) || /^(STYLE|LINK)$/.test(e.tagName)); } });
        var b = await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.8); });
        imgs.push({ b: new Uint8Array(await b.arrayBuffer()), w: c.width, h: c.height });
      }
    } finally { el.classList.remove('al-shot'); }
    return { blob: pdfOfJpegs(imgs), pages: imgs.length };
  }
  var pre = null;   /* { h: HTML листов, p: обещание PDF } — один, последний */
  function get(el) {
    var h = el._h || el.innerHTML;
    if (pre && pre.h === h) return pre.p;
    var me = { h: h }; me.p = shots(el).then(function (o) { me.ok = 1; return o; }, function (e) { if (pre === me) pre = null; throw e; });
    pre = me; return me.p;
  }
  window.sptArchPreState = function () { return pre ? (pre.ok ? 'ready' : 'busy') : 'none'; };
  window.sptArchPdfBlob = pdfOfJpegs;
  window.sptArchPre = function (r, el) { return get(el); };
  window.sptArchPdf = async function (r, el, msg, plural) {
    var o = await get(el), blob = o.blob, imgs = { length: o.pages };
    var d = r.ymd.split('-'), name = r.fname || ('Arhondarik ' + d[2] + '.' + d[1] + '.' + d[0] + '.pdf');   /* версия 3: лист для одного архондарика — своё имя файла (Папа 14.12) */
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 120000);
    msg.className = 'adm-msg';
    msg.textContent = 'PDF скачан: ' + name + ' (' + (r.sum || (r.title ? r.title + ': ' : '') + r.n + ' ' + plural(r.n, 'человек', 'человека', 'человек') + ', завтра — ' + r.tomorrow) + ').';
    var f = typeof File === 'function' ? new File([blob], name, { type: 'application/pdf' }) : null;
    if (!window.SPTSluzhba && f && navigator.canShare && navigator.canShare({ files: [f] })) {
      var sb = document.createElement('button'); sb.type = 'button'; sb.className = 'btn btn-ghost'; sb.textContent = 'Отправить PDF'; sb.style.marginLeft = '10px';
      sb.addEventListener('click', function () { navigator.share({ files: [f], title: name }).catch(function () {}); });
      msg.appendChild(sb);
    }
    return { pages: imgs.length, bytes: blob.size, name: name };
  };
})();
