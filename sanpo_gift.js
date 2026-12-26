// ===== sanpo_gift.js【新1209a】（🎁は むらさき・★1209a 帯も 丸いボタンも ぴょこぴょこ動かさない）🎁 とどいたプレゼントを開けて えらぶ（たまたまさんぽ・わたしの池・ポイ活で分けあう） =====
//   SPGIFT.init({ token: function(){ return token; }, done: function(r){ … } })・SPGIFT.set(係の pend)・SPGIFT.open(id)
//   えらぶ：エサ＝［🍽 すぐ使う］［🧺 エサばこに入れる］／デコ＝［🐸 すぐ飾る］［🧺 デコばこに入れる］（＋💕 ありがとうも送る）
var SPGIFT = (function(){
  var URL = "https://script.google.com/macros/s/AKfycbwfvI23G-Dzk0Y0nCzRotjiNzbCngmww7LGvR9TtQOerbmE-ZX4qOY1nwmA83n8SBef/exec";
  var FE = { tasty: "🍓", feast: "🍰", dinner: "👑", milk: "🍼", pudding: "🍮" };
  // ★1271a 係から来る名前（ひらがな）を 画面では漢字に（sanpo_parts.js と同じ名前）
  var KN = { tasty: "美味しいエサ", dinner: "豪華ディナー", tenbou: "点棒の柵", slide: "滑り台", fountain: "おたまの噴水", kadan: "花壇", sakuraki: "桜の木", tanabata: "七夕の笹", takoyaki: "おたまのたこ焼き屋台",
    wataame: "綿あめ屋台", ringoame: "りんご飴屋台", wanage: "輪投げ屋台", fuusen: "風船売り", fesfood: "食べ物屋台セット", fesplay: "遊び屋台セット", yuenchi: "遊園地セット" };
  var O = null, P = [], btn = null, busy = false;
  function rid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function call(op, x){   // 係の さんぽの係へ（たまたまさんぽでは、その画面の api を使う）
    if (O.call) return O.call(op, x);
    var body = { a: "sanpo", t: O.token(), op: op, r: rid() }; for (var k in x) body[k] = x[k];
    var once = function(){ return fetch(URL, { method: "POST", body: JSON.stringify(body) }).then(function(r){ return r.json(); }); };
    return once().catch(function(){ return new Promise(function(res){ setTimeout(res, 1500); }).then(once); }).then(function(j){ if (!j || !j.ok) throw new Error((j && j.error) || "うまくつながらなかったよ🐰"); return j; });
  }
  function css(){ var s = document.createElement("style"); s.textContent =
    '.spg-btn{position:fixed;right:12px;bottom:' + ((O && O.bottom) || 84) + 'px;z-index:880;width:62px;height:62px;border-radius:50%;border:3px solid #fff;background:linear-gradient(160deg,#B79BFF,#7E57C2);box-shadow:0 4px 14px rgba(94,62,160,.45);font-size:30px;line-height:1;padding:0;cursor:pointer}' +
    '.spg-btn b{position:absolute;top:-6px;right:-6px;min-width:24px;height:24px;border-radius:12px;background:#fff;color:#7E57C2;font-size:14px;line-height:22px;border:2px solid #7E57C2;font-family:inherit}' +
    '@keyframes spgHop{0%,70%,100%{transform:translateY(0) rotate(0)}78%{transform:translateY(-8px) rotate(-8deg)}86%{transform:translateY(0) rotate(6deg)}}' +
    '.spg-bg{position:fixed;inset:0;z-index:990;background:rgba(20,50,60,.5);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.spg{width:100%;max-width:360px;background:#FAF7FF;border-radius:24px;border:3px solid #C9B6F5;box-shadow:0 10px 30px rgba(0,0,0,.25);padding:16px 14px 12px;text-align:center;font-family:inherit;color:#3E2A5E;animation:spgPop .35s ease-out}' +
    '@keyframes spgPop{from{transform:scale(.7);opacity:0}to{transform:scale(1);opacity:1}}' +
    '.spg h3{margin:0 0 6px;font-size:18px;color:#7E57C2;white-space:nowrap}.spg .art{width:110px;height:110px;margin:4px auto 14px;display:flex;align-items:flex-end;justify-content:center;font-size:76px;line-height:1}.spg .art svg{width:100%;height:100%}' +
    '.spg .who{font-size:14px;margin:0 0 2px}.spg .nm{font-size:18px;font-weight:800;margin:0 0 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.spg .ch{display:grid;grid-template-columns:1fr 1fr;gap:8px}.spg .ch button{font:inherit;font-weight:800;font-size:15px;min-height:58px;border-radius:16px;border:2px solid #7E57C2;background:#7E57C2;color:#fff;padding:6px 4px;line-height:1.25}.spg .ch button small{display:block;font-size:11px;font-weight:700;opacity:.92}' +
    '.spg .ch button.box{background:#fff;color:#7E57C2}.spg .ch button:disabled{opacity:.5}' +
    '.spg .ty{margin:10px auto 0;font:inherit;font-weight:800;font-size:13px;border-radius:999px;border:2px solid #F7B3C7;background:#fff;color:#C2406A;padding:6px 14px}.spg .ty.on{background:#FFE3EE;border-color:#E8436F}' +
    '.spg .later{display:block;margin:8px auto 0;font:inherit;font-size:12px;color:#7A6A8E;background:none;border:0;text-decoration:underline}' +
    '.spg .n2{font-size:11.5px;color:#7A6A8E;margin:8px 0 0}' +
    '.spg-inl{display:flex;align-items:center;justify-content:center;gap:4px;width:100%;min-height:40px;margin:4px 0 2px;padding:0 8px;border-radius:14px;border:0;background:linear-gradient(160deg,#B79BFF,#7E57C2);color:#fff;font:inherit;font-weight:800;font-size:13.5px;overflow:hidden;white-space:nowrap;box-shadow:0 3px 0 #5E3EA0;cursor:pointer}.spg-inl[hidden],.spg-btn[hidden]{display:none}.spg-inl b{font-size:16px;margin:0 1px}.spg-inl .go{background:#fff;color:#7E57C2;border-radius:999px;padding:1px 10px;font-size:12px;margin-left:6px}';
    document.head.appendChild(s); }
  function init(o){ O = o; css(); btn = document.createElement("button"); btn.type = "button"; btn.hidden = true; btn.setAttribute("aria-label", "届いたプレゼントを開ける");
    if (O.host){ btn.className = "spg-inl"; btn.innerHTML = '<span class="t">🎁 プレゼントが<b>0</b>個届いたよ</span><span class="go">開ける</span>'; O.host.parentNode.insertBefore(btn, O.host); }
    else { btn.className = "spg-btn"; btn.innerHTML = '🎁<b>0</b>'; document.body.appendChild(btn); }
    btn.onclick = function(){ if (P[0]) open(P[0].id); }; if (P.length) set(P); }
  function set(p){ P = (p || []).slice(); P.forEach(function(g){ if (KN[g.k]) g.n = KN[g.k]; }); if (!btn) return; btn.hidden = !P.length; btn.querySelector("b").textContent = P.length; }
  function art(k){ try { if (window.artOf && ((window.DEC && DEC[k]) || (window.FOOD && FOOD[k]))) return artOf(k); } catch (e) {} return FE[k] || "🎁"; }
  function open(id){
    var g = null; P.forEach(function(x){ if (x.id === id) g = x; }); if (!g || busy) return;
    var food = !!FE[g.k], ty = false, bg = document.createElement("div"); bg.className = "spg-bg";
    bg.innerHTML = '<div class="spg" role="dialog" aria-modal="true"><h3>🎁 プレゼントが届いたよ！</h3><div class="art">' + art(g.k) + '</div>' +
      '<div class="who"><b>' + esc(g.from) + '</b> さんから</div><div class="nm">' + esc(g.n || g.k) + '</div>' +
      '<div class="ch">' + (food ? '<button type="button" data-h="use">🍽 すぐ使う<small>わたしの池で あげる</small></button><button type="button" class="box" data-h="box">🧺 エサ箱に入れる<small>後で使える</small></button>'
        : '<button type="button" data-h="put">🐸 すぐ飾る<small>わたしの池に置く</small></button><button type="button" class="box" data-h="box">🧺 デコ箱に入れる<small>後で飾れる</small></button>') + '</div>' +
      '<button type="button" class="ty">💕 ありがとうも送る</button><div class="n2">ありがとうは押さなくても大丈夫だよ</div><button type="button" class="later">後で 開ける</button></div>';
    document.body.appendChild(bg);
    bg.querySelector(".ty").onclick = function(){ ty = !ty; this.classList.toggle("on", ty); this.textContent = ty ? "💕 ありがとうも送る ✓" : "💕 ありがとうも送る"; };
    bg.querySelector(".later").onclick = function(){ bg.remove(); };
    bg.addEventListener("click", function(e){ if (e.target === bg) bg.remove(); });
    bg.querySelectorAll(".ch button").forEach(function(b){ b.onclick = function(){
      if (busy) return; busy = true; bg.querySelectorAll("button").forEach(function(x){ x.disabled = true; }); b.textContent = "開けているよ…";
      call("open", { id: g.id, how: b.dataset.h }).then(function(j){
        busy = false; bg.remove();
        if (ty) call("thanks", { id: g.id }).catch(function(){});
        set(j.pend || P.filter(function(x){ return x.id !== g.id; }));
        O.done({ k: g.k, n: g.n || g.k, from: g.from, food: food, how: b.dataset.h, w: j.did && j.did.w, full: !!(j.did && j.did.full), ty: ty, j: j });
      }, function(e){ busy = false; bg.remove(); if (O.toast) O.toast(e.message); });
    }; });
  }
  return { init: init, set: set, open: open, food: function(k){ return !!FE[k]; } };
})();