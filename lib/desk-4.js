/* Папа 26.12, 10:17 — паломническая служба, вкладка «Мои записи»: служба сама вносит паломников (по одному или группой) и меняет
   в своей записи что угодно — приезд, отъезд, архондарик, диамонитирион, лодку-такси, анкеты, кто едет — на одной странице.
   Сервер: apiAdminDesk (список), apiAdminDeskSave (всё одним вызовом; посылается только то, что изменили).
   Папа 26.12, 11:09 (просьба отца Иордана): заезд прошёл, а группа приедет позже — старая заявка находится поиском или в «Прошедших», и день меняется прямо в ней;
   «Повторить на другую дату» — та же группа новой записью. 11:20: все заявки с самого начала — «Прошедшие» и «Весь год» по месяцам, и отменённые. 11:11: список людей из письма — текст, снимок экрана, PDF, Word, Excel (apiAdminListRead).
   Папа 28.12: менять можно всё и после одобрения, и в отменённых; вместо запретов — вопрос. На каждое нажатие, которое что-то меняет, — «Вы действительно хотите…?» (A.sure),
   внизу записи видно, что изменено и ещё не сохранено; перед сохранением — список «было → станет». Письмо в консульство — PDF и на e-mail в любой день. Имя — одно, латиницей или по-гречески.
   A — нужное из основного кода страницы. Возвращает { open(), show(№ заявки) }. */
