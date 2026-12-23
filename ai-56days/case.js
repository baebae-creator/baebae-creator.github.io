'use strict';
/* 실제로 만든 것: 구루픽. 날짜와 고친 내용은 저장소의 커밋 기록에서 옮김 */
const GP = {
  words: [['햇지팔로우 같은 구루들의 포트폴리오를 팔로우하고 최근 매수 목록을 추천하는 어플 만들래', '완벽한 설명이 아니어도 됩니다. 비슷한 서비스 이름 하나가 긴 설명을 대신했습니다.'], ['당연히 역사상 평균 수익률이 높은 애들부터 나열되어야함', '무엇이 먼저 보여야 하는지는 만드는 사람이 정합니다. AI는 이 순서를 알 수 없습니다.'], ['디자인 중요하고 애들 얼굴이 잘나와야함. 그리고 원하는 종목 검색하면 누가 들고있는지도 나왔으면', '써 보는 사람의 눈으로 말했습니다. 이 한마디로 검색 화면이 생겼습니다.'], ['이런느낌으로 가야지', '참고 화면 8장을 함께 보냈습니다. 느낌은 말보다 그림이 빠릅니다.']],
  time: [['12월 10일', '첫마디', '비슷한 서비스를 하나 대며 만들고 싶다고 말했습니다.'], ['오후 4시 16분', '첫 저장', '진짜 공시 자료로 움직이는 화면 6개. 신문처럼 생겼습니다.'], ['오후 5시 23분', '디자인 전부 교체', '기능은 그대로 두고 어두운 금융 앱으로 바꿨습니다. 첫 저장 67분 뒤입니다.'], ['오후 6시 35분', '설치 파일 만들기', '깃허브가 안드로이드 설치 파일을 만들게 했습니다. 권한이 모자라 두 번 더 고쳤습니다.'], ['12월 11일 0시 49분', '화면 겹침 고치기', '화면 위 제목이 휴대폰 시계와 겹치는 문제를 고쳤습니다.'], ['오전 9시 28분', '이름 바꾸기', '구루팔로우가 구루픽이 됐습니다.'], ['오전 11시 21분', '스토어용 파일 준비', '첫 저장에서 19시간 5분 뒤, 플레이 스토어에 올릴 파일을 만드는 설정까지 왔습니다.'], ['12월 17일', '저절로 갱신', '매일 아침 6시 30분에 새 공시를 스스로 받아 옵니다.']],
  stuck: [
    { q: '글자가 시계와 겹쳐요', s: '맨 위 제목이 휴대폰 시계와 겹치고, 아래 버튼은 휴대폰의 뒤로 가기 버튼에 가렸습니다.', o: ['글자가 너무 커서', '휴대폰마다 위아래 여백이 달라서', '휴대폰이 고장 나서'], a: 1, w: '휴대폰은 위아래에 시계와 버튼 자리가 있습니다. 앱이 그 크기를 물어봐야 합니다.', f: '여백을 재는 부품을 바꿔 고쳤습니다. 그런데 이틀 뒤 갤럭시 S23+에서 또 겹쳤습니다. 부품이 여백을 0이라고 잘못 알려 준 것이었습니다. 그래서 휴대폰에 직접 물어보고, 안 되면 최소 여백을 쓰게 했습니다.', l: '한 번 고쳤다고 끝이 아닙니다. 다른 휴대폰에서도 봐야 합니다.', p: '내 휴대폰에서 상단 제목이 시계와 겹쳐. 기종은 [휴대폰 이름]이고 화면을 붙일게.\n원인을 먼저 설명해 줘. 여백 값이 0으로 나오는 휴대폰에서도 괜찮게 고치고, 작은 화면과 큰 화면 두 가지로 확인한 결과를 보여 줘.' },
    { q: '한글로 검색하면 아무것도 안 나와요', s: '‘NVDA’는 나오는데 ‘엔비디아’는 나오지 않았습니다. 휴대폰에서 시세를 바로 받으려 해도 막혔습니다.', o: ['자료를 주는 곳이 한글을 받지 않아서', '인터넷이 느려서', '한글 글꼴이 없어서'], a: 0, w: '자료를 주는 곳이 한글 검색을 거절했고, 앱이 직접 묻는 것도 막았습니다.', f: '앱과 자료 사이에 작은 서버를 하나 두었습니다. 한글 이름을 티커로 바꾸는 사전 174개를 넣고, 서버가 대신 물어 오게 했습니다.', l: '내 앱이 직접 못 하는 일은 중간에 서버를 둡니다. 수파베이스가 이 일을 합니다.', p: '내 앱이 외부 자료를 직접 받지 못하고 막혀. 어떤 이유로 막히는지 먼저 확인해 줘.\n공식으로 허용된 방법인지 약관도 살펴봐 줘. 허용된다면 중간 서버를 두는 방법을 그림처럼 순서로 설명해 줘.' },
    { q: '같은 알림이 자꾸 와요', s: '구루가 새로 산 종목을 알려 주는 알림이 한 번 온 뒤에 또 올 수 있었습니다.', o: ['알림을 켜 둔 사람이 많아서', '이미 보냈는지 짧은 기간만 확인해서', '휴대폰이 두 대라서'], a: 1, w: '앱은 지난 5일의 공시를 살피는데, 보낸 기록은 그만큼 길게 보지 않았습니다.', f: '보낸 기록을 10일 치까지 확인하게 했습니다. 같은 알림에는 같은 번호를 붙여 두 번 쌓이지 않게 했습니다.', l: '저절로 도는 일은 “이미 했나?”를 꼭 물어야 합니다.', p: '자동으로 도는 작업이 같은 알림을 두 번 보내지 않게 하고 싶어.\n이미 보냈는지 어떻게 기억할지, 중간에 실패해서 다시 돌 때는 어떻게 되는지 설명해 줘. 두 번 연속 실행하는 시험도 만들어 줘.' },
    { q: '잘되던 자료가 갑자기 안 와요', s: '12월 20일, 금리 자료를 주던 곳이 접속을 거절했습니다. 번호는 403이었습니다.', o: ['앱에 바이러스가 있어서', '자료를 주는 곳이 자동 접속을 막아서', '비밀번호를 잊어서'], a: 1, w: '403은 “들어올 수 없습니다”라는 뜻입니다. 남이 주는 자료는 언제든 막힐 수 있습니다.', f: '막힌 곳을 뚫지 않고 연준, 노동통계국, 재무부가 직접 공개하는 원본으로 바꿨습니다. 하나가 실패해도 나머지는 갱신되고, 실패한 칸은 이전 값을 유지합니다.', l: '모아 둔 곳보다 원본이 튼튼합니다. 하나가 멈춰도 전부 멈추지 않게 만드세요.', p: '외부 자료를 받다가 403 오류가 났어. 막힌 것을 우회하지 말고, 같은 자료를 공식으로 공개하는 원본을 찾아 줘.\n하나가 실패해도 나머지는 갱신되고, 실패한 항목은 이전 값과 날짜를 보여 주게 해 줘.' }],
  tools: [['claude', '기획서와 화면 초안을 만들었습니다.'], ['code', '앱을 완성할 때 썼습니다.'], ['expo', '코드 하나로 휴대폰 앱을 만들었습니다.'], ['supa', '알림 받을 사람을 저장하고, 시세를 대신 받아 옵니다.'], ['github', '변경 기록을 남기고, 설치 파일을 만들고, 매일 아침 자료를 갱신합니다.']],
  changed: [['이름', '구루팔로우', '구루픽'], ['디자인', '신문', '어두운 금융 앱'], ['월 구독료', '4,900원 → 2,900원', '6,900원'], ['다루는 사람', '21명', '122명']]
};
const caseKey = 'humana-case';
const caseLoad = () => { try { return JSON.parse(localStorage.getItem(caseKey)) || {}; } catch (e) { return {}; } };
const caseSave = (o) => { try { localStorage.setItem(caseKey, JSON.stringify(o)); } catch (e) { /* 저장 없이도 쓸 수 있음 */ } };
const cmp = () => `<figure class="cmpf"><div class="cmpw"><img src="case/b_radar.webp" width="468" height="1013" alt="바꾼 뒤: 검은 바탕의 구루픽 첫 화면"><div class="cmpa"><img src="case/a_radar.webp" width="468" height="1013" alt="바꾸기 전: 신문처럼 흰 바탕에 명조체로 쓴 첫 화면"></div><i aria-hidden="true"></i><input type="range" min="0" max="100" value="55" aria-label="바꾸기 전과 뒤 비교하기"></div><figcaption><b>오후 4시 16분</b><b>오후 5시 23분</b></figcaption></figure>`;
function bindCmp() { const w = $('.cmpw'); if (!w) return; const r = $('input', w), set = () => w.style.setProperty('--p', r.value + '%'); r.oninput = set; set(); }

