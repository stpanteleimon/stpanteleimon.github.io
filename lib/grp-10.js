/* Папа 09.12, 16:47 — экран паломнической службы:
   1) «Поиск и заявка» → «Новый паломник»: сразу несколько человек одной заявкой (спутники — дети, товарищ) и спутники
      в уже внесённую заявку (кнопка «＋ Спутник в эту заявку» после внесения; найденного в реестре — кнопкой «＋ в заявку …»);
   2) вкладка «Паломники на весь год» (просьба брата): все паломники года по заявкам, по месяцам, с поиском и таблицей для Excel.
   В странице для Google (меньше 1 МБ) этого кода нет: он лежит в /lib/ сайта и грузится, когда понадобился (проверка SRI).
   3) Папа 10.12, 13:27–13:37: «Паломники на день» — сменить архондарик одобренному паломнику (одному или всей заявке), отметить гида,
      который сам не едет (и вернуть); всё, что можно, — заранее, в фоне: соседние дни «Диамонитирионов» и «Паломников на день»,
      «Паломники на весь год» — нажал, и сразу открылось (и без связи — из запаса на устройстве), свежее догоняет без колесика.
   4) Папа 17.12, 09:37: в форме — те же вопросы, что в анкете паломника на сайте (и у каждого спутника), и сразу: архондарик,
      срок (благословение игумена), письмо в консульство (посольство) для визы, лодка-такси, «сам не едет — заполняет за других».
   A — нужное из основного кода страницы. Возвращает { open(), submit(), year(), arr(), warm() }. */