window.SPTDesk = function (A) {
  'use strict';
  const { $, $$, esc, gas, gasQ, NET_ERR, CC, fillSelects, athensYMD, normDoc, admExpired, fmtDay, addDays, ruPlural, admBusyHTML, gkUp, translit, sure } = A;
  const tok = () => A.tok(), today = () => athensYMD(new Date());
  const pane = $('#adm-desk');
  const CSS = '#adm-desk{container:dk/inline-size;display:grid;gap:14px;min-width:0;font-family:var(--f-ui)}' +
    '#adm-desk h2{margin:0}#adm-desk .btn{padding:10px 18px}' +
    '.dk-top{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between}.dk-top>div{flex:1 1 22rem;min-width:0}.dk-top p{margin:4px 0 0;color:var(--muted);font-size:.9375rem;line-height:1.45}' +
    '.dk-bar{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}.dk-bar .adm-seg{display:flex;flex-wrap:nowrap}.dk-bar .dk-q{flex:1 1 15rem;min-width:0}.dk-bar .dk-q input{width:100%}' +
    '.dk-bar .check{margin:0;display:inline-flex;gap:8px;align-items:center;font-size:.9375rem}' +
    '.dk-sum{margin:0;font-size:.9375rem;line-height:1.7}.dk-sum:empty{display:none}.dk-sum .link-btn{margin-left:10px;font-size:.9375rem}' +
    '.dk-ms{display:flex;flex-wrap:wrap;gap:6px}.dk-ms:empty{display:none}#adm-desk .dk-ms button{font:inherit;font-size:.875rem;border:1px solid var(--line);background:var(--paper);color:inherit;border-radius:999px;padding:6px 12px;min-height:36px;cursor:pointer;position:relative}#adm-desk .dk-ms button[aria-pressed="true"]{background:var(--app,var(--dome));border-color:var(--app,var(--dome));color:#fff}.dk-ms small{opacity:.75;margin-left:4px}.dk-r.is-off .dk-h b,.dk-r.is-off .dk-d{opacity:.6}' +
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
    '.dk-top .dk-tb{flex:none;display:flex;flex-wrap:wrap;gap:10px}.dk-old{border:1px solid var(--gold-ink);border-radius:10px;padding:10px 14px;display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;background:var(--gold-soft)}.dk-old p{flex:1 0 100%;margin:0;font-size:.9375rem;line-height:1.45}#adm-desk .dk-old .btn{padding:7px 14px;font-size:.9375rem}' +
    '.dk-dl{display:flex;flex-wrap:wrap;gap:2px 14px;font-size:.8125rem}.dk-dl:empty{display:none}.dk-dl .link-btn{font-size:.8125rem;padding:2px 0}' +
    '#adm-desk .dk-tx{display:block;width:100%;min-height:76px;max-height:40vh;padding:10px 12px;font:inherit;font-size:.9375rem;line-height:1.45;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink);resize:vertical;flex:1 0 100%}.dk-pq{margin:0;font-size:.875rem;color:var(--muted)}' +
    '.dk-warn{color:var(--gold-ink);font-size:.8125rem;font-weight:500}.dk-pt .dk-warn{order:9;flex:1 0 100%}.dk-rd{border:1px solid var(--line);border-radius:10px;padding:10px 14px;display:grid;gap:8px;font-size:.9375rem;line-height:1.45}.dk-rd:empty{display:none}.dk-rd p{margin:0}.dk-rd label{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center}#adm-desk .dk-rd select{min-height:38px;padding:5px 8px;font-size:.9375rem;max-width:15rem}' +
    '#adm-desk .pz{margin:0}#adm-desk .pz-drop{padding:10px 12px}#adm-desk .pz-drop .pz-t{font-size:.8125rem}' +
    '@container dk (max-width:860px){.dk-g{grid-template-columns:repeat(2,minmax(0,1fr))}.dk-f,.dk-more{grid-template-columns:repeat(2,minmax(0,1fr))}#adm-desk .dk-h{grid-template-columns:minmax(0,1fr) auto}.dk-h .dk-w,.dk-h .dk-i{grid-column:1}.dk-h .dk-d{grid-column:1}.dk-go{grid-column:2;grid-row:1 / span 3}}' +
    '@container dk (max-width:560px){.dk-g{gap:10px 12px}.dk-g .dk-w1{grid-column:1 / -1}.dk-more{grid-template-columns:minmax(0,1fr)}#adm-desk .dk-f .field{grid-column:1/-1}#adm-desk .dk-f .field:nth-child(3){grid-column:1;order:1}#adm-desk .dk-f .field:nth-child(5){grid-column:2;order:2}#adm-desk .dk-f .field:nth-child(n+6){order:4}#adm-desk .dk-f .field:nth-child(4){order:3}#adm-desk .dk-f .dt-text{padding-right:30px}.dk-ed{padding:12px 10px 14px}.dk-p{padding:10px}.dk-pt .sp{flex:1 0 100%;height:0;margin-bottom:-4px}.dk-ft .btn{flex:1 1 auto}.dk-ft .sp{display:none}#adm-desk .dk-h{padding:11px 2px}.dk-top .dk-tb,.dk-top .btn{width:100%}.dk-go{padding:5px 11px;font-size:.875rem}' +
      '#adm-desk .dk-g .dt-text{padding-right:34px}}';
  const CSS3 = '.dk-sec{display:grid;gap:10px;border-top:1px solid var(--line);padding-top:12px;min-width:0}.dk-sec>h4{margin:0;font-family:var(--f-ui);font-size:1rem;font-weight:600;color:var(--app,var(--dome))}' +
    '.dk-l{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:flex-end}.dk-l .field{flex:0 1 13rem}.dk-l .dk-cd{flex:0 1 10.5rem}.dk-ed .ier-w{margin-top:8px;gap:6px 16px}.dk-ed .ier-w .ier-ck{display:inline-flex;align-items:center;gap:8px;color:var(--ink)}#adm-desk .field .ier-ck input[type=checkbox]{width:1.25rem;height:1.25rem;min-height:0;flex:none;margin:0;padding:0}.dk-l .btn{min-height:42px}.dk-bu{align-items:center}.dk-bu p{margin:0;flex:0 1 auto;line-height:1.4}.dk-l+.dk-hint{margin-top:-2px}.dk-last{font-size:.8125rem;color:var(--muted);margin:0;line-height:1.45;overflow-wrap:anywhere}' +
    '.dk-chg{border:1px solid var(--gold-ink);background:var(--gold-soft);border-radius:10px;padding:10px 14px;font-size:.9375rem;line-height:1.5}.dk-chg:empty{display:none}.dk-chg b{font-weight:600}.dk-chg ul{margin:4px 0 0;padding:0 0 0 18px}.dk-chg li{overflow-wrap:anywhere}' +
    '.dk-pb{display:flex;flex-wrap:wrap;gap:8px 10px;border-top:1px dashed var(--line);padding-top:10px}#adm-desk .dk-pb .btn{padding:7px 14px;font-size:.9375rem}.dk-p.is-min .dk-pb,.dk-p.is-del .dk-pb{display:none}#adm-desk .dk-o{border:1px solid currentColor;color:var(--app,var(--dome));background:none;border-radius:999px;padding:5px 14px;font:inherit;font-size:.9375rem;cursor:pointer;min-height:34px}' +
    '#ar-ask-x .dk-al{text-align:left;margin:0 0 10px;padding:0 0 0 20px;font-size:1rem;line-height:1.5;max-height:42vh;overflow:auto}#ar-ask-x .dk-al li{overflow-wrap:anywhere;margin:2px 0}#ar-ask-x .dk-aw{text-align:left;border:1px solid var(--gold-ink);background:var(--gold-soft);border-radius:10px;padding:8px 12px;margin:0 0 10px;font-size:.9375rem;line-height:1.45}#ar-ask-x .dk-aw p{margin:0}#ar-ask-x .dk-aw p+p{margin-top:6px}' +
    '#ar-ask-x .check{font-family:var(--f-ui);display:flex;gap:10px;align-items:flex-start;text-align:left;margin:0 0 8px;font-size:1rem}#ar-ask-x .field{display:grid;gap:4px;text-align:left;margin:0 0 10px}#ar-ask-x .field input{min-height:44px;width:100%;padding:8px 10px;font-size:1rem}' +
    '#ar-ask-x{font-family:var(--f-ui)}#adm-desk .pz[hidden]{display:none}.dk-ar .btn{flex:none}' +
    '@container dk (max-width:560px){.dk-ar .btn{flex:1 1 auto}.dk-l .field{flex:1 1 100%}.dk-l .dk-cd{flex:1 1 8.5rem}.dk-l .btn,.dk-pb .btn{flex:1 1 100%}}';
  const st = document.createElement('style'); st.textContent = CSS + CSS3; document.head.appendChild(st);

  const HOUSES = A.ADM_HOUSES, houseTxt = c => (HOUSES.find(x => x[0] === c) || ['', ''])[1];
  const WHAT = [['both', 'Ночлег и диамонитирион'], ['stay', 'Только ночлег — диамонитирион уже есть'], ['dia', 'Только диамонитирион, без ночлега']];
  const CONS = [['', '— не нужно —'], ['mow', 'Москва'], ['spb', 'Санкт-Петербург'], ['nov', 'Новороссийск']];
  const RANK = [['lay', 'Мирянин'], ['deacon', 'Диакон'], ['priest', 'Священник'], ['monk', 'Монашествующий'], ['bishop', 'Архиерей'], ['novice', 'Послушник']];
  const F1 = [['surLat', 'Фамилия (лат. или по-гречески)', 'latin', 1], ['nameLat', 'Имя (лат. или по-гречески)', 'latin', 1], ['docNum', '№ паспорта', 'docnum', 1], ['docCountry', 'Страна паспорта', 'country3', 1], ['birth', 'Дата рождения', 'date'],
    ['mobile', 'Телефон', 'tel'], ['email', 'E-mail', 'email']];
  const F2 = [['country', 'Страна проживания', 'country'], ['city', 'Город', ''], ['profession', 'Место работы, должность', ''],
    ['rank', 'Церковный статус', 'rank'], ['clergy', 'Сан и монашеское имя', ''], ['church', 'Церковь', 'church']];
  const KEYS = F1.concat(F2).map(f => f[0]);
  const ddmm = d => (d ? fmtDay(d, { day: '2-digit', month: '2-digit' }) : ''), dmy = d => (d ? fmtDay(d, { day: '2-digit', month: '2-digit', year: 'numeric' }) : '');
  const days = (a, b) => Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 864e5);
  const isD = s => /^\d{4}-\d\d-\d\d$/.test(s || '');
  const mails = p => { const v = p.v || p; return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v.email || '').trim()); };
  const opts = (l, v) => l.map(x => `<option value="${x[0]}"${x[0] === v ? ' selected' : ''}>${esc(x[1])}</option>`).join('');
  const CYR = /[а-яёіїєґђјљњћџ]/i, lat1 = (a, b) => String(a || '').trim() || (CYR.test(b || '') ? translit(b) : gkUp(b || ''));
  const who = v => [lat1(v.surLat, v.surname), lat1(v.nameLat, v.name)].filter(Boolean).join(' ');   // имя одно — как в паспорте (Папа 28.12)
  const native = v => [v.surname, v.name].filter(Boolean).join(' ');   // прежнее написание — только для поиска
  const whatOf = r => (r.ns ? 'dia' : r.diam === 'yes' ? 'both' : 'stay');

  let L = null, inside = {}, seq = 0, per = 'now', mon = '', full = false, fullAt = 0, pre = false, q = '', all = A.store.get('localStorage', 'filox-desk-all', '') === '1', err = '', hl = '', busy = false, n0 = 0, netErr = false;
  const eds = new Map();   // открытые записи: № заявки или 'new' → { id, rec, el, rows, … }
  const stT = s => ({ approved: 'одобрена', new: 'ещё не одобрена', offer: 'предложена другая дата, ждём ответа паломника', declined: 'отменена' }[s] || '');
  const keep = { arrive: '', depart: '', what: 'both', house: '' };   // для следующей записи

  pane.innerHTML = '<div class="dk-top"><div><h2 id="adm-desk-h">Мои записи</h2><p>Внесите паломника или целую группу и меняйте что угодно и в любой день: даты, архондарик, диамонитирион, анкеты, кто едет, письмо в консульство. Перед каждым изменением система спросит.</p></div>' +
    '<div class="dk-tb"><button type="button" class="btn btn-ghost" data-dk-new="list">Список из письма</button><button type="button" class="btn btn-primary" data-dk-new>＋ Внести паломника или группу</button></div></div><div id="dk-new"></div>' +
    '<div class="dk-bar"><div class="adm-seg" role="group" aria-label="Какие записи"><button type="button" class="adm-seg-b" data-dk-all="">Внёс сам <b></b></button><button type="button" class="adm-seg-b" data-dk-all="1">Все заявки <b></b></button></div>' +
    '<div class="dk-q"><input type="search" id="dk-q" autocomplete="off" spellcheck="false" placeholder="Найти заявку, и прошедшую: фамилия, паспорт, №" aria-label="Найти в записях"></div>' +
    '</div><div class="dk-bar"><div class="adm-seg" role="group" aria-label="За какое время"><button type="button" class="adm-seg-b" data-dk-per="now">Сейчас и впереди</button><button type="button" class="adm-seg-b" data-dk-per="past">Прошедшие</button><button type="button" class="adm-seg-b" data-dk-per="year">Весь год</button></div></div><div class="dk-ms" id="dk-ms" role="group" aria-label="Месяц"></div><p class="dk-sum" id="dk-sum"></p><p class="adm-msg" id="dk-msg" aria-live="polite"></p><div id="dk-list"></div>';
  const say = (t, bad) => { const m = $('#dk-msg'); m.className = 'adm-msg' + (bad ? ' bad' : ''); m.innerHTML = t ? esc(t) : ''; };

  /* ---------- список ---------- */
  const gone = r => (r.ns ? r.arrive : r.depart) < today();
  const inPer = r => (per === 'now' ? !gone(r) && r.st !== 'declined' : per === 'past' ? gone(r) : true);
  const cnt = l => l.reduce((s, r) => s + (r.st === 'declined' ? 0 : r.ppl.filter(p => !p.g).length), 0);
  const shown = () => (L || []).filter(r => (q ? match(r) : (all || r.man) && inPer(r) && (per === 'now' || !mon || r.arrive.slice(0, 7) === mon)));
  /** Месяцы для «Прошедших» и «Всего года»; сначала — ближайший к сегодняшнему дню. */
  function months() {
    const box = $('#dk-ms'), sum = $('#dk-sum'), T = today().slice(0, 7); if (per === 'now' || q || !L || !full) { box.innerHTML = ''; sum.innerHTML = ''; return; }
    const M = {}; L.filter(r => (all || r.man) && inPer(r)).forEach(r => { const k = r.arrive.slice(0, 7); (M[k] = M[k] || []).push(r); });
    const ks = Object.keys(M).sort(); if (!M[mon]) mon = M[T] ? T : ks.filter(k => k < T).pop() || ks[0] || '';
    const ys = new Set(ks.map(k => k.slice(0, 4))).size > 1;
    box.innerHTML = ks.map(k => `<button type="button" data-dk-mon="${k}" aria-pressed="${k === mon}">${esc(fmtDay(k + '-15', { month: 'long' }))}${ys ? ' ' + k.slice(0, 4) : ''}<small>${cnt(M[k])}</small></button>`).join('');
    const l = (M[mon] || []).filter(r => r.st !== 'declined'), n = cnt(l), dm = cnt(l.filter(r => r.diam === 'yes'));
    sum.innerHTML = mon ? `<b>${esc(monT(mon))}</b>: ${n} ${ruPlural(n, 'человек', 'человека', 'человек')}, с диамонитирионом ${dm}.<button type="button" class="link-btn" data-dk-csv="${mon}">Таблица за месяц (Excel)</button><button type="button" class="link-btn" data-dk-csv="">Таблица за всё время (Excel)</button>` : '';
  }
  const monT = k => { const s = fmtDay(k + '-15', { month: 'long' }); return s.charAt(0).toUpperCase() + s.slice(1) + ' ' + k.slice(0, 4); };
  /** Таблица для Excel — из прежней вкладки «Паломники на весь год» (Папа 26.12, 11:26: «Убрать старую вкладку»). m — месяц или '' — все. */
  function csv(m) {
    const z = v => { const s = String(v == null ? '' : v).replace(/^([=+\-@])(?=\D)/, "'$1"); return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const out = [['Приезд', 'Отъезд', 'Заявка', 'Реестр №', 'Паломник', 'Страна паспорта', 'В заявке', 'Диамонитирион', 'Архондарик', 'Статус', 'Кто внёс']];
    (L || []).filter(r => (all || r.man) && inPer(r) && (!m || r.arrive.slice(0, 7) === m)).sort((a, b) => (a.arrive + a.id).localeCompare(b.arrive + b.id)).forEach(r => r.ppl.forEach(p => { const v = p.v;
      out.push([dmy(r.arrive), r.ns ? '' : dmy(r.depart), r.id, p.rn, who(v), v.docCountry ? A.regionName(v.docCountry, 'ru') : '', p.g ? 'сам не едет' : p.m ? 'подал заявку' : 'спутник', r.diam === 'yes' ? dmy(r.df) : 'нет', r.ns ? 'без ночлега' : r.h ? houseTxt(r.h) : '', { approved: 'одобрена', new: 'ждёт ответа', offer: 'предложена другая дата', declined: 'отменена' }[r.st] || '', r.man ? 'служба' : 'сам на сайте']); }));
    const name = 'palomniki-' + (m || (per === 'past' ? 'proshedshie' : 'vse')) + '.csv';
    try { const url = URL.createObjectURL(new Blob(['\ufeff' + out.map(r => r.map(z).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' })), a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); say('Таблица скачана: ' + name + ', строк — ' + (out.length - 1) + '.'); } catch (e) { say('Браузер не дал скачать файл.', true); }
  }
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
      `${r.st === 'declined' ? '<span class="dk-tag is-red">отменена</span>' : r.st === 'new' ? '<span class="dk-tag">ждёт ответа</span>' : r.st === 'offer' ? '<span class="dk-tag">предложена другая дата</span>' : ''}${inn ? '<span class="dk-tag is-in">уже в обители</span>' : ''}${r.ppl.some(p => p.f === 'red') ? '<span class="dk-tag is-red">не принимать</span>' : ''}` +
      `<small>${esc(rest.length ? rest.slice(0, 5).map(p => who(p.v) || p.rn).join(', ') + (rest.length > 5 ? '…' : '') : '')}</small></span>` +
      `<span class="dk-d">${r.ns ? esc(ddmm(r.arrive)) : esc(ddmm(r.arrive)) + ' → ' + esc(ddmm(r.depart))}<small>${esc(stay(r))}</small></span>` +
      `<span class="dk-i">${[r.h ? houseTxt(r.h) : '', r.diam === 'yes' ? 'диамонитирион с ' + ddmm(r.df) : 'без диамонитириона', boatTxt(r.boat)].filter(Boolean).map(esc).join(' · ')}<small>заявка ${esc(r.id)}</small></span>` +
      `<span class="dk-go">${eds.has(r.id) ? 'Свернуть' : 'Изменить'}</span></button>`;
  }
  function render() {
    const vis = (L || []).filter(inPer), man = vis.filter(r => r.man).length, lack = !full && (q || per !== 'now'); months();
    $$('[data-dk-per]', pane).forEach(b => b.setAttribute('aria-pressed', b.dataset.dkPer === per ? 'true' : 'false'));
    $$('[data-dk-all]', pane).forEach(b => { b.setAttribute('aria-pressed', (b.dataset.dkAll === '1') === all ? 'true' : 'false'); $('b', b).textContent = L && (per === 'now' || full) ? (b.dataset.dkAll ? vis.length : man) : ''; });
    const box = $('#dk-list'), keepEds = b => eds.forEach((e, id) => { if (id !== 'new') b.appendChild(e.el); });
    if (!L) { box.innerHTML = err ? `<p class="adm-msg bad">${esc(err)} <button type="button" class="link-btn" data-dk-again>Ещё раз</button></p>` : admBusyHTML('Загружаются записи… подождите'); return; }
    if (lack && !q && !netErr) { box.innerHTML = '<p class="dk-none">' + admBusyHTML('Загружаются все заявки… подождите') + '</p>'; keepEds(box); return; }
    let list = shown().slice().sort((a, b) => (a.arrive + a.id).localeCompare(b.arrive + b.id)), many = 0; const T = today();
    if (q && list.length > 80) { many = list.length; list = list.reverse().slice(0, 80).reverse(); }
    /* открытая запись остаётся на виду, даже если под поиск не подходит */
    eds.forEach((e, id) => { if (id !== 'new' && !list.some(r => r.id === id)) { const r = L.find(x => x.id === id) || e.rec; if (r) list.push(r); } });
    const G = [], put = (k, t, r, s) => { let g = G.find(x => x.k === k); if (!g) { g = { k, t, l: [], s: s || '' }; G.push(g); } g.l.push(r); };
    const dayT = d => fmtDay(d, { weekday: 'long', day: 'numeric', month: 'long' }) + (d.slice(0, 4) !== T.slice(0, 4) ? ' ' + d.slice(0, 4) : '') + (d === T ? ' — сегодня' : d === addDays(T, 1) ? ' — завтра' : '');
    if (q || per === 'now') {
      list.filter(r => !gone(r) && r.arrive < T).forEach(r => put('now', 'День приезда прошёл, срок ещё идёт', r));
      list.filter(r => r.arrive >= T).forEach(r => put(r.arrive, dayT(r.arrive), r));
      list.filter(gone).reverse().forEach(r => put('past' + r.arrive, dayT(r.arrive) + ' — прошёл', r));
    } else (per === 'past' ? list.slice().reverse() : list).forEach(r => put(r.arrive, dayT(r.arrive), r));
    const wait = q && !full && !netErr ? '<p class="dk-none">' + admBusyHTML('Ищу и в прошедших заявках… подождите') + '</p>' : '';
    const wrap = document.createElement('div');
    wrap.innerHTML = G.map(g => { const n = cnt(g.l);
      return `<section class="dk-day"><h3>${esc(g.t.charAt(0).toUpperCase() + g.t.slice(1))}<small>${n} ${ruPlural(n, 'человек', 'человека', 'человек')}</small></h3>` + g.l.map(r => `<article class="dk-r${r.id === hl ? ' is-new' : ''}${r.st === 'declined' ? ' is-off' : ''}" data-dk-r="${esc(r.id)}">${rowHead(r)}<div class="dk-slot"></div></article>`).join('') + '</section>'; }).join('') ||
      `<p class="dk-none">${q ? (wait ? '' : 'Ничего не нашлось — искали во всех заявках, прошедших и будущих.') : per !== 'now' ? 'Здесь пусто.' : all ? 'Заявок на ближайшие дни нет.' : 'Записей, которые Вы внесли сами, пока нет. Нажмите «＋ Внести паломника или группу». Заявки, которые паломники подали сами, — в «Все заявки».'}</p>`;
    if (wait) wrap.insertAdjacentHTML('beforeend', wait);
    if (many) wrap.insertAdjacentHTML('beforeend', `<p class="dk-none">Нашлось ${many}, показаны последние 80. Добавьте имя или № паспорта.</p>`);
    eds.forEach((e, id) => { if (id === 'new') return; const a = wrap.querySelector(`[data-dk-r="${id}"] .dk-slot`); if (a) a.appendChild(e.el); });
    const act = document.activeElement && box.contains(document.activeElement) ? document.activeElement : null;
    box.replaceChildren(...wrap.childNodes);
    if (act && act.isConnected) { try { act.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  let again = false;
  async function load(quiet, want) {
    if (busy && quiet) { again = true; return; }
    /* все заявки — тяжёлый ответ: берём, когда понадобились (и не чаще раза в минуту), а ближайшие — каждый раз */
    const pq = (per !== 'now' || !!q || !!want) && (!full || Date.now() - fullAt > 60000);
    const my = ++seq; busy = true; err = '';
    if (!L) render();
    try {
      const r = await (quiet ? gasQ : gas)('apiAdminDesk', [tok(), pq]);
      if (my !== seq) return;
      if (r && r.auth) return admExpired();
      if (!r || !r.ok) { err = (r && r.msg) || 'Не получилось.'; if (!L) render(); return; }
      { const l = r.list || [], ids = new Set(l.map(x => x.id)); L = !r.past && full && L ? l.concat(L.filter(x => !ids.has(x.id) && (gone(x) || x.st === 'declined'))) : l; if (r.past) { full = true; fullAt = Date.now(); } } netErr = false;
      if (!full && !pre) { pre = true; setTimeout(() => { if (!full && pane.offsetParent) load(true, true); }, 2500); } inside = {}; (r.inside || []).forEach(x => { inside[x] = 1; });
      eds.forEach(e => { if (e.id && !dirty(e)) { const rec = L.find(x => x.id === e.id); if (rec && JSON.stringify(rec) !== JSON.stringify(e.rec)) rebuild(e, rec); } });
      render();
    } catch (e) { if (my !== seq) return; err = NET_ERR; netErr = true; if (!L || q) render(); else if (!quiet) say(NET_ERR, true); } finally { if (my === seq) busy = false; if (again) { again = false; if ((per !== 'now' || q) && !full) load(true); } }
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
    const r = e.rec, off = r && r.st === 'declined', a = r ? r.arrive : keep.arrive, gone = r && r.arrive < today(), here = !!r && r.ppl.some(p => inside[p.rn]);
    const what = r ? whatOf(r) : keep.what, h = r ? r.h : keep.house, c = r ? String(r.c || '').split(':') : [''], cons = c[0] || '';
    e.el.innerHTML = `<div class="dk-eh"><h3>${r ? 'Запись ' + esc(r.id) : 'Новая запись'}</h3><span>${r ? esc(stT(r.st)) + ' · ' + (r.man ? 'внесена службой' : 'паломник подал заявку сам') : 'один человек или группа — в одной записи'}</span></div>` +
      (r ? '' : '<div class="pz" data-dk-pz></div>') +
      (gone && !off ? `<div class="dk-old"><p>${here ? `Приезд ${esc(dmy(r.arrive))} — они уже в обители.` : `День приезда ${esc(dmy(r.arrive))} прошёл. <b>Приедут позже</b> — выберите новый день: перейдёт вся запись, анкеты те же.`}</p>${here ? '' : [[0, 'сегодня'], [1, 'завтра'], [2, 'послезавтра']].map(x => `<button type="button" class="btn btn-ghost" data-dk-day="${esc(addDays(today(), x[0]))}">${x[1]}, ${esc(ddmm(addDays(today(), x[0])))}</button>`).join('') + '<span class="dk-hint">или другой день — в поле «Приезд»</span>'}</div>` : '') +
      (off ? `<div class="dk-old"><p>Эта заявка отменена. Её можно вернуть, поправить и сохранить (тогда она снова станет одобренной) или повторить новой записью.</p><button type="button" class="btn btn-ghost" data-dk-back="${esc(r.id)}">Вернуть на ${esc(ddmm(r.arrive))}</button><button type="button" class="btn btn-ghost" data-dk-again2>Повторить на другую дату</button></div>` : '') +
      (r && r.st === 'offer' ? '<div class="dk-old"><p>Паломнику предложена другая дата, ждём его ответа. Договорились иначе — поправьте и нажмите «Сохранить»: запись станет одобренной.</p></div>' : '') +
      `<section class="dk-sec"><h4>Когда и что нужно</h4><div class="dk-g">` + fld(fid(e, 'arrive'), 'Приезд', `<input type="date" id="${fid(e, 'arrive')}" value="${esc(a || '')}">`, '', 1) +
      fld(fid(e, 'depart'), 'Отъезд', `<input type="date" id="${fid(e, 'depart')}" value="${esc(r ? r.depart : a ? keep.depart : '')}">`, '', 1) +
      fld(fid(e, 'what'), 'Что нужно', `<select id="${fid(e, 'what')}">${opts(WHAT, what)}</select>`, 'dk-w1') +
      fld(fid(e, 'df'), 'Диамонитирион с', `<input type="date" id="${fid(e, 'df')}" value="${esc(r ? r.df || r.arrive : a || '')}"><span class="dk-dl" id="${fid(e, 'dl')}"></span>`, 'dk-w1') +
      `<p class="dk-hint" id="${fid(e, 'hint')}" style="grid-column:1/-1" aria-live="polite"></p>` +
      fld(fid(e, 'house'), 'Архондарик', `<select id="${fid(e, 'house')}">${opts([['', '— не указан —']].concat(HOUSES), h)}</select>`, 'dk-w1') +
      fld(fid(e, 'boat'), 'Лодка-такси, отплытие', `<input type="time" data-ier id="${fid(e, 'boat')}" value="${esc(r ? r.boat : '')}">`, 'dk-w1') +
      fld(fid(e, 'cm'), r && !r.man ? 'Комментарий паломника' : 'Примечание', `<input id="${fid(e, 'cm')}" maxlength="1000" autocomplete="off" value="${esc(r ? r.cm : '')}">`, 'dk-w2') + '</div></section>' +
      `<section class="dk-sec"><h4>Кто едет</h4><ol class="dk-ps"></ol>` +
      `<div class="dk-rd" data-dk-rd></div><div class="dk-add"><label for="${fid(e, 'add')}">${r ? 'Добавить ещё человека' : 'Кого вносим?'}</label><div class="dk-ar"><input type="search" id="${fid(e, 'add')}" autocomplete="off" spellcheck="false" placeholder="Начните с фамилии — или № паспорта, телефон, № реестра">` +
      `<button type="button" class="btn btn-ghost" data-dk-blank>＋ Вписать нового</button>${r ? '<button type="button" class="btn btn-ghost" data-dk-lst aria-expanded="false">Добавить списком</button>' : ''}</div><ul class="dk-sg" hidden></ul></div>${r ? '<div class="pz" data-dk-pz hidden></div>' : ''}</section>` +
      `<section class="dk-sec"><h4>Письма</h4><div class="dk-l">` + fld(fid(e, 'cons'), 'Письмо в консульство', `<select id="${fid(e, 'cons')}">${opts(CONS, cons)}</select>`) +
      fld(fid(e, 'consFrom'), 'Въезд — в письме', `<input type="date" id="${fid(e, 'consFrom')}" value="${esc(c[2] || '')}">`, 'dk-cd') +
      fld(fid(e, 'consTo'), 'Отъезд — в письме', `<input type="date" id="${fid(e, 'consTo')}" value="${esc(c[1] || '')}">`, 'dk-cd') +
      fld(fid(e, 'consDate'), 'Дата письма', `<input type="date" id="${fid(e, 'consDate')}" value="${esc(c[3] || today())}">`, 'dk-cd') +
      (r ? `<button type="button" class="btn btn-ghost" data-dk-cpdf>Скачать PDF</button>${r.st === 'approved' ? '<button type="button" class="btn btn-ghost" data-dk-cmail>Отправить паломнику</button>' : ''}` : '') + `</div><p class="dk-hint" data-dk-ch></p>` +
      (r && r.st === 'approved' && r.diam === 'yes' && r.boat ? `<div class="dk-l dk-bu"><p><b>Отдельное письмо в Бюро</b><br>${esc(boatTxt(r.boat))} · диамонитирион с ${esc(dmy(r.df))}</p><button type="button" class="btn btn-ghost" data-dk-bpdf>Скачать PDF</button><button type="button" class="btn btn-ghost" data-dk-bsend>Отправить в Бюро</button></div>` : '') +
      (r && r.st === 'approved' ? `<div class="dk-l"><button type="button" class="btn btn-ghost" data-dk-okmail>Отправить письмо об одобрении ещё раз</button></div>` : '') +
      (r && r.sent ? `<p class="dk-last">Последнее по записи: ${esc(r.sent)}</p>` : '') + `<div class="dk-ck"></div></section>` +
      `<div class="dk-chg" data-dk-chg aria-live="polite"></div><p class="adm-msg" data-dk-m aria-live="polite"></p>` +
      `<div class="dk-ft"><button type="button" class="btn btn-primary" data-dk-save>${r ? 'Сохранить' : 'Внести'}</button>${r && r.st === 'new' ? '<button type="button" class="btn btn-primary" data-dk-ok>Сохранить и одобрить</button>' : ''}` +
      `<button type="button" class="btn btn-ghost" data-dk-close>Закрыть</button><span class="sp"></span>${r && !off ? '<button type="button" class="btn btn-ghost" data-dk-again2>Повторить на другую дату</button><button type="button" class="btn btn-ghost dk-x" data-dk-cancel>' + (r.st === 'new' ? 'Отклонить заявку' : 'Отменить заезд') + '</button>' : ''}</div>`;
    e.rows = []; e.mail = true; e.rm = false; e.ok = [];
    if (r) r.ppl.forEach(p => addRow(e, { rn: p.rn, v: p.v, m: p.m, g: p.g, f: p.f, old: 1, min: 1 }));
    A.initPersonFields(e.el);
    numRows(e);
    const pz = $('[data-dk-pz]', e.el);
    if (pz) zone(e, pz);
    const len = r && !r.ns ? days(r.arrive, r.depart) : 1;
    const A1 = g0(e, 'arrive'), D1 = g0(e, 'depart'), F = g0(e, 'df'), K = g0(e, 'consTo');
    if (c[1] && r && c[1] !== (r.ns ? addDays(r.arrive, 1) : r.depart)) K.dataset.t = '1';   // день отъезда поставили отдельно — за записью не идёт
    if (c[2]) g0(e, 'consFrom').dataset.t = '1';
    g0(e, 'consFrom').addEventListener('change', () => { g0(e, 'consFrom').dataset.t = '1'; if (isD(v0(e, 'consFrom')) && !(v0(e, 'consTo') > v0(e, 'consFrom'))) { K.value = addDays(v0(e, 'consFrom'), 1); K.dataset.t = '1'; } sync(e); });
    g0(e, 'consDate').addEventListener('change', () => { if (!isD(v0(e, 'consDate'))) g0(e, 'consDate').value = today(); sync(e); });
    A1.addEventListener('change', () => { const x = A1.value; if (!isD(x)) return sync(e);
      if (!D1.dataset.t) D1.value = addDays(x, len); else if (D1.value <= x) D1.value = addDays(x, 1);
      if (!F.dataset.t && (!r || r.df === r.arrive || !r.df || F.value > x)) F.value = x; dfLinks(e); sync(e); });
    D1.addEventListener('change', () => { D1.dataset.t = '1'; sync(e); }); F.addEventListener('change', () => { F.dataset.t = '1'; dfLinks(e); sync(e); }); K.addEventListener('change', () => { K.dataset.t = '1'; sync(e); });
    ['what', 'house', 'boat', 'cons', 'cm'].forEach(k => g0(e, k).addEventListener('change', () => sync(e)));
    sync(e);
  }
  /* Папа 30.12: порт Иериссос — другая сторона Афона, галочка вместо времени */
  function isIer(t) { return /^Иериссос/.test(String(t || '')); }
  function boatTxt(t) { return String(t || '').split(', ').filter(Boolean).map(x => (/^\d/.test(x) ? 'лодка-такси ' : isIer(x) ? 'порт ' : '') + x).join(', '); }
  /** Приезд перенесли, а диамонитирион был заказан раньше: оставить прежний (уже на Афоне) или новый — с дня приезда. Видно, что получится, и меняется одним нажатием. */
  function dfLinks(e) {
    const r = e.rec, el = g0(e, 'dl'); if (!el) return;
    const a = v0(e, 'arrive'), f = v0(e, 'df');
    el.innerHTML = !r || r.diam !== 'yes' || !r.df || a === r.arrive || !isD(a) ? '' : f === r.df ? `<span>прежний, заново не заказываем</span><button type="button" class="link-btn" data-dk-df="${esc(a)}">новый, с ${esc(ddmm(a))}</button>` :
      `<span>новый — попадёт в список для Бюро</span>${r.df <= a ? `<button type="button" class="link-btn" data-dk-df="${esc(r.df)}">оставить прежний, с ${esc(ddmm(r.df))}</button>` : ''}`;
  }
  const g0 = (e, k) => $('#' + CSS_(fid(e, k)), e.el);
  const v0 = (e, k) => { const el = g0(e, k); if (el && el.type === 'time') return el.getAttribute('value') || ''; return el ? String(el.value || '').trim() : ''; };
  /** Подсказка о ночах, какие поля нужны, галочки писем. */
  function sync(e) {
    const a = v0(e, 'arrive'), d = v0(e, 'depart'), w = v0(e, 'what'), r = e.rec;
    const show = (k, on) => { const el = g0(e, k); if (el) el.closest('.field').hidden = !on; };
    show('depart', w !== 'dia'); show('house', w !== 'dia'); show('df', w !== 'stay');
    const n = isD(a) && isD(d) ? days(a, d) : 0, h = g0(e, 'hint');
    h.innerHTML = w === 'dia' ? 'Койку не занимает, архондарик их не ждёт.' : n === 1 ? 'Одна ночь.' : n > 1 && n <= 366 ? `${n} ${ruPlural(n, 'ночь', 'ночи', 'ночей')} — <b>благословение игумена на ${n} ${ruPlural(n, 'день', 'дня', 'дней')}</b> (до ${esc(ddmm(d))}).` : 'Приезд и отъезд — для всех, кто в этой записи.';
    /* письмо в консульство: день отъезда — как в записи, пока его не поменяли отдельно */
    const ks = v0(e, 'cons'), K = g0(e, 'consTo'), kd = w === 'dia' ? (isD(a) ? addDays(a, 1) : '') : d;
    if (K && !K.dataset.t && isD(kd) && K.value !== kd) K.value = kd;
    const KF = g0(e, 'consFrom'); if (KF && !KF.dataset.t && isD(a) && KF.value !== a) KF.value = a;
    ['consFrom', 'consTo', 'consDate'].forEach(k => show(k, !!ks)); ['cpdf', 'cmail'].forEach(k => { const b = $('[data-dk-' + k + ']', e.el); if (b) b.hidden = !ks; });
    const kh = $('[data-dk-ch]', e.el); if (kh) kh.textContent = !ks ? 'Нужно для визы — выберите консульство.' : !r || r.st === 'new' ? 'Даты в письме можно поставить любые. Уйдёт паломнику вложением к письму об одобрении.' : r.st === 'approved' ? 'Даты в письме можно поставить любые. PDF — скачать или сразу отправить паломнику на e-mail.' : '';
    /* письма */
    const revive = !!r && (r.st === 'declined' || r.st === 'offer');
    const ch = diff(e), live = e.rows.filter(x => !x.del), newP = live.filter(x => !x.old), moved = !!r && (ch.arrive !== undefined || (ch.df !== undefined && ch.df !== r.df));
    const del = e.rows.some(x => x.del && x.old), em = live.some(x => mails(rowV(x))), ck = $('.dk-ck', e.el);
    const T = [];
    if (!r || r.st === 'new') T.push(em ? ['mail', 'Отправить паломнику письмо об одобрении' + (live.length > 1 ? ' (каждому, у кого есть e-mail)' : '')] : ['', live.length ? 'Письма не будет: e-mail не указан' : '']);
    else if (moved || revive) T.push(em ? ['mail', revive ? 'Отправить паломнику письмо об одобрении' : 'Отправить письмо с новой датой'] : ['', 'Письма не будет: e-mail не указан']);
    else if (newP.length) T.push(newP.some(x => mails(rowV(x))) ? ['mail', 'Отправить письмо тому, кого добавили'] : ['', '']);
    if (del) T.push(['rm', 'Отправить письмо об отмене тому, кого убираем']);
    const html = T.filter(x => x[1]).map(x => (x[0] ? `<label class="check"><input type="checkbox" data-dk-ck="${x[0]}"${(x[0] === 'mail' ? e.mail : e.rm) ? ' checked' : ''}><span>${esc(x[1])}</span></label>` : `<p class="dk-hint">${esc(x[1])}</p>`)).join('');
    if (ck._h !== html) { ck.innerHTML = html; ck._h = html; }
    if (e.info) info(e);
    chg(e);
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
    const row = { n: ++n0, rn: o.rn || '', base: Object.assign({}, o.base || o.v || {}), old: !!o.old, m: !!o.m || (!e.rec && !e.rows.length), g: !!o.g, g0: !!o.g, warn: o.warn || [], f: o.f || '', del: false, e };
    row.p = 'dk-' + e.k + '-p' + row.n + '-';
    if (!row.old && !row.rn) row.base = {};   // новый человек: всё, что вписано, — новое
    const li = document.createElement('li'); li.className = 'dk-p'; li.dataset.dkP = row.n; row.li = li;
    const v = o.v || {};
    row.min = !!o.min;
    li.innerHTML = `<div class="dk-pt"></div><div class="dk-f">${F1.map(f => fld(rid(row, f[0]), f[1], inp(rid(row, f[0]), f, v[f[0]]), '', f[3])).join('')}</div><div class="dk-more">${F2.map(f => fld(rid(row, f[0]), f[1], inp(rid(row, f[0]), f, v[f[0]]))).join('')}</div><div class="dk-pb"></div>`;
    fillSelects(li);
    $$('select[data-v]', li).forEach(s => { const x = s.dataset.v; $$('option', s).forEach(q2 => { if (/^ZZ/.test(q2.value) && q2.value !== x) q2.remove(); }); if (x && !$$('option', s).some(q2 => q2.value === x)) s.insertAdjacentHTML('beforeend', `<option value="${esc(x)}">${esc(A.regionName(x, 'ru'))}</option>`); s.value = x; });
    e.rows.push(row); $('.dk-ps', e.el).appendChild(li); headRow(row); numRows(e);
    li.addEventListener('input', () => { row.warn = []; headRow(row); syncSoon(e); }); li.addEventListener('change', ev => { const t = ev.target;
      if (t && t.dataset.kind === 'latin' && /[а-яёіїєґђјљњћџ]/i.test(t.value)) t.value = translit(t.value, A.isSrb(t));
      headRow(row); sync(e); });
    return row;
  }
  let sT = 0; function syncSoon(e) { clearTimeout(sT); sT = setTimeout(() => sync(e), 250); }
  const rowV = row => { const o = {}; KEYS.forEach(k => { const el = $('#' + CSS_(rid(row, k)), row.li); let x = el ? String(el.value || '').trim() : ''; if (k === 'docNum') x = normDoc(x); if (k === 'surLat' || k === 'nameLat') x = gkUp(x); if (k === 'email') x = x.toLowerCase(); o[k] = x; }); return o; };
  const rowSet = row => { const v = rowV(row), o = {}; KEYS.forEach(k => { let b = String(row.base[k] || '').trim(); if (k === 'docNum') b = normDoc(b); if (k === 'surLat' || k === 'nameLat') b = gkUp(b); if (k === 'email') b = b.toLowerCase(); if (v[k] !== b) o[k] = v[k]; }); return o; };
  function headRow(row) {
    const v = rowV(row), t = $('.dk-pt', row.li), nm = who(v) || (row.rn ? 'реестр ' + row.rn : 'Новый паломник'), inn = inside[row.rn];
    const h = `<b><span class="dk-n"></span>${esc(nm)}</b>` + (row.old ? '' : row.rn ? '<small>уже есть в реестре</small>' : '<small>новая анкета</small>') + (row.g ? '<small>сам не едет</small>' : '') + (row.f === 'red' ? '<span class="dk-tag is-red">⚑ не принимать</span>' : '') + (inn ? '<span class="dk-tag is-in">уже в обители</span>' : '') + (row.warn.length && !row.del ? `<span class="dk-warn">проверьте: ${esc(row.warn.join('; '))}</span>` : '') +
      (row.min && !row.del ? `<small class="dk-mi">${[[(CC[v.docCountry] || [''])[0], v.docNum].filter(Boolean).join(' '), v.birth ? dmy(v.birth) : '', v.mobile, v.email].filter(Boolean).map(esc).join(' · ') || 'паспорт не указан'}</small>` : '') + '<span class="sp"></span>' +
      (row.del ? '<small class="dk-x">будет убран, когда сохраните</small><button type="button" class="dk-o" data-dk-undel>Оставить</button>' : `<button type="button" class="dk-o" data-dk-max aria-expanded="${!row.min}">${row.min ? 'Изменить' : 'Свернуть'}</button>`);
    const b = (row.m ? `<button type="button" class="btn btn-ghost" data-dk-g>${row.g ? 'Едет сам' : 'Сам не едет'}</button>` : '') + (row.m && row.g ? '' : '<button type="button" class="btn btn-ghost dk-x" data-dk-del>Убрать из записи</button>') +
      (row.rn ? `<button type="button" class="btn btn-ghost" data-adm-open="${esc(row.rn)}">Вся анкета и история (№ ${esc(row.rn)})</button>` : '');
    if (row._h !== h) { t.innerHTML = h; row._h = h; numRows(row.e); }
    if (row._b !== b) { $('.dk-pb', row.li).innerHTML = b; row._b = b; }
    row.li.classList.toggle('is-del', row.del); row.li.classList.toggle('is-min', row.min);
  }
  function numRows(e) { let i = 0; const ph = $('.dk-ph', e.el); if (ph) ph.hidden = !e.rows.length; const lb = $('.dk-add label', e.el); if (lb) lb.textContent = e.rows.length ? 'Едет ещё кто-то? Добавьте' : 'Кого вносим?'; e.rows.forEach(r => { const s = $('.dk-n', r.li); if (s) s.textContent = r.del || r.g ? '' : (++i) + '. '; }); }
  /* ---------- список из письма и паспорта по фото ---------- */
  const MAXP = 31;   // столько человек в одной записи принимает сервер
  const nk = s => gkUp(s).replace(/[^A-ZΑ-Ω]/g, '');
  function zone(e, box) {
    const o = { fn: 'apiAdminListRead', tok, auth: admExpired, area: e.el, doc: d => { e.bag = e.bag || []; e.bag.push(d); clearTimeout(e.bT); e.bT = setTimeout(() => { const l = e.bag; e.bag = []; place(e, l); }, 60); return ''; } };
    A.pzMount(box, o);
    const touch = A.touch(), dz = $('.pz-drop', box);
    $('b', dz).textContent = e.rec ? 'Добавить списком' : 'Список из письма или паспорта';
    $('.pz-t', dz).textContent = touch ? 'Скопируйте письмо и вставьте его ниже — или выберите снимок экрана, фото паспортов, PDF, Word, Excel. Система заполнит всё сама, Вам останется проверить.' :
      'Скопируйте письмо (Ctrl+C) и вставьте сюда (Ctrl+V). Можно снимок экрана, фото паспортов, PDF, Word или Excel — вставить или перетащить. Система заполнит всё сама, Вам останется проверить.';
    $('.pz-btns', dz).insertAdjacentHTML('beforebegin', `<textarea class="dk-tx" data-dk-tx rows="3" spellcheck="false" aria-label="Текст письма со списком" placeholder="Вставьте сюда текст письма: имена, паспорта, даты"></textarea>`);
    $('.pz-btns', dz).insertAdjacentHTML('afterbegin', '<button type="button" class="btn btn-primary" data-dk-read hidden>Заполнить по этому тексту</button>');
    const files = l => { l = Array.from(l || []).filter(f => f && f.size); const off = l.filter(isOff), im = l.filter(f => !isOff(f)); if (im.length) A.pzGo(o, box, im); off.forEach(f => office(e, box, f)); };
    $$('[data-pz-f]', box).forEach(x => { const n = x.cloneNode(); if (!n.hasAttribute('capture')) { n.accept = 'image/*,application/pdf,.docx,.xlsx,.txt,.csv'; const lb = x.closest('label'); lb.classList.remove('btn-primary'); lb.classList.add('btn-ghost'); lb.firstChild.textContent = 'Выбрать файл'; } x.replaceWith(n); n.addEventListener('change', () => { files(n.files); n.value = ''; }); });
    e.files = files; if (!e.zn) e.el.addEventListener('drop', ev => { const l = ev.dataTransfer && Array.from(ev.dataTransfer.files || []); if (!l || !l.some(isOff)) return; ev.preventDefault(); ev.stopImmediatePropagation(); $('.pz', e.el).classList.remove('is-over'); e.files(l); }, true); e.zn = true;
    const tx = $('[data-dk-tx]', box);
    tx.addEventListener('input', () => { $('[data-dk-read]', box).hidden = tx.value.trim().length < 12; });
    tx.addEventListener('paste', ev => { const s = ev.clipboardData && ev.clipboardData.getData('text/plain') || ''; if (s.trim().length < 12) return;   // Excel и Word кладут и текст, и картинку — берём текст
      ev.stopPropagation(); setTimeout(() => { $('[data-dk-read]', box).hidden = false; readText(e, tx.value); }, 30); });
  }
  const isOff = f => /\.(docx|xlsx|xlsm|txt|csv|doc|xls|rtf|odt|eml)$/i.test(f.name || '') || /^text\//.test(f.type || '');
  /* вставили снимок экрана (или письмо, когда курсор не в поле) — читаем; открыто несколько записей — та, где курсор, или новая */
  document.addEventListener('paste', ev => {
    const cd = ev.clipboardData; if (!pane.offsetParent || !cd) return;
    const x = ev.target && ev.target.closest ? ev.target : null, own = x && edOf(x), e = own || eds.get('new') || (eds.size === 1 ? Array.from(eds.values())[0] : null); if (!e || !e.files) return;
    const s = cd.getData('text/plain') || '';
    if (s.trim().length >= 12) {
      if (x && x.closest('input, textarea, select, [contenteditable]')) return;
      if (s.trim().length < 20) return;
      const tx = $('[data-dk-tx]', e.el); ev.preventDefault(); ev.stopImmediatePropagation(); tx.value = s; $('[data-dk-read]', e.el).hidden = false; readText(e, s); return;
    }
    let fs = Array.from(cd.files || []); if (!fs.length) fs = Array.from(cd.items || []).filter(z => z.kind === 'file').map(z => z.getAsFile()).filter(Boolean);
    if (!fs.length) return;
    ev.preventDefault(); ev.stopImmediatePropagation(); e.files(fs);
  }, true);
  const line = (e, t, cls) => { const li = document.createElement('li'); li.className = cls || 'is-read'; li.textContent = t; const ul = $('.pz-st', e.el), z = $('[data-dk-pz]', e.el); if (z && z.hidden) { z.hidden = false; const q = $('[data-dk-lst]', e.el); if (q) q.setAttribute('aria-expanded', 'true'); } if (ul) { ul.prepend(li); while (ul.children.length > 8) ul.lastElementChild.remove(); } return li; };
  async function readText(e, s, name) {
    s = String(s || '').trim(); if (s.length < 5 || e.rd) return;
    const btn = $('[data-dk-read]', e.el), li = line(e, name ? 'Читаю ' + name + '…' : 'Читаю письмо… это занимает от 10 секунд до минуты'); e.rd = true; const box = $('[data-dk-pz]', e.el); box.classList.add('is-busy'); if (btn) { btn.disabled = true; btn.classList.add('is-spin', 'is-spin-rel'); }
    let r = null; try { r = await gas('apiAdminListRead', [tok(), [{ type: 'text/plain', data: s.slice(0, 40000), name: name || 'письмо' }]]); } catch (x) { r = { ok: false, msg: NET_ERR }; }
    e.rd = false; box.classList.remove('is-busy'); if (btn) { btn.disabled = false; btn.classList.remove('is-spin', 'is-spin-rel'); }
    if (r && r.auth) return admExpired();
    const f = r && r.ok && r.files && r.files[0];
    if (!f || !f.ok || !f.docs || !f.docs.length) { li.className = 'is-bad'; li.textContent = (f && f.msg) || (r && r.msg) || 'Не получилось прочитать. Нажмите «Заполнить по этому тексту» ещё раз.'; return; }
    li.className = f.part ? 'is-bad' : 'is-ok'; li.textContent = (f.part ? f.msg + ' ' : '✓ ') + 'Прочитано: ' + f.docs.length + ' ' + ruPlural(f.docs.length, 'человек', 'человека', 'человек');
    await place(e, f.docs);
  }
  /* Word и Excel — это zip с текстом внутри: достаём текст прямо в браузере */
  async function office(e, box, f) {
    const nm = f.name || 'файл'; let s = '';
    try {
      if (/\.(docx|xlsx|xlsm)$/i.test(nm)) s = await offText(f); else if (/\.(doc|xls|rtf|odt)$/i.test(nm)) { line(e, nm + ' — старый вид файла. Откройте его, выделите список, скопируйте и вставьте в поле.', 'is-bad'); return; } else s = await f.text();
    } catch (x) { s = ''; }
    if (s.trim().length < 5) { line(e, nm + ' — не получилось открыть. Откройте файл, скопируйте список и вставьте его в поле.', 'is-bad'); return; }
    const tx = $('[data-dk-tx]', box); if (tx) { tx.value = s.trim(); $('[data-dk-read]', box).hidden = false; }
    await readText(e, s, nm);
  }
  async function offText(f) {
    const b = new Uint8Array(await f.arrayBuffer()), dv = new DataView(b.buffer), td = new TextDecoder(); let p = b.length - 22; while (p >= 0 && dv.getUint32(p, true) !== 0x06054b50) p--; if (p < 0) return '';
    const n = dv.getUint16(p + 10, true), Z = {}; let c = dv.getUint32(p + 16, true);
    for (let i = 0; i < n; i++) { const nl = dv.getUint16(c + 28, true), xl = dv.getUint16(c + 30, true), cl = dv.getUint16(c + 32, true); Z[td.decode(b.subarray(c + 46, c + 46 + nl))] = [dv.getUint16(c + 10, true), dv.getUint32(c + 20, true), dv.getUint32(c + 42, true)]; c += 46 + nl + xl + cl; }
    const get = async k => { const z = Z[k]; if (!z) return null; const o = z[2] + 30 + dv.getUint16(z[2] + 26, true) + dv.getUint16(z[2] + 28, true), d = b.slice(o, o + z[1]); const u = z[0] ? await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : td.decode(d); return new DOMParser().parseFromString(u, 'application/xml'); };
    const tag = (x, k) => Array.from(x.getElementsByTagNameNS('*', k));
    const doc = await get('word/document.xml');
    if (doc) return tag(doc, 'p').map(x => { const s = tag(x, '*').map(y => (y.localName === 't' ? y.textContent : y.localName === 'tab' ? '\t' : y.localName === 'br' ? '\n' : '')).join(''); const cell = x.parentNode && x.parentNode.localName === 'tc' ? x.parentNode : null; return s + (cell && cell.nextElementSibling && cell.nextElementSibling.localName === 'tc' ? '\t' : '\n'); }).join('');
    const ss = await get('xl/sharedStrings.xml'), S = ss ? tag(ss, 'si').map(x => tag(x, 't').map(y => y.textContent).join('')) : [], sty = await get('xl/styles.xml'), F = {};
    if (sty) { const cf = {}; tag(sty, 'numFmt').forEach(x => { cf[x.getAttribute('numFmtId')] = x.getAttribute('formatCode') || ''; }); const xf = tag(sty, 'cellXfs')[0]; if (xf) Array.from(xf.children).forEach((x, i) => { const id = +x.getAttribute('numFmtId'); F[i] = (id >= 14 && id <= 17) || id === 22 || /[dy]/i.test(String(cf[id] || '').replace(/"[^"]*"|\[[^\]]*\]/g, '')); }); }
    let out = ''; const sh = Object.keys(Z).filter(k => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort((x, y) => parseInt(x.match(/\d+/)[0], 10) - parseInt(y.match(/\d+/)[0], 10)).slice(0, 4);
    for (const k of sh) { const d = await get(k); tag(d, 'row').forEach(r => { const row = tag(r, 'c').map(x => { const y = x.getAttribute('t'), v = tag(x, 'v')[0], z = v ? v.textContent : ''; if (y === 's') return S[+z] || ''; if (y === 'inlineStr') return tag(x, 't').map(q2 => q2.textContent).join(''); if (F[x.getAttribute('s')] && +z > 1000 && +z < 80000) return new Date(Date.UTC(1899, 11, 30) + Math.floor(+z) * 864e5).toISOString().slice(0, 10); return z; }); if (row.some(Boolean)) out += row.join('\t') + '\n'; }); }
    return out;
  }
  /** Прочитанных — в запись: по дням приезда; кто уже есть в реестре — оттуда. Другие дни (и сверх 31 человека) — следующей записью. */
  async function place(e, docs) {
    const T = today(), G = [];
    docs.forEach(d => { const k = [d.a || '', d.d || '', d.m || ''].join('|'); let x = G.find(y => y.k === k); if (!x) { x = { k, a: d.a || '', d: d.d || '', m: d.m || '', l: [] }; G.push(x); } x.l.push(d); });
    const first = G.shift(), have = e.rows.filter(r => !r.del).length, room = Math.max(0, MAXP - have);
    if (first.l.length > room) G.unshift(Object.assign({}, first, { l: first.l.splice(room) }));
    e.queue = (e.queue || []).concat(G);
    /* даты */
    let note = '';
    if (!e.rec) {
      const set = (k, v) => { const el = g0(e, k); if (el && isD(v)) { el.value = v; el.dataset.t = '1'; } };
      if (isD(first.a) && (!v0(e, 'arrive') || !have || !g0(e, 'arrive').dataset.t)) { set('arrive', first.a); const dd = isD(first.d) && first.d > first.a ? first.d : addDays(first.a, 1); g0(e, 'depart').value = dd; set('df', isD(first.m) && first.m <= first.a ? first.m : first.a); if (!isD(first.m)) delete g0(e, 'df').dataset.t; if (!isD(first.d)) delete g0(e, 'depart').dataset.t; }
      if (isD(first.a) && first.a < T) note = 'День приезда в письме (' + dmy(first.a) + ') уже прошёл — поставьте правильный.';
    } else if (isD(first.a) && first.a !== v0(e, 'arrive')) note = 'В письме другой день приезда — ' + dmy(first.a) + '. Дата этой записи не изменена.';
    /* кто из них уже в реестре: тот же паспорт или то же имя и день рождения */
    const lat = d => { const tr = x => (/[а-яёіїєґђјљњћџ]/i.test(x) ? translit(x) : gkUp(x)); if (!d.surLat && !d.nameLat && (d.surname || d.name)) { d.surLat = tr(d.surname || ''); d.nameLat = tr(d.name || ''); d.tr = 1; } return d; };
    const I = idx(), hit = d => { const doc = normDoc(d.docNum || ''); return (doc && I.find(x => normDoc(x[9] || '') === doc)) || (d.birth && I.find(x => x[6] === d.birth && (nk(x[2]) === nk(d.surLat + d.nameLat) || (d.surname && x[12] && nk(translit(x[12])) === nk(translit([d.surname, d.name, d.patronymic].filter(Boolean).join(' '))))))) || null; };
    const L1 = first.l.map(d => { lat(d); return { d, h: hit(d) }; }), want = L1.filter(x => x.h && !(A.cards[x.h[0]] && A.cards[x.h[0]].r.v)).map(x => x.h[0]).filter((x, i, l) => l.indexOf(x) === i).slice(0, 40);
    if (want.length) { try { const r = await gas('apiAdminCards', [tok(), want]); if (r && r.ok) Object.keys(r.cards || {}).forEach(k => { A.cards[k] = { at: Date.now(), r: r.cards[k] }; }); } catch (x) { /* возьмём из письма: сервер всё равно узнает по паспорту */ } }
    let was = 0, twice = 0;
    L1.forEach(({ d, h }) => {
      const doc = normDoc(d.docNum || '');
      if (e.rows.some(r => !r.del && ((h && r.rn === h[0]) || (doc && normDoc(rowV(r).docNum) === doc)))) { twice++; return; }
      const iso = A.pzP3(d.issuer), w = (d.warn || []).slice();
      const v = { surLat: d.surLat, nameLat: d.nameLat, docNum: doc, docCountry: iso, birth: d.birth || '', mobile: d.phone || '', email: d.email || '', rank: d.rank || '', clergy: d.clergy || '', city: d.city || '' };
      const c = h && A.cards[h[0]] && A.cards[h[0]].r;
      if (c && c.v) {   // есть в реестре: его анкета, пустое — из письма; новый паспорт — из письма, с пометкой
        const m = Object.assign({}, c.v); Object.keys(v).forEach(k => { if (v[k] && !m[k]) m[k] = v[k]; });
        if (doc && c.v.docNum && normDoc(c.v.docNum) !== doc) { m.docNum = doc; if (iso) m.docCountry = iso; w.push('новый паспорт — в реестре был ' + c.v.docNum); }
        was++; addRow(e, { rn: h[0], base: c.v, v: m, f: c.flag, min: !!(m.surLat && m.nameLat && m.docNum && m.docCountry), warn: w });
      } else {
        if (d.tr) w.unshift('латиница составлена с русского — сверьте с паспортом');
        addRow(e, { v, min: !!(v.surLat && v.nameLat && v.docNum && v.docCountry), warn: w });
      }
    });
    e.info = { was, twice, note, n: L1.length - twice }; e.rows.forEach(r => headRow(r)); dfLinks(e); sync(e); info(e);
    const rd = $('[data-dk-rd]', e.el); if (rd) A.reveal(rd);
  }
  /** Что получилось из письма, чего не хватает и кто внесётся следующей записью. */
  function info(e) {
    const el = $('[data-dk-rd]', e.el); if (!el) return;
    const i = e.info, no = e.rows.filter(r => !r.del && !rowV(r).docCountry), qn = (e.queue || []).reduce((s, x) => s + x.l.length, 0);
    const chk = e.rows.filter(r => !r.del && r.warn.length).length, P = [];
    if (i) P.push(`<p>Заполнено: <b>${i.n} ${ruPlural(i.n, 'человек', 'человека', 'человек')}</b>${i.was ? ', из них уже были в реестре: ' + i.was : ''}${i.twice ? '. Повторы пропущены: ' + i.twice : ''}. Сверьте с письмом и нажмите «${e.rec ? 'Сохранить' : 'Внести'}».${chk ? ' <span class="dk-warn">Есть пометки «проверьте» — ' + chk + '.</span>' : ''}</p>`);
    if (i && i.note) P.push(`<p class="dk-warn">${esc(i.note)}</p>`);
    if (qn) P.push(`<p>Ещё из письма: ${e.queue.map(x => x.l.length + ' ' + ruPlural(x.l.length, 'человек', 'человека', 'человек') + (x.a ? ' на ' + ddmm(x.a) : '')).join(', ')}. ${e.rec ? 'Их внесите новой записью.' : 'Они откроются следующей записью, когда нажмёте «Внести».'}</p>`);
    if (i && no.length > 1) P.push(`<label>Страна паспорта не указана — ${no.length} ${ruPlural(no.length, 'человек', 'человека', 'человек')}. Поставить всем: <select data-dk-cc data-kind="country3"></select></label>`);
    const h = P.join(''); if (el._h === h) return; el._h = h; el.innerHTML = h; fillSelects(el); $$('option', el).forEach(o => { if (/^ZZ/.test(o.value)) o.remove(); });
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
    ul.innerHTML = list.map(p => `<li><button type="button" data-dk-pick="${esc(p.regnum)}"><b>${esc(p.lat || p.name || '—')}</b>${p.flag === 'red' ? '<span class="dk-tag is-red">⚑ не принимать</span>' : ''}<small>${[p.birth ? dmy(p.birth) : '', [p.code, p.doc].filter(Boolean).join(' '), p.mobile, 'реестр ' + p.regnum].filter(Boolean).map(esc).join(' · ')}</small></button></li>`).join('') +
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
    else if (s) { const w = s.split(/\s+/), ru = /[а-яёіїєґђјљњћџ]/i.test(s), tr = ru ? translit : gkUp; v.surLat = tr(w[0]); v.nameLat = tr(w.slice(1).join(' ')); }
    const row = addRow(e, { v }); const el = g0(e, 'add'); if (el) { el.value = ''; $('.dk-sg', e.el).hidden = true; } sync(e);
    const f = $('#' + CSS_(rid(row, !v.surLat ? 'surLat' : !v.nameLat ? 'nameLat' : 'docNum')), row.li); if (f) f.focus();
  }

  /* ---------- сохранить ---------- */
  function diff(e) {
    const r = e.rec, d = {};
    const w = v0(e, 'what'), x = { arrive: v0(e, 'arrive'), depart: v0(e, 'depart'), what: w, df: v0(e, 'df'), house: v0(e, 'house'), boat: v0(e, 'boat'), cons: v0(e, 'cons'), consTo: v0(e, 'consTo'), consFrom: v0(e, 'consFrom'), consDate: v0(e, 'consDate'), cm: v0(e, 'cm') };
    if (!r) return x;
    if (x.arrive !== r.arrive) d.arrive = x.arrive;
    if (w !== 'dia' && x.depart !== r.depart) d.depart = x.depart;
    if (w !== whatOf(r)) d.what = w;
    if (w !== 'stay' && (x.df !== r.df || (d.arrive !== undefined && whatOf(r) !== 'stay'))) d.df = x.df;   // приезд перенесли — день диамонитириона называем явно
    if (w !== 'dia' && x.house !== r.h) d.house = x.house;
    if (x.boat !== r.boat) d.boat = x.boat;
    { const k = ck(x.cons, x.consTo, x.consFrom, x.consDate, x.arrive); if (k !== ck(...ca(r), r.arrive) && e.pdfc !== k) { d.cons = x.cons; d.consTo = x.consTo; d.consFrom = x.consFrom; d.consDate = x.consDate && x.consDate !== today() ? x.consDate : ''; } }
    if (x.cm !== r.cm) d.cm = x.cm;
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
  /** Что изменено, словами: «Приезд: 05.01.2027 → 07.01.2027». Одно и то же видно внизу записи и в вопросе перед сохранением. */
  function tell(e) {
    const r = e.rec, o = [], ar = (n, a, b) => o.push(`<b>${esc(n)}:</b> ${esc(a || 'нет')} → ${esc(b || 'нет')}`), wT = k => (WHAT.find(x => x[0] === k) || ['', ''])[1], cT = k => (CONS.find(x => x[0] === k && k) || ['', ''])[1];
    if (!r) return o;
    const d = changes(e);
    if (d.arrive !== undefined) ar('Приезд', dmy(r.arrive), dmy(d.arrive));
    if (d.depart !== undefined) ar('Отъезд', r.ns ? '' : dmy(r.depart), dmy(d.depart));
    if (d.what !== undefined) ar('Что нужно', wT(whatOf(r)), wT(d.what));
    if (d.df !== undefined && d.df !== r.df) ar('Диамонитирион с', dmy(r.df), dmy(d.df));
    if (d.house !== undefined) ar('Архондарик', houseTxt(r.h), houseTxt(d.house));
    if (d.boat !== undefined) { const p = x => !x || /^\d\d:\d\d$/.test(x); if (p(r.boat) && p(d.boat)) ar('Лодка-такси', r.boat, d.boat); else ar('Письмо в Бюро', boatTxt(r.boat) || 'общее, на паром', boatTxt(d.boat) || 'общее, на паром'); }
    if (d.cons !== undefined) { const c = ca(r), w = (n, t, f, z, a) => cT(n) + (n ? (isD(f) && f !== a ? ', въезд ' + dmy(f) : '') + (isD(t) ? ', отъезд ' + dmy(t) : '') + (isD(z) && z !== today() ? ', дата письма ' + dmy(z) : '') : ''); ar('Письмо в консульство', w(c[0], c[1], c[2], c[3], r.arrive), w(d.cons, d.consTo, d.consFrom, d.consDate, v0(e, 'arrive'))); }
    if (d.cm !== undefined) ar(r.man ? 'Примечание' : 'Комментарий', r.cm, d.cm);
    if (d.guide !== undefined) o.push(`<b>${esc(who(rowV(e.rows.find(x => x.m) || e.rows[0])))}:</b> ${d.guide ? 'сам не едет' : 'едет сам'}`);
    (d.set || []).forEach(s => { const row = e.rows[s.i], n = who(row.base) || 'реестр ' + row.rn; Object.keys(s.d).forEach(k => { const f = F1.concat(F2).find(x => x[0] === k), show = v => (k === 'birth' ? dmy(v) : f[2] === 'country3' || f[2] === 'country' ? (v ? A.regionName(v, 'ru') : '') : f[2] === 'rank' ? (RANK.find(x => x[0] === v) || ['', ''])[1] : v); ar(n + ', ' + f[1].replace(/ \(.*/, '').toLowerCase(), show(row.base[k]), show(s.d[k])); }); });
    (d.add || []).forEach(x => o.push('<b>Добавить:</b> ' + esc(who(rowV(e.rows[x.i])) || 'новый паломник')));
    e.rows.forEach(x => { if (x.del && x.old) o.push('<b>Убрать:</b> ' + esc(who(rowV(x)) || 'реестр ' + x.rn)); });
    return o;
  }
  function chg(e) {
    const el = $('[data-dk-chg]', e.el); if (!el) return;
    const l = e.rec ? tell(e) : [], h = l.length ? `<b>Изменено, но ещё не сохранено:</b><ul>${l.map(x => '<li>' + x + '</li>').join('')}</ul><button type="button" class="link-btn" data-dk-reset>Вернуть всё, как было</button>` : '';
    if (el._h !== h) { el.innerHTML = h; el._h = h; }
  }
  /** Необычное — не запрет, а строка в вопросе: код правила (его ждёт сервер) и слова. */
  function odd(e, d) {
    const r = e.rec, T = today(), o = [], x = { a: v0(e, 'arrive'), dp: v0(e, 'depart'), w: v0(e, 'what'), df: v0(e, 'df') }, live = e.rows.filter(z => !z.del), nm = z => who(rowV(z)) || 'новый паломник';
    if (r && r.st === 'declined' && Object.keys(d).some(k => k !== 'set')) o.push(['st', 'Заявка отменена. Если сохранить, она снова станет одобренной.']);
    if (r && r.st === 'offer' && Object.keys(d).some(k => k !== 'set')) o.push(['st', 'Паломник ещё не ответил на предложенную дату. Если сохранить, запись станет одобренной — ждать ответа уже не будем.']);
    if (x.a < T && (!r || d.arrive !== undefined)) o.push(['past', 'День приезда ' + dmy(x.a) + ' уже прошёл.']);
    else if (r && x.a < T && d.depart !== undefined && x.dp < T) o.push(['past', 'День отъезда ' + dmy(x.dp) + ' уже прошёл.']);
    if (r && x.a < T && d.add) o.push(['past', 'Добавляете человека в запись на прошедший день.']);
    if (x.w !== 'stay' && (!r || d.df !== undefined || d.what !== undefined || d.arrive !== undefined)) { if (x.df > x.a) o.push(['df', 'Диамонитирион начинается позже дня приезда.']); else if (x.df < T && !(r && x.df === r.df)) o.push(['df', 'День диамонитириона ' + dmy(x.df) + ' уже прошёл — Бюро его не выдаст задним числом.']); }
    const F = { nameLat: 'имени', docNum: '№ паспорта', docCountry: 'страны паспорта' };
    live.forEach(z => { if (z.g) return; const v = rowV(z), miss = Object.keys(F).filter(k => !v[k]).map(k => F[k]); if (miss.length && (!z.rn || (x.w !== 'stay' && (!z.old || d.what !== undefined)))) o.push(['need', nm(z) + ': нет ' + miss.join(', ') + (x.w !== 'stay' ? ' — без этого Бюро не выдаст диамонитирион' : '') + '.']); if (z.f === 'red' && !z.old) o.push(['red', nm(z) + ' — отметка «Не принимать».']); });
    if (r && live.concat(e.rows.filter(z => z.del)).some(z => inside[z.rn]) && (d.arrive !== undefined || d.del || (d.what === 'dia'))) o.push(['inside', 'Кто-то из этой записи уже заселён в архондарике — там его данные не меняются, при необходимости выпишите его в архондарике.']);
    return o;
  }
  const dirty = e => (e.rec ? Object.keys(changes(e)).length > 0 : e.rows.length > 0 || !!v0(e, 'cm'));
  const msg = (e, t, bad) => { const m = $('[data-dk-m]', e.el); if (m) { m.className = 'adm-msg' + (bad ? ' bad' : ''); m.textContent = t || ''; } };
  function clearErr(e) { $$('.err', e.el).forEach(x => { x.textContent = ''; }); $$('.field.invalid', e.el).forEach(x => x.classList.remove('invalid')); }
  function putErr(root, id, t) { const el = $('#' + CSS_(id) + '-err', root); if (!el) return false; el.textContent = t; const f = el.closest('.field'); f.classList.add('invalid'); return true; }
  const rowErr = (row, errs) => { row.min = false; Object.keys(errs || {}).forEach(k => { if (KEYS.indexOf(k) >= 0) putErr(row.li, rid(row, k), errs[k]); }); headRow(row); };
  function check(e) {
    const x = { arrive: v0(e, 'arrive'), depart: v0(e, 'depart'), what: v0(e, 'what'), df: v0(e, 'df') }, T = today(); let bad = 0;
    const er = (k, t) => { bad++; putErr(e.el, fid(e, k), t); };
    if (!isD(x.arrive)) er('arrive', 'Укажите дату');
    if (x.what !== 'dia') { if (!isD(x.depart)) er('depart', 'Укажите дату'); else if (isD(x.arrive) && x.depart <= x.arrive) er('depart', 'Позже дня приезда'); else if (isD(x.arrive) && days(x.arrive, x.depart) > 366) er('depart', 'Не больше года'); }
    if (x.what !== 'stay' && !isD(x.df)) er('df', 'Укажите дату');
    if (v0(e, 'cons') && isD(x.arrive) && !(v0(e, 'consTo') > (v0(e, 'consFrom') || x.arrive))) er('consTo', 'Позже дня въезда');
    const docs = {};
    e.rows.forEach(row => { if (row.del) return; const v = rowV(row), o = {}, s = row.rn ? rowSet(row) : v;
      if (!v.surLat && !(row.old && !('surLat' in s))) o.surLat = 'Заполните';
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
    if (live.length === 1 && live[0].g) { msg(e, 'Сам не едет — впишите тех, кто едет.', true); return; }
    if (!live.length) { msg(e, e.rec ? 'В записи никого не остаётся — тогда нажмите «Отменить заезд».' : 'Впишите, кто едет.', true); const a = g0(e, 'add'); if (a) a.focus(); return; }
    if (live.length > MAXP) { msg(e, 'В одной записи — не больше ' + MAXP + ' человек. Уберите лишних и внесите их второй записью.', true); return; }
    if (!check(e)) { msg(e, 'Проверьте отмеченные поля.', true); firstBad(e); return; }
    let d;
    if (e.rec) {
      d = changes(e);
      if (!Object.keys(d).length && !o.approve) { msg(e, 'Ничего не изменено.'); return; }
      if (o.approve) d.approve = 1;
    } else {
      const x = diff(e);
      d = { arrive: x.arrive, depart: x.what === 'dia' ? '' : x.depart, diam: x.what === 'stay' ? 'no' : 'yes', ns: x.what === 'dia', df: x.what === 'stay' ? '' : x.df, house: x.what === 'dia' ? '' : x.house, boat: x.boat, cons: x.cons, consTo: x.consTo, consFrom: x.consFrom === x.arrive ? '' : x.consFrom, consDate: x.consDate === today() ? '' : x.consDate, cm: x.cm, mail: e.mail, guide: live[0].g,
        ppl: live.map(row => (row.rn ? { rn: row.rn, set: rowSet(row) } : { v: Object.fromEntries(Object.entries(rowV(row)).filter(z => z[1])) })) };
    }
    const O = odd(e, d), ck = $$('.dk-ck .check', e.el).map(l => [$('input', l).checked, l.textContent.trim()]);
    if (!o.sure) {
      const n = live.filter(z => !z.g).length, x = e.rec ? tell(e) : [`<b>Приезд:</b> ${esc(dmy(d.arrive))}${d.ns ? '' : ', <b>отъезд:</b> ' + esc(dmy(d.depart))}`, `<b>Кто:</b> ${esc(live.filter(z => !z.g).map(z => who(rowV(z)) || 'реестр ' + z.rn).join(', '))}`,
        `<b>Диамонитирион:</b> ${d.diam === 'yes' ? 'заказать с ' + esc(dmy(d.df)) : 'не нужен'}${d.ns ? ', без ночлега' : ''}`].concat(d.house ? ['<b>Архондарик:</b> ' + esc(houseTxt(d.house))] : [], d.boat ? [/^\d\d:\d\d$/.test(d.boat) ? '<b>Лодка-такси:</b> ' + esc(d.boat) : '<b>Отдельное письмо в Бюро:</b> ' + esc(boatTxt(d.boat))] : [], d.cons ? ['<b>Письмо в консульство:</b> ' + esc((CONS.find(z => z[0] === d.cons) || ['', ''])[1])] : [], d.cm ? ['<b>Примечание:</b> ' + esc(d.cm)] : []);
      const yes = await sure(e.rec ? (o.approve ? 'Вы действительно хотите одобрить заявку ' + e.rec.id + '?' : 'Вы действительно хотите сохранить изменения в записи ' + e.rec.id + '?') : 'Вы действительно хотите внести ' + n + ' ' + ruPlural(n, 'человека', 'человек', 'человек') + '?', e.rec ? (o.approve ? 'Да, одобрить' : 'Да, сохранить') : 'Да, внести',
        (x.length ? '<ul class="dk-al">' + x.map(z => '<li>' + z + '</li>').join('') + '</ul>' : '') + (O.length ? '<div class="dk-aw"><p><b>Обратите внимание</b></p>' + O.map(z => '<p>' + esc(z[1]) + '</p>').join('') + '</div>' : '') +
        ck.map(z => `<p class="dk-aw">${z[0] ? '✉ ' + esc(z[1].replace(/^Отправить/, 'Уйдёт')) : esc(z[1].replace(/^Отправить/, 'Не уйдёт'))}</p>`).join(''));
      if (!yes) { msg(e, 'Ничего не сохранено.'); return; }
    }
    e.ok = (o.ok || []).concat(O.map(z => z[0])).filter((z, i, l) => l.indexOf(z) === i); d.ok = e.ok;
    if (e.rec) { d.mail = e.mail; d.rmMail = e.rm; }
    if (o.srbOk) d.srbOk = true;
    await send(e, d, live, o);
  }
  async function send(e, d, live, o) {
    o = o || {};
    e.busy = true; e.el.setAttribute('aria-busy', 'true');
    const bs = $$('.dk-ft button, .dk-l button, .dk-pt button, .dk-pb button', e.el); bs.forEach(b => { b.disabled = true; }); const go = $(d.approve ? '[data-dk-ok]' : d.cancel ? '[data-dk-cancel]' : '[data-dk-save]', e.el); if (go) go.classList.add('is-spin', 'is-spin-rel');
    let r = null; const was = e.rec;
    try { r = await gas('apiAdminDeskSave', [tok(), e.id, d]); } catch (x) { r = { ok: false, msg: 'Ответ не пришёл — связь или сервер занят. Возможно, запись уже сохранилась: список ниже сейчас обновится. Проверьте его, прежде чем нажимать ещё раз.' }; setTimeout(() => load(true), 1500); }
    e.busy = false; e.el.removeAttribute('aria-busy'); bs.forEach(b => { b.disabled = false; }); if (go) go.classList.remove('is-spin', 'is-spin-rel');
    if (r && r.auth) return admExpired();
    if (!r) r = { ok: false, msg: 'Не получилось.' };
    if (r.quota && r.quota.months) A.admSetQuota(r.quota);
    if (r.inside) { inside = {}; r.inside.forEach(x => { inside[x] = 1; }); }
    if (r.rec || r.off) stale(was, r.rec);
    if (r.rec) learn(r.rec);
    if (!r.ok) {
      if (r.rec && e.rec) { const i = (L || []).findIndex(x => x.id === r.rec.id); if (i >= 0) L[i] = r.rec; if (r.part) rebase(e, r.rec); }
      if (r.srbAsk && r.srb) { A.admSrbPop(r.srb, 'Всё равно сохранить', () => save(e, { srbOk: true, sure: 1, ok: e.ok, approve: d.approve })); return; }
      /* сервер нашёл, о чём спросить: квота, письмо в Бюро уже ушло, вторая заявка на тот же день… — не запрет */
      if (r.soft && (d.ok || []).indexOf(r.soft) < 0) {
        msg(e, r.msg, true);
        if (await sure(String(r.msg || '').replace(/\.?$/, '.') + ' Всё равно сделать?', 'Да, всё равно')) { const ok = (d.ok || []).concat(r.soft); if (d.cancel || d.back) return send(e, Object.assign({}, d, { ok }), live, o); e.ok = ok; return save(e, { sure: 1, ok, srbOk: d.srbOk, approve: d.approve }); }
        return;
      }
      msg(e, r.msg || 'Не получилось.', true);
      Object.keys(r.errors || {}).forEach(k => putErr(e.el, fid(e, k), r.errors[k]));
      const rows = e.rec ? e.rows : live || [];
      Object.keys(r.pErrors || {}).forEach(i => { if (rows[i]) rowErr(rows[i], r.pErrors[i]); });
      firstBad(e); return;
    }
    if (!e.rec) { keep.arrive = d.arrive; keep.depart = d.depart || addDays(d.arrive, 1); keep.what = d.ns ? 'dia' : d.diam === 'no' ? 'stay' : 'both'; keep.house = d.house || ''; }
    const next = !e.rec && e.queue && e.queue.length ? e.queue : null;
    close(e, true); L = L || [];
    L = L.filter(x => x.id !== r.id);
    if (r.rec && (!r.off || full)) L.push(r.rec);   // отменённая остаётся в поиске и в «Весь год»
    hl = r.off ? '' : r.id; render(); say(r.msg);
    if (r.off) { const m = $('#dk-msg'); m.insertAdjacentHTML('beforeend', was && was.st === 'approved' ? ` <button type="button" class="link-btn" data-dk-back="${esc(r.id)}">Вернуть</button>` : ''); }
    if (next) {   // остальные из того же письма — следующей записью
      const n = newEd(null); eds.set('new', n); $('#dk-new').replaceChildren(n.el); ['arrive', 'depart', 'df'].forEach(k => { g0(n, k).value = ''; });
      place(n, next.flatMap(x => x.l)); say(r.msg + ' Ниже — следующие из того же письма.'); return;
    }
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
    rec.ppl.forEach(p => { const v = p.v, x = [p.rn, who(v), who(v), v.email || '', v.mobile || '', String(v.mobile || '').replace(/\D/g, ''), v.birth || '', p.f || '', (CC[v.docCountry] || [''])[0] || '', v.docNum || '', '', '', native(v).toUpperCase() === who(v) ? '' : native(v)];
      const i = I.findIndex(y => y[0] === p.rn); if (i < 0) I.push(x); else [1, 2, 3, 4, 6, 8, 9].forEach(j => { I[i][j] = x[j]; }); });
  }

  /* ---------- открыть и закрыть ---------- */
  async function again2(src) {
    const o = eds.get('new'); if (o && dirty(o)) { A.reveal(o.el); msg(o, 'Сначала внесите или закройте эту запись — потом повторите ту.', true); return; }
    if (!await sure('Вы действительно хотите повторить запись ' + src.rec.id + ' на другую дату?', 'Да, повторить', '<p>Та же группа откроется новой записью. Прежняя останется как была. Ничего не сохранится, пока не нажмёте «Внести».</p>')) return;
    if (o) close(o, true);
    const k = Object.assign({}, keep), r = src.rec; Object.assign(keep, { arrive: '', depart: '', what: whatOf(r), house: r.h });
    const e = newEd(null); Object.assign(keep, k); eds.set('new', e); $('#dk-new').replaceChildren(e.el);
    r.ppl.forEach(p => addRow(e, { rn: p.rn, v: p.v, f: p.f, g: p.g && p.m, min: true })); if (r.man) g0(e, 'cm').value = r.cm; sync(e);
    close(src, true); msg(e, ''); say('Та же группа — новой записью. Прежняя (' + r.id + ', ' + dmy(r.arrive) + ') остаётся как была. Поставьте день приезда.'); A.reveal(e.el);
    const f = document.getElementById(fid(e, 'arrive') + '-dt') || g0(e, 'arrive'); if (f && !A.touch()) setTimeout(() => f.focus({ preventScroll: true }), 30);
  }
  /** Открыть запись по номеру заявки — из анкеты и из «Паломников на день». */
  async function show(id) {
    q = id; $('#dk-q').value = id; netErr = false; render();
    if (!(L || []).some(r => r.id === id)) { full = false; fullAt = 0; again = false; busy = false; await load(!!L, true); }
    if (!(L || []).some(r => r.id === id)) { say('Заявка ' + id + ' не нашлась.', true); return; }
    if (!eds.has(id)) openRec(id); const e = eds.get(id); if (e) A.reveal(e.el);
  }
  function openNew(list) {
    let e = eds.get('new');
    if (!e) { e = newEd(null); eds.set('new', e); $('#dk-new').replaceChildren(e.el); }
    hl = ''; say(''); A.reveal(e.el);
    const f = list ? $('[data-dk-tx]', e.el) : v0(e, 'arrive') ? g0(e, 'add') : document.getElementById(fid(e, 'arrive') + '-dt') || g0(e, 'arrive');
    if (f && !A.touch()) setTimeout(() => f.focus({ preventScroll: true }), 30);
  }
  function openRec(id) {
    if (eds.has(id)) { close(eds.get(id)); return; }
    const rec = (L || []).find(r => r.id === id); if (!rec) return;
    const e = newEd(rec); eds.set(id, e);
    const a = $(`[data-dk-r="${id}"]`, pane); if (a) { a.classList.remove('is-new'); $('.dk-slot', a).appendChild(e.el); head(a, rec); }
  }
  const head = (a, rec) => { const b = $('.dk-h', a), go = $('.dk-go', a); b.setAttribute('aria-expanded', eds.has(rec.id)); go.textContent = eds.has(rec.id) ? 'Свернуть' : 'Изменить'; };
  async function close(e, force) {
    if (!force && dirty(e) && !await sure(e.rec ? 'Изменения не сохранены. Закрыть без сохранения?' : 'Запись не внесена. Закрыть и стереть вписанное?', 'Да, закрыть', e.rec ? '<ul class="dk-al">' + tell(e).map(x => '<li>' + x + '</li>').join('') + '</ul>' : '', 1)) return;
    eds.delete(e.id || 'new'); const a = e.el.closest('.dk-r'); e.el.remove(); if (a && e.rec) head(a, e.rec);
  }
  window.addEventListener('beforeunload', ev => { if (Array.from(eds.values()).some(e => !e.busy && dirty(e))) { ev.preventDefault(); ev.returnValue = ''; } });
  /* письмо в консульство одной строкой — для сравнения: город:отъезд:въезд (если не день приезда):дата (если не сегодня) */
  const ca = r => { const c = String((r && r.c) || '').split(':'); return [c[0] || '', c[1] || '', c[2] || '', c[3] || '']; };
  const ck = (city, to, from, date, arr) => city ? [city, to, from === arr ? '' : from || '', date === today() ? '' : date || ''].join(':') : '';
  /** Письмо в консульство: PDF или на e-mail; письмо об одобрении ещё раз. Берётся то, что сохранено, — несохранённое сначала сохраняют. */
  async function letter(e, k, b) {
    const r = e.rec, city = v0(e, 'cons'), dep = v0(e, 'consTo'), fr = v0(e, 'consFrom') || r.arrive, dt = v0(e, 'consDate') || today(), only = Object.keys(changes(e)).filter(x => !/^cons/.test(x)), cn = (CONS.find(x => x[0] === city) || ['', ''])[1];
    clearErr(e); msg(e, '');
    if (k !== 'ok' && !city) { putErr(e.el, fid(e, 'cons'), 'Выберите консульство'); return; }
    if (k !== 'ok' && !(dep > fr)) { putErr(e.el, fid(e, 'consTo'), 'Позже дня въезда'); return; }
    if (only.length) { msg(e, 'Сначала сохраните изменения: в письмо идёт то, что сохранено.', true); return; }
    const n = r.ppl.filter(p => !p.g).length, ppl = esc(r.ppl.filter(p => !p.g).map(p => who(p.v)).join(', ')); let to = '';
    if (k === 'mail') {
      const x = `<ul class="dk-al"><li><b>Консульство:</b> ${esc(cn)}</li><li><b>В письме — въезд:</b> ${esc(dmy(fr))}, <b>отъезд:</b> ${esc(dmy(dep))}</li><li><b>Дата письма:</b> ${esc(dmy(dt))}</li><li><b>Кто:</b> ${ppl}</li></ul><div class="field"><label for="dk-to">На какой e-mail</label><input type="email" id="dk-to" value="${esc(r.em || ((r.ppl.find(p => mails(p)) || { v: {} }).v.email || ''))}" autocomplete="off" spellcheck="false"></div>`;
      if (!await sure('Вы действительно хотите отправить письмо в консульство паломнику?', 'Да, отправить', x)) return;
      to = String(($('#dk-to') || {}).value || '').trim();
    } else if (k === 'ok' && !await sure('Вы действительно хотите ещё раз отправить письмо об одобрении?', 'Да, отправить', `<p>Уйдёт на ${esc(r.em || 'e-mail паломника')}${n > 1 ? ' и каждому спутнику, у кого есть e-mail' : ''}: ${esc(dmy(r.arrive))}${r.ns ? '' : ' – ' + esc(dmy(r.depart))}.${r.c ? ' Письмо в консульство — вложением.' : ''}</p>`)) return;
    const bs = $$('.dk-l button, .dk-ft button', e.el); bs.forEach(x => { x.disabled = true; }); b.classList.add('is-spin', 'is-spin-rel'); e.busy = true;
    let q; try { q = await (k === 'pdf' ? gas('apiAdminConsulPdf', [tok(), r.id, { city, depart: dep, from: fr, date: dt }]) : gas('apiAdminDeskLetter', [tok(), r.id, k === 'ok' ? { k: 'ok' } : { k: 'cons', city, depart: dep, from: fr, date: dt, to }])); } catch (x) { q = { msg: k === 'pdf' ? NET_ERR : 'Ответ не пришёл. Письмо могло уйти — посмотрите строку «Последнее по записи», прежде чем отправлять ещё раз.' }; }
    e.busy = false; bs.forEach(x => { x.disabled = false; }); b.classList.remove('is-spin', 'is-spin-rel');
    if (q && q.auth) return admExpired();
    if (q && q.ok && k === 'pdf') {
      try { const s = atob(q.b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const url = URL.createObjectURL(new Blob([u], { type: 'application/pdf' })), a = document.createElement('a'); a.href = url; a.download = q.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); } catch (x) { msg(e, 'Браузер не дал скачать файл.', true); return; }
      e.pdfc = ck(city, dep, fr, dt, r.arrive); sync(e);
      msg(e, 'Письмо в консульство (' + q.cityName + ') скачано: ' + q.count + ' ' + ruPlural(q.count, 'человек', 'человека', 'человек') + ', ' + dmy(q.arrive) + ' – ' + dmy(q.depart) + (q.date ? ', дата письма ' + dmy(q.date) : '') + '.' + (q.warn && q.warn.length ? ' Проверьте: ' + q.warn.join('; ') + '.' : '')); return;
    }
    if (q && q.rec) { const i = (L || []).findIndex(x => x.id === q.rec.id); if (i >= 0) L[i] = q.rec; rebuild(e, q.rec); }
    msg(e, (q && q.msg) || 'Не получилось.', !(q && q.ok)); if (q && q.errors && q.errors.cons) putErr(e.el, fid(e, 'cons'), q.errors.cons);
  }
  /** Папа 30.12: отдельное письмо в Бюро (лодка-такси, порт Иериссос, доверенность) — скачать или отправить прямо отсюда. */
  async function bureau(e, k, b) {
    const r = e.rec; msg(e, '');
    if (Object.keys(changes(e)).length) { msg(e, 'Сначала сохраните изменения: в письмо идёт то, что сохранено.', true); return; }
    if (k === 'send' && !await sure('Вы действительно хотите отправить это письмо в Бюро паломников сейчас?', 'Да, отправить', `<ul class="dk-al"><li><b>Письмо:</b> ${esc(boatTxt(r.boat))}</li><li><b>Диамонитирион с:</b> ${esc(dmy(r.df))}</li><li><b>Кто:</b> ${esc(r.ppl.filter(p => !p.g).map(p => who(p.v)).join(', '))}</li></ul><p>Если не отправлять сейчас, письмо уйдёт само, вместе с остальными письмами на этот день.</p>`)) return;
    const bs = $$('.dk-l button, .dk-ft button', e.el); bs.forEach(x => { x.disabled = true; }); b.classList.add('is-spin', 'is-spin-rel'); e.busy = true;
    let q; try { q = await gas(k === 'pdf' ? 'apiAdminListPdf' : 'apiAdminSendList', [tok(), r.df, r.id]); } catch (x) { q = { msg: k === 'pdf' ? NET_ERR : 'Ответ не пришёл. Письмо могло уйти — посмотрите вкладку «Диамонитирионы», прежде чем отправлять ещё раз.' }; }
    e.busy = false; bs.forEach(x => { x.disabled = false; }); b.classList.remove('is-spin', 'is-spin-rel');
    if (q && q.auth) return admExpired();
    if (q && q.b64) { try { saveFile(q); } catch (x) { msg(e, 'Браузер не дал скачать файл.', true); return; } msg(e, 'Письмо в Бюро скачано: ' + q.count + ' ' + ruPlural(q.count, 'человек', 'человека', 'человек') + '.'); return; }
    msg(e, (q && q.msg) || 'Не получилось.', !(q && q.ok));
  }
  function saveFile(q) { const s = atob(q.b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const url = URL.createObjectURL(new Blob([u], { type: 'application/pdf' })), a = document.createElement('a'); a.href = url; a.download = q.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); }
  const edOf = el => { const x = el.closest('.dk-ed'); return x && eds.get(x.dataset.dkEd); };
  const rowOf = (e, el) => { const li = el.closest('.dk-p'); return li && e.rows.find(r => r.li === li); };

  pane.addEventListener('click', async ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.admOpen) { A.admOpenPilgrim(b.dataset.admOpen); return; }
    if (b.hasAttribute('data-dk-new')) return openNew(b.dataset.dkNew === 'list');
    if (b.hasAttribute('data-dk-again')) return load();
    if (b.dataset.dkAll !== undefined) { all = b.dataset.dkAll === '1'; A.store.set('localStorage', 'filox-desk-all', all ? '1' : ''); render(); return; }
    if (b.dataset.dkPer) { per = b.dataset.dkPer; mon = ''; netErr = false; if (q) { q = ''; $('#dk-q').value = ''; } if (per !== 'now' && !full) { render(); load(); } else { render(); if (per !== 'now') load(true); } return; }
    if (b.dataset.dkCsv !== undefined) return csv(b.dataset.dkCsv);
    if (b.dataset.dkMon) { mon = b.dataset.dkMon; render(); return; }
    if (b.dataset.dkOpen) return openRec(b.dataset.dkOpen);
    if (b.dataset.dkBack) { { const x = (L || []).find(z => z.id === b.dataset.dkBack); if (!await sure('Вы действительно хотите вернуть запись ' + b.dataset.dkBack + '?', 'Да, вернуть', x ? `<p>${esc(x.ppl.map(p => who(p.v)).join(', '))} — снова ждём ${esc(dmy(x.arrive))}. Письмо паломнику не уходит.</p>` : '')) return; } b.disabled = true; b.classList.add('is-spin', 'is-spin-rel'); let r; try { r = await gas('apiAdminDeskSave', [tok(), b.dataset.dkBack, { back: 1 }]); } catch (x) { r = { msg: NET_ERR }; } if (r && r.auth) return admExpired(); if (r && r.ok && r.rec) { L = (L || []).filter(x => x.id !== r.id).concat(r.rec); hl = r.id; stale(null, r.rec); const x = eds.get(r.id); if (x) close(x, true); render(); } if (b.isConnected) { b.disabled = false; b.classList.remove('is-spin', 'is-spin-rel'); } say((r && r.msg) || 'Не получилось.', !(r && r.ok)); return; }
    const e = edOf(b); if (!e) return;
    if (b.hasAttribute('data-dk-save')) return save(e);
    if (b.hasAttribute('data-dk-ok')) return save(e, { approve: 1 });
    if (b.hasAttribute('data-dk-close')) return close(e);
    if (b.hasAttribute('data-dk-read')) return readText(e, $('[data-dk-tx]', e.el).value);
    if (b.hasAttribute('data-dk-again2')) return again2(e);
    if (b.hasAttribute('data-dk-lst')) { const z = $('[data-dk-pz]', e.el); z.hidden = !z.hidden; b.setAttribute('aria-expanded', String(!z.hidden)); if (!z.hidden && !A.touch()) $('[data-dk-tx]', z).focus({ preventScroll: true }); return; }
    if (b.hasAttribute('data-dk-cpdf')) return letter(e, 'pdf', b);
    if (b.hasAttribute('data-dk-cmail')) return letter(e, 'mail', b);
    if (b.hasAttribute('data-dk-okmail')) return letter(e, 'ok', b);
    if (b.hasAttribute('data-dk-bpdf')) return bureau(e, 'pdf', b);
    if (b.hasAttribute('data-dk-bsend')) return bureau(e, 'send', b);
    if (b.hasAttribute('data-dk-reset')) { if (await sure('Вы действительно хотите вернуть всё, как было?', 'Да, вернуть', '<ul class="dk-al">' + tell(e).map(x => '<li>' + x + '</li>').join('') + '</ul>')) rebuild(e, e.rec); return; }
    if (b.dataset.dkDay) { if (!await sure('Вы действительно хотите перенести приезд на ' + dmy(b.dataset.dkDay) + '?', 'Да, перенести', '<p>Сохранится, когда нажмёте «Сохранить».</p>')) return; const el = g0(e, 'arrive'); el.value = b.dataset.dkDay; el.dispatchEvent(new Event('change', { bubbles: true })); return; }
    if (b.dataset.dkDf) { if (!await sure('Вы действительно хотите диамонитирион с ' + dmy(b.dataset.dkDf) + '?', 'Да', '<p>Сохранится, когда нажмёте «Сохранить».</p>')) return; const el = g0(e, 'df'); el.value = b.dataset.dkDf; el.dispatchEvent(new Event('change', { bubbles: true })); return; }
    if (b.dataset.dkPick) return pick(e, b.dataset.dkPick);
    if (b.dataset.dkBlank !== undefined) return blank(e, g0(e, 'add').value);
    if (b.hasAttribute('data-dk-cancel')) { const r = e.rec, nw = r.st === 'new', em = r.ppl.some(mails) || r.em;
      if (!await sure(nw ? 'Вы действительно хотите отклонить заявку ' + r.id + '?' : 'Вы действительно хотите отменить заезд по записи ' + r.id + '?', nw ? 'Да, отклонить' : 'Да, отменить', `<ul class="dk-al"><li><b>Приезд:</b> ${esc(dmy(r.arrive))}</li><li><b>Кто:</b> ${esc(r.ppl.map(p => who(p.v)).join(', '))}</li></ul>` + (em ? `<label class="check"><input type="checkbox" id="dk-am"> <span>${nw ? 'Отправить письмо об отказе' : 'Отправить письмо, что заезд отменён'}</span></label>` : ''), 1)) return;
      send(e, { cancel: 1, rmMail: !!($('#dk-am') || {}).checked }); return; }
    const row = rowOf(e, b); if (!row) return;
    const nm = who(rowV(row)) || 'этого человека', later = '<p>Сохранится, когда нажмёте «Сохранить».</p>';
    if (b.hasAttribute('data-dk-max')) { row.min = !row.min; headRow(row); const f = $('.dk-f input', row.li); if (!row.min && f && !A.touch()) f.focus({ preventScroll: true }); }
    else if (b.hasAttribute('data-dk-g')) { if (!await sure(row.g ? 'Вы действительно хотите отметить, что ' + nm + ' едет сам?' : 'Вы действительно хотите отметить, что ' + nm + ' сам не едет?', 'Да', (row.g ? '' : '<p>Запись останется на нём, остальные едут.</p>') + (e.rec ? later : ''))) return; row.g = !row.g; headRow(row); numRows(e); sync(e); }
    else if (b.hasAttribute('data-dk-undel')) { if (!await sure('Вы действительно хотите оставить в записи: ' + nm + '?', 'Да, оставить')) return; row.del = false; headRow(row); numRows(e); sync(e); }
    else if (b.hasAttribute('data-dk-del')) { if (!await sure('Вы действительно хотите убрать из записи: ' + nm + '?', 'Да, убрать', row.old ? later : '', 1)) return; if (row.old) { row.del = true; headRow(row); } else { e.rows = e.rows.filter(r => r !== row); row.li.remove(); if (!e.rec && e.rows[0] && !e.rows[0].m) { e.rows[0].m = true; headRow(e.rows[0]); } } numRows(e); sync(e); }
  });
  pane.addEventListener('change', ev => { const t = ev.target, e0 = edOf(t); if (e0 && !e0.busy) msg(e0, '');
    if (t.dataset && t.dataset.dkCc !== undefined) { const e = edOf(t), c = t.value; if (e && c) { e.rows.forEach(r => { const s = $('#' + CSS_(rid(r, 'docCountry')), r.li); if (!r.del && s && !s.value) { s.value = c; const v = rowV(r); if (v.surLat && v.nameLat && v.docNum) r.min = true; headRow(r); } }); sync(e); } return; }
    if (t.dataset && t.dataset.dkCk) { const e = edOf(t); if (e) { if (t.dataset.dkCk === 'mail') e.mail = t.checked; else e.rm = t.checked; $('.dk-ck', e.el)._h = ''; } } });
  let qT = 0;
  pane.addEventListener('input', ev => { const t = ev.target;
    if (t.id === 'dk-q') { clearTimeout(qT); qT = setTimeout(() => { q = t.value.trim(); if (q.length < 2 && !/^\d+$/.test(q)) q = ''; netErr = false; render(); if (q && !full) load(true); }, 200); return; }
    const e = edOf(t); if (e && !e.busy) msg(e, ''); if (e && t.id === fid(e, 'add')) suggest(e);
    const f = t.closest('.field.invalid'); if (f) { f.classList.remove('invalid'); const x = $('.err', f); if (x) x.textContent = ''; } });
  pane.addEventListener('keydown', ev => { const e = edOf(ev.target); if (!e || ev.target.id !== fid(e, 'add')) return;
    const ul = $('.dk-sg', e.el), bs = ul.hidden ? [] : $$('button', ul), i = bs.findIndex(b => b.classList.contains('is-cur'));
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { if (!bs.length) return; ev.preventDefault(); const j = (i + (ev.key === 'ArrowDown' ? 1 : bs.length - (i < 0 ? 0 : 1)) + bs.length) % bs.length; bs.forEach((b, k) => b.classList.toggle('is-cur', k === j)); bs[j].scrollIntoView({ block: 'nearest' }); }
    else if (ev.key === 'Enter') { ev.preventDefault(); const b = bs[i] || (bs.length <= 2 ? bs[0] : null); if (b) b.click(); else if (!bs.length && ev.target.value.trim()) blank(e, ev.target.value); }
    else if (ev.key === 'Escape' && !ul.hidden) { ev.preventDefault(); ul.hidden = true; } });
  document.addEventListener('pointerdown', ev => { $$('.dk-sg:not([hidden])', pane).forEach(u => { if (!u.parentNode.contains(ev.target)) u.hidden = true; }); });

  return { open() { if (L) render(); load(!!L); }, show };
};
