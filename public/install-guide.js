/* 단꿈 장사도구 공통 「홈 화면에 추가」 안내 (휴대폰에서만, 설치 전에는 열 때마다 아래쪽 카드 · ×는 이번에만 닫기)
   <script src="/install-guide.js" data-name="손익분석기" data-icon="/icon-192.png" data-color="#D91A3C" defer></script> */
(function () {
  var me = document.currentScript;
  var cfg = {
    name: (me && me.dataset.name) || document.title,
    icon: (me && me.dataset.icon) || "/icon-192.png",
    color: (me && me.dataset.color) || "#1FC8A5",
  };
  var KEY = "dg_ig_" + location.host;
  var deferred = null, host = null, copied = false, closed = false;

  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua);
  var kakao = /KAKAOTALK/i.test(ua);
  var inapp = kakao || /NAVER\(inapp|Line\/|Instagram|FBAN|FBAV|DaumApps|everytimeApp|; wv\)/i.test(ua);
  var iosChrome = ios && /CriOS/i.test(ua);
  var samsung = /SamsungBrowser/i.test(ua);
  function standalone() { return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true; }

  function get() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function set(v) { try { localStorage.setItem(KEY, JSON.stringify(Object.assign(get(), v))); } catch (e) {} }

  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; render(); });
  window.addEventListener("appinstalled", function () { deferred = null; set({ installed: 1 }); render(); });

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var DOTS = '<b class="k">⋮</b>';
  var SHARE = '<svg class="ico" viewBox="0 0 24 24"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  function view() {
    var st = get();
    var n = esc(cfg.name);
    if (st.installed === 1 && !deferred) return {
      title: "「" + n + "」 앱이 설치됐습니다", sub: "다음부터는 앱 아이콘으로 여세요",
      body: '<ol><li>홈 화면에 아이콘이 없으면 화면을 <b>위로 쓸어 올려</b> 앱 목록 열기</li><li>검색창에 「<b>' + n + '</b>」 검색</li><li>아이콘을 <b>길게 눌러</b> 「홈 화면에 추가」</li></ol>',
      close: "done",
    };
    if (closed) return null;
    var body;
    if (inapp) {
      var label = ios && !kakao ? (copied ? "주소 복사됨 · 사파리에 붙여 넣기" : "주소 복사하기") : (ios ? "사파리로" : "크롬으로") + " 열기";
      body = "<p>앱 안의 브라우저에서는 홈 화면에 추가할 수 없습니다. <b>" + (ios ? "사파리" : "크롬") + "</b>" + (ios ? "로" : "으로") + " 열어서 추가해 주세요.</p>" +
        '<button class="btn" data-act="ext">' + label + "</button>" +
        (ios && kakao ? '<p class="sub">안 열리면 오른쪽 아래 ' + DOTS + " 또는 공유 버튼 → 「Safari로 열기」</p>" : "") +
        (android ? '<button class="btn2" data-act="copy">' + (copied ? "주소 복사됨 · 크롬 주소창에 붙여 넣기" : "주소 복사하기") + "</button>" +
          '<p class="sub">안 열리면 주소를 복사해서 크롬을 직접 켜고 주소창에 붙여 넣어 주세요. 또는 오른쪽 위 ' + DOTS + " → 「다른 브라우저로 열기」</p>" : "");
    } else if (deferred) {
      body = "<p>한 번 설치해 두면 다음부터는 아이콘만 누르면 바로 열립니다.</p><button class=\"btn\" data-act=\"install\">홈 화면에 설치</button>";
    } else if (ios) {
      body = "<ol><li>" + (iosChrome ? "주소창 오른쪽" : "화면 아래") + " " + SHARE + " 공유 버튼</li><li>「<b>홈 화면에 추가</b>」 누르기</li><li>오른쪽 위 「추가」</li></ol>";
    } else {
      body = "<ol><li>" + (samsung ? "화면 아래 ≡ 메뉴" : "오른쪽 위 " + DOTS + " 메뉴") + "</li><li>「<b>" + (samsung ? "현재 페이지 추가" : "홈 화면에 추가") + "</b>」" + (samsung ? " → 「홈 화면」" : " 또는 「<b>앱 설치</b>」") + "</li><li>「설치」 또는 「추가」</li></ol>";
    }
    return { title: n + " 앱으로 깔아 두기", sub: "주소를 매번 찾을 필요가 없습니다", body: body, close: "later" };
  }

  var CSS =
    ":host{all:initial}" +
    ".card{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;max-width:460px;margin:0 auto;" +
    "background:#13243A;color:#EEF3F7;border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:14px 16px;box-shadow:0 12px 40px rgba(0,0,0,.45);" +
    "font:14px/1.6 'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;word-break:keep-all;box-sizing:border-box}" +
    ".h{display:flex;align-items:center;gap:10px;margin-bottom:10px}.h img{width:42px;height:42px;border-radius:11px;flex:none}" +
    ".h div{flex:1;display:flex;flex-direction:column;min-width:0}.h b{font-size:15px}.h span{font-size:12px;color:#9FB0C3}" +
    ".x{background:none;border:none;color:#9FB0C3;font-size:24px;line-height:1;padding:4px 6px;cursor:pointer}" +
    "p{margin:0 0 10px}ol{margin:0;padding-left:20px;line-height:2}" +
    ".btn{width:100%;padding:13px;border:none;border-radius:12px;color:#fff;font:inherit;font-size:15px;font-weight:800;cursor:pointer}" +
    ".btn2{width:100%;margin-top:8px;padding:11px;border:1px solid rgba(255,255,255,.18);border-radius:12px;background:transparent;color:#EEF3F7;font:inherit;font-size:14px;font-weight:700;cursor:pointer}" +
    ".sub{font-size:12px;color:#9FB0C3;margin:8px 0 0}.ico{width:18px;height:18px;vertical-align:-3px;color:#4D9BF0}" +
    ".k{display:inline-block;padding:0 6px;border-radius:6px;background:rgba(255,255,255,.1)}";

  function render() {
    if (!document.body || standalone() || !(ios || android)) { if (host) host.remove(), (host = null); return; }
    var v = view();
    if (!v) { if (host) host.remove(), (host = null); return; }
    if (!host) { host = document.createElement("div"); host.attachShadow({ mode: "open" }); document.body.appendChild(host); }
    host.shadowRoot.innerHTML = "<style>" + CSS + ".btn{background:" + cfg.color + "}</style>" +
      '<div class="card" role="dialog" aria-label="홈 화면에 추가"><div class="h"><img src="' + esc(cfg.icon) + '" alt=""><div><b>' + v.title + "</b><span>" + v.sub +
      '</span></div><button class="x" aria-label="닫기" data-act="' + v.close + '">×</button></div>' + v.body + "</div>";
  }

  function copyUrl(url) {
    var fail = function () { window.prompt("이 주소를 복사해 브라우저 주소창에 붙여 넣어주세요", url); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { copied = true; render(); }, fail);
    else fail();
  }

  function onClick(ev) {
    var t = ev.target.closest && ev.target.closest("[data-act]");
    if (!t) return;
    var a = t.getAttribute("data-act"), url = location.href;
    if (a === "later") { closed = true; render(); }
    else if (a === "done") { set({ installed: 2 }); render(); }
    else if (a === "install" && deferred) {
      deferred.prompt();
      deferred.userChoice.then(function (c) { if (c && c.outcome === "accepted") set({ installed: 1 }); }).catch(function () {}).then(function () { deferred = null; render(); });
    } else if (a === "copy") {
      copyUrl(url);
    } else if (a === "ext") {
      if (kakao) location.href = "kakaotalk://web/openExternal?url=" + encodeURIComponent(url);
      else if (android) location.href = "intent://" + location.host + location.pathname + location.search + "#Intent;scheme=https;package=com.android.chrome;end";
      else copyUrl(url);
    }
  }

  // 카드가 나중에 생겨도 클릭을 받도록 host 생성 시점에 연결
  var origRender = render;
  render = function () { var had = !!host; origRender(); if (host && !had) host.shadowRoot.addEventListener("click", onClick); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { render(); }); else render();
})();