window.SPTGrp = function (A) {
  'use strict';
  const { $, $$, esc, gas, NET_ERR, CC, fillSelects, athensYMD, normDoc, regionName, admExpired, admSetQuota, admQuotaBump,
    admMcStale, admLoadList, admLoadArr, admOpenPilgrim, admRqDraft, fmtDay, admBusyHTML } = A;
  const tok = () => A.tok();
  const NARROW = '.yr-head{display:none}.yr-r{display:block;position:relative;padding:8px 4px 8px 3.7em}' +
    '.yr-r .d{position:absolute;left:4px;top:8px}.yr-r .n{display:block}.yr-r.is-c .n{padding-left:.6em}' +
    '.yr-r .c,.yr-r .rn,.yr-r .id,.yr-r .t{display:inline;font-size:.8125rem;color:var(--muted);margin-right:10px}';
  const CSS = '.adm-arr-gd{margin:10px 0;padding:8px 12px;border-radius:8px;background:color-mix(in srgb,var(--dome) 7%,transparent)}' +   /* строка гидов под списком на день */
    '.grp-box{display:grid;gap:12px}' +
    '.grp-c{border:1px solid var(--line);border-radius:10px;padding:12px 14px 14px;margin:0;min-width:0;background:var(--wall)}' +
    '.grp-c legend{font-family:var(--f-ui);font-weight:600;padding:0 6px}' +
    '.grp-c legend .link-btn{margin-left:10px;font-weight:400}' +
    '.grp-c .grid{gap:12px 16px}' +
    '.grp-add{justify-self:start}' +
    '.grp-join{border:2px solid var(--gold-ink);border-radius:10px;padding:10px 14px;background:var(--wall);font-family:var(--f-ui);display:grid;gap:6px}' +
    '.grp-join p{margin:0}' +
    '.grp-join .link-btn{justify-self:start}' +
    '.adm-new-form.is-join .grp-nj{display:none}' +
    '.adm-add-log li .link-btn{margin-left:8px}' +
    '.adm-found li button.grp-jb{all:unset;box-sizing:border-box;display:inline-block;cursor:pointer;margin:0 6px 8px;padding:4px 8px;border-radius:6px;' +
      'font-family:var(--f-ui);font-size:.875rem;color:var(--dome);text-decoration:underline}' +
    '.adm-found li button.grp-jb:hover,.adm-found li button.grp-jb:focus-visible{background:var(--dome-soft)}' +
    /* «Паломники на весь год» */
    '.yr-bar{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;font-family:var(--f-ui)}' +
    '.yr-y{display:flex;align-items:center;gap:4px}' +
    '.yr-y b{font-size:1.375rem;min-width:3.2em;text-align:center}' +
    '.yr-y .btn{min-width:44px;padding-left:10px;padding-right:10px}' +
    '.yr-q{flex:1 1 16rem;min-width:0}' +
    '.yr-q input{width:100%;box-sizing:border-box}' +
    '.yr-sum{font-family:var(--f-ui);margin:12px 0 6px}' +
    '.yr-sum b{font-weight:700}' +
    '.yr-ms{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}' +
    '.yr-ms button{font-family:var(--f-ui);font-size:.875rem;border:1px solid var(--line);background:var(--paper,#fff);color:inherit;border-radius:999px;padding:5px 11px;cursor:pointer}' +
    '.yr-ms button[aria-pressed="true"]{background:var(--dome);border-color:var(--dome);color:#fff}' +
    '.yr-ms button small{opacity:.75;margin-left:4px}' +
    '.yr-mo{margin:0 0 18px}' +
    '.yr-mo h3{font-family:var(--f-ui);font-size:1.0625rem;margin:0 0 4px;padding:6px 0;border-bottom:2px solid var(--gold-ink)}' +
    '.yr-mo h3 small{font-weight:400;color:var(--muted);margin-left:8px}' +
    '.yr-rows{list-style:none;margin:0;padding:0}' +
    '#adm-year{container:yr / inline-size}' +
    '.yr-r{display:grid;grid-template-columns:4rem minmax(0,1fr) 7.5rem 6.2rem 6.2rem 10.5rem;gap:2px 12px;align-items:baseline;padding:7px 4px;border-bottom:1px solid var(--line);' +
      'font-family:var(--f-ui);font-size:.9375rem;cursor:pointer}' +
    '.yr-r:hover,.yr-r:focus-visible{background:var(--dome-soft);outline:none}' +
    '.yr-r .n b{font-weight:600}' +
    '.yr-r .n small{display:block;color:var(--muted);font-size:.8125rem}' +
    '.yr-r.is-c .n{padding-left:1.1em}' +
    '.yr-r.is-c .n b{font-weight:500}' +
    '.yr-r .m{color:var(--muted);font-size:.8125rem}' +
    '.yr-r.is-fut .d{color:var(--gold-ink);font-weight:600}' +
    '.adm-add-log li.is-busy::before{content:"";display:inline-block;width:.85em;height:.85em;margin-right:7px;vertical-align:-1px;border:2px solid currentColor;' +
      'border-right-color:transparent;border-radius:50%;animation:grp-spin .8s linear infinite}' +
    '@keyframes grp-spin{to{transform:rotate(360deg)}}' +
    '.yr-r .tag{display:inline-block;font-size:.75rem;border-radius:5px;padding:1px 6px;margin-right:4px;background:var(--wall);border:1px solid var(--line)}' +
    '.yr-r .tag.w{border-color:var(--gold-ink);color:var(--gold-ink)}' +
    '.yr-r .tag.x{border-color:var(--danger);color:var(--danger)}' +
    '.yr-r .tag{white-space:nowrap}' +
    '.yr-head{display:grid;grid-template-columns:4rem minmax(0,1fr) 7.5rem 6.2rem 6.2rem 10.5rem;gap:2px 12px;padding:4px 4px;font-family:var(--f-ui);font-size:.8125rem;color:var(--muted)}' +
    '.yr-more{margin:10px 0}' +
    '.yr-none{font-family:var(--f-ui);color:var(--muted)}' +
    /* узко (телефон, или справа открыта анкета) — строка в два ряда */
    '@container yr (max-width:780px){' + NARROW + '}@media (max-width:719px){' + NARROW + '}';
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  const P3 = {};
  Object.keys(CC).forEach(k => { if (CC[k][0] && !P3[CC[k][0]]) P3[CC[k][0]] = k; });
  const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return n + ' ' + (m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c); };
  const ddmm = ymd => ymd ? fmtDay(ymd, { day: '2-digit', month: '2-digit' }) : '';

  /* ================= 1) форма «Новый паломник»: спутники и «в ту же заявку» ================= */
  const form = $('#adm-add-form');
  const gkUp = s => String(s || '').toUpperCase().replace(/[ΆΈΉΊΌΎΏΪΫ]/g, c => c.normalize('NFD')[0]).replace(/[\u0300-\u036f]/g, '');   // Папа 24.12: греческие заглавные — без ударений
  const ids = ['surLat', 'nameLat', 'docCountry', 'docNum', 'surname', 'name', 'birth', 'country', 'city', 'profession', 'faith', 'church', 'rank', 'clergy', 'dstat',
    'mobile', 'email', 'arrive', 'boat', 'diam', 'diamFrom', 'house', 'bless', 'blessTo', 'consCity', 'consTo', 'comment'];
  const RQ_K = ['arrive', 'boat', 'diam', 'diamFrom', 'house', 'bless', 'blessTo', 'consCity', 'consTo', 'comment'];   /* поля заявки (в режиме «спутник в заявку» — из заявки) */
  const keep = ['arrive', 'diam', 'diamFrom', 'docCountry', 'country', 'house', 'consCity'];   /* для следующего: дата, диамонитирион, страны, архондарик */
  const SEL0 = { faith: 'orth', rank: 'lay', dstat: '', bless: '' };   /* списки, которые для следующего — как в начале */
  /* Папа 17.12: у спутника — те же вопросы, что в анкете на сайте (как там: всё, кроме входа, и e-mail по желанию) */
  const CF = ['surLat', 'nameLat', 'birth', 'country', 'city', 'profession', 'faith', 'church', 'rank', 'clergy', 'docCountry', 'docNum', 'dstat', 'mobile', 'email', 'surname', 'name'];
  const intro = $('p', form);
  if (intro) intro.classList.add('grp-nj');   /* в режиме «спутник в заявку» пояснение не нужно */
  if (intro) intro.innerHTML = intro.innerHTML.replace('Каждого человека — отдельно.', 'Едут вместе (дети, товарищ) — «＋ Добавить спутника»: одна заявка.');
  /* поля, которые в режиме «спутник в заявку» не нужны: дата, диамонитирион, комментарий — берутся из заявки */
  RQ_K.forEach(k => { const el = $('#a-' + k); const f = el && el.closest('.field'); if (f) f.classList.add('grp-nj'); });
  $('.adm-new-h', form).insertAdjacentHTML('afterend', '<div class="grp-join" id="grp-join" hidden><p id="grp-join-t"></p>' +
    '<button type="button" class="link-btn" id="grp-join-off">Нет, внести отдельной заявкой</button></div>');
  ($('.adm-add-p', form) || $('.grid', form)).insertAdjacentHTML('afterend', '<div class="grp-box grp-nj" id="grp-box"><div class="grp-list" id="grp-list"></div>' +
    '<button type="button" class="btn btn-ghost grp-add" id="grp-add">＋ Добавить спутника (едет вместе: дети, товарищ)</button></div>');
  const subBtn = $('button[type="submit"]', form);
  const list = $('#grp-list');
  let cSeq = 0, J = null, lastJ = null;   /* J — режим «спутник в заявку»: { id, who, arrive, diamFrom, n } */

  const fieldHTML = (id, label, inner, star, hide) => `<div class="field"${hide ? ' hidden' : ''}><label for="${id}">${label}${star ? ' <span class="star">*</span>' : ''}</label>${inner}<p class="err" id="${id}-err"></p></div>`;
  function compAdd(v) {
    const n = ++cSeq, p = 'a-c' + n + '_';
    const fs = document.createElement('fieldset');
    fs.className = 'grp-c'; fs.dataset.c = String(n);
    const sel = (k, o) => `<select id="${p}${k}">` + o.map(x => `<option value="${x[0]}">${x[1]}</option>`).join('') + '</select>';
    fs.innerHTML = '<legend><span class="grp-num"></span><button type="button" class="link-btn" data-grp-del>убрать</button></legend><div class="grid">' +
      fieldHTML(p + 'surLat', 'ФАМИЛИЯ латиницей или по-гречески', `<input id="${p}surLat" class="up" data-kind="latin" autocomplete="off" spellcheck="false">`, 1) +
      fieldHTML(p + 'nameLat', 'ИМЯ латиницей или по-гречески', `<input id="${p}nameLat" class="up" data-kind="latin" autocomplete="off" spellcheck="false">`, 1) +
      /* Папа 11.12, 08:16: фамилия и имя — латиницей или по-гречески (24.12) (поля на родном языке скрыты) */
      fieldHTML(p + 'surname', 'Фамилия на родном языке', `<input id="${p}surname" autocomplete="off">`, 0, 1) +
      fieldHTML(p + 'name', 'Имя на родном языке', `<input id="${p}name" autocomplete="off">`, 0, 1) +
      fieldHTML(p + 'birth', 'Дата рождения', `<input id="${p}birth" type="date">`) +
      fieldHTML(p + 'country', 'Страна проживания', `<select id="${p}country" data-kind="country"></select>`) +
      fieldHTML(p + 'city', 'Город проживания', `<input id="${p}city" autocomplete="off" maxlength="80">`) +
      fieldHTML(p + 'profession', 'Место работы, должность', `<input id="${p}profession" autocomplete="off" maxlength="160">`) +
      fieldHTML(p + 'faith', 'Вероисповедание', sel('faith', [['orth', 'Православный'], ['other', 'Неправославный']])) +
      fieldHTML(p + 'church', 'Церковь', `<input id="${p}church" list="adm-church-list" autocomplete="off" spellcheck="false">`) +
      fieldHTML(p + 'rank', 'Церковный статус', sel('rank', [['lay', 'Мирянин'], ['deacon', 'Диакон'], ['priest', 'Священник'], ['monk', 'Монашествующий'], ['bishop', 'Архиерей'], ['novice', 'Послушник']])) +
      fieldHTML(p + 'clergy', 'Сан и монашеское имя', `<input id="${p}clergy" autocomplete="off" maxlength="120" placeholder="Например: иеромонах Пантелеимон">`, 0, 1) +
      fieldHTML(p + 'docCountry', 'Страна, выдавшая паспорт', `<select id="${p}docCountry" data-kind="country3"></select>`, 1) +
      fieldHTML(p + 'docNum', '№ паспорта', `<input id="${p}docNum" class="up" data-kind="docnum" autocomplete="off" spellcheck="false">`, 1) +
      fieldHTML(p + 'dstat', 'Особый статус (скидка на диамонитирион)', sel('dstat', [['', 'Нет'], ['mp', 'Депутат'], ['dipl', 'Дипломат']])) +
      fieldHTML(p + 'mobile', 'Мобильный телефон', `<input id="${p}mobile" type="tel">`) +
      fieldHTML(p + 'email', 'E-mail (по желанию — ему придёт своё письмо)', `<input id="${p}email" type="email">`) +
      '</div>';
    list.appendChild(fs);
    fillSelects(fs);
    const cc = $('#' + p + 'docCountry');
    cc.value = (v && v.docCountry) || $('#a-docCountry').value || '';
    const chEl = $('#' + p + 'church');   /* Церковь спутника — как у того, кто подаёт заявку (можно поправить) */
    if (chEl) chEl.value = (v && v.church) || ($('#a-church') || {}).value || '';
    ['country', 'city'].forEach(k => { const el = $('#' + p + k); if (el) el.value = (v && v[k]) || ($('#a-' + k) || {}).value || ''; });   /* Папа 17.12: как у подающего */
    $('#' + p + 'rank').value = (v && v.rank) || 'lay'; $('#' + p + 'dstat').value = (v && v.dstat) || '';
    compClergy(fs);
    if (v) CF.forEach(k => { const el = $('#' + p + k); if (el && v[k] != null && v[k] !== '') el.value = v[k]; if (k === 'surLat' || k === 'nameLat') { if (v[k]) el.dataset.touched = '1'; } });
    compClergy(fs);
    compRenum();
    return fs;
  }
  function compClergy(fs) {   /* сан — только у клирика и монашествующего */
    const p = 'a-c' + fs.dataset.c + '_', r = $('#' + p + 'rank'), f = $('#' + p + 'clergy'); if (r && f) f.closest('.field').hidden = ['deacon', 'priest', 'monk', 'bishop'].indexOf(r.value) < 0;
  }
  function compRenum() {
    const cs = $$('.grp-c', list);
    cs.forEach((fs, i) => { $('.grp-num', fs).textContent = 'Спутник ' + (i + 1); });
    subLabel();
  }
  function subLabel() {
    const k = $$('.grp-c', list).length;
    subBtn.textContent = J ? 'Внести спутником в заявку ' + J.id : k ? 'Внести всех: ' + plural(k + 1, 'человек', 'человека', 'человек') + ' — одна заявка' : 'Внести паломника';
  }
  $('#grp-add').addEventListener('click', () => {
    const fs = compAdd();
    $('input', fs).focus({ preventScroll: true });
    fs.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  list.addEventListener('change', e => { if (/_rank$/.test(e.target.id || '')) compClergy(e.target.closest('.grp-c')); });
  list.addEventListener('click', e => {
    const b = e.target.closest('[data-grp-del]');
    if (!b) return;
    const fs = b.closest('.grp-c');
    const filled = CF.some(k => ['docCountry', 'country', 'city', 'faith', 'church', 'rank', 'dstat'].indexOf(k) < 0 && ($('#a-c' + fs.dataset.c + '_' + k) || {}).value);
    if (filled && !confirm('Убрать этого спутника из формы?')) return;
    fs.remove(); compRenum();
  });
  const compVals = fs => {
    const p = 'a-c' + fs.dataset.c + '_', d = {};
    CF.forEach(k => { d[k] = ($('#' + p + k) || {}).value || ''; d[k] = String(d[k]).trim(); });
    d.surLat = gkUp(d.surLat); d.nameLat = gkUp(d.nameLat); d.docNum = normDoc(d.docNum);
    if (d.docCountry) d.docCountryLabel = regionName(d.docCountry, 'ru');
    if (d.country) d.countryLabel = regionName(d.country, 'ru');
    d.email = d.email.toLowerCase();
    return d;
  };
  const personErrs = d => {
    const errs = {};
    ['surLat', 'nameLat', 'docCountry', 'docNum'].forEach(k => { if (!d[k]) errs[k] = 'Заполните'; });
    ['surLat', 'nameLat'].forEach(k => { if (d[k] && !/^[A-ZΑ-Ω][A-ZΑ-Ω' .\-]*$/.test(d[k].normalize('NFD').replace(/[\u0300-\u036f]/g, ''))) errs[k] = 'Латиницей или по-гречески'; });
    if (d.docNum && !/^[A-Z0-9Α-Ω]{4,20}$/.test(d.docNum)) errs.docNum = 'Только буквы (латинские или греческие) и цифры';
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) errs.email = 'Проверьте e-mail';
    return errs;
  };
  const showErr = (errs, pre) => Object.keys(errs || {}).forEach(k => {
    const el = $('#' + (pre || 'a-') + k + '-err');
    if (el) { el.textContent = errs[k]; const f = el.closest('.field'); if (f) f.classList.add('invalid'); }
  });
  const fillForm = d => {
    ids.forEach(k => { const el = $('#a-' + k); if (el && d[k] != null) el.value = d[k]; });
    if (d.cons) { $('#a-consCity').value = d.cons.city || 'mow'; $('#a-consTo').value = d.cons.depart || ''; $('#a-consTo').dataset.touched = '1'; }
    $('#a-guide').checked = !!d.guide; $('#a-cons').checked = !!d.cons;
    if (/^d\d+$/.test(String(d.bless || '')) && d.arrive) { $('#a-bless').value = 'd'; $('#a-blessTo').value = A.addDays(d.arrive, Number(String(d.bless).slice(1))); }
    $('#a-diamFrom-wrap').hidden = $('#a-diam').value !== 'yes';
    A.admAddSync();
  };
  /* поправили поле — его ошибка уходит */
  form.addEventListener('input', e => { const f = e.target.closest && e.target.closest('.field.invalid'); if (f) { f.classList.remove('invalid'); const er = $('.err', f); if (er) er.textContent = ''; } });
  form.addEventListener('change', e => { const f = e.target.closest && e.target.closest('.field.invalid'); if (f) { f.classList.remove('invalid'); const er = $('.err', f); if (er) er.textContent = ''; } });
  const clearErrs = () => {
    $$('.err', form).forEach(el => { el.textContent = ''; });
    $$('.field', form).forEach(el => el.classList.remove('invalid'));
  };

  /* режим «спутник в заявку» */
  function joinOn(o) {
    J = lastJ = o;
    window.SPTGrpJoin = true;   /* один найденный — анкета сама не открывается (форма остаётся на экране) */
    form.classList.add('is-join');
    $('#grp-join').hidden = false;
    joinText();
    list.innerHTML = ''; compRenum();
    clearErrs();
    form.hidden = false;
  }
  function joinText() {
    if (!J) return;
    $('#grp-join-t').innerHTML = `Вносите <b>спутника в заявку ${esc(J.id)}</b> — ${esc(J.who || '')}` +
      (J.n ? ` (сейчас в заявке ${esc(plural(J.n, 'человек', 'человека', 'человек'))})` : '') +
      (J.arrive ? `, прибытие ${esc(ddmm(J.arrive))}` : '') + (J.diamFrom ? `, диамонитирион на ${esc(ddmm(J.diamFrom))}` : J.arrive ? ', без диамонитириона' : '') +
      '. Дата и диамонитирион — как у заявки. Нашли спутника поиском в реестре — нажмите у него «＋ в заявку».';
    subLabel();
    foundMark();
  }
  function joinOff() {
    J = null;
    window.SPTGrpJoin = false;
    form.classList.remove('is-join');
    $('#grp-join').hidden = true;
    subLabel();
    foundMark();
  }
  $('#grp-join-off').addEventListener('click', () => { joinOff(); $('#a-surLat').focus(); });
  $('#adm-add-close').addEventListener('click', joinOff);

  /* найденные в реестре — кнопка «＋ в заявку …», пока включён режим «спутник в заявку» */
  const found = $('#adm-found');
  function foundMark() {
    $$('.grp-jb', found).forEach(b => b.remove());
    if (!J) return;
    $$('li', found).forEach(li => {
      const p = $('[data-pilgrim]', li);
      if (!p) return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'grp-jb'; b.dataset.grpJoin = p.dataset.pilgrim;
      b.textContent = '＋ в заявку ' + J.id;
      li.appendChild(b);
    });
  }
  new MutationObserver(() => { if (J && $$('li', found).some(li => !$('.grp-jb', li))) foundMark(); }).observe(found, { childList: true });
  found.addEventListener('click', async e => {
    const b = e.target.closest('[data-grp-join]');
    if (!b || !J) return;
    const rn = b.dataset.grpJoin, li = b.closest('li'), who = (($('b', li) || {}).textContent || rn).trim();
    const row = logLi(`<b>${esc(who)}</b> <span>→ в заявку ${esc(J.id)} — вношу…</span>`);
    b.disabled = true;
    let r = null;
    try { r = await gas('apiAdminJoin', [tok(), J.id, rn]); } catch (err) { r = { ok: false, msg: NET_ERR }; }
    b.disabled = false;
    if (r && r.auth) { admExpired(); return; }
    joinDone(r, row, who, null);
  });

  /* показать блок под шапкой страницы (шапка прилипает сверху) */
  const reveal = el => {
    const h = $('.site-head'), hb = h ? Math.max(0, h.getBoundingClientRect().bottom) : 0;
    const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - hb - 12);
    try { window.scrollTo({ top: y, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, y); }
  };
  const logLi = html => {
    const li = document.createElement('li');
    li.className = 'is-busy'; li.innerHTML = html;
    $('#adm-add-log').prepend(li);
    return li;
  };
  function joinDone(r, li, who, d) {
    if (!r || !r.ok) {
      li.className = 'is-bad';
      li.innerHTML = `<b>${esc(who)}</b> <span>— не внесено: ${esc((r && r.msg) || 'не получилось')}</span>` + (d ? ' <button type="button" class="link-btn" data-back>Вернуть в форму</button>' : '');
      const back = $('[data-back]', li);
      if (back) back.addEventListener('click', () => { if (!J || J.id !== d.join) joinOn(lastJ && lastJ.id === d.join ? lastJ : { id: d.join, who: '' }); fillForm(d); showErr(r && r.errors); li.remove(); $('#a-surLat').focus(); });
      return;
    }
    if (r.quota) admSetQuota(r.quota);
    if (r.arrive) admMcStale(r.arrive);
    if (J && J.id === r.id) { J.n = r.n; joinText(); }
    li.className = 'is-ok';
    li.innerHTML = `✓ <b>${esc(who)}</b> <span>— ${esc(r.msg)}</span> <button type="button" class="link-btn" data-open>Анкета</button>`;
    $('[data-open]', li).addEventListener('click', () => admOpenPilgrim(r.regnum));
    if (d && A.boot() && A.boot().index) A.boot().index.push([r.regnum, [d.surname, d.name].filter(Boolean).join(' '), who, d.email || '', d.mobile || '',
      String(d.mobile || '').replace(/\D/g, ''), d.birth, '', '', d.docNum]);
    if (r.diamFrom && $('#adm-list-date').value === r.diamFrom) admLoadList();
    if (r.arrive && $('#adm-arr-date').value === r.arrive) admLoadArr();
  }

  /* «Внести»: форма сразу очищается для следующего, сервер вносит в фоне, по очереди (строки под формой) */
  let addChain = Promise.resolve();
  function submit() {
    const d = {};
    ids.forEach(k => { d[k] = ($('#a-' + k) || {}).value || ''; d[k] = String(d[k]).trim(); });
    d.surLat = gkUp(d.surLat); d.nameLat = gkUp(d.nameLat); d.docNum = normDoc(d.docNum);
    if (d.docCountry) d.docCountryLabel = regionName(d.docCountry, 'ru');
    if (d.country) d.countryLabel = regionName(d.country, 'ru');
    d.email = d.email.toLowerCase();
    /* Папа 17.12: сам не едет; срок (благословение игумена); письмо в консульство */
    d.guide = !!($('#a-guide') || {}).checked;
    const blessD = d.bless === 'd' ? A.admBlessN(d.arrive, d.blessTo) : 0;
    d.bless = d.bless === 'd' ? 'd' + blessD : Number(d.bless) || 0;
    d.cons = ($('#a-cons') || {}).checked ? { city: d.consCity === 'krd' ? 'nov' : (d.consCity || 'mow'), depart: d.consTo } : null;
    const blessWas = d.blessTo, consCityWas = d.consCity; delete d.blessTo; delete d.consCity; delete d.consTo;
    clearErrs();
    const msg = $('#adm-add-msg');
    msg.textContent = ''; msg.classList.remove('bad');
    const errs = personErrs(d);
    const cs = J ? [] : $$('.grp-c', list);
    const more = cs.map(compVals);
    let cBad = false;
    more.forEach((c, i) => { const e = personErrs(c); if (Object.keys(e).length) { cBad = true; showErr(e, 'a-c' + cs[i].dataset.c + '_'); } });
    const today = athensYMD(new Date());
    if (!J) {
      if (d.guide && !more.length) errs.guide = 'Сам не едет — добавьте ниже тех, кто едет («＋ Добавить спутника»)';
      if (/^d/.test(String(d.bless)) && !(blessD >= 2 && blessD <= 366)) errs.blessTo = blessWas ? 'Не раньше чем через 2 дня после прибытия' : 'Укажите дату отъезда';
      if (d.cons && !(d.cons.depart && d.arrive && d.cons.depart > d.arrive)) errs.consTo = 'Дата отъезда — позже даты прибытия';
      if (!d.arrive) errs.arrive = 'Укажите дату';
      else if (d.arrive < today) errs.arrive = 'Дата уже прошла';
      if (d.diam === 'yes' && d.arrive && (!(d.diamFrom || d.arrive) || (d.diamFrom || d.arrive) > d.arrive || (d.diamFrom || d.arrive) < today)) errs.diamFrom = 'Не позже прибытия и не раньше сегодня';
    }
    const docs = {};
    [d].concat(more).forEach((x, i) => {
      if (!x.docNum) return;
      if (docs[x.docNum]) { if (i) showErr({ docNum: 'Этот паспорт уже вписан выше' }, 'a-c' + cs[i - 1].dataset.c + '_'); else errs.docNum = 'Этот паспорт уже вписан ниже'; cBad = true; }
      docs[x.docNum] = 1;
    });
    if (Object.keys(errs).length || cBad) {
      showErr(errs); msg.textContent = 'Проверьте отмеченные поля.'; msg.classList.add('bad');
      const first = $('.field.invalid input, .field.invalid select', form);
      if (first) first.focus();
      return;
    }
    if (d.cons) d.cons.cityUi = consCityWas;
    const who = (d.surLat + ' ' + d.nameLat).trim();
    if (J) {   /* спутник в заявку */
      const jd = Object.assign({}, d, { join: J.id });
      RQ_K.concat(['guide', 'cons']).forEach(k => { delete jd[k]; });
      const li = logLi(`<b>${esc(who)}</b> <span>→ в заявку ${esc(J.id)} — вношу…</span>`);
      formReset(true);
      addChain = addChain.then(async () => {
        let r = null;
        try { r = await gas('apiAdminAddPilgrim', [tok(), jd]); } catch (err) { r = { ok: false, msg: NET_ERR }; }
        if (r && r.auth) { admExpired(); return; }
        joinDone(r, li, who, jd);
      });
      return;
    }
    if (more.length) d.more = more;
    const all = more.length ? who + ' + ' + plural(more.length, 'спутник', 'спутника', 'спутников') : who;
    const li = logLi(`<b>${esc(all)}</b> <span>· прибытие ${esc(ddmm(d.arrive))} — вношу…</span>`);
    formReset(false);
    addChain = addChain.then(async () => {
      let r = null;
      try { r = await gas('apiAdminAddPilgrim', [tok(), d]); } catch (err) { r = { ok: false, msg: NET_ERR }; }
      if (r && r.auth) { admExpired(); return; }
      if (more.length && r && r.ok && !r.grp) {   /* сервер ещё старый — спутники не внесены */
        r = Object.assign({}, r, { msg: r.msg + ' Спутники НЕ внесены: обновите страницу и внесите их кнопкой «＋ Спутник в эту заявку».' });
      }
      if (r && r.dup && !more.length) {   /* уже в реестре — не двойник: открыть его анкету, заявку внести через неё (дата — та же) */
        li.className = 'is-bad';
        li.innerHTML = `<b>${esc(who)}</b> <span>— не внесено: ${esc(r.msg)}</span> <button type="button" class="link-btn" data-open>Открыть анкету</button>` +
          (r.dup.same ? '' : ' <button type="button" class="link-btn" data-back>Вернуть в форму</button>');
        $('[data-open]', li).addEventListener('click', () => {
          admRqDraft[r.dup.regnum] = { arrive: d.arrive, diam: d.diam, diamFrom: d.diam === 'yes' ? d.diamFrom || d.arrive : '', comment: d.comment,
            boat: d.boat, house: d.house, bless: /^d/.test(String(d.bless)) ? 'd' : String(d.bless || ''), blessTo: blessWas || '', cons: d.cons ? 1 : 0, consCity: consCityWas || 'mow', consTo: d.cons ? d.cons.depart : '' };
          admOpenPilgrim(r.dup.regnum);
        });
        const back = $('[data-back]', li);
        if (back) back.addEventListener('click', () => { fillForm(d); showErr({ docNum: 'Этот паспорт уже в реестре' }); li.remove(); $('#a-docNum').focus(); });
        return;
      }
      if (!r || !r.ok) {
        li.className = 'is-bad';
        li.innerHTML = `<b>${esc(all)}</b> <span>— не внесено: ${esc((r && r.msg) || 'не получилось')}</span> <button type="button" class="link-btn" data-back>Вернуть в форму</button>`;
        if (d.cons) d.cons.city = d.cons.cityUi || d.cons.city;
        $('[data-back]', li).addEventListener('click', () => {
          if (J) joinOff();
          fillForm(d); list.innerHTML = '';
          const back = more.map(c => compAdd(c));
          compRenum();
          showErr(r && r.errors);
          Object.keys((r && r.cErrors) || {}).forEach(i => { const fs = back[Number(i)]; if (fs) showErr(r.cErrors[i], 'a-c' + fs.dataset.c + '_'); });
          li.remove(); $('#a-surLat').focus();
        });
        return;
      }
      if (r.quota) admSetQuota(r.quota); else admQuotaBump(d.docCountry, d.arrive, d.diam === 'yes' ? d.diamFrom || d.arrive : '');
      admMcStale(d.arrive);
      li.className = 'is-ok';
      li.innerHTML = `✓ <b>${esc(all)}</b> <span>— ${esc(r.msg.replace(/^Внесено:\s*/, ''))}</span> <button type="button" class="link-btn" data-open>Анкета</button>` +
        ' <button type="button" class="link-btn" data-join>＋ Спутник в эту заявку</button>' +
        (r.cons ? ' <button type="button" class="btn btn-ghost adm-add-pdf" data-pdf><span>PDF — письмо в консульство</span></button><span data-pdf-msg></span>' : '');
      if (r.cons) { const pb = $('[data-pdf]', li), c = String(r.cons).split(':'); pb.addEventListener('click', () => consDl(r.id, c[0], c[1], pb, $('[data-pdf-msg]', li))); }
      $('[data-open]', li).addEventListener('click', () => admOpenPilgrim(r.regnum));
      const n = (r.regnums || [r.regnum]).length;
      $('[data-join]', li).addEventListener('click', () => {
        joinOn({ id: r.id, who: all, arrive: d.arrive, diamFrom: d.diam === 'yes' ? d.diamFrom || d.arrive : '', n: (J && J.id === r.id && J.n) || n });
        reveal($('#grp-join'));
        $('#a-surLat').focus({ preventScroll: true });
      });
      /* поиск сразу находит новых (в следующий раз — не внесут второй раз) */
      const B = A.boot();
      if (B && B.index) {
        const had = r.had || [];
        [d].concat(more).forEach((x, i) => {
          const rn = (r.regnums || [r.regnum])[i];
          if (!rn || had.indexOf(i) >= 0) return;
          B.index.push([rn, [x.surname, x.name].filter(Boolean).join(' '), (x.surLat + ' ' + x.nameLat).trim(), i ? '' : d.email, i ? '' : d.mobile,
            i ? '' : String(d.mobile || '').replace(/\D/g, ''), x.birth, '', '', x.docNum]);
        });
      }
      if ($('#adm-list-date').value === (d.diam === 'yes' ? (d.diamFrom || d.arrive) : '')) admLoadList();
      if ($('#adm-arr-date').value === d.arrive) admLoadArr();
    });
  }
  function formReset(joining) {
    ids.forEach(k => { if (!joining && keep.indexOf(k) >= 0) return; if (joining && ['arrive', 'diam', 'diamFrom', 'docCountry'].indexOf(k) >= 0) return; const el = $('#a-' + k); if (!el) return; if (el.tagName !== 'SELECT') el.value = ''; delete el.dataset.touched; });
    Object.keys(SEL0).forEach(k => { if (joining || keep.indexOf(k) < 0) { const el = $('#a-' + k); if (el) el.value = SEL0[k]; } });
    if (!joining) { $('#a-guide').checked = false; $('#a-cons').checked = false; delete $('#a-consTo').dataset.touched; }
    A.admAddSync();
    list.innerHTML = ''; compRenum();
    $('#a-surLat').focus();
  }
  function open() { subLabel(); if (J) joinText(); }
  /** Папа 17.12: письмо в консульство (PDF) по внесённой заявке — колесико на кнопке, файл скачивается; out — строка для итога */
  async function consDl(id, city, depart, b, out) {
    if (!b || b.disabled) return;
    b.disabled = true; b.classList.add('is-spin', 'is-spin-rel');
    try {
      const r = await gas('apiAdminConsulPdf', [tok(), id, { city: city === 'krd' ? 'nov' : (city || 'mow'), depart: depart || '' }]);
      if (r && r.auth) { admExpired(); return; }
      if (!r || !r.ok) { if (out) out.textContent = ' ' + ((r && r.msg) || 'Не получилось сделать письмо.'); return; }
      const bin = atob(r.b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([u8], { type: 'application/pdf' })), l = document.createElement('a');
      l.href = url; l.download = r.name; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
      if (out) out.textContent = ' Письмо в консульство (' + (r.cityName || 'Москва') + ') скачано: ' + plural(r.count, 'человек', 'человека', 'человек') + ', ' + ddmm(r.arrive) + ' – ' + ddmm(r.depart) + '.' +
        (r.warn && r.warn.length ? ' Проверьте анкеты: ' + r.warn.join('; ') + '.' : '');
    } catch (er) { if (out) out.textContent = ' ' + NET_ERR; }
    finally { if (b.isConnected) { b.disabled = false; b.classList.remove('is-spin', 'is-spin-rel'); } }
  }

  /* ================= 2) вкладка «Паломники на весь год» ================= */
  const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const Y = { year: '', data: null, at: 0, m: '', q: '', busy: false, seq: 0, c: {}, ld: 0 };
  { const k = A.store ? A.store.get('localStorage', 'filox-adm-year', null) : null; if (k && typeof k === 'object') Y.c = k; }
  let yBox = null;
  const country = iso3 => { const c2 = P3[iso3]; let n = ''; try { n = c2 ? regionName(c2, 'ru') : ''; } catch (e) { n = ''; } return n || iso3 || ''; };
  const norm = s => String(s || '').toLowerCase().replace(/ё/g, 'е');
  function yearBuild() {
    yBox = $('#adm-year');
    yBox.innerHTML = '<div class="yr-bar"><div class="yr-y"><button type="button" class="btn btn-ghost" id="yr-prev" aria-label="Предыдущий год">‹</button><b id="yr-y"></b>' +
      '<button type="button" class="btn btn-ghost" id="yr-next" aria-label="Следующий год">›</button></div>' +
      '<div class="field yr-q"><label for="yr-q" class="sr-only">Поиск</label><input id="yr-q" type="search" autocomplete="off" spellcheck="false" placeholder="Фамилия, № реестра, № заявки, страна…"></div>' +
      '<button type="button" class="btn btn-ghost" id="yr-csv">Скачать таблицу (Excel)</button></div>' +
      '<p class="yr-sum" id="yr-sum" aria-live="polite"></p><div class="yr-ms" id="yr-ms" role="group" aria-label="Месяц"></div>' +
      '<div class="yr-head" aria-hidden="true"><span>Дата</span><span>Паломник</span><span>Страна</span><span>Реестр</span><span>Заявка</span><span>Отметки</span></div>' +
      '<div id="yr-list"></div>';
    $('#yr-prev').addEventListener('click', () => yearLoad(String(Number(Y.year) - 1)));
    $('#yr-next').addEventListener('click', () => yearLoad(String(Number(Y.year) + 1)));
    let qt = 0;
    $('#yr-q').addEventListener('input', () => { clearTimeout(qt); qt = setTimeout(() => { Y.q = norm($('#yr-q').value.trim()); yearPaint(); }, 200); });
    $('#yr-ms').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; Y.m = b.dataset.m; yearPaint(); });
    $('#yr-list').addEventListener('click', e => { const r = e.target.closest('[data-rn]'); if (r) admOpenPilgrim(r.dataset.rn, r.dataset.nm || ''); });
    $('#yr-list').addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const r = e.target.closest('[data-rn]'); if (r) { e.preventDefault(); admOpenPilgrim(r.dataset.rn, r.dataset.nm || ''); } });
    $('#yr-csv').addEventListener('click', yearCsv);
  }
  async function yearLoad(year, bg) {
    if (!bg) {
      if (!yBox) yearBuild();
      if (Y.year !== year) { Y.year = year; $('#yr-y').textContent = year; if (Y.m && Y.m.slice(0, 4) !== year) Y.m = ''; }
    }
    const hit = Y.c[year];
    if (!bg && hit && hit.data && Y.data !== hit.data) { Y.data = hit.data; Y.at = hit.at; yearPaint(); }
    const my = ++Y.ld;
    if (!bg && !hit) {
      Y.data = null;
      $('#yr-sum').innerHTML = admBusyHTML('Собираю паломников за ' + year + ' год… подождите');
      $('#yr-ms').innerHTML = ''; $('#yr-list').innerHTML = '';
    }
    let r = null;
    try { r = await ((hit || bg) && A.gasQ ? A.gasQ : gas)('apiAdminYear', [tok(), year]); } catch (err) { r = { ok: false, msg: NET_ERR }; }
    if (r && r.auth) { admExpired(); return; }
    if (!r || !r.ok) {
      if (bg || hit || my !== Y.ld || Y.year !== year) return;
      $('#yr-sum').innerHTML = esc((r && r.msg) || 'Не получилось загрузить.') + ' <button type="button" class="link-btn" id="yr-again">Попробовать ещё раз</button>';
      $('#yr-again').addEventListener('click', () => yearLoad(year));
      return;
    }
    const same = hit && hit.data && JSON.stringify(hit.data.rows) === JSON.stringify(r.rows);
    Y.c[year] = { data: r, at: Date.now() };
    if (A.snapSave) A.snapSave('filox-adm-year', () => { const o = {}; Object.keys(Y.c).sort().slice(-2).forEach(k => { o[k] = Y.c[k]; }); return o; }, 4000);
    if (Y.year !== year || !yBox) return;
    Y.at = Date.now();
    if (same) { Y.data = r; return; }
    Y.data = r;
    yearPaint(!!(bg || hit));   /* обновили в фоне — список меняется одним разом, страница не прыгает */
  }
  function yearRows() {
    const rows = Y.data.rows;
    if (!Y.q) return rows;
    const q = Y.q;
    return rows.filter(x => norm(x[3]).indexOf(q) >= 0 || norm(x[4]).indexOf(q) >= 0 || x[2].indexOf(q) >= 0 || x[1].indexOf(q) >= 0 ||
      norm(country(x[5])).indexOf(q) >= 0 || norm(x[5]).indexOf(q) >= 0);
  }
  function yearPaint(whole) {
    if (!Y.data) return;
    const all = yearRows(), today = Y.data.today;
    const by = {};
    all.forEach(x => { const m = x[0].slice(0, 7); (by[m] = by[m] || []).push(x); });
    const ppl = {}; let dm = 0, wt = 0, ns = 0;
    all.forEach(x => { ppl[x[2]] = 1; if (x[6] && x[7] === 'a') dm++; if (x[7] === 'n') wt++; if (x[9]) ns++; });
    $('#yr-sum').innerHTML = Y.data.rows.length ? `<b>${esc(Y.year)}:</b> ${esc(plural(all.length, 'приезд', 'приезда', 'приездов'))} · <b>${esc(plural(Object.keys(ppl).length, 'паломник', 'паломника', 'паломников'))}</b>` +
      ` · с диамонитирионом ${dm}` + (wt ? ` · ждут ответа ${wt}` : '') + (ns ? ` · не приехали ${ns}` : '') + (Y.q ? ' — по поиску' : '') :
      `За ${esc(Y.year)} год заявок нет.`;
    const ms = [];
    for (let i = 1; i <= 12; i++) { const k = Y.year + '-' + String(i).padStart(2, '0'); if (by[k]) ms.push(k); }
    $('#yr-ms').innerHTML = (ms.length ? `<button type="button" data-m="" aria-pressed="${!Y.m}">Весь год<small>${all.length}</small></button>` : '') +
      ms.map(k => `<button type="button" data-m="${k}" aria-pressed="${Y.m === k}">${MONTHS[Number(k.slice(5)) - 1]}<small>${by[k].length}</small></button>`).join('');
    const show = Y.m ? (by[Y.m] ? [Y.m] : []) : ms;
    const L = $('#yr-list');
    L.innerHTML = show.length ? '' : `<p class="yr-none">${Y.q ? 'Никого не нашлось.' : ''}</p>`;
    const rowHTML = x => {
      const fut = x[0] > today;
      const tags = (x[7] === 'n' ? '<span class="tag w">ждёт ответа</span>' : '') + (x[9] ? '<span class="tag x">не приехал</span>' : '') +
        (x[6] ? '' : '<span class="tag">без диамонитириона</span>');
      const nm = x[3] || x[4] || 'реестр ' + x[2];
      return `<li class="yr-r${x[8] ? '' : ' is-c'}${fut ? ' is-fut' : ''}" tabindex="0" role="button" data-rn="${esc(x[2])}" data-nm="${esc(nm)}">` +
        `<span class="d">${esc(ddmm(x[0]))}</span><span class="n">${x[8] ? '' : '↳ '}<b>${esc(nm)}</b>${x[3] && x[4] ? `<small>${esc(x[4])}</small>` : ''}</span>` +
        `<span class="c">${esc(country(x[5]))}</span><span class="rn m">№ ${esc(x[2])}</span><span class="id m">${esc(x[1])}</span><span class="t x">${tags}</span></li>`;
    };
    const secHTML = k => {
      const rows = by[k], p = {}; let d = 0;
      rows.forEach(x => { p[x[2]] = 1; if (x[6] && x[7] === 'a') d++; });
      return `<section class="yr-mo"><h3>${MONTHS[Number(k.slice(5)) - 1]} ${esc(k.slice(0, 4))}<small>${esc(plural(rows.length, 'приезд', 'приезда', 'приездов'))}, ` +
        `${esc(plural(Object.keys(p).length, 'паломник', 'паломника', 'паломников'))}, с диамонитирионом ${d}</small></h3><ol class="yr-rows">${rows.map(rowHTML).join('')}</ol></section>`;
    };
    /* много строк — порциями: сначала первые месяцы, остальные дописываются снизу (страница не прыгает) */
    const my = ++Y.seq;
    if (whole) { L.innerHTML = show.map(secHTML).join('') || L.innerHTML; return; }
    let i = 0;
    const step = () => {
      if (my !== Y.seq) return;
      let n = 0, html = '';
      while (i < show.length && (n < 700 || !html)) { html += secHTML(show[i]); n += by[show[i]].length; i++; }
      L.insertAdjacentHTML('beforeend', html);
      if (i < show.length) setTimeout(step, 30);
    };
    step();
  }
  function yearCsv() {
    if (!Y.data) return;
    const rows = yearRows().filter(x => !Y.m || x[0].slice(0, 7) === Y.m);
    const q = v => { const s = String(v == null ? '' : v); return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const out = [['Прибытие', 'Заявка', 'Реестр №', 'Паломник', 'Латиницей', 'Страна', 'В заявке', 'Диамонитирион', 'Статус', 'Не приехал']].concat(rows.map(x =>
      [x[0].split('-').reverse().join('.'), x[1], x[2], x[3], x[4], country(x[5]), x[8] ? 'подал заявку' : 'спутник', x[6] ? 'да' : 'нет', x[7] === 'a' ? 'одобрена' : 'ждёт ответа', x[9] ? 'да' : '']));
    const csv = '﻿' + out.map(r => r.map(q).join(';')).join('\r\n');
    const name = 'palomniki-' + (Y.m || Y.year) + '.csv';
    try {
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      $('#yr-sum').insertAdjacentHTML('beforeend', ` <span class="m">· таблица скачана: ${esc(name)}</span>`);
    } catch (e) { $('#yr-sum').insertAdjacentHTML('beforeend', ' · браузер не дал скачать файл.'); }
  }
  function year() {
    const y = String(athensYMD(new Date())).slice(0, 4);
    if (!yBox) yearBuild();
    if (!Y.year) return yearLoad(y);
    if (!Y.data) return yearLoad(Y.year);
    if (Date.now() - Y.at > 60000) yearLoad(Y.year);   /* на экране — из запаса, свежее догоняет */
  }

  /* ================= 3) «Паломники на день»: архондарик и гид; всё заранее, в фоне ================= */
  const sayArr = (t, bad) => { const m = $('#adm-arr-msg'); if (m) { m.className = 'adm-msg adm-noprint' + (bad ? ' bad' : ''); m.textContent = t; } };
  const nm = p => p.native || p.name || p.regnum;
  function arr(b) {
    const r = A.cur();
    if (!r) return;
    const host = b.closest('li') || b.closest('p');
    const ask = html => { $$('#adm-arr .adm-ask, #adm-arr-gd .adm-ask').forEach(x => x.remove()); host.insertAdjacentHTML('beforeend', '<div class="adm-ask" role="group">' + html + '<button type="button" class="btn btn-ghost" data-arr-no>Отмена</button></div>'); };
    if (b.dataset.arrH) {
      const p = r.people.find(x => x.regnum === b.dataset.arrH);
      if (!p) return;
      const n = r.people.filter(x => x.req === p.req).length;
      ask(`<label class="adm-ib-pick"><span>Архондарик — ${esc(nm(p))}:</span><select data-hg-sel><option value="">— не указан —</option>` +
        A.ADM_HOUSES.map(x => `<option value="${x[0]}"${x[0] === (p.hc || '') ? ' selected' : ''}>${esc(x[1])}</option>`).join('') + '</select></label>' +
        (n > 1 ? `<label class="check"><input type="checkbox" data-hg-all> всей заявке ${esc(p.req)} (${n} чел.)</label>` : '') +
        `<button type="button" class="btn btn-primary" data-hg-yes="h" data-hg-req="${esc(p.req)}" data-hg-rn="${esc(p.regnum)}">Сохранить</button>`);
      const sel = $('[data-hg-sel]', host); if (sel) sel.focus();
      return;
    }
    if (b.dataset.arrG) {
      const p = r.people.find(x => x.regnum === b.dataset.arrG);
      if (!p) return;
      const n = r.people.filter(x => x.req === p.req).length;
      ask(`<span>${esc(nm(p))} — гид, сам не едет? Уберём из списка на день, из письма в Бюро и из мест архондарика; в заявке ${esc(p.req)} поедут ${n - 1} чел. Письма никому не уходят.</span>` +
        `<button type="button" class="btn btn-primary" data-hg-yes="g" data-hg-req="${esc(p.req)}" data-hg-rn="${esc(p.regnum)}">Да, не едет</button>`);
      return;
    }
    if (b.dataset.arrG0) { save('g', b.dataset.arrG0, '', '', b, r.ymd); return; }
    if (b.dataset.hgYes) {
      const box = b.closest('.adm-ask'), all = $('[data-hg-all]', box);
      if (b.dataset.hgYes === 'h') save('h', b.dataset.hgReq, all && all.checked ? '' : b.dataset.hgRn, ($('[data-hg-sel]', box) || {}).value || '', b, r.ymd);
      else save('g', b.dataset.hgReq, b.dataset.hgRn, '', b, r.ymd);
    }
  }
  async function save(kind, req, rn, code, b, ymd) {
    const box = b.closest('.adm-ask');
    const lock = on => { if (box) $$('button, select, input', box).forEach(x => { x.disabled = on; }); };
    lock(true);
    try {
      const r = kind === 'h' ? await gas('apiAdminSetHouse', [tok(), req, code, rn, ymd]) : await gas('apiAdminSetGuide', [tok(), req, rn, ymd]);
      if (r && r.auth) { admExpired(); return; }
      if (!r || !r.ok) { sayArr((r && r.msg) || 'Не получилось.', true); lock(false); return; }
      r._at = Date.now();
      const B = A.boot(); if (B) { B.days = B.days || {}; B.days[r.ymd] = r; A.keep(); }
      A.admRenderArr(r);
      sayArr(r.msg);
      if (kind === 'g') {   /* гид не едет — изменились письмо в Бюро, квота и места: обновить в фоне */
        Object.keys(A.admLC).forEach(d => { if (A.admLC[d]) A.admLC[d]._at = 0; });
        admMcStale(r.ymd);
        Object.keys(Y.c).forEach(k => { Y.c[k].at = 0; });
        setTimeout(warm, 300);
      }
    } catch (e) { sayArr(NET_ERR, true); lock(false); }
  }
  /* заранее, в фоне (Папа 10.12, 14:57 — «колесики крутятся, всё висит»: прежний фон грузил сразу после открытия
     страницы и большими порциями — сервер был занят им, а нажатия ждали по минуте). Теперь фон:
     — начинается не раньше чем через 20 с после открытия и только когда службе ничего не нажимали 6 с;
     — по одному запросу, малыми порциями (списки — по 3 дня, «Паломники на день» — до 5 дней); нажали — фон уступает;
     — видимый день перерисовывает, только если в нём что-то изменилось и в нём ничего не открыто;
     — «весь год» — только если его уже открывали на этом устройстве. Повтор — раз в 4 минуты. */
  const T0 = Date.now();
  let lastAct = Date.now();
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(t => document.addEventListener(t, () => { lastAct = Date.now(); }, { capture: true, passive: true }));
  const idle = () => Date.now() - T0 > 20000 && Date.now() - lastAct > 6000 && !A.off() && !document.hidden;
  const same = (a, b) => { const k = o => JSON.stringify(Object.assign({}, o, { _at: 0, msg: '' })); return !!a && k(a) === k(b); };
  let wT = 0, wOn = false;
  const FRESH = 240000;
  const later = ms => { clearTimeout(wT); wT = setTimeout(warm, ms); };
  async function warm() {
    later(FRESH);
    if (wOn || !tok()) return;
    if (!idle()) { later(6000); return; }
    wOn = true;
    try {
      const today = athensYMD(new Date()), now = Date.now();
      const span = (d0, a, z) => { const o = []; for (let i = a; i <= z; i++) o.push(A.addDays(d0, i)); return o; };
      const uniq = l => l.filter((d, i) => l.indexOf(d) === i);
      const ld = ($('#adm-list-date') || {}).value || A.addDays(today, 1), ad = ($('#adm-arr-date') || {}).value || today;
      const LC = A.admLC;
      Object.keys(LC).forEach(d => { if (d < A.addDays(today, -14) || d > A.addDays(today, 60)) delete LC[d]; });
      /* «Паломники на день»: выбранный день и соседние (−1…+3) */
      const B = A.boot();
      if (B) {
        B.days = B.days || {};
        const R = uniq(span(ad, -1, 3)).filter(d => !B.days[d] || now - (B.days[d]._at || (A.bootAt && A.bootAt()) || 0) > FRESH);
        if (R.length) {
          const r = await A.gasQ('apiAdminArrMany', [tok(), R]);
          if (r && r.auth) { admExpired(); return; }
          if (r && r.ok) Object.keys(r.days || {}).forEach(d => {
            const x = r.days[d], old = B.days[d];
            x._at = Date.now(); B.days[d] = x;
            const v = $('#adm-arr-date');
            if (A.tab() === 'arr' && v && v.value === d && !same(old, x) && idle() && !$('#adm-arr .adm-ask, #adm-arr-gd .adm-ask, #adm-arr .adm-mvbox, .adm-pop')) A.admRenderArr(x);
          });
          A.keep();
        }
      }
      /* «Диамонитирионы»: выбранный день −1…+3 и ближайшая неделя — по 3 дня за запрос, между запросами — уступаем нажатиям */
      const L = uniq(span(ld, -1, 3).concat(span(today, 1, 7))).filter(d => !LC[d] || now - (LC[d]._at || 0) > FRESH);
      for (let i = 0; i < L.length; i += 3) {
        if (!idle()) { later(10000); return; }
        const r = await A.gasQ('apiAdminListMany', [tok(), L.slice(i, i + 3)]);
        if (r && r.auth) { admExpired(); return; }
        if (!r || !r.ok) break;
        Object.keys(r.days || {}).forEach(d => {
          const x = r.days[d], old = LC[d];
          x._at = Date.now(); LC[d] = x;
          const v = $('#adm-list-date');
          if (A.tab() === 'list' && v && v.value === d && !same(old, x) && idle() && !$('#adm-list .adm-ask, #adm-list input:focus, #adm-list select:focus, .adm-pop')) A.admRenderList(x);
        });
        A.admListKeep();
      }
      const y = Y.year || (Y.c[today.slice(0, 4)] ? today.slice(0, 4) : '');
      if (y && idle() && (!Y.c[y] || now - (Y.c[y].at || 0) > FRESH)) await yearLoad(y, true);
    } catch (e) { /* в другой раз */ } finally { wOn = false; }
  }

  /* ===== Папа 10.12, 14:57: «Диамонитирионы» — убрать только того, кто подал заявку (остальные едут) =====
     Сайт переспрашивает «…подал заявку на N чел. — уберётся вся заявка»; рядом с «Да, убрать всех» — «Убрать только его».
     Он становится «сам не едет» (как гид): уходит из списка, письма в Бюро и мест архондарика; «Вернуть» — снова едет. */
  function lgAdd(ask) {
    if (!ask || ask.dataset.lg) return;
    const li = ask.closest('li'), yes = $('[data-ask-yes], [data-pop-yes]', ask);
    if (!li || !yes) return;
    const x = $('.adm-rm[data-rm-req]', li) || $('[data-pop-rm]', li);
    if (!x) return;
    const d = x.dataset, main = d.rmMain || d.popMain, n = Number(d.rmN || d.popN) || 1;
    if (!main || n < 2 || d.popWhere === 'arr') return;
    const rn = d.rmRn || d.popRm, name = d.rmName || d.popName, pop = ask.closest('.adm-pop');
    const q = d.rmReq || ((pop && /Заявка (\S+)/.exec(pop.getAttribute('aria-label') || '')) || [])[1] || '';
    if (!q || !rn) return;
    ask.dataset.lg = '1';
    const sp = $('span', ask);
    if (sp) sp.textContent = name + ' подал заявку ' + q + ' на ' + n + ' чел. Убрать только его (остальные едут) или всю заявку?';
    yes.insertAdjacentHTML('beforebegin', `<button type="button" class="btn btn-primary" data-lg-req="${esc(q)}" data-lg-rn="${esc(rn)}">Убрать только его</button>`);
  }
  const lgObs = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(nd => { if (nd.nodeType === 1 && nd.classList.contains('adm-ask')) lgAdd(nd); })));
  { const box = $('#adm-list'); if (box) lgObs.observe(box, { childList: true, subtree: true }); }
  document.addEventListener('click', async e => {
    const b = e.target.closest && e.target.closest('[data-lg-req]');
    if (!b || b.disabled) return;
    e.stopPropagation();
    const ask = b.closest('.adm-ask'), m = $('#adm-list-msg');
    const say = (t, bad) => { if (m) { m.textContent = t; m.classList.toggle('bad', !!bad); } };
    const cx = ask && $('[data-cx]', ask), un = () => { b.classList.remove('is-spin', 'is-spin-rel'); if (ask) $$('button', ask).forEach(x => { x.disabled = false; }); };
    if (ask) $$('button', ask).forEach(x => { x.disabled = true; });
    b.classList.add('is-spin', 'is-spin-rel');
    try {
      const r = await gas('apiAdminSetGuide', [tok(), b.dataset.lgReq, b.dataset.lgRn, A.admListDate(), 'list', !!(cx && cx.checked)]);   // cx — письмо об отмене (24.12)
      if (r && r.auth) { admExpired(); return; }
      if (!r || !r.ok) { say((r && r.msg) || 'Не получилось.', true); un(); return; }
      r._at = Date.now();
      A.admLC[r.ymd] = r;
      A.admRenderList(r);
      say(r.msg);
      Object.keys(A.admLC).forEach(d => { if (d !== r.ymd && A.admLC[d]) A.admLC[d]._at = 0; });
      const B = A.boot(); if (B && B.days) Object.keys(B.days).forEach(d => { if (B.days[d]) B.days[d]._at = 0; });
      Object.keys(Y.c).forEach(k => { Y.c[k].at = 0; });
      admMcStale(r.ymd);
    } catch (er) { say(NET_ERR, true); un(); }
  }, true);

  return { open, submit, year, arr, warm, consDl, join: o => joinOn(o) };
};