function home2() {
  show(`<header class="hh"><p class="wm">휴마나</p><h1>진짜 만든 것,<br>그대로 따라 만들기</h1><p>한 사람이 AI와 만든 앱입니다. 가운데를 밀어 보세요. 67분 만에 이렇게 바뀌었습니다.</p></header><main class="hub">${cmp()}
  <section class="sec first"><h2>구루픽은 이렇게 만들어졌어요</h2><p>유명 투자자들이 무엇을 샀는지 공개 자료로 보여 주는 앱입니다. 첫마디부터 막힌 곳까지 숨기지 않고 보여 드립니다.</p><a class="btn blue mt" href="#/s/guru">만든 과정 보기</a><a class="btn line" href="#/s/guru/make">바로 내 것 만들기</a></section>
  <section class="sec"><h2>만들다 모르는 말이 나오면</h2>${tlink('github')}${tlink('supa')}${tlink('expo')}<a class="rl" href="#/t"><b>도구 22개 모두 보기</b></a><a class="rl" href="#/c"><b>코드를 직접 고쳐 보기</b></a></section>
  <section class="sec"><h2>내 분야에서는 무엇을 할 수 있나요?</h2><div class="grid">${FIELDS.map((f) => `<a href="#/f/${f.id}" style="--c:${f.color}">${ico(f.ic, 34)}<b>${esc(f.name)}</b><span>${esc(f.one)}</span></a>`).join('')}</div></section>
  <p class="note foot2">휴마나는 개인이 만든 학습 앱이며 정부 기관이나 Anthropic, 소개한 서비스의 공식 앱이 아닙니다.</p></main>${nav('hub')}`, 'withnav'); bindCmp();
}
function story() {
  show(`<header class="fh" style="--c:#0B0D12">${back('#/', '처음')}<h1>구루픽을<br>만든 진짜 과정</h1><p>저장소에 남은 기록 44개로 다시 썼습니다.</p></header><main class="hub">
  <section class="sec"><h2>왜 만들었나</h2><p class="big2">“SEC에서 공개한 자료를 가공하여 손쉽게 보기 위해서”</p><p>SEC는 미국의 증권 감독 기관입니다. 자료는 누구에게나 열려 있지만, 보기 쉽게 만드는 일은 남아 있었습니다.</p></section>
  <section class="sec"><h2>실제로 보낸 말</h2><p>맞춤법도 고치지 않은 그대로입니다. 긴 명령문이 아닙니다.</p>${GP.words.map(([a, b]) => `<div class="say"><p>${esc(a)}</p><span>${esc(b)}</span></div>`).join('')}</section>
  <section class="sec"><h2>67분 만에 버린 디자인</h2><p>첫 저장 속 화면은 신문 같았습니다. 원했던 느낌은 참고 화면 같은 어두운 금융 앱이었습니다. 자료와 화면 구성은 살리고 겉모습을 전부 바꿨습니다.</p>${cmp()}</section>
  <section class="sec"><h2>시간 순서</h2><ol class="tm2">${GP.time.map(([t, h, p]) => `<li><small>${esc(t)}</small><b>${esc(h)}</b><p>${esc(p)}</p></li>`).join('')}</ol></section>
  <section class="sec"><h2>네 번 크게 막혔습니다</h2><p>먼저 원인을 맞혀 보세요. 답을 고르면 실제로 고친 방법이 나옵니다.</p>${GP.stuck.map((x, i) => `<article class="stk" data-i="${i}"><h3>${esc(x.q)}</h3><p>${esc(x.s)}</p><div class="opts">${x.o.map((o, k) => `<button type="button" class="op" data-k="${k}">${esc(o)}</button>`).join('')}</div><div class="ans" aria-live="polite"></div></article>`).join('')}</section>
  <section class="sec"><h2>쓴 도구와 이유</h2>${GP.tools.map(([k, w]) => tlink(k, w)).join('')}<p class="mt">완성할 때는 한 가지 AI만 쓰지 않았습니다. 클로드 대화, 클로드 코드, 그리고 뮤즈·피클·듀엣 같은 에이전트 앱을 함께 썼습니다.</p></section>
  <section class="sec"><h2>만들면서 바뀐 것</h2><div class="tw"><table class="s-tb"><tr><th scope="col">무엇</th><th scope="col">처음</th><th scope="col">지금</th></tr>${GP.changed.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div><p class="mt">처음 정한 것이 맞는지는 만들어 봐야 압니다. 그래서 작게 빨리 만들고 바꿉니다.</p></section>
  <section class="sec"><h2>아직 끝나지 않은 것</h2><p>앱 안 결제는 아직 이어지지 않았습니다. 그래서 출시용 앱에서는 구매 버튼이 실패하지 않게 안내로 바꿔 두었습니다. 완벽해진 뒤가 아니라, 안 되는 것을 솔직히 막아 둔 뒤에 내놓았습니다.</p></section>
  <section class="sec warn"><h2>따라 만들기 전에</h2><p>투자 정보는 추천이 아니라 공개된 사실로 보여 줘야 합니다. 사람 사진, 회사 로고, 남이 모아 둔 자료는 써도 되는지 먼저 확인하세요.</p></section>
  <a class="btn blue mt" href="#/s/guru/make">이제 내 것으로 만들기</a></main>${nav('hub')}`, 'withnav');
  bindCmp();
  $$('.stk').forEach((c) => { const x = GP.stuck[+c.dataset.i]; $$('.op', c).forEach((b) => b.onclick = () => { const ok = +b.dataset.k === x.a; $$('.op', c).forEach((o) => { o.disabled = true; if (+o.dataset.k === x.a) o.classList.add('r'); }); if (!ok) b.classList.add('w'); $('.ans', c).innerHTML = `${fb(ok, x.w)}<p><b>이렇게 고쳤어요.</b> ${esc(x.f)}</p><p class="les">${esc(x.l)}</p><button type="button" class="btn yellow">나도 막혔을 때 쓸 문장 복사</button>`; $('.ans .btn', c).onclick = () => copy(x.p); }); });
}
const SAMPLE = [['공모전 준비생', '여러 기관의 공모전 공고', '마감이 가까운 순서'], ['아이 키우는 부모', '우리 동네 도서관 행사 안내', '이번 주말에 갈 수 있는 것'], ['작은 가게 사장님', '내가 적은 재고표', '곧 떨어질 상품']];
const MAKE5 = (v) => [
  ['자료부터 확인하기', '구루픽도 화면보다 자료가 먼저였습니다.', `휴대폰용 웹앱을 만들려고 해.\n쓸 사람: ${v.who}\n모을 자료: ${v.src}\n먼저 이 자료를 공식으로 공개하는 곳을 찾아 줘. 써도 되는 조건, 바뀌는 주기, 받는 방법을 표로 보여 줘.\n찾을 수 없거나 허용되지 않으면 솔직히 말하고, 내가 직접 적은 표로 시작하는 방법을 알려 줘.\n아직 코드는 쓰지 마.`, '써도 되는 자료인지, 어디서 왔는지 말할 수 있다'],
  ['화면 하나만 만들기', '첫날에는 가장 중요한 화면 하나면 됩니다.', `좋아. 화면 하나만 있는 첫 버전을 만들어 줘.\n맨 위에 보여 줄 것: ${v.top}\n로그인, 결제, 알림은 빼고, 파일은 index.html 하나로 만들어 줘.\n자료는 진짜 예시 10개를 넣고, 확인하지 못한 값은 [확인 필요]라고 적어 줘.\n만든 뒤 휴대폰 크기에서 확인한 결과를 알려 줘.`, '휴대폰에서 열리고, 맨 위에 원하는 것이 보인다'],
  ['느낌 바꾸기', '구루픽은 67분 만에 디자인을 버렸습니다.', `기능과 자료는 그대로 두고 디자인만 바꿔 줘.\n내가 좋아하는 화면을 함께 붙일게. 색, 글자 크기, 간격 중 무엇을 배웠는지 먼저 말해 줘.\n로고나 그림을 그대로 베끼지는 마.\n바꾸기 전과 뒤 화면을 나란히 보여 줘.`, '기능은 그대로인데 내가 쓰고 싶은 모습이 됐다'],
  ['진짜 휴대폰에서 막히기', '막히는 것이 정상입니다. 구루픽도 두 번 겹쳤습니다.', `진짜 휴대폰에서 열어 봤어.\n한 일: [무엇을 눌렀는지]\n기대한 것: [어떻게 되어야 하는지]\n실제로 본 것: [화면이나 오류 문장]\n원인을 쉬운 말로 설명하고, 이 문제 하나만 고쳐 줘. 다른 휴대폰에서도 괜찮은지 확인해 줘.`, '휴대폰 두 대에서 열어 봤다'],
  ['인터넷에 올리기', '여기까지 오면 내 앱이 생깁니다.', `이 앱을 깃허브에 저장하고 버셀로 인터넷 주소를 만들고 싶어.\n처음 하는 사람이라고 생각하고, 내가 눌러야 할 것을 한 단계씩 알려 줘. 한 단계가 끝나면 내 답을 기다려 줘.\n올리기 전에 비밀번호, 키, 개인정보가 들어 있는지 먼저 검사해 줘.`, '다른 사람이 자기 휴대폰에서 열었다']];
