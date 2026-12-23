'use strict';
/* 해결하기, 도구, 코드 화면 */
const IC = {
  claude: '<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>', conn: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>', github: '<circle cx="7" cy="5" r="2.3"/><circle cx="7" cy="19" r="2.3"/><circle cx="17" cy="9" r="2.3"/><path d="M7 7.3v9.4M17 11.3c0 4-6 3-9 5.7"/>', code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>', vercel: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 5 4 13 0 18M12 3c-4 5-4 13 0 18"/>', supa: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.3 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.3 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>', gmail: '<path d="M3 5h18v14H3zM3 6l9 7 9-7"/>', cal: '<path d="M4 5h16v16H4zM4 10h16M8 2.5V7M16 2.5V7M8 14h3v3H8z"/>', drive: '<path d="M3 6h7l2 3h9v11H3z"/>', sheet: '<path d="M4 3h16v18H4zM4 9h16M4 15h16M10 3v18"/>', notion: '<path d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h5"/>', canva: '<path d="M3 5h18v14H3z"/><circle cx="8.5" cy="10" r="1.8"/><path d="M4 18l6-5 3 3 3-4 5 6"/>', figma: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z"/><circle cx="17" cy="17" r="3"/>', zapier: '<path d="M13 2L5 14h6l-1 8 9-13h-7z"/>', sched: '<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 3"/>', skill: '<path d="M4 4h7a1.5 1.5 0 0 1 1.5 1.5V21A2 2 0 0 0 11 19.5H4zM20 4h-6a1.5 1.5 0 0 0-1.5 1.5"/><path d="M20 4v15.5h-6a2 2 0 0 0-1.5 1.5"/>', expo: '<path d="M7 2.5h10v19H7zM10.5 18.5h3"/>', api: '<path d="M3 10h18M5 10v10h14V10M3 10l2-6h14l2 6M9 20v-5h6v5"/>', clova: '<path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>', note: '<path d="M4 4h10v16H4zM7 8h4M7 12h4"/><circle cx="17" cy="14" r="3.5"/><path d="M19.5 16.5L22 19"/>', vrew: '<path d="M3 5h18v14H3zM10 9l5 3-5 3z"/>', form: '<path d="M5 3h14v18H5zM8 8h1M12 8h4M8 12h1M12 12h4M8 16h1M12 16h4"/>',
  doc: '<path d="M6 3h8l4 4v14H6zM9 11h6M9 15h6"/>', check: '<circle cx="12" cy="12" r="9"/><path d="M7.5 12.5l3 3 6-7"/>', phone: '<path d="M7 2.5h10v19H7zM10.5 18.5h3"/>', bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l2 1.5H4zM10 21h4"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 3"/>', cloud: '<path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1.5A3.3 3.3 0 0 1 17.5 18z"/>', play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>', bug: '<path d="M8 9h8v6a4 4 0 0 1-8 0zM9 9a3 3 0 0 1 6 0M4 8l4 3M20 8l-4 3M3.5 14H8M20.5 14H16M4.5 20L8 17M19.5 20L16 17"/>',
  box: '<path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/>', game: '<path d="M7 8h10a4 4 0 0 1 4 4.5l-.6 4a2.3 2.3 0 0 1-4 1L14.5 15h-5l-1.9 2.5a2.3 2.3 0 0 1-4-1l-.6-4A4 4 0 0 1 7 8zM8 10.5v3M6.5 12h3M16 11.5v.1M17.8 13v.1"/>', net: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M11 7.2L6.3 15.8M13 7.2l4.7 8.6M7.5 18h9"/>', book: '<path d="M12 6c-2-1.7-5-2-9-2v14c4 0 7 .3 9 2 2-1.7 5-2 9-2V4c-4 0-7 .3-9 2zM12 6v14"/>', shop: '<path d="M4 10v11h16V10M3 10l2-6h14l2 6zM9 21v-6h6v6"/>', horn: '<path d="M4 9.5v5h4l9 4.5V5L8 9.5zM8 14.5l1.5 6M20 9.5v5"/>', gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4M5.3 5.3l2.8 2.8M15.9 15.9l2.8 2.8M18.7 5.3l-2.8 2.8M8.1 15.9l-2.8 2.8"/>', heart: '<path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20z"/>', home: '<path d="M4 11l8-7 8 7v10h-5v-6H9v6H4z"/>', kit: '<path d="M4 8h16v12H4zM9 8V5h6v3M4 13h16M12 11.5v3"/>', cap: '<path d="M4 4h16v16H4zM4 9.3h16M4 14.7h16M9.3 4v16M14.7 4v16"/>', bag: '<path d="M4 6h16v14H4zM8 6V3.5h8V6M9 12l2.2 2.2L15.5 10"/>'
};
const ico = (k, s = 24) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(IC[k] || IC.doc)}</svg>`;
const tname = (k) => TOOLS[k] ? TOOLS[k].name : '';

/* 시연 속 작은 화면 */
const SCR = {
  mail: (d) => `<ul class="s-mail">${d.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul>`,
  table: (d) => `<div class="tw"><table class="s-tb">${d.map((r, i) => `<tr>${r.map((c) => i ? `<td${/확인 필요|적혀 있지 않음|없음|지금 발주|틀림|중단/.test(c) ? ' class="hot"' : ''}>${esc(c)}</td>` : `<th scope="col">${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>`,
  msg: (d) => `<p class="s-msg">${nl(d)}</p>`,
  doc: (h, d) => `<div class="s-doc"><b>${esc(h)}</b>${d.map((x) => `<p>${esc(x)}</p>`).join('')}</div>`,
  bars: (d, u = '') => { const m = Math.max(...d.map((x) => x[1])); return `<div class="s-bars">${d.map(([a, b]) => `<div><span>${esc(a)}</span><i style="width:${Math.max(4, b / m * 100)}%"></i><b>${b.toLocaleString('ko-KR')}</b></div>`).join('')}${u ? `<small>단위: ${esc(u)}</small>` : ''}</div>`; },
  files: (d) => `<ul class="s-files">${d.map((x) => `<li>${ico('doc', 20)}${esc(x)}</li>`).join('')}</ul>`,
  cards: (d) => `<div class="s-cards">${d.map((x) => `<p>${esc(x)}</p>`).join('')}</div>`,
  cal: (d) => `<ul class="s-cal">${d.map(([a, b, c]) => `<li><i>${esc(a)}</i><b>${esc(b)}</b><span>${esc(c)}</span></li>`).join('')}</ul>`,
  code: (d) => `<pre class="s-code">${esc(d)}</pre>`,
  phone: (h, b) => `<div class="s-ph"><b>${esc(h)}</b><span>${esc(b)}</span></div>`,
  ok: (q, done) => `<div class="s-ok" data-done="${esc(done)}"><p>${esc(q)}</p><button type="button" class="btn yellow">내가 승인하기</button></div>`
};
const screen = ([k, ...a]) => SCR[k](...a);

function stage(r) {
  return `<section class="stage" aria-label="자동화 시연"><div class="by"><h2>손으로 하면</h2><ol>${r.by.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div><button type="button" class="btn blue go">${ico('play', 22)} 클로드에게 맡겨 보기</button><div class="rail" hidden>${r.play.map((p) => `<span>${ico(p[0], 22)}</span>`).join('')}</div><div class="run" aria-live="polite"></div><p class="note">보기 쉽게 만든 시연이며, 이름과 숫자는 예시입니다.</p></section>`;
}
let playT = 0;
function bindStage(r, root = document) {
  const st = $('.stage', root), run = $('.run', st), go = $('.go', st), rail = $('.rail', st); clearTimeout(playT);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let i = 0;
  const next = () => {
    if (!st.isConnected) return; const marks = $$('span', rail); marks.forEach((m, k) => { m.classList.toggle('on', k < i); m.classList.toggle('now', k === i); });
    if (i >= r.play.length) { run.insertAdjacentHTML('beforeend', `<div class="fin"><b>끝났어요.</b> 손으로 하던 ${r.by.length}단계 중 나는 확인만 했습니다.</div>`); go.hidden = false; go.innerHTML = `${ico('play', 22)} 다시 보기`; return near(); }
    const [k, h, s] = r.play[i]; i++; run.insertAdjacentHTML('beforeend', `<article class="pl"><header><span>${ico(k, 22)}</span><div><small>${esc(tname(k))}</small><b>${esc(h)}</b></div></header>${screen(s)}</article>`); near();
    const ok = $('.pl:last-of-type .s-ok', run); if (ok) { $('button', ok).onclick = () => { ok.innerHTML = `<p class="did">${ico('check', 24)} ${esc(ok.dataset.done)}</p>`; playT = setTimeout(next, calm ? 0 : 700); }; } else playT = setTimeout(next, calm ? 0 : 1900);
  };
  const near = () => { const el = run.lastElementChild; if (el && !calm) { const b = el.getBoundingClientRect(), lim = innerHeight - 90; if (b.bottom > lim) scrollBy({ top: Math.min(b.bottom - lim, b.top - 90), behavior: 'smooth' }); } };
  go.onclick = () => { clearTimeout(playT); i = 0; run.innerHTML = ''; go.hidden = true; $('.by', st).classList.add('off'); rail.hidden = false; next(); };
}
const chips = (r) => [...new Set(r.play.map((p) => p[0]))].map((k) => `<i title="${esc(tname(k))}">${ico(k, 18)}</i>`).join('');
const rlink = (f, i) => `<a class="rl" href="#/r/${f.id}/${i}"><b>${esc(f.items[i].q)}</b><span class="ch">${chips(f.items[i])}</span></a>`;

function hub() {
  const r = FIELDS[0].items[0];
  show(`<header class="hh"><p class="wm">휴마나</p><h1>이 일, 아직<br>손으로 하세요?</h1><p>${esc(r.q)}. 버튼을 눌러 보세요.</p></header><main class="hub">${stage(r)}
  <section class="sec"><h2>내 일은 어디에 있나요?</h2><div class="grid">${FIELDS.map((f) => `<a href="#/f/${f.id}" style="--c:${f.color}">${ico(f.ic, 34)}<b>${esc(f.name)}</b><span>${esc(f.one)}</span></a>`).join('')}</div></section>
  <section class="sec"><h2>귀찮은 일을 찾아보세요</h2><label class="vh" for="sq">찾을 말</label><input id="sq" placeholder="예: 메일, 재고, 예약, 회의" autocomplete="off"><div id="sr" aria-live="polite"></div></section>
  <section class="sec"><h2>처음이라면 이 순서로</h2><ol class="path"><li><a href="#/t/conn"><b>클로드에 도구 연결하기</b><span>왜 연결하고, 어떻게 하는지</span></a></li><li><a href="#/t/github"><b>깃허브가 뭔지 그림으로 보기</b><span>저장, 되돌리기, 합치기</span></a></li><li><a href="#/c/0"><b>코드 한 줄 바꿔 보기</b><span>고치면 바로 화면이 바뀝니다</span></a></li><li><a href="#/today"><b>8주 동안 내 것 만들기</b><span>하루 한 미션, 업무 도구와 판매 페이지까지</span></a></li></ol></section>
  <p class="note foot2">휴마나는 개인이 만든 학습 앱이며 정부 기관이나 Anthropic, 소개한 서비스의 공식 앱이 아닙니다. 도구 정보는 ${CHECKED}에 확인했습니다.</p></main>${nav('hub')}`, 'withnav');
  bindStage(r);
  const all = FIELDS.flatMap((f) => f.items.map((x, i) => ({ h: rlink(f, i), s: [f.name, f.one, x.q, ...x.by, ...x.play.flatMap((p) => [tname(p[0]), p[1]])].join(' ') }))).concat(Object.values(TOOLS).map((t) => ({ h: `<a class="rl" href="#/t/${t.id}"><b>${esc(t.name)}</b><span class="ch">도구</span></a>`, s: [t.name, t.one, t.like].join(' ') })));
  $('#sq').oninput = (e) => { const q = e.target.value.trim().toLowerCase().split(/\s+/).filter(Boolean); const hit = q.length ? all.filter((x) => q.every((w) => x.s.toLowerCase().includes(w))).slice(0, 8) : []; $('#sr').innerHTML = q.length ? (hit.length ? hit.map((x) => x.h).join('') : '<p class="note">찾는 말이 없어요. “표”, “답장”, “일정”처럼 짧게 넣어 보세요.</p>') : ''; };
}
const back = (h, t) => `<a class="bkl" href="${h}"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l-6 6 6 6"/></svg>${esc(t)}</a>`;
function field(id) {
  const f = FIELDS.find((x) => x.id === id); if (!f) return hub();
  const use = [...new Set(f.items.flatMap((r) => r.play.map((p) => p[0])))].filter((k) => k !== 'claude');
  show(`<header class="fh" style="--c:${f.color}">${back('#/', '분야 전체')}<h1>${esc(f.name)}</h1><p>${esc(f.one)}</p>${ico(f.ic, 96)}</header><main class="hub"><section class="sec"><h2>어떤 일을 맡길까요?</h2>${f.items.map((r, i) => rlink(f, i)).join('')}</section><section class="sec"><h2>이 분야에서 쓰는 도구</h2>${use.map((k) => tlink(k)).join('')}</section></main>${nav('hub')}`, 'withnav');
}
const tlink = (k, sub) => `<a class="tl" href="#/t/${k}"><span>${ico(k, 26)}</span><div><b>${esc(tname(k))}</b><p>${esc(sub || TOOLS[k].one)}</p></div></a>`;
function recipe(id, n) {
  const f = FIELDS.find((x) => x.id === id), r = f && f.items[n]; if (!r) return hub();
  show(`<header class="fh sm" style="--c:${f.color}">${back('#/f/' + f.id, f.name)}<h1>${esc(r.q)}</h1></header><main class="hub">${stage(r)}
  <section class="sec"><h2>클로드에 이것을 연결하세요</h2>${Object.entries(r.why).map(([k, w]) => tlink(k, w)).join('')}</section>
  <section class="sec"><h2>이렇게 부탁하세요</h2><pre class="ask">${esc(r.ask)}</pre><button class="btn yellow" id="cb" type="button">부탁 문장 복사하기</button></section>
  <section class="sec"><h2>나도 이렇게 만들어요</h2><ol class="lv">${r.build.map((x) => { const [a, ...b] = x.split(': '); return `<li><b>${esc(a)}</b><span>${esc(b.join(': '))}</span></li>`; }).join('')}</ol></section>
  <section class="sec warn"><h2>맡기기 전에</h2><p>${esc(r.care)}</p></section>
  <section class="sec"><h2>같은 분야의 다른 일</h2>${f.items.map((_, i) => i === n ? '' : rlink(f, i)).join('')}</section></main>${nav('hub')}`, 'withnav');
  bindStage(r); $('#cb').onclick = () => copy(r.ask);
}

/* 도구 그림 */
const chainPic = (a) => `<div class="chain">${a.map(([k, t]) => `<div><span>${ico(k, 34)}</span><b>${esc(t)}</b></div>`).join('<i aria-hidden="true"></i>')}</div>`;
const sv = (h, body, label) => `<svg viewBox="0 0 340 ${h}" role="img" aria-label="${label}">${body}</svg>`;
const tx = (x, y, t, c = '') => `<text x="${x}" y="${y}" class="${c}">${t}</text>`;
const GH = () => [
  ['저장소는 프로젝트 폴더예요', sv(190, `<path d="M40 40h96l18 22h146v110H40z" fill="#FFDD33"/><rect x="62" y="82" width="96" height="30" fill="#fff"/><rect x="62" y="122" width="96" height="30" fill="#fff"/><rect x="176" y="82" width="96" height="30" fill="#fff"/><rect x="176" y="122" width="96" height="30" fill="#fff"/>${tx(110, 102, '화면', 'm')}${tx(110, 142, '그림', 'm')}${tx(224, 102, '코드', 'm')}${tx(224, 142, '설명서', 'm')}${tx(48, 30, '내 게임', 'b')}`, '노란 폴더 안에 화면, 그림, 코드, 설명서 파일이 있다'), '코드, 그림, 설명서를 한 폴더에 담습니다. 이 폴더를 저장소라고 부릅니다.'],
  ['커밋은 “여기까지 저장” 도장이에요', sv(170, `<path d="M40 70h260" stroke="#16204A" stroke-width="4"/>${[[50, '버튼'], [133, '점수'], [216, '소리'], [299, '색']].map(([x, t], i) => `<circle cx="${x}" cy="70" r="17" fill="${i === 3 ? '#C81E3A' : '#1F3BD6'}"/>${tx(x, 76, i + 1, 'w')}${tx(x, 112, t + ' 추가', 'm')}`).join('')}<path d="M296 44C270 6 160 6 137 42" fill="none" stroke="#16204A" stroke-width="3" stroke-dasharray="6 6"/><path d="M128 32l9 14 12-10" fill="none" stroke="#16204A" stroke-width="3"/>${tx(218, 160, '색이 이상하면 2번으로 돌아가기', 'm')}`, '네 번의 저장 점이 이어지고 네 번째에서 두 번째로 돌아가는 화살표가 있다'), '저장할 때마다 번호가 붙은 점이 남습니다. 망가지면 잘되던 점으로 돌아갑니다.'],
  ['브랜치는 따로 고쳐 보는 갈래예요', sv(180, `<path d="M30 60h280" stroke="#1F3BD6" stroke-width="6"/><path d="M90 60c20 0 20 70 50 70h70c30 0 30-70 50-70" fill="none" stroke="#FF5B3A" stroke-width="6"/>${[60, 90, 260, 295].map((x) => `<circle cx="${x}" cy="60" r="10" fill="#1F3BD6"/>`).join('')}${[145, 175, 207].map((x) => `<circle cx="${x}" cy="130" r="10" fill="#FF5B3A"/>`).join('')}${tx(170, 36, '원본: 사람들이 쓰는 버전', 'm')}${tx(175, 166, '갈래: 마음껏 실험', 'm')}`, '파란 원본 선에서 주황 갈래가 나왔다가 다시 합쳐진다'), '원본은 그대로 두고 옆길에서 실험합니다. 실패해도 원본은 멀쩡합니다.'],
  ['풀 리퀘스트는 합쳐 달라는 요청이에요', sv(180, `<rect x="20" y="24" width="300" height="136" fill="#fff" stroke="#16204A" stroke-width="3"/>${tx(36, 52, '속도를 느리게 바꿨어요', 'l')}<rect x="36" y="66" width="268" height="26" fill="#FBE3E7"/><rect x="36" y="94" width="268" height="26" fill="#DDF3E4"/>${tx(46, 84, '− 속도 = 6', 'l')}${tx(46, 112, '+ 속도 = 3', 'l')}<rect x="206" y="128" width="98" height="24" fill="#0B7A5B"/>${tx(255, 145, '합치기', 'w')}`, '바뀐 줄이 빨간색과 초록색으로 보이고 합치기 버튼이 있다'), '무엇이 바뀌었는지 보고 합칩니다. 빨간 줄은 지운 것, 초록 줄은 더한 것입니다. 클로드 코드가 만든 변경도 여기서 확인합니다.'],
  ['저장하면 인터넷까지 이어져요', chainPic([['claude', '고치기'], ['github', '저장'], ['vercel', '배포'], ['phone', '열기']]), '깃허브와 버셀을 이어 두면, 저장할 때마다 새 버전이 휴대폰에서 열립니다.']];
const PLUG = [['연결하기 전: 클로드는 아무것도 못 봐요', sv(150, `<rect x="24" y="40" width="96" height="70" fill="#1F3BD6"/>${tx(72, 82, '클로드', 'w')}<path d="M120 75h50" stroke="#16204A" stroke-width="5"/><path d="M170 60v30M180 66h12M180 84h12" stroke="#16204A" stroke-width="5"/><path d="M228 60v30" stroke="#C81E3A" stroke-width="5"/><rect x="236" y="40" width="80" height="70" fill="#D6E1FA"/>${tx(276, 82, '내 메일', 'm')}`, '플러그가 빠져 있어 클로드와 내 메일이 이어지지 않았다'), '메일 내용을 물으면 “볼 수 없다”고 하거나, 복사해 달라고 합니다.'], ['연결한 뒤: 필요한 만큼만 열어 줘요', sv(190, `<rect x="24" y="60" width="96" height="70" fill="#1F3BD6"/>${tx(72, 102, '클로드', 'w')}${[[24, '메일 읽기', '#0B7A5B'], [80, '표에 쓰기', '#0B7A5B'], [136, '메일 보내기', '#B8243C']].map(([y, t, c]) => `<path d="M120 95C160 95 160 ${y + 20} 196 ${y + 20}" fill="none" stroke="${c}" stroke-width="5"/><rect x="196" y="${y}" width="124" height="40" fill="${c}"/>${tx(258, y + 26, t, 'w')}`).join('')}`, '클로드에서 메일 읽기, 표에 쓰기, 메일 보내기로 선이 이어진다. 보내기는 빨간색이다'), '초록은 맡겨도 되는 일, 빨강은 내가 승인해야 하는 일입니다. 이렇게 나눠 연결합니다.']];
const pics = (a) => a.map(([h, p, c], i) => `<figure class="fig"><h3>${a.length > 1 ? i + 1 + '. ' : ''}${esc(h)}</h3>${p}<figcaption>${esc(c)}</figcaption></figure>`).join('');
function tools() {
  show(`<header class="fh" style="--c:#1F3BD6"><h1>클로드에 무엇을<br>쥐여 줄까요?</h1><p>연결한 도구만큼 할 수 있는 일이 늘어납니다.</p>${ico('conn', 96)}</header><main class="hub">${TOOL_GROUPS.map(([h, l]) => `<section class="sec"><h2>${esc(h)}</h2>${l.map((k) => tlink(k)).join('')}</section>`).join('')}</main>${nav('tools')}`, 'withnav');
}
function tool(id) {
  const t = TOOLS[id]; if (!t) return tools(); const used = FIELDS.flatMap((f) => f.items.map((r, i) => [f, i, r])).filter(([, , r]) => r.play.some((p) => p[0] === id)).slice(0, 4);
  const p = t.pic[0] === 'github' ? pics(GH()) : t.pic[0] === 'plug' ? pics(PLUG) : `<figure class="fig">${chainPic(t.pic[1])}<figcaption>${esc(t.pic[2])}</figcaption></figure>`;
  show(`<header class="fh" style="--c:#1F3BD6">${back('#/t', '도구 전체')}<h1>${esc(t.name)}</h1><p>${esc(t.one)}</p>${ico(id, 96)}</header><main class="hub"><p class="like">쉽게 말하면 <b>${esc(t.like)}</b></p><section class="sec">${id === 'github' ? '<h2>그림 다섯 장으로 이해하기</h2>' : ''}${p}</section>
  <section class="sec"><h2>없을 때와 있을 때</h2><div class="vs"><p><b>없을 때</b>${esc(t.no)}</p><p><b>있을 때</b>${esc(t.yes)}</p></div></section>
  <section class="sec"><h2>${id === 'claude' ? '왜 쓰나요?' : '왜 연결하나요?'}</h2><p>${esc(t.why)}</p></section>
  <section class="sec"><h2>시작하는 순서</h2><ol class="li">${t.how.map((x) => `<li><span class="k">${esc(x)}</span></li>`).join('')}</ol><p><a href="${esc(t.url)}" target="_blank" rel="noopener">공식 페이지 열기</a></p></section>
  <section class="sec"><h2>첫 부탁</h2><pre class="ask">${esc(t.ask)}</pre><button class="btn yellow" id="cb" type="button">복사해서 클로드에 보내기</button></section>
  <section class="sec"><h2>자주 나오는 말</h2><dl class="wd">${t.words.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></section>
  <section class="sec warn"><h2>조심할 것</h2><p>${esc(t.care)}</p></section>
  ${used.length ? `<section class="sec"><h2>이 도구로 하는 일</h2>${used.map(([f, i]) => rlink(f, i)).join('')}</section>` : ''}<p class="note">메뉴 이름과 요금은 바뀔 수 있습니다. ${CHECKED} 확인.</p></main>${nav('tools')}`, 'withnav');
  $('#cb').onclick = () => copy(t.ask);
}

/* 코드 */
function codes() {
  show(`<header class="fh" style="--c:#16204A"><h1>코드, 외우지 말고<br>고쳐 보세요</h1><p>한 글자를 바꾸면 화면이 바로 바뀝니다.</p>${ico('code', 96)}</header><main class="hub"><section class="sec"><h2>앱 안에서 바로 해 보기</h2><ol class="labs">${LABS.map((l, i) => `<li><a href="#/c/${i}"><b>${esc(l.t)}</b><span>${esc(l.use)}</span></a></li>`).join('')}</ol></section><section class="sec"><h2>클로드와 코드 쓰는 순서</h2><ol class="way">${CODEWAY.map(([a, b, k]) => `<li><span>${ico(k, 26)}</span><div><b>${esc(a)}</b><p>${esc(b)}</p></div></li>`).join('')}</ol></section><section class="sec"><h2>컴퓨터에서 쓰는 진짜 자동화 코드</h2>${PCCODE.map((c, i) => `<a class="rl" href="#/pc/${i}"><b>${esc(c.t)}</b></a>`).join('')}</section></main>${nav('codes')}`, 'withnav');
}
const LABHEAD = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{font:18px/1.6 sans-serif;margin:16px;color:#16204A;word-break:keep-all}button,input{font:inherit;padding:10px 14px}button{background:#1F3BD6;color:#fff;border:0;border-radius:8px}</style><script>onerror=function(m,s,l){parent.postMessage({lab:1,m:String(m),l:Math.max(1,l-1)},"*")}<\/script>\n';
function lab(n) {
  const l = LABS[n]; if (!l) return codes();
  show(`<header class="fh sm" style="--c:#16204A">${back('#/c', '코드')}<h1>${esc(l.t)}</h1><p>${esc(l.g)}</p></header><main class="hub"><section class="sec"><h2>결과</h2><iframe id="rv" title="코드 결과" sandbox="allow-scripts"></iframe><div id="er" role="status"></div><h2 class="mt">코드</h2><label class="vh" for="ed">코드 편집</label><textarea id="ed" class="ed" rows="${Math.min(22, l.code.split('\n').length + 1)}" spellcheck="false" autocapitalize="off" autocorrect="off" wrap="off">${esc(l.code)}</textarea><div class="two"><button class="btn line" id="rs" type="button">처음 코드로</button><button class="btn blue" id="rn" type="button">실행하기</button></div></section>
  <section class="sec"><h2>바꿔 보세요</h2><ul class="tr">${l.try.map((x) => `<li>${esc(x)}</li>`).join('')}<li>일부러 글자 하나를 지우고 오류를 만들어 보기</li></ul></section>
  <section class="sec"><h2>이 코드에서 알 것</h2><dl class="wd">${l.lines.map(([a, b]) => `<div><dt><code>${esc(a)}</code></dt><dd>${esc(b)}</dd></div>`).join('')}</dl><p class="mt"><b>어디에 쓰나요?</b> ${esc(l.use)}</p></section>
  <section class="sec"><h2>클로드에게 더 키워 달라고 하기</h2><pre class="ask">${esc(l.ask)}</pre><button class="btn yellow" id="cb" type="button">지금 코드와 함께 복사하기</button></section>
  <div class="two">${n ? `<a class="btn line" href="#/c/${n - 1}">이전</a>` : '<span></span>'}<a class="btn blue" href="#/${n < LABS.length - 1 ? 'c/' + (n + 1) : 'c'}">${n < LABS.length - 1 ? '다음 코드' : '코드 전체'}</a></div></main>${nav('codes')}`, 'withnav');
  const ed = $('#ed'); let t = 0; const run = () => { $('#er').innerHTML = ''; $('#rv').srcdoc = LABHEAD + ed.value; };
  ed.oninput = () => { clearTimeout(t); t = setTimeout(() => { if (ed.isConnected) run(); }, 700); }; $('#rn').onclick = run; $('#rs').onclick = () => { ed.value = l.code; run(); };
  $('#cb').onclick = () => copy(l.ask + '\n\n[코드]\n' + ed.value); run();
}
addEventListener('message', (e) => { const f = $('#rv'); if (!f || e.source !== f.contentWindow || !e.data || !e.data.lab) return; const m = String(e.data.m).slice(0, 300), ln = +e.data.l || 0; $('#er').innerHTML = `<div class="fb no"><b>${ln}번째 줄 근처에서 멈췄어요.</b><br><code>${esc(m)}</code><button class="btn line" id="eb" type="button">클로드에게 보낼 말로 복사하기</button></div>`; $('#eb').onclick = () => copy(`아래 코드에서 오류가 났어. 원인을 쉬운 말로 설명하고, 고칠 곳만 알려 줘.\n\n[오류] ${m} (${ln}번째 줄 근처)\n\n[코드]\n${$('#ed').value}`); });
function pccode(n) {
  const c = PCCODE[n]; if (!c) return codes();
  show(`<header class="fh sm" style="--c:#16204A">${back('#/c', '코드')}<h1>${esc(c.t)}</h1><p>${esc(c.d)}</p></header><main class="hub"><section class="sec"><h2>따라 하기</h2><ol class="li">${c.how.map((x) => `<li><span class="k">${esc(x)}</span></li>`).join('')}</ol></section><section class="sec"><h2>코드</h2><pre class="s-code tall">${esc(c.code)}</pre><button class="btn yellow" id="cb" type="button">코드 복사하기</button></section><section class="sec warn"><h2>실행하기 전에</h2><p>원본을 복사한 뒤 연습용 자료로 먼저 실행하세요. 모르는 줄이 있으면 클로드에게 “이 줄이 무엇을 지우거나 보내는지 설명해 줘”라고 물어보세요.</p></section></main>${nav('codes')}`, 'withnav'); $('#cb').onclick = () => copy(c.code);
}
