'use strict';
const KEY = 'ai56-v1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nl = (v) => esc(v).replace(/\n/g, '<br>');
const fresh = () => ({ done: {}, pos: {}, works: [], score: {}, dates: [], miss: [] });
let S = fresh();
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* 저장소를 쓸 수 없는 환경 */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { toast('이 브라우저에서는 기록이 저장되지 않아요.'); return false; } };
const app = $('#app');
const DAYS = WEEKS.flatMap((w) => w.days);
const day = (n) => DAYS[n - 1];
const weekOf = (n) => WEEKS[Math.floor((n - 1) / 7)];
const nextDay = () => { for (let i = 1; i <= 56; i++) if (!S.done[i]) return i; return 0; };
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function show(html, cls = '') { app.className = cls; app.innerHTML = html; window.scrollTo(0, 0); const h = $('h1', app); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
const nav = (on) => `<nav class="nav" aria-label="주요 메뉴">${[['#/', '따라 만들기', 'hub', 'home'], ['#/t', '도구', 'tools', 'conn'], ['#/c', '코드', 'codes', 'code'], ['#/today', '8주 과정', 'home', 'cap'], ['#/works', '내 것', 'works', 'bag']].map(([h, t, k, i]) => `<a href="${h}"${k === on ? ' aria-current="page"' : ''}>${ico(i, 24)}<span>${t}</span></a>`).join('')}</nav>`;

function strip(w, wi) {
  const cells = w.days.map((d, i) => { const n = wi * 7 + i + 1, dn = !!S.done[n], cur = n === nextDay(); return `<a href="#/d/${n}" class="cell${dn ? ' dn' : ''}${cur ? ' cur' : ''}" aria-label="${n}일째 ${esc(d.title)}${dn ? ', 완료' : cur ? ', 오늘 할 차례' : ''}">${n}</a>`; }).join('');
  return `<div class="cells">${cells}</div>`;
}
function home() {
  const n = nextDay(), c = Object.keys(S.done).length;
  if (!n) return show(`<header class="top"><h1>56일을 모두 마쳤어요</h1><p>처음부터 끝까지 직접 해냈습니다.</p></header><main class="pad"><a class="btn blue" href="#/works">내 작품집 보기</a>${cal()}</main>${nav('home')}`, 'withnav');
  const d = day(n), w = weekOf(n);
  show(`<header class="hero"><p class="wk">${Math.floor((n - 1) / 7) + 1}주차, ${esc(w.title)}</p><h1><b>${n}일째</b>${esc(d.title)}</h1><p class="lead">${esc(d.goal)}</p><a class="btn yellow" href="#/d/${n}">${S.pos[n] ? '이어서 하기' : c ? '오늘 미션 시작' : '첫 미션 시작'}</a><p class="tm">${d.min}분</p></header><main class="pad">${cal()}<a class="btn line" href="#/course">56일 내용 모두 보기</a></main>${nav('home')}`, 'withnav');
}
const cal = () => `<section class="cal"><h2>${Object.keys(S.done).length}일 완료, ${56 - Object.keys(S.done).length}일 남음</h2>${WEEKS.map((w, i) => `<div class="row"><span class="wn">${i + 1}주</span>${strip(w, i)}</div>`).join('')}</section>`;
function course() {
  show(`<header class="top"><h1>8주 뒤, 내 업무 도구 하나</h1><p>평일은 15~30분, 토요일은 결과물을 만드는 날입니다.</p></header><main class="pad">${WEEKS.map((w, i) => `<section class="week"><h2>${i + 1}주. ${esc(w.title)}</h2><p>${esc(w.goal)}</p><ol>${w.days.map((d, j) => { const n = i * 7 + j + 1; return `<li><a href="#/d/${n}"><span class="n${S.done[n] ? ' dn' : ''}">${n}</span><span>${esc(d.title)}</span></a></li>`; }).join('')}</ol></section>`).join('')}</main>${nav('home')}`, 'withnav');
}

/* 수업 */
let L = null;
function lesson(n) {
  const d = day(n); if (!d) return location.replace('#/today');
  const steps = d.steps.slice();
  const rc = recall(n); if (rc) steps.splice(d.recallFirst ? 0 : 1, 0, rc);
  steps.push({ t: 'end' });
  L = { n, d, steps, i: Math.min(S.pos[n] || 0, steps.length - 1), right: 0, total: 0 };
  step();
}
function pool(n) { const out = []; for (let k = 1; k < n; k++) day(k).steps.forEach((s) => { if (s.t === 'choice') out.push({ k, s }); }); return out; }
function recall(n) {
  const p = pool(n); if (!p.length) return null;
  const sun = n % 7 === 0, want = sun ? 5 : 2, pick = [];
  const add = (x) => { if (x && !pick.includes(x) && pick.length < want) pick.push(x); };
  S.miss.filter((m) => m.k < n).slice(-2).forEach((m) => add(p.find((x) => x.k === m.k && x.s.q === m.q)));
  [1, 3, 7, 21].forEach((g) => add(p.filter((x) => x.k === n - g)[0]));
  for (let i = p.length - 1; i >= 0 && pick.length < want; i--) add(p[i]);
  return { t: 'recall', qs: pick };
}
function frame(inner, foot, cls = '') {
  const pct = Math.round((L.i / (L.steps.length - 1)) * 100);
  show(`<header class="bar"><a href="#/today" class="x" aria-label="나가기"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M4 4l14 14M18 4L4 18"/></svg></a><div class="prog" role="progressbar" aria-label="진행" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>${L.i ? '<button class="bk" type="button">이전</button>' : '<span class="bk"></span>'}</header><main class="step ${cls}">${inner}</main><footer class="foot">${foot}</footer>`, 'lesson');
  const b = $('button.bk'); if (b) b.onclick = () => { L.i--; step(); };
}
const go = () => { L.i++; S.pos[L.n] = L.i; save(); step(); };
const nextBtn = (t = '다음') => `<button class="btn blue" id="nx" type="button">${t}</button>`;
const bindNext = () => { const b = $('#nx'); if (b) b.onclick = go; };
const mark = (ok, q, k = L.n) => { L.total++; if (ok) L.right++; if (q) { S.miss = S.miss.filter((m) => m.q !== q); if (!ok) S.miss.push({ k, q }); S.miss = S.miss.slice(-30); save(); } };
const fb = (ok, t) => `<div class="fb ${ok ? 'ok' : 'no'}" role="status"><b>${ok ? '맞아요.' : '다시 볼 곳이에요.'}</b> ${nl(t)}</div>`;
const doc = (x) => x ? `<div class="doc">${x.h ? `<h2>${esc(x.h)}</h2>` : ''}${x.rows ? `<div class="tw"><table>${x.rows.map((r, i) => `<tr>${r.map((c) => i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>` : ''}${x.p ? `<p>${nl(x.p)}</p>` : ''}</div>` : '';
function step() { const s = L.steps[L.i]; VIEW[s.t](s); }
function addWork(title, body, extra = {}) {
  const id = L.n + '|' + title; S.works = S.works.filter((w) => w.id !== id);
  S.works.push(Object.assign({ id, n: L.n, title, body, at: today() }, extra)); return save();
}
const oldWork = (title) => S.works.find((w) => w.id === L.n + '|' + title);
function download(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(text instanceof Blob ? text : new Blob([text], { type: type + ';charset=utf-8' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
async function copy(t) { try { await navigator.clipboard.writeText(t); toast('복사했어요.'); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) { /* 아래에서 안내 */ } a.remove(); toast(ok ? '복사했어요.' : '길게 눌러 직접 복사해 주세요.'); } }
async function share(title, url) { if (navigator.share) { try { await navigator.share({ title, url }); return; } catch (e) { if (e.name === 'AbortError') return; } } copy(url); }
const enc = (o) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const dec = (s) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))));

const VIEW = {
  scene(s) { frame(`<h1>${esc(s.h)}</h1><p class="big">${nl(s.p)}</p>${doc(s.doc)}`, nextBtn(s.btn), 'scene'); bindNext(); },
  learn(s) { frame(`<h1>${esc(s.h)}</h1>${s.p ? `<p>${nl(s.p)}</p>` : ''}${s.li ? `<ol class="li">${s.li.map(([a, b]) => `<li><b>${esc(a)}</b><span>${nl(b)}</span></li>`).join('')}</ol>` : ''}${s.bad ? `<div class="cmp"><p class="bad">${esc(s.bad)}</p><p class="good">${esc(s.good)}</p></div>` : ''}${doc(s.doc)}`, nextBtn(), 'learn'); bindNext(); },
  choice(s) { ask(s, go, (ok) => mark(ok, s.q)); },
  recall(s) {
    let i = 0; const run = () => { const x = s.qs[i]; ask(x.s, () => { i++; i < s.qs.length ? run() : go(); }, (ok) => mark(ok, x.s.q, x.k), `${x.k}일째에 배운 것, ${i + 1}/${s.qs.length}`); }; run();
  },
  mark(s) {
    const on = new Set();
    frame(`<h1>${esc(s.q)}</h1>${doc(s.doc)}<div class="lines">${s.items.map((x, i) => `<button type="button" class="ln" data-i="${i}" aria-pressed="false"><span>${esc(x.t)}</span><em></em></button>`).join('')}</div>`, `<button class="btn blue" id="ck" type="button" disabled>확인하기</button>`);
    const need = s.items.filter((x) => x.bad).length;
    $$('.ln').forEach((b) => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); b.setAttribute('aria-pressed', on.has(i)); $('#ck').disabled = !on.size; $('#ck').textContent = `확인하기 (${on.size}/${need})`; });
    $('#ck').onclick = () => {
      let hit = 0, wrong = 0; $$('.ln').forEach((b) => { const i = +b.dataset.i, x = s.items[i], p = on.has(i); if (x.bad && p) hit++; if (!x.bad && p) wrong++; b.disabled = true; b.classList.add(x.bad ? 'isbad' : 'isok'); $('em', b).textContent = (x.bad ? (p ? '찾았어요. ' : '놓쳤어요. ') : (p ? '이건 괜찮아요. ' : '')) + (x.bad || p ? x.why : ''); });
      const ok = hit === need && !wrong; mark(ok);
      $('.foot').innerHTML = `<p class="sum" role="status">${need}개 중 ${hit}개를 찾았어요${wrong ? `, 괜찮은 것 ${wrong}개도 골랐어요` : ''}.</p>` + nextBtn(); bindNext(); window.scrollTo(0, 0);
    };
  },
  sort(s) {
    let i = 0, right = 0; const run = () => {
      const x = s.items[i];
      frame(`<h1>${esc(s.q)}</h1><p class="cnt">${i + 1}/${s.items.length}</p><p class="card">${esc(x.t)}</p><div class="opts">${s.b.map((t, k) => `<button type="button" class="op" data-k="${k}">${esc(t)}</button>`).join('')}</div><div id="fb"></div>`, '');
      $$('.op').forEach((b) => b.onclick = () => { const k = +b.dataset.k, ok = k === x.a; if (ok) right++; $$('.op').forEach((c) => { c.disabled = true; if (+c.dataset.k === x.a) c.classList.add('r'); }); if (!ok) b.classList.add('w'); $('#fb').innerHTML = fb(ok, x.why); $('.foot').innerHTML = nextBtn(); $('#nx').onclick = () => { i++; if (i < s.items.length) run(); else { mark(right === s.items.length); go(); } }; $('#nx').focus({ preventScroll: true }); $('#fb').scrollIntoView({ block: 'nearest' }); });
    }; run();
  },
  calc(s) {
    let tries = 0;
    frame(`<h1>${esc(s.q)}</h1>${doc(s.doc)}<label class="fld" for="num">${esc(s.label || '답')}</label><div class="num"><input id="num" inputmode="decimal" autocomplete="off"><span>${esc(s.unit)}</span></div><div id="fb"></div>`, `<button class="btn blue" id="ck" type="button">확인하기</button>`);
    const run = () => { const v = parseFloat($('#num').value.replace(/[,\s%원]/g, '')); if (Number.isNaN(v)) return toast('숫자를 넣어 주세요.'); tries++; const ok = Math.abs(v - s.a) <= s.tol; if (ok || tries >= 2) { mark(ok && tries === 1); $('#num').disabled = true; $('#fb').innerHTML = fb(ok, s.why); $('.foot').innerHTML = nextBtn(); bindNext(); } else $('#fb').innerHTML = `<div class="fb no" role="status"><b>힌트.</b> ${nl(s.hint)}</div>`; };
    $('#ck').onclick = run; $('#num').onkeydown = (e) => { if (e.key === 'Enter' && $('#ck')) run(); };
  },
  write(s) {
    const old = oldWork(s.title); const min = s.min || 15;
    frame(`<h1>${esc(s.q)}</h1>${s.p ? `<p>${nl(s.p)}</p>` : ''}${doc(s.doc)}<label class="fld" for="tx">${esc(s.title)}</label><textarea id="tx" rows="${s.rows || 6}" maxlength="4000" placeholder="${esc(s.ph || '')}">${esc(old ? old.body : '')}</textarea><p class="cnt" id="ct"></p><div id="fb"></div>`, `<button class="btn blue" id="ck" type="button">다 썼어요</button>`);
    const tx = $('#tx'), upd = () => { const n = tx.value.trim().length; $('#ct').textContent = n < min ? `${min - n}자만 더 쓰면 돼요` : `${n}자`; $('#ck').disabled = n < min; }; tx.oninput = upd; upd();
    $('#ck').onclick = () => { addWork(s.title, tx.value.trim()); $('#fb').innerHTML = `<div class="ex"><h2>스스로 확인하기</h2>${s.ck.map((c, i) => `<label><input type="checkbox" id="c${i}"> ${esc(c)}</label>`).join('')}${s.ex ? `<h2>예시</h2><p>${nl(s.ex)}</p>` : ''}</div>`; $('.foot').innerHTML = nextBtn('저장하고 다음'); $('#nx').onclick = () => { addWork(s.title, tx.value.trim()); go(); }; tx.oninput = null; $('#fb').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  },
  build(s) {
    const v = s.slots.map(() => 0);
    const draw = () => { $('#out').innerHTML = `<h2>연습용 AI의 답</h2><p>${nl(s.out(v))}</p>`; $('#pr').textContent = s.slots.map((x, i) => x.o[v[i]][1]).filter(Boolean).join(' '); const all = v.every((k, i) => x2(s, i, k)); $('#nx').disabled = !all; $('#nx').textContent = all ? '다음' : '조건을 모두 채워 보세요'; };
    const x2 = (q, i, k) => k === q.slots[i].o.length - 1;
    frame(`<h1>${esc(s.q)}</h1><div class="slots">${s.slots.map((x, i) => `<fieldset><legend>${esc(x.n)}</legend>${x.o.map(([t], k) => `<label><input type="radio" name="s${i}" value="${k}"${k ? '' : ' checked'}><span>${esc(t)}</span></label>`).join('')}</fieldset>`).join('')}</div><div class="doc"><h2>보내는 부탁</h2><p id="pr"></p></div><div class="ai" id="out" aria-live="polite"></div><p class="note">연습용 AI는 미리 써 둔 답을 보여 줍니다.</p>`, nextBtn());
    $$('.slots input').forEach((r) => r.onchange = () => { v[+r.name.slice(1)] = +r.value; draw(); }); draw(); bindNext();
  },
  copy(s) {
    frame(`<h1>${esc(s.h)}</h1><p>${nl(s.p)}</p><pre id="cp">${esc(s.text)}</pre><button class="btn line" id="cb" type="button">프롬프트 복사하기</button>${s.ck ? `<div class="ex"><h2>해 본 뒤 확인하기</h2>${s.ck.map((c) => `<label><input type="checkbox"> ${esc(c)}</label>`).join('')}</div>` : ''}<p class="note">쓰고 있는 AI 앱에 붙여 넣어 보세요. 이름, 연락처, 회사 비밀은 넣지 마세요. 지금 하기 어려우면 넘어가도 됩니다.</p>`, nextBtn()); $('#cb').onclick = () => copy(s.text); bindNext();
  },
  game(s) { gameStep(s); },
  quizmake(s) {
    const old = oldWork(s.title), q = old && old.quiz ? old.quiz : { s: ['', '', ''], a: 2, w: '' };
    frame(`<h1>${esc(s.q)}</h1><p>${nl(s.p)}</p>${[0, 1, 2].map((i) => `<label class="fld" for="q${i}">문장 ${i + 1}</label><textarea id="q${i}" rows="2" maxlength="120">${esc(q.s[i])}</textarea>`).join('')}<fieldset class="pick"><legend>거짓말은 몇 번인가요?</legend>${[0, 1, 2].map((i) => `<label><input type="radio" name="qa" value="${i}"${i === q.a ? ' checked' : ''}><span>${i + 1}번</span></label>`).join('')}</fieldset><label class="fld" for="qw">왜 거짓말인가요?</label><textarea id="qw" rows="3" maxlength="200">${esc(q.w)}</textarea><p class="note">링크를 받은 사람은 문장을 볼 수 있어요. 실명이나 회사 비밀은 쓰지 마세요.</p><div id="fb"></div>`, `<button class="btn blue" id="ck" type="button">퀴즈 만들기</button>`);
    $('#ck').onclick = () => { const o = { s: [0, 1, 2].map((i) => $('#q' + i).value.trim()), a: +$('input[name=qa]:checked').value, w: $('#qw').value.trim() }; if (o.s.some((x) => x.length < 5) || o.w.length < 5) return toast('문장 3개와 이유를 5자 이상 채워 주세요.'); const url = location.origin + location.pathname + '#/q/' + enc(o); addWork(s.title, o.s.map((t, i) => (i + 1) + '. ' + t).join('\n'), { quiz: o, url }); $('#fb').innerHTML = `<div class="ex"><h2>퀴즈가 완성됐어요</h2><button class="btn yellow" id="sh" type="button">링크 보내기</button><a class="btn line" href="${esc(url)}" target="_blank" rel="noopener">미리 풀어 보기</a></div>`; $('#sh').onclick = () => share('거짓말을 찾아보세요', url); $('.foot').innerHTML = nextBtn(); bindNext(); $('#fb').scrollIntoView({ behavior: 'smooth' }); };
  },
  make(s) {
    const old = oldWork(s.title), val = (old && old.val) || {};
    frame(`<h1>${esc(s.q)}</h1><p>${nl(s.p)}</p>${s.f.map((f) => f.o ? `<fieldset class="pick"><legend>${esc(f.n)}</legend>${f.o.map(([k, t], i) => `<label><input type="radio" name="f_${f.k}" value="${k}"${(val[f.k] ? val[f.k] === k : !i) ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</fieldset>` : `<label class="fld" for="f_${f.k}">${esc(f.n)}</label>${f.r ? `<textarea id="f_${f.k}" rows="${f.r}" maxlength="1500" placeholder="${esc(f.ph || '')}">${esc(val[f.k] || '')}</textarea>` : `<input id="f_${f.k}" maxlength="80" placeholder="${esc(f.ph || '')}" value="${esc(val[f.k] || '')}">`}`).join('')}<div id="fb"></div>`, `<button class="btn blue" id="ck" type="button">만들기</button>`);
    $('#ck').onclick = () => {
      const v = {}; for (const f of s.f) { v[f.k] = f.o ? $(`input[name=f_${f.k}]:checked`).value : $('#f_' + f.k).value.trim(); if (!f.opt && !v[f.k]) { toast(`'${f.n}'을 채워 주세요.`); const e = $('#f_' + f.k); if (e) e.focus(); return; } }
      const r = MAKE[s.kind](v); addWork(s.title, r.sum, { val: v, kind: s.kind });
      $('#fb').innerHTML = `<div class="ex"><h2>완성</h2>${r.html ? '<iframe id="pv" title="완성 미리보기" sandbox="allow-scripts"></iframe>' : r.canvas ? '<div id="cv"></div>' : `<pre>${esc(r.text)}</pre>`}<button class="btn yellow" id="dl" type="button">${esc(r.btn || '파일로 받기')}</button>${r.after ? `<p>${nl(r.after)}</p>` : ''}</div>`;
      if (r.html) $('#pv').srcdoc = r.html; if (r.canvas) { r.canvas.setAttribute('role', 'img'); r.canvas.setAttribute('aria-label', r.sum); $('#cv').appendChild(r.canvas); }
      $('#dl').onclick = () => r.canvas ? r.canvas.toBlob((b) => download(r.name, b)) : download(r.name, r.html || r.text, r.type);
      $('.foot').innerHTML = `<div class="two"><button class="btn line" id="re" type="button">고쳐서 다시</button>${nextBtn()}</div>`; $('#re').onclick = () => VIEW.make(s); bindNext(); $('#fb').scrollIntoView({ behavior: 'smooth' });
    };
  },
  folio(s) { const all = S.works.slice().sort((a, b) => a.n - b.n); frame(`<h1>${esc(s.h)}</h1><p>${nl(s.p)}</p>${all.length ? `<ul class="wl">${all.map((w) => `<li><b>${esc(w.title)}</b><span>${w.n}일째</span></li>`).join('')}</ul><button class="btn yellow" id="dl" type="button">작품집 파일로 받기</button>` : '<p>아직 저장한 작품이 없어요.</p>'}`, nextBtn()); if (all.length) $('#dl').onclick = folioFile; bindNext(); },
  end() {
    const first = !S.done[L.n]; S.done[L.n] = S.done[L.n] || today(); if (L.total) S.score[L.n] = [L.right, L.total]; if (!S.dates.includes(today())) S.dates.push(today()); delete S.pos[L.n]; save();
    const n = L.n, nx = n < 56 ? day(n + 1) : null;
    show(`<main class="end"><p>${n}일째 완료</p><h1>${esc(L.d.got)}</h1>${L.total ? `<p class="sc">한 번에 맞힌 문제 ${L.right}/${L.total}</p>` : ''}${strip(weekOf(n), Math.floor((n - 1) / 7))}${nx ? `<section class="nxt"><h2>다음 장면</h2><p>${esc(L.d.tease)}</p></section>` : '<section class="nxt"><h2>8주를 마쳤습니다</h2><p>작품집을 내려받아 보관하세요. 다음 작품은 이제 혼자서도 시작할 수 있습니다.</p></section>'}</main><footer class="foot"><a class="btn blue" href="#/today">${first ? '오늘은 여기까지' : '8주 과정으로'}</a>${nx ? `<a class="btn line" href="#/d/${n + 1}">이어서 ${n + 1}일째 하기</a>` : '<a class="btn line" href="#/works">내 작품집 보기</a>'}</footer>`, 'lesson done');
  }
};
function ask(s, next, rec, kick) {
  const ord = s.o.map((_, k) => k); if (!/^\d/.test(s.o[0])) for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
  frame(`${kick ? `<p class="kick">${esc(kick)}</p>` : ''}<h1>${esc(s.q)}</h1>${doc(s.doc)}<div class="opts">${ord.map((k) => `<button type="button" class="op" data-k="${k}">${esc(s.o[k])}</button>`).join('')}</div><div id="fb"></div>`, '');
  $$('.op').forEach((b) => b.onclick = () => { const k = +b.dataset.k, ok = k === s.a; rec(ok); $$('.op').forEach((c) => { c.disabled = true; if (+c.dataset.k === s.a) c.classList.add('r'); }); if (!ok) b.classList.add('w'); $('#fb').innerHTML = fb(ok, s.why); $('.foot').innerHTML = nextBtn(); $('#nx').onclick = next; $('#nx').focus({ preventScroll: true }); $('#fb').scrollIntoView({ block: 'nearest' }); });
}

/* 게임 */
const G = { item: [['메일', '메일이'], ['별', '별이'], ['커피', '커피가']], sp: [['천천히', 2.2], ['보통으로', 3.4], ['빠르게', 5.2]], rule: [['놓쳐도 괜찮아요', 0], ['놓치면 1점을 잃어요', 1], ['세 번 놓치면 끝나요', 2]], pt: [['1점', 1], ['5점', 5], ['10점', 10]] };
function gameStep(s) {
  const old = oldWork(s.title), c = (old && old.cfg) || { item: 0, sp: 0, rule: 0, pt: 0, up: 0, name: '' }; let played = false;
  const sel = (k, arr, lab) => `<label class="gs"><span class="vh">${lab}</span><select data-k="${k}">${arr.map((x, i) => `<option value="${i}"${i === c[k] ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label>`;
  frame(`<h1>${esc(s.q)}</h1><div class="gwrap"><canvas id="gc" width="720" height="640" aria-label="떨어지는 것을 받는 게임 화면"></canvas><button class="btn yellow" id="play" type="button">게임 시작</button></div><p class="gsent">${sel('item', G.item.map((x) => x[1]), '떨어지는 것')} ${sel('sp', G.sp.map((x) => x[0]), '속도')} 떨어지고, 받으면 ${sel('pt', G.pt.map((x) => x[0]), '점수')}. ${sel('rule', G.rule.map((x) => x[0]), '규칙')}. ${s.adv ? `갈수록 ${sel('up', ['속도가 그대로예요', '조금씩 빨라져요', '많이 빨라져요'], '난이도')}.` : ''}</p>${s.adv ? `<label class="fld" for="gn">게임 이름</label><input id="gn" maxlength="24" value="${esc(c.name)}" placeholder="예: 월요일 메일 받기">` : ''}<p class="note">바구니를 손가락으로 밀거나, 키보드의 왼쪽과 오른쪽 화살표로 움직여요. 한 판은 20초입니다.</p>`, nextBtn(s.adv ? '게임 저장하고 다음' : '다음'));
  $('#nx').disabled = true; const ctl = runGame($('#gc'), c, (sc) => { played = true; $('#nx').disabled = false; $('#play').hidden = false; $('#play').textContent = `${sc}점, 다시 하기`; });
  $$('.gs select').forEach((x) => x.onchange = () => { c[x.dataset.k] = +x.value; ctl.idle(); $('#play').hidden = false; $('#play').textContent = '바뀐 게임 하기'; });
  $('#play').onclick = () => { $('#play').hidden = true; ctl.start(); };
  $('#nx').onclick = () => { if (s.adv) { c.name = $('#gn').value.trim() || '나의 게임'; } const url = location.origin + location.pathname + '#/g/' + enc(c); addWork(s.title, `${c.name ? c.name + '\n' : ''}${G.item[c.item][1]} ${G.sp[c.sp][0]} 떨어지고, 받으면 ${G.pt[c.pt][0]}. ${G.rule[c.rule][0]}.`, { cfg: c, url }); go(); };
}
function runGame(cv, c, over) {
  const x = cv.getContext('2d'), W = 720, H = 640; let st = null, raf = 0, bx = W / 2, key = 0;
  const thing = (k, px, py) => { x.save(); x.translate(px, py); if (k === 0) { x.fillStyle = '#fff'; x.fillRect(-38, -26, 76, 52); x.strokeStyle = '#1F3BD6'; x.lineWidth = 5; x.beginPath(); x.moveTo(-36, -24); x.lineTo(0, 6); x.lineTo(36, -24); x.stroke(); } else if (k === 1) { x.fillStyle = '#FFDD33'; x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 16 : 38, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill(); } else { x.fillStyle = '#fff'; x.fillRect(-28, -26, 48, 54); x.strokeStyle = '#fff'; x.lineWidth = 8; x.beginPath(); x.arc(22, 0, 15, -1.4, 1.4); x.stroke(); x.fillStyle = '#7A4A2B'; x.fillRect(-22, -20, 36, 10); } x.restore(); };
  const paint = () => { x.fillStyle = '#1F3BD6'; x.fillRect(0, 0, W, H); x.fillStyle = '#16204A'; x.fillRect(0, H - 26, W, 26); (st ? st.f : [{ x: 190, y: 170 }, { x: 430, y: 90 }, { x: 560, y: 260 }]).forEach((o) => thing(c.item, o.x, o.y)); x.fillStyle = '#FFDD33'; x.beginPath(); x.moveTo(bx - 80, H - 110); x.lineTo(bx + 80, H - 110); x.lineTo(bx + 60, H - 26); x.lineTo(bx - 60, H - 26); x.fill(); if (st) { x.fillStyle = '#fff'; x.font = '700 36px sans-serif'; x.textAlign = 'left'; x.fillText(st.s + '점', 28, 54); x.textAlign = 'right'; x.fillText(Math.max(0, Math.ceil(st.left)) + '초', W - 28, 54); } };
  const move = (e) => { const r = cv.getBoundingClientRect(); bx = Math.max(80, Math.min(W - 80, (e.clientX - r.left) / r.width * W)); if (!st) paint(); };
  cv.onpointerdown = (e) => { try { cv.setPointerCapture(e.pointerId); } catch (x2) { /* 선택 기능 */ } move(e); }; cv.onpointermove = (e) => { if (e.pointerType === 'mouse' || e.buttons) move(e); };
  const kd = (e) => { if (!cv.isConnected) return off(); if (!st) return; if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { key = e.type === 'keyup' ? 0 : e.key === 'ArrowLeft' ? -1 : 1; e.preventDefault(); } };
  const off = () => { removeEventListener('keydown', kd); removeEventListener('keyup', kd); cancelAnimationFrame(raf); }; addEventListener('keydown', kd); addEventListener('keyup', kd);
  const tick = (t) => {
    if (!cv.isConnected) return off(); if (!st) return; const dt = Math.min(50, t - st.t) / 16.7; st.t = t; st.left -= dt * .0167; st.g -= dt; bx = Math.max(80, Math.min(W - 80, bx + key * 11 * dt));
    const v = G.sp[c.sp][1] * (1 + (20 - st.left) / 20 * [0, .6, 1.3][c.up || 0]) * 1.4; if (st.g <= 0) { st.f.push({ x: 60 + Math.random() * (W - 120), y: -40 }); st.g = 52 - c.sp * 8; }
    st.f = st.f.filter((o) => { o.y += v * dt; if (o.y > H - 125 && o.y < H - 60 && Math.abs(o.x - bx) < 95) { st.s += G.pt[c.pt][1]; return false; } if (o.y > H - 20) { st.m++; if (c.rule === 1) st.s = Math.max(0, st.s - 1); return false; } return true; });
    paint(); if (st.left <= 0 || (c.rule === 2 && st.m >= 3)) { const sc = st.s; st = null; paint(); return over(sc); } raf = requestAnimationFrame(tick);
  };
  paint(); return { start() { cancelAnimationFrame(raf); st = { f: [], s: 0, m: 0, left: 20, g: 0, t: performance.now() }; raf = requestAnimationFrame(tick); }, idle() { cancelAnimationFrame(raf); st = null; paint(); } };
}

/* 받은 링크 */
function sharedQuiz(code) {
  let q; try { q = dec(code); if (!Array.isArray(q.s) || q.s.length !== 3 || !q.s.every((x) => typeof x === 'string') || ![0, 1, 2].includes(q.a)) throw 0; } catch (e) { return broken(); }
  show(`<header class="top y"><h1>거짓말 하나를 찾아보세요</h1><p>다른 사람이 만든 퀴즈예요. 앱이 내용을 확인한 것은 아닙니다.</p></header><main class="pad"><div class="opts">${q.s.map((t, i) => `<button type="button" class="op" data-k="${i}">${esc(t.slice(0, 120))}</button>`).join('')}</div><div id="fb"></div></main>`, '');
  $$('.op').forEach((b) => b.onclick = () => { const ok = +b.dataset.k === q.a; $$('.op').forEach((c) => { c.disabled = true; if (+c.dataset.k === q.a) c.classList.add('r'); }); if (!ok) b.classList.add('w'); $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}" role="status"><b>${ok ? '찾았어요.' : `거짓말은 ${q.a + 1}번이에요.`}</b> ${nl(String(q.w || '').slice(0, 200))}</div><a class="btn blue" href="#/">나도 만들어 보기</a>`; });
}
function sharedGame(code) {
  let c; try { const r = dec(code); const k = (v, m) => { if (!Number.isInteger(v) || v < 0 || v > m) throw 0; return v; }; c = { item: k(r.item, 2), sp: k(r.sp, 2), rule: k(r.rule, 2), pt: k(r.pt, 2), up: k(r.up || 0, 2), name: String(r.name || '받기 게임').slice(0, 24) }; } catch (e) { return broken(); }
  show(`<header class="top y"><h1>${esc(c.name)}</h1><p>바구니를 밀어 20초 동안 받아 보세요.</p></header><main class="pad"><div class="gwrap"><canvas id="gc" width="720" height="640" aria-label="게임 화면"></canvas><button class="btn yellow" id="play" type="button">게임 시작</button></div><a class="btn blue" href="#/">나도 만들어 보기</a></main>`);
  const g = runGame($('#gc'), c, (s) => { $('#play').hidden = false; $('#play').textContent = `${s}점, 다시 하기`; }); $('#play').onclick = () => { $('#play').hidden = true; g.start(); };
}
const broken = () => show('<header class="top"><h1>링크가 온전하지 않아요</h1><p>보낸 사람에게 링크 전체를 다시 받아 주세요.</p></header><main class="pad"><a class="btn blue" href="#/">처음으로</a></main>');

/* 작품과 기록 */
function folioFile() {
  const body = S.works.slice().sort((a, b) => a.n - b.n).map((w) => `<section><h2>${esc(w.title)}</h2><small>${w.n}일째, ${esc(w.at)}</small><p>${nl(w.body)}</p></section>`).join('');
  download('나의_8주_작품집.html', `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>나의 8주 작품집</title><style>body{font-family:sans-serif;max-width:680px;margin:0 auto;padding:32px 20px;color:#16204A;line-height:1.7;word-break:keep-all;overflow-wrap:anywhere}h1{font-size:36px}section{border-top:2px solid #C9D4F0;padding:20px 0}h2{margin:0}small{color:#4A5684}</style><h1>나의 8주 작품집</h1>${body}</html>`, 'text/html');
}
function works() {
  const all = S.works.slice().sort((a, b) => b.n - a.n);
  show(`<header class="top"><h1>내 작품</h1><p>${all.length ? `${all.length}개를 만들었어요. 이 기기에만 저장돼요.` : '미션에서 쓰고 만든 것이 여기에 모여요.'}</p></header><main class="pad">${all.length ? '<button class="btn line" id="dl" type="button">작품집 파일로 받기</button>' : '<a class="btn blue" href="#/today">첫 작품 만들러 가기</a>'}<a class="btn line" href="#/me">기록 보기와 옮기기</a>${all.map((w, i) => `<article class="wk1"><h2>${esc(w.title)}</h2><p class="cnt">${w.n}일째, ${esc(w.at)}</p><p class="wb">${nl(w.body)}</p><div class="acts">${w.url ? `<button type="button" data-s="${i}">링크 보내기</button>` : `<button type="button" data-c="${i}">글 복사</button>`}<a href="#/d/${w.n}">그날 미션</a></div></article>`).join('')}</main>${nav('works')}`, 'withnav');
  if (all.length) $('#dl').onclick = folioFile; $$('[data-c]').forEach((b) => b.onclick = () => copy(all[+b.dataset.c].body)); $$('[data-s]').forEach((b) => b.onclick = () => share(all[+b.dataset.s].title, all[+b.dataset.s].url));
}
function me() {
  const c = Object.keys(S.done).length, v = Object.values(S.score), r = v.reduce((a, x) => a + x[0], 0), t = v.reduce((a, x) => a + x[1], 0);
  show(`<header class="top"><h1>기록</h1></header><main class="pad"><dl class="st"><div><dt>마친 날</dt><dd>${c}/56</dd></div><div><dt>공부한 날짜 수</dt><dd>${S.dates.length}일</dd></div><div><dt>한 번에 맞힌 문제</dt><dd>${t ? `${r}/${t}` : '아직 없음'}</dd></div><div><dt>다시 볼 문제</dt><dd>${S.miss.length}개</dd></div><div><dt>만든 작품</dt><dd>${S.works.length}개</dd></div></dl><section class="box"><h2>기록 옮기기</h2><p>기록은 이 기기에만 있어요. 휴대폰을 바꾸기 전에 파일로 받아 두세요.</p><button class="btn line" id="ex" type="button">기록 파일 받기</button><label class="btn line" for="im">기록 파일 불러오기</label><input class="vh" id="im" type="file" accept="application/json,.json"></section><section class="box"><h2>기록 지우기</h2><p>마친 날과 작품이 모두 사라지고 되돌릴 수 없어요.</p><button class="btn red" id="rs" type="button">모두 지우기</button></section><p><a href="privacy.html">개인정보 처리 안내</a></p></main>${nav('works')}`, 'withnav');
  $('#ex').onclick = () => download('휴마나_기록.json', JSON.stringify(S), 'application/json');
  $('#im').onchange = async (e) => { try { const o = JSON.parse(await e.target.files[0].text()); if (!o || typeof o.done !== 'object' || !Array.isArray(o.works) || !Array.isArray(o.dates) || !Array.isArray(o.miss)) throw 0; if (!confirm('지금 기록을 불러온 기록으로 바꿀까요?')) return; const n = fresh(); for (let i = 1; i <= 56; i++) { if (o.done[i]) n.done[i] = String(o.done[i]).slice(0, 10); const q = o.score && o.score[i]; if (Array.isArray(q)) n.score[i] = [+q[0] || 0, +q[1] || 0]; } n.dates = o.dates.map((x) => String(x).slice(0, 10)); n.miss = o.miss.filter((x) => x && typeof x.q === 'string' && +x.k).map((x) => ({ k: +x.k, q: x.q })); n.works = o.works.filter((w) => w && w.title && +w.n >= 1 && +w.n <= 56).map((w) => Object.assign({}, w, { n: +w.n, title: String(w.title), body: String(w.body || ''), at: String(w.at || '').slice(0, 10), url: typeof w.url === 'string' && w.url.startsWith(location.origin) ? w.url : undefined })); S = n; save(); toast('기록을 불러왔어요.'); me(); } catch (x) { toast('이 앱의 기록 파일이 아니에요.'); } };
  $('#rs').onclick = () => { if (confirm('모든 기록과 작품을 지울까요? 되돌릴 수 없어요.')) { S = fresh(); save(); try { localStorage.removeItem(caseKey); } catch (e) { /* 저장소 없음 */ } me(); toast('모두 지웠어요.'); } };
}
function route() {
  clearTimeout(playT);
  const h = location.hash.replace(/^#\/?/, ''), [a, b] = [h.split('/')[0], h.split('/').slice(1).join('/')];
  if (a === 'd') return lesson(+b); if (a === 'course') return course(); if (a === 'works') return works(); if (a === 'me') return me(); if (a === 'q') return sharedQuiz(b); if (a === 'g') return sharedGame(b); if (a === 'today') return home(); if (a === 'f') return field(b); if (a === 'r') { const [f, n] = b.split('/'); return recipe(f, +n); } if (a === 't') return b ? tool(b) : tools(); if (a === 'c') return b ? lab(+b) : codes(); if (a === 'pc') return pccode(+b); if (a === 's') return b === 'guru/make' ? mine() : story(); home2();
}
addEventListener('hashchange', route); route();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
