/* Папа 26.12, 10:17 — паломническая служба, вкладка «Мои записи»: служба сама вносит паломников (по одному или группой) и меняет
   в своей записи что угодно — приезд, отъезд, архондарик, диамонитирион, лодку-такси, анкеты, кто едет — на одной странице.
   Сервер: apiAdminDesk (список), apiAdminDeskSave (всё одним вызовом; посылается только то, что изменили).
   A — нужное из основного кода страницы. Возвращает { open() }. */
window.SPTDesk = function (A) {
  'use strict';
  const { $, $$, esc, gas, gasQ, NET_ERR, CC, fillSelects, athensYMD, normDoc, admExpired, fmtDay, addDays, ruPlural, admBusyHTML, gkUp, translit } = A;
  const tok = () => A.tok(), today = () => athensYMD(new Date());
  const pane = $('#adm-desk');
  const CSS = '#adm-desk{container:dk/inline-size;display:grid;gap:14px;min-width:0;font-family:var(--f-ui)}' +
    '#adm-desk h2{margin:0}#adm-desk .btn{padding:10px 18px}' +
    '.dk-top{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between}.dk-top>div{flex:1 1 22rem;min-width:0}.dk-top p{margin:4px 0 0;color:var(--muted);font-size:.9375rem;line-height:1.45}' +
    '.dk-bar{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}.dk-bar .adm-seg{display:flex;flex-wrap:nowrap}.dk-bar .dk-q{flex:1 1 15rem;min-width:0}.dk-bar .dk-q input{width:100%}' +
    '.dk-bar .check{margin:0;display:inline-flex;gap:8px;align-items:center;font-size:.9375rem}' +
    '.dk-day{margin:0 0 6px}.dk-day>h3{font-family:var(--f-ui);font-size:1.0625rem;font-weight:600;margin:14px 0 0;padding:6px 0;border-bottom:2px solid var(--gold-ink)}.dk-day>h3 small{font-weight:400;color:var(--muted);margin-left:8px;font-size:.875rem}' +
    '.dk-r{border-bottom:1px solid var(--line)}.dk-r.is-new{background:color-mix(in srgb,var(--dome) 8%,transparent)}' +
    '#adm-desk .dk-h{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:minmax(0,1.5fr) 11.5rem minmax(0,1.3fr) auto;gap:2px 18px;align-items:center;width:100%;padding:11px 6px;position:relative}' +
    '#adm-desk .dk-h:hover,#adm-desk .dk-h:focus-visible{background:var(--dome-soft)}#adm-desk .dk-h:focus-visible{outline:2px solid var(--app,var(--dome));outline-offset:-2px}' +
    '.dk-h b{font-weight:600;font-size:1rem}.dk-h small{display:block;color:var(--muted);font-size:.8125rem;line-height:1.4}.dk-h .dk-d{white-space:nowrap}.dk-h .dk-i{font-size:.875rem;color:var(--muted);line-height:1.4}' +
    '.dk-go{justify-self:end;color:var(--app,var(--dome));border:1px solid currentColor;border-radius:999px;padding:6px 14px;font-size:.9375rem;white-space:nowrap}' +
    '.dk-tag{display:inline-block;font-size:.75rem;border-radius:5px;padding:1px 7px;margin-left:6px;border:1px solid var(--gold-ink);color:var(--gold-ink);font-weight:500;vertical-align:1px;white-space:nowrap}.dk-tag.is-in{border-color:#2E7D4F;color:#2E7D4F}.dk-tag.is-red{border-color:var(--danger);color:var(--danger)}' +
    '.dk-ed{border:2px solid var(--app,var(--dome));border-radius:12px;padding:16px 18px 18px;background:var(--paper);display:grid;gap:14px;margin:6px 0 14px;min-width:0}' +
    '.dk-eh{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline;justify-content:space-between}.dk-eh h3{font-family:var(--f-ui);font-weight:600;font-size:1.125rem;margin:0}.dk-eh span{color:var(--muted);font-size:.875rem}' +
    '.dk-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 16px;align-items:start}.dk-g .dk-w2{grid-column:span 2}' +
    '#adm-desk .field{display:grid;gap:4px;min-width:0;margin:0;align-content:start}#adm-desk .field label{font-size:.8125rem;font-weight:500;color:var(--muted)}#adm-desk .field input:not(.dt-native),#adm-desk .field select{min-height:42px;width:100%;padding:8px 10px;font-size:1rem}' +
    '#adm-desk .field .dt{display:block;width:100%}#adm-desk .field .err{margin:0;font-size:.8125rem}#adm-desk .field .err:empty{display:none}.dk-hint{font-size:.8125rem;color:var(--muted);margin:0;line-height:1.4}.dk-hint b{color:#1d6b3f;font-weight:600}' +
    '.dk-ph{font-weight:600;margin:4px 0 0;font-size:1rem}' +
    '.dk-ps{display:grid;gap:10px;margin:0;padding:0;list-style:none}.dk-ps:empty{display:none}.dk-p{border:1px solid var(--line);border-radius:10px;background:var(--wall);padding:10px 12px;display:grid;gap:8px;min-width:0}' +
    '.dk-p.is-del{opacity:.6}.dk-p.is-del .dk-f,.dk-p.is-del .dk-more,.dk-p.is-min .dk-f,.dk-p.is-min .dk-more{display:none}#adm-desk .dk-mi{color:var(--ink)}.dk-ph[hidden]{display:none}.dk-pt{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;font-size:.9375rem}.dk-pt b{font-weight:600}.dk-pt .sp{flex:1}.dk-pt small{color:var(--muted);font-size:.8125rem}' +
    '#adm-desk .check{font-family:var(--f-ui)!important}#adm-desk .dk-f .field:nth-child(7){grid-column:span 2}.dk-pt .link-btn{font-size:.9375rem;padding:4px 0}.dk-f{display:grid;grid-template-columns:1.25fr 1.1fr 1fr 1.25fr .95fr;gap:8px 12px}.dk-more{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px 12px}.dk-more[hidden]{display:none}' +
    '.dk-add{position:relative;display:grid;gap:4px;min-width:0}.dk-add label{font-weight:600;font-size:1rem}.dk-add .dk-ar{display:flex;flex-wrap:wrap;gap:8px 10px}.dk-add .dk-ar input{flex:1 1 16rem;min-width:0;min-height:44px}' +
    '.dk-sg{list-style:none;margin:0;padding:4px 0;border:1px solid var(--line);border-radius:10px;background:var(--paper);box-shadow:0 8px 24px rgba(0,0,0,.14);position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:6;max-height:22rem;overflow:auto;overscroll-behavior:contain}.dk-sg[hidden]{display:none}' +
    '#adm-desk .dk-sg button{all:unset;box-sizing:border-box;display:block;width:100%;padding:9px 12px;cursor:pointer;position:relative}#adm-desk .dk-sg button:hover,#adm-desk .dk-sg button:focus-visible,#adm-desk .dk-sg button.is-cur{background:var(--dome-soft)}.dk-sg b{font-weight:600}.dk-sg small{display:block;color:var(--muted);font-size:.8125rem}.dk-sg li+li{border-top:1px solid var(--line)}.dk-sg .is-nw b{color:var(--app,var(--dome))}' +
    '.dk-ft{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}.dk-ft .sp{flex:1}.dk-ft .check,.dk-ck .check{margin:0;display:flex;gap:10px;align-items:flex-start;font-size:1rem}.dk-ck{display:grid;gap:8px}.dk-ck:empty{display:none}.dk-x{color:var(--danger)!important}' +
    '.dk-ask{border:1px solid var(--danger);border-radius:10px;padding:12px 14px;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}.dk-ask .check{flex:1 0 100%;margin:0}.dk-none{color:var(--muted);margin:8px 0}' +
    '#adm-desk .pz{margin:0}#adm-desk .pz-drop{padding:10px 12px}#adm-desk .pz-drop .pz-t{font-size:.8125rem}' +
    '@container dk (max-width:860px){.dk-g{grid-template-columns:repeat(2,minmax(0,1fr))}.dk-f,.dk-more{grid-template-columns:repeat(2,minmax(0,1fr))}#adm-desk .dk-h{grid-template-columns:minmax(0,1fr) auto}.dk-h .dk-w,.dk-h .dk-i{grid-column:1}.dk-h .dk-d{grid-column:1}.dk-go{grid-column:2;grid-row:1 / span 3}}' +
    '@container dk (max-width:560px){.dk-g{gap:10px 12px}.dk-g .dk-w1{grid-column:1 / -1}.dk-more{grid-template-columns:minmax(0,1fr)}#adm-desk .dk-f .field{grid-column:1/-1}#adm-desk .dk-f .field:nth-child(3){grid-column:1;order:1}#adm-desk .dk-f .field:nth-child(5){grid-column:2;order:2}#adm-desk .dk-f .field:nth-child(n+6){order:4}#adm-desk .dk-f .field:nth-child(4){order:3}#adm-desk .dk-f .dt-text{padding-right:30px}.dk-ed{padding:12px 10px 14px}.dk-p{padding:10px}.dk-pt .sp{flex:1 0 100%;height:0;margin-bottom:-4px}.dk-ft .btn{flex:1 1 auto}.dk-ft .sp{display:none}#adm-desk .dk-h{padding:11px 2px}.dk-top .btn{width:100%}.dk-go{padding:5px 11px;font-size:.875rem}' +
      '#adm-desk .dk-g .dt-text{padding-right:34px}}';
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  const HOUSES = A.ADM_HOUSES, houseTxt = c => (HOUSES.find(x => x[0] === c) || ['', ''])[1];
  const WHAT = [['both', 'Ночлег и диамонитирион'], ['stay', 'Только ночлег — диамонитирион уже есть'], ['dia', 'Только диамонитирион, без ночлега']];
  const CONS = [['', '— не нужно —'], ['mow', 'Москва'], ['spb', 'Санкт-Петербург'], ['nov', 'Новороссийск']];
  const RANK = [['lay', 'Мирянин'], ['deacon', 'Диакон'], ['priest', 'Священник'], ['monk', 'Монашествующий'], ['bishop', 'Архиерей'], ['novice', 'Послушник']];
  const F1 = [['surLat', 'Фамилия (лат. или по-гречески)', 'latin', 1], ['nameLat', 'Имя', 'latin', 1], ['docNum', '№ паспорта', 'docnum', 1], ['docCountry', 'Страна паспорта', 'country3', 1], ['birth', 'Дата рождения', 'date'],
    ['mobile', 'Телефон', 'tel'], ['email', 'E-mail', 'email']];
  const F2 = [['surname', 'Фамилия по-русски (на родном языке)', ''], ['name', 'Имя по-русски (на родном языке)', ''], ['country', 'Страна проживания', 'country'], ['city', 'Город', ''], ['profession', 'Место работы, должность', ''],
    ['rank', 'Церковный статус', 'rank'], ['clergy', 'Сан и монашеское имя', ''], ['church', 'Церковь', 'church']];
  const KEYS = F1.concat(F2).map(f => f[0]);
  const ddmm = d => (d ? fmtDay(d, { day: '2-digit', month: '2-digit' }) : ''), dmy = d => (d ? fmtDay(d, { day: '2-digit', month: '2-digit', year: 'numeric' }) : '');
  const days = (a, b) => Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 864e5);
  const isD = s => /^\d{4}-\d\d-\d\d$/.test(s || '');
  const mails = p => { const v = p.v || p; return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v.email || '').trim()); };
  const opts = (l, v) => l.map(x => `<option value="${x[0]}"${x[0] === v ? ' selected' : ''}>${esc(x[1])}</option>`).join('');
  const who = v => [v.surLat || v.surname, v.nameLat || v.name].filter(Boolean).join(' ');
  const native = v => { const n = [v.surname, v.name].filter(Boolean).join(' '); return n && n.toUpperCase() !== who(v).toUpperCase() ? n : ''; };
  const whatOf = r => (r.ns ? 'dia' : r.diam === 'yes' ? 'both' : 'stay');

  let L = null, inside = {}, seq = 0, past = false, q = '', all = A.store.get('localStorage', 'filox-desk-all', '') === '1', err = '', hl = '', busy = false, n0 = 0;
  const eds = new Map();   // открытые записи: № заявки или 'new' → { id, rec, el, rows, … }
  const keep = { arrive: '', depart: '', what: 'both', house: '' };   // для следующей записи

  pane.innerHTML = '<div class="dk-top"><div><h2 id="adm-desk-h">Мои записи</h2><p>Внесите паломника или целую группу и меняйте что угодно: приезд, отъезд, архондарик, анкеты, кто едет. Всё — здесь.</p></div>' +
    '<button type="button" class="btn btn-primary" data-dk-new>＋ Внести паломника или группу</button></div><div id="dk-new"></div>' +
    '<div class="dk-bar"><div class="adm-seg" role="group" aria-label="Какие записи"><button type="button" class="adm-seg-b" data-dk-all="">Внёс сам <b></b></button><button type="button" class="adm-seg-b" data-dk-all="1">Все заявки <b></b></button></div>' +
    '<div class="dk-q"><input type="search" id="dk-q" autocomplete="off" spellcheck="false" placeholder="Найти: фамилия, паспорт, № заявки" aria-label="Найти в записях"></div>' +
    '<label class="check"><input type="checkbox" id="dk-past"> и прошедшие</label></div><p class="adm-msg" id="dk-msg" aria-live="polite"></p><div id="dk-list"></div>';
  const say = (t, bad) => { const m = $('#dk-msg'); m.className = 'adm-msg' + (bad ? ' bad' : ''); m.innerHTML = t ? esc(t) : ''; };

  /* ---------- список ---------- */
  const shown = () => (L || []).filter(r => (all || r.man) && match(r));
  function match(r) {
    if (!q) return true;
    const t = (r.id + ' ' + r.cm + ' ' + r.ppl.map(p => p.rn + ' ' + who(p.v) + ' ' + native(p.v) + ' ' + (p.v.docNum || '') + ' ' + (p.v.email || '') + ' ' + String(p.v.mobile || '').replace(/\D/g, '')).join(' ')).toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(w => t.indexOf(w) >= 0 || t.indexOf(translit(w).toLowerCase() || '\u0000') >= 0);
  }
  const stay = r => (r.ns ? 'без ночлега' : (n => n + ' ' + ruPlural(n, 'ночь', 'ночи', 'ночей'))(days(r.arrive, r.depart)));
  function rowHead(r) {
    const go = r.ppl.filter(p => !p.g), f = go[0] || r.ppl[0] || { v: {} }, rest = go.slice(1);
    const inn = r.ppl.some(p => inside[p.rn]);
    return `<button type="button" class="dk-h" data-dk-open="${esc(r.id)}" aria-expanded="${eds.has(r.id)}"><span class="dk-w"><b>${esc(who(f.v) || 'реестр ' + f.rn)}</b>${rest.length ? ' и ещё ' + rest.length : ''}` +
      `${r.st === 'new' ? '<span class="dk-tag">ждёт ответа</span>' : r.st === 'offer' ? '<span class="dk-tag">предложена другая дата</span>' : ''}${inn ? '<span class="dk-tag is-in">уже в обители</span>' : ''}${r.ppl.some(p => p.f === 'red') ? '<span class="dk-tag is-red">не принимать</span>' : ''}` +
      `<small>${esc(rest.length ? rest.slice(0, 5).map(p => who(p.v) || p.rn).join(', ') + (rest.length > 5 ? '…' : '') : native(f.v) || '')}</small></span>` +
      `<span class="dk-d">${r.ns ? esc(ddmm(r.arrive)) : esc(ddmm(r.arrive)) + ' → ' + esc(ddmm(r.depart))}<small>${esc(stay(r))}</small></span>` +
      `<span class="dk-i">${[r.h ? houseTxt(r.h) : '', r.diam === 'yes' ? 'диамонитирион с ' + ddmm(r.df) : 'без диамонитириона', r.boat ? 'лодка-такси ' + r.boat : '', r.cm && r.man ? '«' + r.cm.slice(0, 60) + (r.cm.length > 60 ? '…' : '') + '»' : ''].filter(Boolean).map(esc).join(' · ')}<small>заявка ${esc(r.id)}</small></span>` +
      `<span class="dk-go">${eds.has(r.id) ? 'Свернуть' : 'Изменить'}</span></button>`;
  }
  function render() {
    const man = (L || []).filter(r => r.man).length;
    $$('[data-dk-all]', pane).forEach(b => { b.setAttribute('aria-pressed', (b.dataset.dkAll === '1') === all ? 'true' : 'false'); $('b', b).textContent = L ? (b.dataset.dkAll ? L.length : man) : ''; });
    const box = $('#dk-list');
    if (!L) { box.innerHTML = err ? `<p class="adm-msg bad">${esc(err)} <button type="button" class="link-btn" data-dk-again>Ещё раз</button></p>` : admBusyHTML('Загружаются записи… подождите'); return; }
    const list = shown().slice().sort((a, b) => (a.arrive + a.id).localeCompare(b.arrive + b.id)), T = today();
    /* открытая запись остаётся на виду, даже если под поиск не подходит */
    eds.forEach((e, id) => { if (id !== 'new' && !list.some(r => r.id === id)) { const r = L.find(x => x.id === id) || e.rec; if (r) list.push(r); } });
    const gone = r => (r.ns ? r.arrive : r.depart) < T;
    const G = [], put = (k, t, r, s) => { let g = G.find(x => x.k === k); if (!g) { g = { k, t, l: [], s: s || '' }; G.push(g); } g.l.push(r); };
    list.filter(r => !gone(r) && r.arrive < T).forEach(r => put('now', 'Уже приехали', r));
    list.filter(r => r.arrive >= T).forEach(r => put(r.arrive, fmtDay(r.arrive, { weekday: 'long', day: 'numeric', month: 'long' }) + (r.arrive === T ? ' — сегодня' : r.arrive === addDays(T, 1) ? ' — завтра' : ''), r));
    list.filter(gone).reverse().forEach(r => put('past', 'Прошедшие', r));
    const wrap = document.createElement('div');
    wrap.innerHTML = G.map(g => { const n = g.l.reduce((s, r) => s + r.ppl.filter(p => !p.g).length, 0);
      return `<section class="dk-day"><h3>${esc(g.t.charAt(0).toUpperCase() + g.t.slice(1))}<small>${n} ${ruPlural(n, 'человек', 'человека', 'человек')}</small></h3>` + g.l.map(r => `<article class="dk-r${r.id === hl ? ' is-new' : ''}" data-dk-r="${esc(r.id)}">${rowHead(r)}<div class="dk-slot"></div></article>`).join('') + '</section>'; }).join('') ||
      `<p class="dk-none">${q ? 'Ничего не нашлось.' : all ? 'Заявок на ближайшие дни нет.' : 'Записей, которые Вы внесли сами, пока нет. Нажмите «＋ Внести паломника или группу». Заявки, которые паломники подали сами, — в «Все заявки».'}</p>`;
    eds.forEach((e, id) => { if (id === 'new') return; const a = wrap.querySelector(`[data-dk-r="${id}"] .dk-slot`); if (a) a.appendChild(e.el); });
    const act = document.activeElement && box.contains(document.activeElement) ? document.activeElement : null;
    box.replaceChildren(...wrap.childNodes);
    if (act && act.isConnected) { try { act.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  async function load(quiet) {
    if (busy && quiet) return;
    const my = ++seq; busy = true; err = '';
    if (!L) render();
    try {
      const r = await (quiet ? gasQ : gas)('apiAdminDesk', [tok(), past]);
      if (my !== seq) return;
      if (r && r.auth) return admExpired();
      if (!r || !r.ok) { err = (r && r.msg) || 'Не получилось.'; if (!L) render(); return; }
      L = r.list || []; inside = {}; (r.inside || []).forEach(x => { inside[x] = 1; });
      eds.forEach(e => { if (e.id && !dirty(e)) { const rec = L.find(x => x.id === e.id); if (rec && JSON.stringify(rec) !== JSON.stringify(e.rec)) rebuild(e, rec); } });
      render();
    } catch (e) { if (my !== seq) return; err = NET_ERR; if (!L) render(); else if (!quiet) say(NET_ERR, true); } finally { if (my === seq) busy = false; }
  }

  /* ---------- запись: поля ---------- */
  const fld = (id, label, inner, cls, star) => `<div class="field${cls ? ' ' + cls : ''}"><label for="${id}">${esc(label)}${star ? ' <span class="star">*</span>' : ''}</label>${inner}<p class="err" id="${id}-err"></p></div>`;
  function newEd(rec) {
    const e = { id: rec ? rec.id : '', k: 'k' + (++n0), rec: rec || null, rows: [], el: document.createElement('div') };
    e.el.className = 'dk-ed'; e.el.dataset.dkEd = e.id || 'new';
    build(e); return e;
  }
  const fid = (e, k) => 'dk-' + e.k + '-' + k, CSS_ = s => s.replace(/[^\w-]/g, '\\$&');
  function build(e) {
    const r = e.rec, ro = r && r.st === 'offer', a = r ? r.arrive : keep.arrive, gone = r && r.arrive < today();
    const what = r ? whatOf(r) : keep.what, h = r ? r.h : keep.house, cons = r ? String(r.c || '').split(':')[0] : '';
    e.el.innerHTML = `<div class="dk-eh"><h3>${r ? 'Запись ' + esc(r.id) : 'Новая запись'}</h3><span>${r ? (r.man ? 'внесена службой' : 'паломник подал заявку сам') + (r.st === 'new' ? ' · ещё не одобрена' : '') : 'один человек или группа — в одной записи'}</span></div>` +
      (ro ? '<p class="dk-hint">Паломнику предложена другая дата — ждём его ответа. Даты и состав изменить пока нельзя, анкеты — можно.</p>' : '') +
      `<div class="dk-g">` + fld(fid(e, 'arrive'), 'Приезд', `<input type="date" id="${fid(e, 'arrive')}" value="${esc(a || '')}"${ro || gone ? ' disabled' : ''}>`, '', 1) +
      fld(fid(e, 'depart'), 'Отъезд', `<input type="date" id="${fid(e, 'depart')}" value="${esc(r ? r.depart : a ? keep.depart : '')}"${ro ? ' disabled' : ''}>`, '', 1) +
      fld(fid(e, 'what'), 'Что нужно', `<select id="${fid(e, 'what')}"${ro ? ' disabled' : ''}>${opts(WHAT, what)}</select>`, 'dk-w1') +
      fld(fid(e, 'df'), 'Диамонитирион с', `<input type="date" id="${fid(e, 'df')}" value="${esc(r ? r.df : a || '')}"${ro ? ' disabled' : ''}>`, 'dk-w1') +
      `<p class="dk-hint" id="${fid(e, 'hint')}" style="grid-column:1/-1" aria-live="polite"></p>` +
      fld(fid(e, 'house'), 'Архондарик', `<select id="${fid(e, 'house')}"${ro ? ' disabled' : ''}>${opts([['', '— не указан —']].concat(HOUSES), h)}</select>`, 'dk-w1') +
      fld(fid(e, 'boat'), 'Лодка-такси, отплытие', `<input type="time" id="${fid(e, 'boat')}" value="${esc(r ? r.boat : '')}"${ro ? ' disabled' : ''}>`) +
      fld(fid(e, 'cons'), 'Письмо в консульство', `<select id="${fid(e, 'cons')}"${ro ? ' disabled' : ''}>${opts(CONS, cons)}</select>`) +
      fld(fid(e, 'cm'), r && !r.man ? 'Комментарий паломника' : 'Примечание', `<input id="${fid(e, 'cm')}" maxlength="1000" autocomplete="off" value="${esc(r ? r.cm : '')}"${r && !r.man ? ' readonly' : ''}>`, 'dk-w1') + '</div>' +
      `<p class="dk-ph">Кто едет</p><ol class="dk-ps"></ol>` +
      (ro ? '' : `<div class="dk-add"><label for="${fid(e, 'add')}">${r ? 'Добавить ещё человека' : 'Кого вносим?'}</label><div class="dk-ar"><input type="search" id="${fid(e, 'add')}" autocomplete="off" spellcheck="false" placeholder="Начните с фамилии — или № паспорта, телефон, № реестра">` +
      `<button type="button" class="btn btn-ghost" data-dk-blank>＋ Вписать нового</button></div><ul class="dk-sg" hidden></ul></div><div class="pz" data-dk-pz></div>`) +
      `<div class="dk-ck"></div><p class="adm-msg" data-dk-m aria-live="polite"></p>` +
      `<div class="dk-ft"><button type="button" class="btn btn-primary" data-dk-save>${r ? 'Сохранить' : 'Внести'}</button>${r && r.st === 'new' ? '<button type="button" class="btn btn-primary" data-dk-ok>Сохранить и одобрить</button>' : ''}` +
      `<button type="button" class="btn btn-ghost" data-dk-close>Закрыть</button><span class="sp"></span>${r && !ro && !gone ? '<button type="button" class="link-btn dk-x" data-dk-cancel>' + (r.st === 'new' ? 'Отклонить заявку' : 'Отменить заезд') + '</button>' : ''}</div>`;
    e.rows = []; e.mail = true; e.rm = false;
    if (r) r.ppl.forEach(p => addRow(e, { rn: p.rn, v: p.v, m: p.m, g: p.g, f: p.f, old: 1, min: r.ppl.length > 1 }));
    A.initPersonFields(e.el);
    numRows(e);
    const pz = $('[data-dk-pz]', e.el);
    if (pz) A.pzMount(pz, { fn: 'apiAdminPassRead', tok, auth: admExpired, area: e.el, doc: d => passport(e, d) });
    const len = r && !r.ns ? days(r.arrive, r.depart) : 1;
    const A1 = g0(e, 'arrive'), D1 = g0(e, 'depart'), F = g0(e, 'df');
    A1.addEventListener('change', () => { const x = A1.value; if (!isD(x)) return sync(e);
      if (!D1.dataset.t) D1.value = addDays(x, len); else if (D1.value <= x) D1.value = addDays(x, 1);
      if (!F.dataset.t && (!r || r.df === r.arrive || !r.df)) F.value = x; if (F.value > x) F.value = x; sync(e); });
    D1.addEventListener('change', () => { D1.dataset.t = '1'; sync(e); }); F.addEventListener('change', () => { F.dataset.t = '1'; sync(e); });
    ['what', 'house', 'boat', 'cons', 'cm'].forEach(k => g0(e, k).addEventListener('change', () => sync(e)));
    sync(e);
  }
  const g0 = (e, k) => $('#' + CSS_(fid(e, k)), e.el);
  const v0 = (e, k) => { const el = g0(e, k); return el ? String(el.value || '').trim() : ''; };
  /** Подсказка о ночах, какие поля нужны, галочки писем. */
  function sync(e) {
    const a = v0(e, 'arrive'), d = v0(e, 'depart'), w = v0(e, 'what'), r = e.rec;
    const show = (k, on) => { const el = g0(e, k); if (el) el.closest('.field').hidden = !on; };
    show('depart', w !== 'dia'); show('house', w !== 'dia'); show('df', w !== 'stay');
    const n = isD(a) && isD(d) ? days(a, d) : 0, h = g0(e, 'hint');
    h.innerHTML = w === 'dia' ? 'Койку не занимает, архондарик их не ждёт.' : n === 1 ? 'Одна ночь.' : n > 1 && n <= 366 ? `${n} ${ruPlural(n, 'ночь', 'ночи', 'ночей')} — <b>благословение игумена на ${n} ${ruPlural(n, 'день', 'дня', 'дней')}</b> (до ${esc(ddmm(d))}).` : 'Приезд и отъезд — для всех, кто в этой записи.';
    /* письма */
    const ch = diff(e), live = e.rows.filter(x => !x.del), newP = live.filter(x => !x.old), moved = !!r && (ch.arrive !== undefined || ch.df !== undefined);
    const del = e.rows.some(x => x.del && x.old), em = live.some(x => mails(rowV(x))), ck = $('.dk-ck', e.el);
    const T = [];
    if (!r || r.st === 'new') T.push(em ? ['mail', 'Отправить паломнику письмо об одобрении' + (live.length > 1 ? ' (каждому, у кого есть e-mail)' : '')] : ['', live.length ? 'Письма не будет: e-mail не указан' : '']);
    else if (moved) T.push(em ? ['mail', 'Отправить письмо с новой датой'] : ['', 'Письма не будет: e-mail не указан']);
    else if (newP.length) T.push(newP.some(x => mails(rowV(x))) ? ['mail', 'Отправить письмо тому, кого добавили'] : ['', '']);
    if (del) T.push(['rm', 'Отправить письмо об отмене тому, кого убираем']);
    const html = T.filter(x => x[1]).map(x => (x[0] ? `<label class="check"><input type="checkbox" data-dk-ck="${x[0]}"${(x[0] === 'mail' ? e.mail : e.rm) ? ' checked' : ''}><span>${esc(x[1])}</span></label>` : `<p class="dk-hint">${esc(x[1])}</p>`)).join('');
    if (ck._h !== html) { ck.innerHTML = html; ck._h = html; }
  }

  /* ---------- кто едет ---------- */
  function inp(id, f, v) {
    const k = f[0], t = f[2], x = esc(v == null ? '' : v);
    if (t === 'country3' || t === 'country') return `<select id="${id}" data-kind="${t}" data-v="${x}"></select>`;
    if (t === 'rank') return `<select id="${id}">${opts([['', '—']].concat(RANK), v || '')}</select>`;
    if (t === 'date') return `<input type="date" id="${id}" max="${today()}" min="1900-01-01" value="${x}">`;
    return `<input id="${id}" value="${x}" autocomplete="off"${t === 'latin' || t === 'docnum' ? ` class="up" data-kind="${t}" spellcheck="false"` : ''}${t === 'tel' ? ' type="tel"' : t === 'email' ? ' type="email" spellcheck="false"' : ''}${t === 'church' ? ' list="adm-church-list"' : ''} maxlength="${k === 'email' ? 200 : 160}">`;
  }
  /* поле «дата рождения» — обычной датой (ДД.ММ.ГГГГ), id не на «birth»: иначе страница сделает три списка */
  const rid = (row, k) => row.p + (k === 'birth' ? 'bd' : k);
  function addRow(e, o) {
    const row = { n: ++n0, rn: o.rn || '', base: Object.assign({}, o.v || {}), old: !!o.old, m: !!o.m, g: !!o.g, g0: !!o.g, f: o.f || '', del: false, e };
    row.p = 'dk-' + e.k + '-p' + row.n + '-';
    if (!row.old && !row.rn) row.base = {};   // новый человек: всё, что вписано, — новое
    const li = document.createElement('li'); li.className = 'dk-p'; li.dataset.dkP = row.n; row.li = li;
    const v = o.v || {};
    row.min = !!o.min;
    li.innerHTML = `<div class="dk-pt"></div><div class="dk-f">${F1.map(f => fld(rid(row, f[0]), f[1], inp(rid(row, f[0]), f, v[f[0]]), '', f[3])).join('')}</div><div class="dk-more" hidden>${F2.map(f => fld(rid(row, f[0]), f[1], inp(rid(row, f[0]), f, v[f[0]]))).join('')}</div>`;
    fillSelects(li);
    $$('select[data-v]', li).forEach(s => { const x = s.dataset.v; $$('option', s).forEach(q2 => { if (/^ZZ/.test(q2.value) && q2.value !== x) q2.remove(); }); if (x && !$$('option', s).some(q2 => q2.value === x)) s.insertAdjacentHTML('beforeend', `<option value="${esc(x)}">${esc(A.regionName(x, 'ru'))}</option>`); s.value = x; });
    e.rows.push(row); $('.dk-ps', e.el).appendChild(li); headRow(row); numRows(e);
    li.addEventListener('input', () => { headRow(row); syncSoon(e); }); li.addEventListener('change', ev => { const t = ev.target;
      if (t && t.dataset.kind === 'latin' && /[а-яёіїєґђјљњћџ]/i.test(t.value)) t.value = translit(t.value);
      headRow(row); sync(e); });
    return row;
  }
  let sT = 0; function syncSoon(e) { clearTimeout(sT); sT = setTimeout(() => sync(e), 250); }
  const rowV = row => { const o = {}; KEYS.forEach(k => { const el = $('#' + CSS_(rid(row, k)), row.li); let x = el ? String(el.value || '').trim() : ''; if (k === 'docNum') x = normDoc(x); if (k === 'surLat' || k === 'nameLat') x = gkUp(x); if (k === 'email') x = x.toLowerCase(); o[k] = x; }); return o; };
  const rowSet = row => { const v = rowV(row), o = {}; KEYS.forEach(k => { let b = String(row.base[k] || '').trim(); if (k === 'docNum') b = normDoc(b); if (k === 'surLat' || k === 'nameLat') b = gkUp(b); if (k === 'email') b = b.toLowerCase(); if (v[k] !== b) o[k] = v[k]; }); return o; };
  function headRow(row) {
    const v = rowV(row), t = $('.dk-pt', row.li), nm = who(v) || (row.rn ? 'реестр ' + row.rn : 'Новый паломник'), inn = inside[row.rn];
    const more = $('.dk-more', row.li), h = `<b><span class="dk-n"></span>${esc(nm)}</b>` + (row.g ? '<small>сам не едет — заведена запись на него</small>' : '') + (row.f === 'red' ? '<span class="dk-tag is-red">⚑ не принимать</span>' : '') + (inn ? '<span class="dk-tag is-in">уже в обители</span>' : '') +
      (row.rn ? `<small>${row.old ? '' : 'уже есть в реестре · '}№ ${esc(row.rn)} · <button type="button" class="link-btn" data-adm-open="${esc(row.rn)}">вся анкета</button></small>` : '<small>новая анкета</small>') +
      (row.min && !row.del ? `<small class="dk-mi">${[[(CC[v.docCountry] || [''])[0], v.docNum].filter(Boolean).join(' '), v.birth ? dmy(v.birth) : '', v.mobile, v.email].filter(Boolean).map(esc).join(' · ') || 'паспорт не указан'}</small>` : '') + '<span class="sp"></span>' +
      (row.del ? '<small class="dk-x">будет убран</small><button type="button" class="link-btn" data-dk-undel>вернуть</button>' :
        (row.m ? `<button type="button" class="link-btn" data-dk-g>${row.g ? 'едет сам' : 'сам не едет'}</button>` : '') + (row.min ? '<button type="button" class="link-btn" data-dk-max>изменить анкету</button>' : `<button type="button" class="link-btn" data-dk-more aria-expanded="${!more.hidden}">${more.hidden ? 'ещё сведения' : 'скрыть сведения'}</button>`) +
        (inn || (row.m && row.g) ? '' : '<button type="button" class="link-btn dk-x" data-dk-del>убрать</button>'));
    if (row._h !== h) { t.innerHTML = h; row._h = h; numRows(row.e); }
    row.li.classList.toggle('is-del', row.del); row.li.classList.toggle('is-min', row.min);
  }
  function numRows(e) { let i = 0; const ph = $('.dk-ph', e.el); if (ph) ph.hidden = !e.rows.length; const lb = $('.dk-add label', e.el); if (lb) lb.textContent = e.rows.length ? 'Едет ещё кто-то? Добавьте' : 'Кого вносим?'; e.rows.forEach(r => { const s = $('.dk-n', r.li); if (s) s.textContent = r.del || r.g ? '' : (++i) + '. '; }); }
  function passport(e, d) {
    const cap = s => String(s || '').split(/\s+/).filter(Boolean).map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(' ');
    const doc = normDoc(d.docNum || '');
    if (doc && e.rows.some(r => !r.del && normDoc(rowV(r).docNum) === doc)) return who(d) + ' — уже в этой записи';
    const hit = doc ? idx().find(x => normDoc(x[9] || '') === doc) : null;
    if (hit && !e.rows.some(r => r.rn === hit[0])) { pick(e, hit[0]); return who(d) + ' — уже есть в реестре, № ' + hit[0]; }
    const iso = A.pzP3(d.issuer);
    addRow(e, { v: { surLat: d.surLat, nameLat: d.nameLat, surname: cap(d.surname), name: cap(d.name), docNum: doc, docCountry: iso, birth: d.birth } }); sync(e);
    return who(d);
  }

  /* ---------- поиск в реестре ---------- */
  const idx = () => (A.boot() && A.boot().index) || [];
  function suggest(e) {
    const el = g0(e, 'add'), ul = $('.dk-sg', e.el), s = el.value.trim();
    if (s.length < 2) { ul.hidden = true; ul.innerHTML = ''; return; }
    if (!idx().length) { ul.innerHTML = '<li><small style="padding:9px 12px">Реестр ещё загружается… подождите</small></li>'; ul.hidden = false; clearTimeout(e.sT); e.sT = setTimeout(() => { if (el.isConnected && el.value.trim().length >= 2) suggest(e); }, 700); return; }
    const have = {}; e.rows.forEach(r => { if (r.rn) have[r.rn] = 1; });
    let list = A.search(s).list;
    if (/[а-яё]/i.test(s)) { const l2 = A.search(translit(s)).list; l2.forEach(x => { if (!list.some(y => y.regnum === x.regnum)) list.push(x); }); }
    list = list.filter(p => !have[p.regnum]).slice(0, 7);
    ul.innerHTML = list.map(p => `<li><button type="button" data-dk-pick="${esc(p.regnum)}"><b>${esc(p.lat || p.name || '—')}</b>${p.flag === 'red' ? '<span class="dk-tag is-red">⚑ не принимать</span>' : ''}<small>${[p.name && p.name.toUpperCase() !== String(p.lat).toUpperCase() ? p.name : '', p.birth ? dmy(p.birth) : '', [p.code, p.doc].filter(Boolean).join(' '), p.mobile, 'реестр ' + p.regnum].filter(Boolean).map(esc).join(' · ')}</small></button></li>`).join('') +
      `<li class="is-nw"><button type="button" data-dk-blank="1"><b>＋ Вписать нового: ${esc(s.slice(0, 40))}</b><small>${list.length ? 'если это другой человек' : 'в реестре такого нет'}</small></button></li>`;
    ul.hidden = false;
  }
  async function pick(e, rn) {
    if (e.rows.some(r => r.rn === rn && !r.del)) return;
    const el = g0(e, 'add'); if (el) { el.value = ''; $('.dk-sg', e.el).hidden = true; }
    let c = A.cards[rn] && A.cards[rn].r;
    if (!c || !c.v) { try { c = await gas('apiAdminPilgrim', [tok(), rn]); } catch (x) { c = { msg: NET_ERR }; } }
    if (c && c.auth) return admExpired();
    if (!c || !c.v) { msg(e, (c && c.msg) || 'Не получилось открыть анкету.', true); return; }
    if (e.rows.some(r => r.rn === rn && !r.del)) return;
    const need = F1.filter(f => f[3] && !c.v[f[0]])[0];
    const row = addRow(e, { rn, v: Object.assign({}, c.v), f: c.flag, min: !need }); sync(e); if (need && !A.touch()) $('#' + CSS_(rid(row, need[0])), row.li).focus();
  }
  function blank(e, s) {
    const v = {}; s = String(s || '').trim();
    if (/@/.test(s)) v.email = s.toLowerCase();
    else if (/^[+\d\s()\-]{7,}$/.test(s) && s.replace(/\D/g, '').length >= 7) v.mobile = s;
    else if (/\d/.test(s)) v.docNum = normDoc(s);
    else if (s) { const w = s.split(/\s+/), ru = /[а-яёіїєґђјљњћџ]/i.test(s), tr = ru ? translit : gkUp; v.surLat = tr(w[0]); v.nameLat = tr(w.slice(1).join(' ')); if (ru) { v.surname = w[0]; v.name = w.slice(1).join(' '); } }
    const row = addRow(e, { v }); const el = g0(e, 'add'); if (el) { el.value = ''; $('.dk-sg', e.el).hidden = true; } sync(e);
    const f = $('#' + CSS_(rid(row, !v.surLat ? 'surLat' : !v.nameLat ? 'nameLat' : 'docNum')), row.li); if (f) f.focus();
  }

  /* ---------- сохранить ---------- */
  function diff(e) {
    const r = e.rec, d = {};
    const w = v0(e, 'what'), x = { arrive: v0(e, 'arrive'), depart: v0(e, 'depart'), what: w, df: v0(e, 'df'), house: v0(e, 'house'), boat: v0(e, 'boat').slice(0, 5), cons: v0(e, 'cons'), cm: v0(e, 'cm') };
    if (!r) return x;
    if (x.arrive !== r.arrive) d.arrive = x.arrive;
    if (w !== 'dia' && x.depart !== r.depart) d.depart = x.depart;
    if (w !== whatOf(r)) d.what = w;
    if (w !== 'stay' && x.df !== r.df) d.df = x.df;
    if (w !== 'dia' && x.house !== r.h) d.house = x.house;
    if (x.boat !== r.boat) d.boat = x.boat;
    if (x.cons !== String(r.c || '').split(':')[0]) d.cons = x.cons;
    if (r.man && x.cm !== r.cm) d.cm = x.cm;
    return d;
  }
  function changes(e) {
    const d = diff(e), set = [], add = [], del = [];
    e.rows.forEach((row, i) => {
      if (row.del) { if (row.old) del.push(row.rn); return; }
      const s = row.rn ? rowSet(row) : null;
      if (row.old) { if (Object.keys(s).length) set.push({ rn: row.rn, d: s, i }); if (row.g !== row.g0) d.guide = row.g ? 1 : 0; }
      else add.push(row.rn ? { rn: row.rn, set: s, i } : { v: Object.fromEntries(Object.entries(rowV(row)).filter(x => x[1])), i });
    });
    if (set.length) d.set = set; if (add.length) d.add = add; if (del.length) d.del = del;
    return d;
  }
  const dirty = e => (e.rec ? Object.keys(changes(e)).length > 0 : e.rows.length > 0 || !!v0(e, 'cm'));
  const msg = (e, t, bad) => { const m = $('[data-dk-m]', e.el); if (m) { m.className = 'adm-msg' + (bad ? ' bad' : ''); m.textContent = t || ''; } };
  function clearErr(e) { $$('.err', e.el).forEach(x => { x.textContent = ''; }); $$('.field.invalid', e.el).forEach(x => x.classList.remove('invalid')); }
  function putErr(root, id, t) { const el = $('#' + CSS_(id) + '-err', root); if (!el) return false; el.textContent = t; const f = el.closest('.field'); f.classList.add('invalid'); const m = f.closest('.dk-more'); if (m && m.hidden) m.hidden = false; return true; }
  const rowErr = (row, errs) => { row.min = false; Object.keys(errs || {}).forEach(k => { if (KEYS.indexOf(k) >= 0) putErr(row.li, rid(row, k), errs[k]); }); headRow(row); };
  function check(e) {
    const x = { arrive: v0(e, 'arrive'), depart: v0(e, 'depart'), what: v0(e, 'what'), df: v0(e, 'df') }, r = e.rec, T = today(); let bad = 0;
    const er = (k, t) => { bad++; putErr(e.el, fid(e, k), t); };
    if (!isD(x.arrive)) er('arrive', 'Укажите дату'); else if (x.arrive < T && (!r || x.arrive !== r.arrive)) er('arrive', 'Дата уже прошла');
    if (x.what !== 'dia') { if (!isD(x.depart)) er('depart', 'Укажите дату'); else if (isD(x.arrive) && x.depart <= x.arrive) er('depart', 'Позже дня приезда'); else if (isD(x.arrive) && days(x.arrive, x.depart) > 366) er('depart', 'Не больше года'); }
    if (x.what !== 'stay' && (!r || x.df !== r.df || x.arrive !== r.arrive || x.what !== whatOf(r))) { if (!isD(x.df)) er('df', 'Укажите дату'); else if (isD(x.arrive) && x.df > x.arrive) er('df', 'Не позже приезда'); else if (x.df < T && !(r && x.df === r.df)) er('df', 'Дата уже прошла'); }
    const docs = {};
    e.rows.forEach(row => { if (row.del) return; const v = rowV(row), o = {}, s = row.rn ? rowSet(row) : v;
      F1.forEach(f => { if (f[3] && !v[f[0]] && !(row.rn && (x.what === 'stay' || row.g || (row.old && !(f[0] in s))))) o[f[0]] = 'Заполните'; });
      ['surLat', 'nameLat'].forEach(k => { if (v[k] && k in s && !A.PERS_RE.test(v[k])) o[k] = 'Латиницей или по-гречески'; });
      if (v.email && 'email' in s && !mails(v)) o.email = 'Проверьте e-mail';
      if (v.birth && 'birth' in s && (v.birth > T || v.birth < '1900-01-01')) o.birth = 'Проверьте дату';
      if (v.docNum) { if (docs[v.docNum]) o.docNum = 'Этот паспорт уже вписан выше'; docs[v.docNum] = 1; }
      if (Object.keys(o).length) { bad++; rowErr(row, o); } });
    return !bad;
  }
  const firstBad = e => { const f = $('.field.invalid input:not(.dt-native), .field.invalid select', e.el); if (f) { f.focus({ preventScroll: true }); A.reveal(f.closest('.field')); } };
  async function save(e, o) {
    o = o || {};
    if (e.busy) return;
    clearErr(e); msg(e, '');
    const live = e.rows.filter(r => !r.del);
    if (!live.length) { msg(e, e.rec ? 'В записи никого не остаётся — тогда нажмите «Отменить заезд».' : 'Впишите, кто едет.', true); const a = g0(e, 'add'); if (a) a.focus(); return; }
    if (!check(e)) { msg(e, 'Проверьте отмеченные поля.', true); firstBad(e); return; }
    let d;
    if (e.rec) {
      d = changes(e);
      if (!Object.keys(d).length && !o.approve) { msg(e, 'Ничего не изменено.'); return; }
      if (o.approve) d.approve = 1;
      d.mail = e.mail; d.rmMail = e.rm;
    } else {
      const x = diff(e);
      d = { arrive: x.arrive, depart: x.what === 'dia' ? '' : x.depart, diam: x.what === 'stay' ? 'no' : 'yes', ns: x.what === 'dia', df: x.what === 'stay' ? '' : x.df, house: x.what === 'dia' ? '' : x.house, boat: x.boat, cons: x.cons, cm: x.cm, mail: e.mail, guide: live[0].g,
        ppl: live.map(row => (row.rn ? { rn: row.rn, set: rowSet(row) } : { v: Object.fromEntries(Object.entries(rowV(row)).filter(z => z[1])) })) };
    }
    if (o.srbOk) d.srbOk = true;
    await send(e, d, live);
  }
  async function send(e, d, live) {
    e.busy = true; e.el.setAttribute('aria-busy', 'true');
    const bs = $$('.dk-ft button, .dk-ask button', e.el); bs.forEach(b => { b.disabled = true; });
    let r = null; const was = e.rec;
    try { r = await gas('apiAdminDeskSave', [tok(), e.id, d]); } catch (x) { r = { ok: false, msg: 'Ответ не пришёл — связь или сервер занят. Возможно, запись уже сохранилась: список ниже сейчас обновится. Проверьте его, прежде чем нажимать ещё раз.' }; setTimeout(() => load(true), 1500); }
    e.busy = false; e.el.removeAttribute('aria-busy'); bs.forEach(b => { b.disabled = false; });
    if (r && r.auth) return admExpired();
    if (!r) r = { ok: false, msg: 'Не получилось.' };
    if (r.quota && r.quota.months) A.admSetQuota(r.quota);
    if (r.inside) { inside = {}; r.inside.forEach(x => { inside[x] = 1; }); }
    if (r.rec || r.off) stale(was, r.rec);
    if (r.rec) learn(r.rec);
    if (!r.ok) {
      if (r.rec && e.rec) { const i = (L || []).findIndex(x => x.id === r.rec.id); if (i >= 0) L[i] = r.rec; if (r.part) rebase(e, r.rec); }
      if (r.srbAsk && r.srb) { A.admSrbPop(r.srb, 'Всё равно сохранить', () => save(e, { srbOk: true })); return; }
      msg(e, r.msg || 'Не получилось.', true);
      Object.keys(r.errors || {}).forEach(k => putErr(e.el, fid(e, k), r.errors[k]));
      const rows = e.rec ? e.rows : live || [];
      Object.keys(r.pErrors || {}).forEach(i => { if (rows[i]) rowErr(rows[i], r.pErrors[i]); });
      firstBad(e); return;
    }
    if (!e.rec) { keep.arrive = d.arrive; keep.depart = d.depart || addDays(d.arrive, 1); keep.what = d.ns ? 'dia' : d.diam === 'no' ? 'stay' : 'both'; keep.house = d.house || ''; }
    close(e, true); L = L || [];
    L = L.filter(x => x.id !== r.id);
    if (r.rec && !r.off) L.push(r.rec);
    hl = r.off ? '' : r.id; render(); say(r.msg);
    if (r.off) { const m = $('#dk-msg'); m.insertAdjacentHTML('beforeend', was && was.st === 'approved' ? ` <button type="button" class="link-btn" data-dk-back="${esc(r.id)}">Вернуть</button>` : ''); }
    A.reveal($('#dk-msg'));
  }
  /** Часть сохранилась: основа для сравнения — то, что теперь на сервере; вписанное службой остаётся в полях. */
  function rebase(e, rec) {
    e.rec = rec;
    rec.ppl.forEach(p => { const row = e.rows.find(r => r.rn === p.rn) || e.rows.find(r => !r.rn && !r.del && normDoc(rowV(r).docNum) === normDoc(p.v.docNum || '-')); if (row) { row.rn = p.rn; row.old = true; row.base = Object.assign({}, p.v); row.m = !!p.m; row.g0 = !!p.g; row._h = ''; headRow(row); } });
    e.rows = e.rows.filter(r => { if (r.del && r.old && !rec.ppl.some(p => p.rn === r.rn)) { r.li.remove(); return false; } return true; });
    numRows(e); sync(e);
  }
  function rebuild(e, rec) { e.rec = rec; build(e); }
  /** Другие вкладки: списки на эти дни, календарь и анкеты устарели — догрузят свежее сами. */
  function stale(a, b) {
    const ds = [a, b].filter(Boolean).flatMap(r => [r.arrive, r.df]).filter((x, i, l) => x && l.indexOf(x) === i), B = A.boot();
    if (B && B.days) ds.forEach(x => { delete B.days[x]; });
    Object.keys(A.cards).forEach(k => { delete A.cards[k]; });
    ds.forEach(x => { delete A.admLC[x]; });
    ds.map(x => x.slice(0, 7)).filter((x, i, l) => l.indexOf(x) === i).forEach(m => A.admMcStale(m + '-01'));
    A.moved(ds);
  }
  /** Новые люди — в поиск страницы. */
  function learn(rec) {
    const I = idx(); if (!I.length) return;
    rec.ppl.forEach(p => { const v = p.v, x = [p.rn, native(v) || who(v), [v.surLat, v.nameLat].filter(Boolean).join(' '), v.email || '', v.mobile || '', String(v.mobile || '').replace(/\D/g, ''), v.birth || '', p.f || '', (CC[v.docCountry] || [''])[0] || '', v.docNum || '', '', ''];
      const i = I.findIndex(y => y[0] === p.rn); if (i < 0) I.push(x); else [1, 2, 3, 4, 6, 8, 9].forEach(j => { I[i][j] = x[j]; }); });
  }

  /* ---------- открыть и закрыть ---------- */
  function openNew() {
    let e = eds.get('new');
    if (!e) { e = newEd(null); eds.set('new', e); $('#dk-new').replaceChildren(e.el); }
    hl = ''; say(''); A.reveal(e.el);
    const f = v0(e, 'arrive') ? g0(e, 'add') : document.getElementById(fid(e, 'arrive') + '-dt') || g0(e, 'arrive');
    if (f && !A.touch()) setTimeout(() => f.focus({ preventScroll: true }), 30);
  }
  function openRec(id) {
    if (eds.has(id)) { close(eds.get(id)); return; }
    const rec = (L || []).find(r => r.id === id); if (!rec) return;
    const e = newEd(rec); eds.set(id, e);
    const a = $(`[data-dk-r="${id}"]`, pane); if (a) { a.classList.remove('is-new'); $('.dk-slot', a).appendChild(e.el); head(a, rec); }
  }
  const head = (a, rec) => { const b = $('.dk-h', a), go = $('.dk-go', a); b.setAttribute('aria-expanded', eds.has(rec.id)); go.textContent = eds.has(rec.id) ? 'Свернуть' : 'Изменить'; };
  function close(e, force) {
    if (!force && dirty(e)) { ask(e, e.rec ? 'Изменения не сохранены. Закрыть без сохранения?' : 'Запись не внесена. Закрыть и стереть вписанное?', 'Закрыть', () => close(e, true)); return; }
    eds.delete(e.id || 'new'); const a = e.el.closest('.dk-r'); e.el.remove(); if (a && e.rec) head(a, e.rec);
  }
  function ask(e, t, yes, go, mail) {
    const o = $('.dk-ask', e.el); if (o) o.remove();
    $('.dk-ft', e.el).insertAdjacentHTML('beforebegin', `<div class="dk-ask" role="group"><span>${esc(t)}</span>${mail ? '<label class="check"><input type="checkbox" data-dk-am> <span>' + esc(mail) + '</span></label>' : ''}<button type="button" class="btn btn-danger" data-dk-y>${esc(yes)}</button><button type="button" class="btn btn-ghost" data-dk-n>Нет</button></div>`);
    const b = $('.dk-ask', e.el); $('[data-dk-n]', b).addEventListener('click', () => b.remove()); $('[data-dk-y]', b).addEventListener('click', () => { const m = $('[data-dk-am]', b); go(!!(m && m.checked), b); });
    A.reveal(b);
  }
  const edOf = el => { const x = el.closest('.dk-ed'); return x && eds.get(x.dataset.dkEd); };
  const rowOf = (e, el) => { const li = el.closest('.dk-p'); return li && e.rows.find(r => r.li === li); };

  pane.addEventListener('click', async ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.admOpen) { A.admOpenPilgrim(b.dataset.admOpen); return; }
    if (b.hasAttribute('data-dk-new')) return openNew();
    if (b.hasAttribute('data-dk-again')) return load();
    if (b.dataset.dkAll !== undefined) { all = b.dataset.dkAll === '1'; A.store.set('localStorage', 'filox-desk-all', all ? '1' : ''); render(); return; }
    if (b.dataset.dkOpen) return openRec(b.dataset.dkOpen);
    if (b.dataset.dkBack) { b.disabled = true; let r; try { r = await gas('apiAdminDeskSave', [tok(), b.dataset.dkBack, { back: 1 }]); } catch (x) { r = { msg: NET_ERR }; } if (r && r.auth) return admExpired(); if (r && r.ok && r.rec) { L = (L || []).filter(x => x.id !== r.id).concat(r.rec); hl = r.id; stale(null, r.rec); render(); } say((r && r.msg) || 'Не получилось.', !(r && r.ok)); return; }
    const e = edOf(b); if (!e) return;
    if (b.hasAttribute('data-dk-save')) return save(e);
    if (b.hasAttribute('data-dk-ok')) return save(e, { approve: 1 });
    if (b.hasAttribute('data-dk-close')) return close(e);
    if (b.dataset.dkPick) return pick(e, b.dataset.dkPick);
    if (b.dataset.dkBlank !== undefined) return blank(e, g0(e, 'add').value);
    if (b.hasAttribute('data-dk-cancel')) { const n = e.rec.ppl.length, em = e.rec.ppl.some(mails);
      ask(e, (e.rec.st === 'new' ? 'Отклонить заявку ' : 'Отменить весь заезд по записи ') + e.rec.id + (n > 1 ? ' — ' + n + ' ' + ruPlural(n, 'человек', 'человека', 'человек') : '') + '?', e.rec.st === 'new' ? 'Да, отклонить' : 'Да, отменить', m => send(e, { cancel: 1, rmMail: m }), em ? (e.rec.st === 'new' ? 'Отправить письмо об отказе' : 'Отправить письмо, что заезд отменён') : ''); return; }
    const row = rowOf(e, b); if (!row) return;
    if (b.hasAttribute('data-dk-max')) { row.min = false; headRow(row); const f = $('.dk-f input', row.li); if (f && !A.touch()) f.focus({ preventScroll: true }); }
    else if (b.hasAttribute('data-dk-more')) { const m = $('.dk-more', row.li); m.hidden = !m.hidden; headRow(row); }
    else if (b.hasAttribute('data-dk-g')) { row.g = !row.g; headRow(row); numRows(e); sync(e); }
    else if (b.hasAttribute('data-dk-undel')) { row.del = false; headRow(row); numRows(e); sync(e); }
    else if (b.hasAttribute('data-dk-del')) { if (row.old) { row.del = true; headRow(row); } else { e.rows = e.rows.filter(r => r !== row); row.li.remove(); } numRows(e); sync(e); }
  });
  pane.addEventListener('change', ev => { const t = ev.target, e0 = edOf(t); if (e0 && !e0.busy) msg(e0, '');
    if (t.id === 'dk-past') { past = t.checked; L = L && !past ? L.filter(r => (r.ns ? r.arrive : r.depart) >= today()) : L; load(); return; }
    if (t.dataset && t.dataset.dkCk) { const e = edOf(t); if (e) { if (t.dataset.dkCk === 'mail') e.mail = t.checked; else e.rm = t.checked; $('.dk-ck', e.el)._h = ''; } } });
  let qT = 0;
  pane.addEventListener('input', ev => { const t = ev.target;
    if (t.id === 'dk-q') { clearTimeout(qT); qT = setTimeout(() => { q = t.value.trim(); render(); }, 150); return; }
    const e = edOf(t); if (e && !e.busy) msg(e, ''); if (e && t.id === fid(e, 'add')) suggest(e);
    const f = t.closest('.field.invalid'); if (f) { f.classList.remove('invalid'); const x = $('.err', f); if (x) x.textContent = ''; } });
  pane.addEventListener('keydown', ev => { const e = edOf(ev.target); if (!e || ev.target.id !== fid(e, 'add')) return;
    const ul = $('.dk-sg', e.el), bs = ul.hidden ? [] : $$('button', ul), i = bs.findIndex(b => b.classList.contains('is-cur'));
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { if (!bs.length) return; ev.preventDefault(); const j = (i + (ev.key === 'ArrowDown' ? 1 : bs.length - (i < 0 ? 0 : 1)) + bs.length) % bs.length; bs.forEach((b, k) => b.classList.toggle('is-cur', k === j)); bs[j].scrollIntoView({ block: 'nearest' }); }
    else if (ev.key === 'Enter') { ev.preventDefault(); const b = bs[i] || (bs.length <= 2 ? bs[0] : null); if (b) b.click(); else if (!bs.length && ev.target.value.trim()) blank(e, ev.target.value); }
    else if (ev.key === 'Escape' && !ul.hidden) { ev.preventDefault(); ul.hidden = true; } });
  document.addEventListener('pointerdown', ev => { $$('.dk-sg:not([hidden])', pane).forEach(u => { if (!u.parentNode.contains(ev.target)) u.hidden = true; }); });

  return { open() { if (L) render(); load(!!L); } };
};