function mine() {
  const o = Object.assign({ v: {}, d: [] }, caseLoad());
  show(`<header class="fh sm" style="--c:#0B0D12">${back('#/s/guru', '구루픽 과정')}<h1>내 것으로 만들기</h1><p>구루픽의 뼈대는 그대로, 주제만 바꿉니다.</p></header><main class="hub"><section class="sec"><p class="big2">“<b>누구</b>를 위해 <b>흩어진 자료</b>를 모아 <b>가장 궁금한 것</b>부터 보여 준다.”</p><p>구루픽은 이 한 문장입니다. 세 칸만 바꾸세요.</p><label class="fld" for="m1">누구를 위해?</label><input id="m1" maxlength="60" placeholder="예: 공모전 준비생"><label class="fld" for="m2">어떤 흩어진 자료를?</label><input id="m2" maxlength="80" placeholder="예: 여러 기관의 공모전 공고"><label class="fld" for="m3">맨 위에 무엇을?</label><input id="m3" maxlength="60" placeholder="예: 마감이 가까운 순서"><p class="note mt">생각이 안 나면 예시를 눌러 채우세요.</p><div class="smp">${SAMPLE.map((s, i) => `<button type="button" data-i="${i}">${esc(s[0])}</button>`).join('')}</div><button class="btn blue mt" id="mk" type="button">나의 다섯 단계 만들기</button></section><section class="sec" id="out5" aria-live="polite"></section></main>${nav('hub')}`, 'withnav');
  const I = ['#m1', '#m2', '#m3'], K = ['who', 'src', 'top']; I.forEach((k, i) => { $(k).value = o.v[K[i]] || ''; });
  $$('.smp button').forEach((b) => b.onclick = () => SAMPLE[+b.dataset.i].forEach((t, i) => { $(I[i]).value = t; }));
  const draw = (go) => { const S5 = MAKE5(o.v); $('#out5').innerHTML = `<h2>${o.d.length === 5 ? '하나를 완성했어요' : '이 순서대로 보내세요'}</h2><p class="cntd">${o.d.length}/5 단계</p>${S5.map(([h, w, p, c], i) => `<article class="st5${o.d.includes(i) ? ' ok' : ''}"><h3>${i + 1}. ${esc(h)}</h3><p>${esc(w)}</p><pre class="ask">${esc(p)}</pre><button type="button" class="btn yellow" data-c="${i}">클로드에게 보낼 말 복사</button><label><input type="checkbox" data-d="${i}"${o.d.includes(i) ? ' checked' : ''}> ${esc(c)}</label></article>`).join('')}`;
    $$('[data-c]').forEach((b) => b.onclick = () => copy(S5[+b.dataset.c][2])); $$('[data-d]').forEach((b) => b.onchange = () => { const i = +b.dataset.d; o.d = o.d.filter((x) => x !== i); if (b.checked) o.d.push(i); caseSave(o); const y = scrollY; draw(); scrollTo(0, y); }); if (go) $('#out5').scrollIntoView({ behavior: 'smooth' }); };
  $('#mk').onclick = () => { const v = I.map((k) => $(k).value.trim()); const e = v.findIndex((x) => !x); if (e >= 0) { toast('세 칸을 모두 채워 주세요.'); $(I[e]).focus(); return; } const nv = { who: v[0], src: v[1], top: v[2] }; if (JSON.stringify(nv) !== JSON.stringify(o.v)) o.d = []; o.v = nv; caseSave(o); draw(true); };
  if (o.v.who) draw();
}
