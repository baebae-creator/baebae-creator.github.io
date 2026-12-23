'use strict';
/* 토요일 제작기: 입력한 내용으로 실제로 쓰는 파일을 만든다 */
const MAKE = (() => {
  const e = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const br = (v) => e(v).replace(/\n/g, '<br>');
  const lines = (v) => v.split('\n').map((x) => x.trim()).filter(Boolean);
  const js = (v) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  const fname = (v, d) => (v.replace(/[^0-9A-Za-z가-힣 _-]/g, '').trim().replace(/\s+/g, '_') || d);
  const col = { blue: ['#1F3BD6', '#FFFFFF', '#FFDD33'], green: ['#0F5B45', '#FFFFFF', '#CDEB6B'], ink: ['#16204A', '#FFFFFF', '#FFDD33'], red: ['#B8243C', '#FFFFFF', '#FFFFFF'] };
  const page = (title, css, body, script = '') => `<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${e(title)}</title>\n<style>\n*{box-sizing:border-box}\nbody{margin:0;font:18px/1.65 -apple-system,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;color:#16204A;word-break:keep-all;overflow-wrap:anywhere}\n${css}\n</style>\n</head>\n<body>\n${body}\n${script ? `<script>\n${script}\n</script>\n` : ''}</body>\n</html>\n`;
  const contact = (l) => { if (!l) return ''; const u = /^https?:\/\//i.test(l) ? l : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l) ? 'mailto:' + l : ''; return u ? `<a class="go" href="${e(u)}">${u.startsWith('mailto:') ? '이메일 보내기' : '링크 열기'}</a><p>${e(l)}</p>` : `<p>${e(l)}</p>`; };
  const py = (s) => JSON.stringify(s).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  const pyList = (a) => '[\n' + a.map((x) => '    ' + py(x) + ',\n').join('') + ']';
  const slug = (v, d) => (v.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') || d);
  return {
    page(v) {
      const [a, b, c] = col[v.color], it = lines(v.items);
      return { sum: `${v.name}\n${v.line}\n${it.join('\n')}`, name: 'index.html', type: 'text/html', btn: '웹페이지 파일 받기', after: '받은 파일을 누르면 브라우저에서 열립니다.',
        html: page(v.name, `header{background:${a};color:${b};padding:72px 24px 56px}\nheader>div,main{max-width:720px;margin:0 auto}\nh1{margin:0;font-size:clamp(40px,10vw,72px);line-height:1.15}\nheader p{font-size:22px;margin:16px 0 0}\nmain{padding:48px 24px 72px}\nh2{font-size:24px;margin:0 0 8px}\nul{list-style:none;margin:0 0 48px;padding:0}\nli{padding:18px 0;border-bottom:1px solid #C9D4F0;font-size:20px}\n.go{display:inline-block;background:${c};color:#16204A;${v.color === 'red' ? 'border:2px solid #16204A;' : ''}font-weight:700;padding:14px 24px;text-decoration:none}`, `<header><div>\n<h1>${e(v.name)}</h1>\n<p>${e(v.line)}</p>\n</div></header>\n<main>\n<h2>제가 해 온 일</h2>\n<ul>\n${it.map((x) => `<li>${e(x)}</li>`).join('\n')}\n</ul>\n${v.link ? '<h2>연락하기</h2>\n' + contact(v.link) : ''}\n</main>`) };
    },
    sales(v) {
      return { sum: `${v.name}\n${v.pain}\n${v.after}\n${v.price}`, name: 'index.html', type: 'text/html', btn: '작품 페이지 파일 받기', after: '3주차에 배운 방법으로 깃허브 Pages에 올리면 인터넷 주소가 생깁니다. 돈을 받기 전에는 신고와 환불 규칙을 먼저 확인하세요.',
        html: page(v.name, 'header{background:#1F3BD6;color:#fff;padding:64px 24px 56px}\nheader>div,main{max-width:720px;margin:0 auto}\nh1{margin:0 0 20px;font-size:clamp(38px,9vw,64px);line-height:1.2}\nheader p{font-size:21px;margin:0}\nmain{padding:44px 24px 72px}\nh2{font-size:24px;margin:40px 0 8px}\nmain>h2:first-child{margin-top:0}\nul{margin:0;padding-left:22px}\n.price{background:#FFDD33;padding:28px 24px;margin:44px 0}\n.price b{display:block;font-size:40px;line-height:1.3}\n.go{display:inline-block;background:#16204A;color:#fff;font-weight:700;padding:14px 24px;text-decoration:none;margin-top:14px}\n.price p{margin:10px 0 0}', `<header><div>\n<h1>${e(v.name)}</h1>\n<p>${br(v.pain)}</p>\n</div></header>\n<main>\n<h2>쓰고 나면</h2>\n<p>${br(v.after)}</p>\n<h2>받는 것</h2>\n<ul>\n${lines(v.items).map((x) => `<li>${e(x)}</li>`).join('\n')}\n</ul>\n<h2>이런 분에게는 맞지 않아요</h2>\n<p>${e(v.not)}</p>\n<section class="price"><b>${e(v.price)}</b>${contact(v.link)}</section>\n<h2>약속</h2>\n<p>${br(v.rule)}</p>\n</main>`) };
    },
    poster(v) {
      const p = { blue: ['#1F3BD6', '#FFFFFF', '#FFDD33'], red: ['#B8243C', '#FFFFFF', '#FFFFFF'], green: ['#0F5B45', '#FFFFFF', '#CDEB6B'], ink: ['#16204A', '#FFFFFF', '#FFDD33'] }[v.color];
      const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350; const x = cv.getContext('2d'); x.fillStyle = p[0]; x.fillRect(0, 0, 1080, 1350);
      const F = '-apple-system,"Apple SD Gothic Neo","Noto Sans KR","Noto Sans CJK KR","Malgun Gothic",sans-serif';
      const wrap = (t, w) => { const out = []; let l = ''; for (const wd of t.split(/\s+/)) { const n = l ? l + ' ' + wd : wd; if (x.measureText(n).width <= w) { l = n; continue; } if (l) out.push(l); l = ''; for (const ch of wd) { if (x.measureText(l + ch).width > w) { out.push(l); l = ch; } else l += ch; } } if (l) out.push(l); return out; };
      x.save(); x.translate(700, 340); x.fillStyle = p[2]; x.strokeStyle = p[0]; x.lineWidth = 26; x.lineJoin = 'round';
      if (v.shape === 'mail') { x.fillRect(-250, -170, 500, 340); x.beginPath(); x.moveTo(-250, -165); x.lineTo(0, 40); x.lineTo(250, -165); x.stroke(); } else if (v.shape === 'star') { x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 115 : 270, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill(); } else if (v.shape === 'check') { x.fillRect(-190, -240, 380, 480); for (let i = 0; i < 3; i++) { const y = -130 + i * 130; x.beginPath(); x.moveTo(-130, y); x.lineTo(-95, y + 34); x.lineTo(-40, y - 34); x.moveTo(10, y); x.lineTo(130, y); x.stroke(); } } else { x.beginPath(); x.arc(0, 0, 250, 0, 7); x.fill(); }
      x.restore(); x.textBaseline = 'top'; x.fillStyle = p[1]; let s = 150, L; do { x.font = `900 ${s}px ${F}`; L = wrap(v.title, 920); s -= 6; } while ((L.length > 3 || L.length * s * 1.2 > 400) && s > 56);
      s += 6; let y = 1070 - L.length * s * 1.2 - 100; L.forEach((l) => { x.fillText(l, 80, y); y += s * 1.2; });
      let q = 46, M; do { x.font = `500 ${q}px ${F}`; M = wrap(v.sub, 920); q -= 2; } while (M.length > 2 && q > 26); q += 2; y += 16; M.forEach((l) => { x.fillText(l, 80, y); y += q * 1.45; });
      x.fillStyle = p[2]; x.fillRect(0, 1190, 1080, 160); x.fillStyle = v.color === 'red' ? '#B8243C' : '#16204A'; let k = 54; do { x.font = `800 ${k}px ${F}`; k -= 2; } while (x.measureText(v.act).width > 920 && k > 20); x.textBaseline = 'middle'; x.fillText(v.act, 80, 1272);
      return { sum: `${v.title}\n${v.sub}\n${v.act}`, canvas: cv, name: fname(v.title, '포스터') + '.png', btn: '이미지로 받기' };
    },
    tool(v) {
      const L = lines(v.body); let body = '', script = '';
      if (v.type === 'check') { const id = 'tool-' + fname(v.name, 'check'); body = '<p id="left" role="status"></p><div id="list"></div><button id="reset" type="button">모두 지우고 다시</button>'; script = `var ITEMS=${js(L)},KEY=${js(id)},on={};\ntry{on=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}\nfunction draw(){var box=document.getElementById('list');box.textContent='';ITEMS.forEach(function(t,i){var l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=!!on[i];c.onchange=function(){on[i]=c.checked;keep();count()};l.appendChild(c);l.appendChild(document.createTextNode(t));box.appendChild(l)});count()}\nfunction keep(){try{localStorage.setItem(KEY,JSON.stringify(on))}catch(e){}}\nfunction count(){var n=ITEMS.filter(function(_,i){return !on[i]}).length;document.getElementById('left').textContent=n?n+'개 남았어요':'모두 확인했어요'}\ndocument.getElementById('reset').onclick=function(){on={};keep();draw()};\ndraw();`; }
      else if (v.type === 'calc') { const P = L.map((l) => { const i = l.lastIndexOf('='); return i < 0 ? null : [l.slice(0, i).trim(), parseFloat(l.slice(i + 1).replace(/[,\s원]/g, ''))]; }).filter((x) => x && x[0] && Number.isFinite(x[1])); if (!P.length) { P.push(['항목 (이름=숫자로 적어 주세요)', 0]); } body = '<div id="list"></div><p id="sum" role="status"></p>'; script = `var ITEMS=${js(P)};\nvar box=document.getElementById('list');\nITEMS.forEach(function(p,i){var l=document.createElement('label'),n=document.createElement('input');n.type='number';n.min=0;n.value=0;n.inputMode='decimal';n.oninput=sum;l.appendChild(document.createTextNode(p[0]+' ('+p[1].toLocaleString('ko-KR')+')'));l.appendChild(n);box.appendChild(l)});\nfunction sum(){var t=0;[].forEach.call(box.querySelectorAll('input'),function(n,i){t+=(Math.max(0,parseFloat(n.value))||0)*ITEMS[i][1]});document.getElementById('sum').textContent='합계 '+t.toLocaleString('ko-KR')}\nsum();`; }
      else { body = '<div id="list"></div><h2>완성된 글</h2><pre id="out" role="status"></pre><button id="copy" type="button">글 복사하기</button>'; script = `var T=${js(v.body)};\nvar names=[];T.replace(/\\[([^\\[\\]]+)\\]/g,function(_,n){if(names.indexOf(n)<0)names.push(n)});\nvar val={},box=document.getElementById('list');\nnames.forEach(function(n){var l=document.createElement('label'),i=document.createElement('input');i.type='text';i.oninput=function(){val[n]=i.value;draw()};l.appendChild(document.createTextNode(n));l.appendChild(i);box.appendChild(l)});\nfunction draw(){document.getElementById('out').textContent=T.replace(/\\[([^\\[\\]]+)\\]/g,function(a,n){return val[n]||a})}\ndocument.getElementById('copy').onclick=function(){var b=this,t=document.getElementById('out').textContent;function sel(){var r=document.createRange();r.selectNodeContents(document.getElementById('out'));var s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent=document.execCommand('copy')?'복사했어요':'글을 길게 눌러 복사하세요'}if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){b.textContent='복사했어요'},sel)}else sel()};\ndraw();`; }
      return { sum: `${{ check: '점검표', calc: '계산기', form: '문장 틀' }[v.type]}: ${v.name}\n${v.body}`, name: fname(v.name, '나의_도구') + '.html', type: 'text/html', btn: '도구 파일 받기', after: '파일을 열면 바로 쓸 수 있습니다. 다른 사람에게는 파일을 그대로 보내세요.',
        html: page(v.name, 'main{max-width:620px;margin:0 auto;padding:36px 22px 60px}\nh1{font-size:34px;line-height:1.25;margin:0 0 6px}\nh2{font-size:20px;margin:28px 0 8px}\nlabel{display:flex;justify-content:space-between;align-items:center;gap:14px;min-height:56px;border-bottom:1px solid #C9D4F0;padding:8px 0}\ninput[type=checkbox]{width:26px;height:26px;order:2;flex:none;accent-color:#1F3BD6}\ninput[type=number],input[type=text]{width:55%;max-width:300px;font:inherit;padding:8px 10px;border:2px solid #4A5684;border-radius:8px}\n#left,#sum{font-size:26px;font-weight:800;background:#FFDD33;padding:14px 18px;margin:20px 0}\npre{white-space:pre-wrap;font:inherit;background:#E6EDFC;padding:18px;margin:0}\nbutton{font:inherit;font-weight:700;width:100%;min-height:52px;margin-top:20px;border:0;border-radius:10px;background:#1F3BD6;color:#fff}', `<main>\n<h1>${e(v.name)}</h1>\n<p>${e(v.help)}</p>\n${body}\n</main>`, script) };
    },
    mcp(v) {
      const n = slug(v.name, 'my-notes');
      return { sum: `${n}\n${v.desc}`, name: 'my_mcp.py', type: 'text/x-python', btn: '파이썬 파일 받기', after: '다음 화면에서 시험하는 방법을 알려 드립니다.', text: `"""${n}: 내 메모를 찾아 주는 읽기 전용 MCP 서버
준비: pip install "mcp>=2,<3"
시험: python my_mcp.py --test 찾을낱말
"""
import sys

# 메모를 바꾸려면 이 목록을 고치세요. 비밀번호나 고객 정보는 넣지 마세요.
NOTES = ${pyList(lines(v.body))}


def find(keyword: str) -> list[str]:
    word = keyword.strip().lower()
    if not word:
        return []
    return [note for note in NOTES if word in note.lower()]


def main() -> None:
    from mcp.server.mcpserver import MCPServer

    server = MCPServer(${py(n)})

    @server.tool(description=${py(v.desc + '\n넣는 것: 찾을 낱말 하나. 결과가 비어 있으면 메모에 없는 것이다.')})
    def search_notes(keyword: str) -> list[str]:
        return find(keyword)

    server.run()


if __name__ == "__main__":
    if len(sys.argv) >= 3 and sys.argv[1] == "--test":
        found = find(" ".join(sys.argv[2:]))
        print("\\n".join(found) if found else "찾은 메모가 없습니다.")
    else:
        main()
` };
    },
    mcp2(v) {
      const n = slug(v.name, 'my-tasks');
      return { sum: `${n}\n할 일을 찾고, 확인을 받아 추가하는 비서`, name: 'my_tasks.py', type: 'text/x-python', btn: '파이썬 파일 받기', after: '저장 전에는 항상 미리 보기를 돌려줍니다.', text: `"""${n}: 할 일을 찾고, 확인을 받은 뒤 추가하는 MCP 서버
준비: pip install "mcp>=2,<3"
찾기: python my_tasks.py --test 낱말
미리 보기: python my_tasks.py --add "할 일"
저장: python my_tasks.py --add "할 일" --yes
"""
import json
import sys
from pathlib import Path

FILE = Path(__file__).with_name("tasks.json")
FIRST = ${pyList(lines(v.body))}


def load() -> list[str]:
    if FILE.exists():
        return json.loads(FILE.read_text(encoding="utf-8"))
    return list(FIRST)


def find(keyword: str) -> list[str]:
    word = keyword.strip().lower()
    return [task for task in load() if word in task.lower()]


def add(task: str, confirmed: bool = False) -> str:
    task = " ".join(task.split())[:200]
    if not task:
        return "추가할 내용이 없습니다."
    if not confirmed:
        return f"[미리 보기] '{task}'을(를) 추가할 예정입니다. 아직 저장하지 않았습니다. 사용자에게 확인을 받으세요."
    tasks = load()
    if task in tasks:
        return "이미 있는 할 일입니다."
    tasks.append(task)
    FILE.write_text(json.dumps(tasks, ensure_ascii=False, indent=2), encoding="utf-8")
    return f"저장했습니다. 할 일은 모두 {len(tasks)}개입니다."


def main() -> None:
    from mcp.server.mcpserver import MCPServer

    server = MCPServer(${py(n)})

    @server.tool(description="내 할 일 목록에서 낱말이 들어간 일을 찾는다. 빈 낱말을 넣으면 전체를 보여 준다. 목록을 바꾸지 않는다.")
    def search_tasks(keyword: str) -> list[str]:
        return find(keyword)

    @server.tool(description="할 일 하나를 추가한다. 먼저 confirmed=false로 불러 미리 보기를 사용자에게 보여 주고, 사용자가 직접 허락한 뒤에만 confirmed=true로 다시 부른다. 삭제나 수정은 하지 않는다.")
    def add_task(task: str, confirmed: bool = False) -> str:
        return add(task, confirmed)

    server.run()


if __name__ == "__main__":
    args = sys.argv[1:]
    if len(args) >= 2 and args[0] == "--test":
        print("\\n".join(find(" ".join(args[1:]))) or "찾은 할 일이 없습니다.")
    elif len(args) >= 2 and args[0] == "--add":
        print(add(args[1], "--yes" in args[2:]))
    else:
        main()
` };
    }
  };
})();
