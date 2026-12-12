// ===== sanpo_parts.js【新1212e】（★1212e わたしの池：さんぽで動かしたばかりの並べ方を すぐ出す／★1212c ★1212c 露天風呂の中のカエルを なくした／★1212b わたしの池：池の中のデコを おたま・いじりぃより上に／★1212a 新しいデコ29こ・セット4つ・🏮おまつり／🎡ゆうえんち の棚）【もと1205h】（わたしの池の天気・夜・雨を さんぽと同じに）たまたまさんぽの デコの表・絵・わたしの池にデコを出すしくみ（sanpo.html と ike.html で分けあう） =====
// 絵を変えたら、sanpo.html・ike.html の ?v= の数字も変えてね（スマホが古いのをおぼえているから）
var PAI = '<svg viewBox="0 0 90 44" xmlns="http://www.w3.org/2000/svg">' +
  [[6, 14, -8], [34, 8, 4], [62, 15, -3]].map(function(p){
    return '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ' 11 14)"><rect x="0" y="3" width="22" height="26" rx="4" fill="#2E8B57"/><rect x="0" y="0" width="22" height="26" rx="4" fill="#FFFDF5" stroke="#C9C2A8"/><circle cx="11" cy="13" r="5" fill="none" stroke="#E8436F" stroke-width="2.4"/><circle cx="11" cy="13" r="1.6" fill="#1A8BA3"/></g>';
  }).join("") + '</svg>';
var ROCK = '<svg viewBox="0 0 60 34" xmlns="http://www.w3.org/2000/svg"><ellipse cx="30" cy="28" rx="27" ry="5" fill="#555" opacity=".25"/><ellipse cx="30" cy="20" rx="25" ry="13" fill="#8A8C8F"/><ellipse cx="24" cy="15" rx="12" ry="5" fill="#B5B7BA"/></svg>';
var LOGO = 'data:image/png;base64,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';
var KANBAN = '<svg viewBox="0 0 80 124" xmlns="http://www.w3.org/2000/svg"><rect x="36" y="84" width="8" height="38" rx="2.5" fill="#8A5A2B"/><ellipse cx="40" cy="121" rx="14" ry="3" fill="#3F8F45" opacity=".45"/><image href="' + LOGO + '" x="4" y="0" width="72" height="97"/></svg>';
var KING = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="97" rx="32" ry="3.5" fill="#3F8F45" opacity=".45"/><rect x="20" y="74" width="60" height="22" rx="5" fill="#8A8C8F"/><rect x="17" y="70" width="66" height="9" rx="4.5" fill="#B5B7BA"/><rect x="34" y="82" width="32" height="8" rx="2" fill="#FFD84A" stroke="#E0A21A" stroke-width="1.2"/>' +
  '<g transform="translate(42 52) rotate(-8) scale(1.5)"><path d="M6 -6 Q16 -9 24 -3 Q30 1 36 -4 Q33 7 23 5 Q15 4 6 6Z" fill="#C9B4F2"/><path d="M6 -3 Q15 -5 22 -1 Q28 2 33 -1 Q29 5 21 3 Q14 2 6 3Z" fill="#5B3FA0"/><circle cx="-3" cy="0" r="11" fill="#5B3FA0" stroke="#fff" stroke-width="2"/>' +
  [-5, 5].map(function(e){ return '<circle cx="-8" cy="' + e + '" r="3.6" fill="#fff"/><circle cx="-8.8" cy="' + e + '" r="2" fill="#1B2B4A"/><circle cx="-4" cy="' + (e * 1.6) + '" r="1.8" fill="#F7A8C8"/>'; }).join("") + '</g>' +
  '<g transform="translate(0 2) rotate(12 40 40) translate(40 41) scale(.78) translate(-40 -41)"><path d="M28 40 L29.5 26 L34.5 32.5 L40 22 L45.5 32.5 L50.5 26 L52 40 Q40 44.5 28 40Z" fill="#FFD84A" stroke="#E0A21A" stroke-width="1.4" stroke-linejoin="round"/><path d="M28.4 36 Q40 40 51.6 36 L52 40 Q40 44.5 28 40Z" fill="#F2B92A"/><circle cx="40" cy="39.6" r="2.2" fill="#FF5FA0"/><circle cx="33" cy="38.6" r="1.3" fill="#5DB3E6"/><circle cx="47" cy="38.6" r="1.3" fill="#5DB3E6"/><circle cx="29.5" cy="25.5" r="1.3" fill="#FFF3B0"/><circle cx="40" cy="21.5" r="1.5" fill="#FFF3B0"/><circle cx="50.5" cy="25.5" r="1.3" fill="#FFF3B0"/></g></svg>';
var LAMP = '<svg viewBox="0 0 44 112" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="30" r="19" fill="#FFE58A" opacity=".35"/><circle cx="22" cy="30" r="12" fill="#FFF1B8" opacity=".5"/><ellipse cx="22" cy="109" rx="11" ry="2.5" fill="#3F8F45" opacity=".45"/><rect x="14" y="101" width="16" height="7" rx="2" fill="#2F3B3A"/><rect x="17" y="96" width="10" height="6" rx="1.5" fill="#3D4B49"/><rect x="20" y="44" width="4" height="54" fill="#2F3B3A"/><path d="M20 60 Q12 58 13 52 Q14 48 18 50" fill="none" stroke="#2F3B3A" stroke-width="2" stroke-linecap="round"/><path d="M24 60 Q32 58 31 52 Q30 48 26 50" fill="none" stroke="#2F3B3A" stroke-width="2" stroke-linecap="round"/><rect x="16" y="40" width="12" height="5" rx="1.5" fill="#2F3B3A"/><path d="M14 22 L30 22 L27 40 L17 40Z" fill="#FFE9A8" stroke="#2F3B3A" stroke-width="2" stroke-linejoin="round"/><line x1="22" y1="22" x2="22" y2="40" stroke="#2F3B3A" stroke-width="1.5"/><circle cx="22" cy="31" r="3.2" fill="#FFC93C"/><path d="M11 23 L22 13 L33 23Z" fill="#2F3B3A" stroke="#2F3B3A" stroke-width="2" stroke-linejoin="round"/><circle cx="22" cy="10" r="2.6" fill="#2F3B3A"/></svg>';
/* デコの表・絵は sanpo_parts.js */
var FOOD = {
  tasty: { n: "おいしいエサ", e: "🍓", p: 2 }, feast: { n: "ごちそう", e: "🍰", p: 5 }, dinner: { n: "ごうかディナー", e: "👑", p: 10 },
  milk: { n: "ママミルク", e: "🍼", p: 3 }, pudding: { n: "ぐんぐんプリン", e: "🍮", p: 5 }
};

// ===== たまたまさんぽ：デコ・お庭のテーマ・ふちどり・セット =====
function SV(vb, body){ return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>'; }
var SH = function(cx, cy, rx){ return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (rx * .16) + '" fill="#2F6B33" opacity=".3"/>'; };
// ---- 絵 ----
var ART = {};
ART.ha = SV("0 0 60 40", '<ellipse cx="30" cy="22" rx="26" ry="15" fill="#3E9B4F"/><ellipse cx="30" cy="20" rx="26" ry="15" fill="#5DBB63"/><path d="M30 20 L56 14 L52 24Z" fill="#3E9B4F"/><path d="M30 20 L12 12 M30 20 L14 28 M30 20 L42 32 M30 20 L38 8" stroke="#3E9B4F" stroke-width="1.4"/>');
ART.take = SV("0 0 50 110", SH(25, 106, 20) + [[12, 8, 96], [25, 0, 104], [38, 14, 92]].map(function(b){ var x = b[0], h = b[2], top = 106 - h, s = ''; s += '<rect x="' + (x - 3) + '" y="' + top + '" width="6" height="' + h + '" rx="2" fill="#6DBB4A"/>'; for (var y = top + 18; y < 104; y += 20) s += '<rect x="' + (x - 3.6) + '" y="' + y + '" width="7.2" height="2.4" rx="1" fill="#4E9A35"/>'; s += '<path d="M' + x + ' ' + (top + 10) + ' q10 -6 16 -2 q-8 4 -16 2Z" fill="#7FCB5A"/><path d="M' + x + ' ' + (top + 30) + ' q-10 -6 -16 -2 q8 4 16 2Z" fill="#7FCB5A"/>'; return s; }).join(""));
ART.lantern = SV("0 0 40 70", SH(20, 67, 12) + '<rect x="18" y="30" width="4" height="36" fill="#3A3A3A"/><rect x="11" y="8" width="18" height="24" rx="3" fill="#FFE9A8" stroke="#3A3A3A" stroke-width="2.2"/><circle cx="20" cy="20" r="11" fill="#FFE58A" opacity=".35"/><circle cx="20" cy="20" r="3.4" fill="#FFB83C"/><path d="M9 9 L20 1 L31 9Z" fill="#3A3A3A"/><rect x="12" y="31" width="16" height="3" rx="1" fill="#3A3A3A"/>');
ART.garland = SV("0 0 120 60", SH(10, 58, 6) + SH(110, 58, 6) + '<rect x="8" y="10" width="4" height="48" fill="#6B4420"/><rect x="108" y="10" width="4" height="48" fill="#6B4420"/><path d="M10 12 Q60 40 110 12" fill="none" stroke="#2F3B3A" stroke-width="1.4"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function(i){ var t = (i + 1) / 10, x = 10 + 100 * t, y = 12 + 4 * 28 * t * (1 - t) + 3, c = ["#FFD84A", "#FF7AA8", "#7FD3FF", "#B8F07A"][i % 4]; return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.6" fill="' + c + '" class="bulb"/>'; }).join(""));
ART.taku = SV("0 0 100 82", SH(50, 79, 40) + '<rect x="13" y="50" width="5" height="26" rx="1.5" fill="#4A2C12"/><rect x="82" y="50" width="5" height="26" rx="1.5" fill="#4A2C12"/><rect x="44" y="52" width="12" height="22" rx="2" fill="#3A220E"/>' +
  '<path d="M8 44 L92 44 L90 54 L10 54Z" fill="#7A4A22"/><path d="M20 16 L80 16 L94 44 L6 44Z" fill="#9A6234"/><path d="M24 19 L76 19 L88 41 L12 41Z" fill="#1E8A4C"/>' +
  [0, 1, 2, 3, 4, 5, 6, 7].map(function(i){ return '<rect x="' + (32 + i * 4.6) + '" y="21" width="4" height="3.4" rx=".6" fill="#FFFDF5" stroke="#B9B39A" stroke-width=".4"/><rect x="' + (32 + i * 4.6) + '" y="24.2" width="4" height="1.2" fill="#2E8B57"/>'; }).join("") +
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function(i){ return '<rect x="' + (19 + i * 6.3) + '" y="34.5" width="5.6" height="5" rx=".8" fill="#FFFDF5" stroke="#B9B39A" stroke-width=".5"/><rect x="' + (19 + i * 6.3) + '" y="38.6" width="5.6" height="1.6" fill="#2E8B57"/>'; }).join("") +
  [0, 1, 2].map(function(i){ return '<rect x="' + (25 - i * 2.6) + '" y="' + (24.5 + i * 3.2) + '" width="3.6" height="2.6" rx=".5" fill="#FFFDF5" stroke="#B9B39A" stroke-width=".4"/><rect x="' + (71.4 + i * 2.6) + '" y="' + (24.5 + i * 3.2) + '" width="3.6" height="2.6" rx=".5" fill="#FFFDF5" stroke="#B9B39A" stroke-width=".4"/>'; }).join("") +
  '<rect x="44" y="26.5" width="12" height="6" rx="1" fill="#1D2B22"/><circle cx="47.5" cy="29.5" r="1" fill="#FF4D4D"/><circle cx="50" cy="29.5" r="1" fill="#FF4D4D"/><circle cx="52.5" cy="29.5" r="1" fill="#FF4D4D"/><rect x="58" y="28" width="3.2" height="3.2" rx=".6" fill="#fff"/><circle cx="59.6" cy="29.6" r=".7" fill="#E8436F"/>');
ART.tenbou = SV("0 0 90 50", SH(45, 47, 38) + [0, 1, 2, 3, 4].map(function(i){ var x = 10 + i * 17; return '<rect x="' + (x - 2) + '" y="14" width="4" height="32" rx="1.5" fill="#FFFDF5" stroke="#C9C2A8" stroke-width=".6"/>' + (i % 2 ? '<circle cx="' + x + '" cy="22" r="1.6" fill="#E33"/>' : '<circle cx="' + x + '" cy="20" r="1" fill="#222"/><circle cx="' + x + '" cy="24" r="1" fill="#222"/>'); }).join("") +
  '<rect x="4" y="20" width="82" height="4" rx="2" fill="#FFFDF5" stroke="#C9C2A8" stroke-width=".6"/><circle cx="45" cy="22" r="1.7" fill="#E33"/><rect x="4" y="34" width="82" height="4" rx="2" fill="#FFFDF5" stroke="#C9C2A8" stroke-width=".6"/>' + [20, 30, 60, 70].map(function(x){ return '<circle cx="' + x + '" cy="36" r=".9" fill="#222"/>'; }).join(""));
ART.yama = SV("0 0 70 44", SH(35, 41, 30) + [0, 1].map(function(r){ return [0, 1, 2, 3, 4, 5].map(function(i){ var x = 8 + i * 9.4 + r * 2, y = 22 - r * 9; return '<rect x="' + x + '" y="' + (y + 3) + '" width="9" height="13" rx="1.6" fill="#2E8B57"/><rect x="' + x + '" y="' + y + '" width="9" height="13" rx="1.6" fill="#FFFDF5" stroke="#B9B39A" stroke-width=".6"/>'; }).join(""); }).join(""));
ART.riichi = SV("0 0 90 50", SH(45, 47, 36) + '<rect x="14" y="30" width="5" height="16" fill="#6B4420"/><rect x="71" y="30" width="5" height="16" fill="#6B4420"/><rect x="6" y="22" width="78" height="10" rx="5" fill="#FFFDF5" stroke="#C9C2A8" stroke-width="1"/><circle cx="45" cy="27" r="3.4" fill="#E33"/>');
ART.house = SV("0 0 80 74", SH(40, 71, 32) + '<path d="M10 68 Q10 22 40 18 Q70 22 70 68Z" fill="#7CC36A"/><path d="M10 68 Q10 22 40 18 Q70 22 70 68Z" fill="none" stroke="#4E9A3E" stroke-width="2"/><path d="M28 68 Q28 46 40 44 Q52 46 52 68Z" fill="#5A3A1C"/><circle cx="31" cy="20" r="7" fill="#7CC36A" stroke="#4E9A3E" stroke-width="2"/><circle cx="49" cy="20" r="7" fill="#7CC36A" stroke="#4E9A3E" stroke-width="2"/><circle cx="31" cy="20" r="3.6" fill="#fff"/><circle cx="49" cy="20" r="3.6" fill="#fff"/><circle cx="31.6" cy="20.6" r="2" fill="#1B2B4A"/><circle cx="49.6" cy="20.6" r="2" fill="#1B2B4A"/><circle cx="20" cy="46" r="5" fill="#FFF3B0" stroke="#4E9A3E" stroke-width="1.6"/><circle cx="60" cy="46" r="5" fill="#FFF3B0" stroke="#4E9A3E" stroke-width="1.6"/>');
ART.slide = SV("0 0 90 70", SH(45, 67, 38) + '<rect x="14" y="14" width="4" height="52" fill="#5DB3E6"/><rect x="28" y="14" width="4" height="52" fill="#5DB3E6"/>' + [24, 34, 44, 54].map(function(y){ return '<rect x="14" y="' + y + '" width="18" height="3" fill="#5DB3E6"/>'; }).join("") + '<rect x="12" y="10" width="22" height="6" rx="2" fill="#FFD84A"/><path d="M32 12 Q50 14 60 40 Q66 58 84 62 L84 68 Q62 66 54 44 Q46 22 32 20Z" fill="#FF7AA8"/>');
ART.swing = SV("0 0 80 74", SH(40, 71, 34) + '<path d="M8 70 L22 6 L58 6 L72 70" fill="none" stroke="#C0392B" stroke-width="4" stroke-linejoin="round"/><rect x="20" y="4" width="40" height="5" rx="2" fill="#C0392B"/><g class="swing2"><line x1="32" y1="8" x2="32" y2="50" stroke="#555" stroke-width="1.4"/><line x1="48" y1="8" x2="48" y2="50" stroke="#555" stroke-width="1.4"/><rect x="28" y="49" width="24" height="5" rx="2" fill="#FFD84A"/></g>');
ART.fountain = SV("0 0 80 74", SH(40, 71, 32) + '<path d="M40 30 Q30 10 20 26 M40 30 Q50 10 60 26" fill="none" stroke="#8FD3FF" stroke-width="2.4" stroke-linecap="round" class="spray"/><ellipse cx="40" cy="52" rx="30" ry="9" fill="#A9ABAE"/><rect x="10" y="52" width="60" height="14" fill="#8A8C8F"/><ellipse cx="40" cy="66" rx="30" ry="6" fill="#8A8C8F"/><ellipse cx="40" cy="52" rx="25" ry="6" fill="#5AAEFF"/><rect x="36" y="34" width="8" height="18" rx="2" fill="#A9ABAE"/><g transform="translate(40 30) scale(.55)"><path d="M6 -4 Q16 -6 24 0 Q16 6 6 4Z" fill="#8FA3C4"/><circle cx="0" cy="0" r="8" fill="#1B2B4A"/><circle cx="-3" cy="-3" r="2.4" fill="#fff"/><circle cx="-3" cy="3" r="2.4" fill="#fff"/></g>');
ART.bench = SV("0 0 90 54", SH(45, 51, 36) + '<rect x="16" y="32" width="5" height="18" fill="#5A3A1C"/><rect x="69" y="32" width="5" height="18" fill="#5A3A1C"/><rect x="8" y="10" width="74" height="7" rx="2" fill="#B07A4A"/><rect x="8" y="19" width="74" height="7" rx="2" fill="#B07A4A"/><rect x="6" y="30" width="78" height="6" rx="2" fill="#9A6234"/>');
ART.kadan = SV("0 0 90 60", SH(45, 57, 38) + '<rect x="6" y="38" width="78" height="16" rx="3" fill="#C0644A"/>' + [0, 1, 2, 3, 4, 5].map(function(i){ return '<rect x="' + (8 + i * 13) + '" y="40" width="11" height="5" rx="1" fill="#D9785C"/><rect x="' + (14 + i * 13) + '" y="47" width="11" height="5" rx="1" fill="#D9785C"/>'; }).join("") + '<rect x="8" y="34" width="74" height="6" rx="2" fill="#6B4420"/>' + [16, 32, 48, 64, 76].map(function(x, i){ var c = ["#FF5F8A", "#FFD84A", "#B57CFF", "#FF8A3D", "#FF5F8A"][i]; return '<rect x="' + (x - 1) + '" y="18" width="2" height="18" fill="#4E9A35"/><path d="M' + (x - 6) + ' 18 Q' + (x - 6) + ' 6 ' + x + ' 8 Q' + (x + 6) + ' 6 ' + (x + 6) + ' 18 Q' + x + ' 24 ' + (x - 6) + ' 18Z" fill="' + c + '"/>'; }).join(""));
ART.bridge = SV("0 0 110 50", SH(55, 47, 48) + '<path d="M4 44 Q55 4 106 44 L100 44 Q55 14 10 44Z" fill="#C0392B"/><path d="M8 40 Q55 2 102 40" fill="none" stroke="#E25B4B" stroke-width="3"/>' + [18, 32, 46, 64, 78, 92].map(function(x){ var y = 44 - 40 * (1 - Math.pow((x - 55) / 51, 2)) * .9; return '<rect x="' + (x - 1.5) + '" y="' + (y - 12) + '" width="3" height="12" fill="#A93226"/>'; }).join("") + '<path d="M16 32 Q55 -4 94 32" fill="none" stroke="#A93226" stroke-width="2.4"/>');
ART.heart = SV("0 0 90 90", SH(45, 87, 34) + '<path d="M45 84 L45 70" stroke="#6B4420" stroke-width="4"/><path d="M45 74 C10 50 6 20 26 12 C36 8 44 16 45 22 C46 16 54 8 64 12 C84 20 80 50 45 74Z" fill="none" stroke="#FF7AA8" stroke-width="7" stroke-linejoin="round"/>' + [[22, 20], [68, 20], [45, 66], [30, 50], [60, 50]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" fill="#FFD1E0"/>'; }).join(""));
ART.tourou = SV("0 0 50 80", SH(25, 77, 20) + '<rect x="15" y="68" width="20" height="8" rx="1.5" fill="#8A8C8F"/><rect x="21" y="44" width="8" height="25" fill="#9C9EA1"/><rect x="12" y="38" width="26" height="7" rx="2" fill="#8A8C8F"/><rect x="15" y="24" width="20" height="15" fill="#A9ABAE"/><rect x="20" y="27" width="10" height="9" fill="#FFE9A8"/><path d="M6 25 Q25 8 44 25Z" fill="#7C7E81"/><circle cx="25" cy="10" r="3.4" fill="#7C7E81"/>');
ART.carpet = SV("0 0 100 30", '<path d="M10 28 L90 28 L80 6 L20 6Z" fill="#C0392B"/><path d="M14 26 L86 26 L77 8 L23 8Z" fill="none" stroke="#FFD84A" stroke-width="1.6"/>');
ART.stones = SV("0 0 80 30", [[12, 20, 9], [34, 14, 8], [56, 20, 9], [72, 12, 6]].map(function(s){ return '<ellipse cx="' + s[0] + '" cy="' + (s[1] + 2) + '" rx="' + s[2] + '" ry="' + (s[2] * .45) + '" fill="#6F7174"/><ellipse cx="' + s[0] + '" cy="' + s[1] + '" rx="' + s[2] + '" ry="' + (s[2] * .45) + '" fill="#B5B7BA"/>'; }).join(""));
ART.can = SV("0 0 50 40", '<path d="M10 14 L34 14 L32 36 L12 36Z" fill="#5DB3E6"/><path d="M34 20 L48 10" stroke="#5DB3E6" stroke-width="4" stroke-linecap="round"/><path d="M12 14 Q22 2 32 14" fill="none" stroke="#3D8FC4" stroke-width="3"/>');
ART.sakuraki = SV("0 0 80 96", SH(40, 93, 26) + '<path d="M36 92 L38 56 Q30 46 22 44 M38 60 Q48 50 58 48" stroke="#7A4A22" stroke-width="6" fill="none" stroke-linecap="round"/>' + [[40, 32, 26], [20, 44, 16], [60, 44, 16], [28, 22, 14], [54, 22, 14]].map(function(c){ return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#FFC4D6"/>'; }).join("") + [[32, 30], [48, 24], [22, 46], [58, 42], [44, 40], [36, 18]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#FF8FB1"/>'; }).join(""));

// ---- 小物（1こずつ）：cat = しぜん/あかり/ドラパン/カエル/道具/季節 ----
var DEC = {
  kusa: { n: "水草", e: "🌿", p: 5, c: "nat" }, ha: { n: "はすの葉", svg: ART.ha, p: 5, c: "nat" }, hasu: { n: "はす", e: "🪷", p: 5, c: "nat" }, iwa: { n: "岩", svg: ROCK, p: 5, c: "nat" },
  hana: { n: "お花", e: "🌸", p: 10, c: "nat" }, kino: { n: "きのこ", e: "🍄", p: 10, c: "nat" }, ki: { n: "木", e: "🌳", p: 10, land: 1, c: "nat" },
  take: { n: "竹", svg: ART.take, p: 10, land: 1, tall: 1, c: "nat" }, hima: { n: "ひまわり", e: "🌻", p: 10, land: 1, c: "nat" }, stones: { n: "飛び石", svg: ART.stones, p: 10, c: "nat" },
  lamp: { n: "おしゃれな街灯", svg: LAMP, p: 20, land: 1, tall: 1, c: "lit" }, lantern: { n: "ランタン", svg: ART.lantern, p: 15, land: 1, c: "lit" },
  garland: { n: "電球のガーランド", svg: ART.garland, p: 25, land: 1, wide: 1, c: "lit" }, tourou: { n: "石灯籠", svg: ART.tourou, p: 20, land: 1, c: "lit" },
  taku: { n: "麻雀卓", svg: ART.taku, p: 30, land: 1, wide: 1, c: "dp" }, tenbou: { n: "点棒のさく", svg: ART.tenbou, p: 15, land: 1, wide: 1, c: "dp" },
  dice: { n: "サイコロ", e: "🎲", p: 10, c: "dp" }, yama: { n: "牌の山", svg: ART.yama, p: 15, c: "dp" }, riichi: { n: "リーチ棒のベンチ", svg: ART.riichi, p: 20, land: 1, wide: 1, c: "dp" },
  kanban: { n: "ドラパンの看板", svg: KANBAN, p: 25, land: 1, c: "dp" }, pai: { n: "麻雀牌の飛び石", svg: PAI, p: 20, wide: 1, c: "dp" },
  king: { n: "おたまキングの置き物", svg: KING, p: 25, land: 1, big: 1, c: "frog" }, house: { n: "カエルのおうち", svg: ART.house, p: 20, land: 1, c: "frog" },
  slide: { n: "すべり台", svg: ART.slide, p: 20, land: 1, wide: 1, c: "frog" }, fountain: { n: "おたまのふんすい", svg: ART.fountain, p: 30, c: "frog" },
  bench: { n: "ベンチ", svg: ART.bench, p: 15, land: 1, wide: 1, c: "tool" }, swing: { n: "ブランコ", svg: ART.swing, p: 20, land: 1, c: "tool" }, kadan: { n: "花だん", svg: ART.kadan, p: 15, land: 1, wide: 1, c: "tool" },
  bridge: { n: "小さな橋", svg: ART.bridge, p: 20, wide: 1, c: "tool" }, boat: { n: "ボート", e: "🛶", p: 15, c: "tool" },
  tree: { n: "クリスマスツリー", e: "🎄", p: 40, season: "12月", land: 1, c: "sea" }, kadomatsu: { n: "門松", e: "🎍", p: 30, season: "1月", land: 1, c: "sea" },
  heart: { n: "ハートのアーチ", svg: ART.heart, p: 30, season: "2月", land: 1, c: "sea" }, sakuraki: { n: "さくらの木", svg: ART.sakuraki, p: 30, season: "4月", land: 1, c: "sea" },
  koi: { n: "こいのぼり", e: "🎏", p: 20, season: "5月", land: 1, c: "sea" }, tanabata: { n: "七夕のささ", e: "🎋", p: 20, season: "7月", land: 1, c: "sea" }, kabocha: { n: "かぼちゃ", e: "🎃", p: 15, season: "10月", land: 1, c: "sea" }
};
var CATS = [["nat", "🌿 しぜん"], ["lit", "💡 あかり"], ["dp", "🀄 ドラパン"], ["frog", "🐸 カエル"], ["tool", "🪑 お庭の道具"], ["sea", "🎉 季節"]];
// ---- セット（何こ入っていても1こ分・いっしょに動く）：[絵, 横(em), 下から(em), 大きさ(em)] ----
var SETS = {
  jansou: { n: "ドラパン雀荘セット", p: 60, w: 5.2, h: 2.6, parts: [["🪑", -1.75, .75, .8], ["🪑", 1.75, .75, .8], ["taku", 0, .45, 1.3], ["🪑", -.6, 0, .75], ["🪑", .6, 0, .75]] },   // ★1205 看板ははずした（小物「ドラパンの看板」で買える）
  cafe: { n: "夜のカフェセット", p: 50, w: 5.4, h: 3.6, parts: [["garland", .1, 1.2, 1.55], ["lamp", -2.2, 0, .75], ["bench", .2, 0, 1.25], ["☕", 1.55, .75, .6]] },
  wa: { n: "和の庭セット", p: 40, w: 4.6, h: 3, parts: [["take", -1.75, .2, .6], ["tourou", 1.55, .25, .75], ["stones", -.1, 0, 1]] },
  kadanset: { n: "花だんセット", p: 30, w: 4.2, h: 2.4, parts: [["kadan", 0, .25, 1.15], ["can", 1.75, 0, .5], ["🦋", -1.3, 1.25, .5], ["🦋", .9, 1.55, .4]] },
  asobi: { n: "カエルの遊び場セット", p: 40, w: 5.6, h: 2.8, parts: [["house", -2.0, .2, .8], ["swing", .1, .1, .85], ["slide", 2.0, 0, .95]] },
  gyokuza: { n: "おたまキングの玉座セット", p: 50, w: 4.4, h: 3.2, parts: [["carpet", 0, 0, 1.4], ["🚩", -1.65, .5, .7], ["🚩", 1.65, .5, .7], ["king", 0, .45, 1.25]] },
  xmas: { n: "クリスマスセット", p: 50, w: 4.4, h: 3.2, season: "12月", parts: [["tree", -.3, .3, 1.6], ["⛄", 1.45, .1, .9], ["🎁", -1.5, 0, .6], ["🎁", .55, 0, .5]] }
};
SETS.jansou.e = "🀄"; SETS.cafe.e = "☕"; SETS.wa.e = "⛩"; SETS.kadanset.e = "🌷"; SETS.asobi.e = "🐸"; SETS.gyokuza.e = "👑"; SETS.xmas.e = "🎄";
// ---- お庭のテーマ（1つ選ぶ・12こにかぞえない） ----
var THEMES = { kusa: { n: "草はら", e: "🌿", p: 0 }, rasha: { n: "雀卓のラシャ", e: "🀄", p: 40 }, sakura: { n: "さくらの庭", e: "🌸", p: 40, season: "4月" },
  beach: { n: "すなはま", e: "🏖", p: 30 }, wa: { n: "和の庭", e: "⛩", p: 30 }, yuki: { n: "雪の庭", e: "❄️", p: 30, season: "12〜2月" }, neon: { n: "ネオンの街", e: "🌃", p: 50 } };
// ---- 池のふち（1つ選ぶ・12こにかぞえない） ----
var RIMS = { none: { n: "なし", e: "⭕", p: 0 }, stone: { n: "石のふち", e: "🪨", p: 20 }, flower: { n: "お花のふち", e: "🌼", p: 30 }, fence: { n: "木のさく", e: "🪵", p: 30 },
  tenbou: { n: "点棒のさく", e: "🀄", p: 40 }, lights: { n: "電球のふち", e: "💡", p: 50 }, snow: { n: "雪のふち", e: "⛄", p: 30, season: "12〜2月" } };

function anyItem(k){ return DEC[k] || SETS[k] || FOOD[k] || (typeof THOBJ !== "undefined" && THOBJ[k]) || (typeof GUEST !== "undefined" && GUEST[k]); }
function artOf(k){ if (DEC[k]) return DEC[k].svg || DEC[k].e; if (SETS[k]) return setIcon(k); if (FOOD[k]) return FOOD[k].e; if (THOBJ[k]) return THOBJ[k].svg || THOBJ[k].e; if (GUEST[k]) return GUEST[k].svg; return k; }
function setIcon(k){ var s = SETS[k]; return '<span class="seti" style="width:' + s.w + 'em;height:' + s.h + 'em">' + s.parts.map(function(q){ var a = DEC[q[0]] ? (DEC[q[0]].svg || DEC[q[0]].e) : ART[q[0]] || q[0]; return '<span style="left:calc(50% + ' + q[1] + 'em);bottom:' + q[2] + 'em;font-size:' + q[3] + 'em">' + a + '</span>'; }).join("") + '</span>'; }

// ---- 池（石とはすの葉はなし）：わたしの池と同じ水の形 ----
var POND_BG2 = '<svg class="pbg" viewBox="0 0 400 300" preserveAspectRatio="none"><defs><linearGradient id="wg2" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#5AAEFF"/><stop offset="1" stop-color="#2481FF"/></linearGradient><clipPath id="wc2"><path d="' + WATER + '"/></clipPath></defs>' +
  '<path d="' + WATER + '" fill="#5A3A1C" stroke="#5A3A1C" stroke-width="20" stroke-linejoin="round" transform="translate(0,-4)"/><path d="' + WATER + '" fill="#6E4A26" stroke="#7A5230" stroke-width="11" stroke-linejoin="round"/>' +
  '<path d="' + WATER + '" fill="#62C8FF"/><g clip-path="url(#wc2)"><path d="' + WATER + '" fill="url(#wg2)" transform="translate(0,10)"/></g></svg>';
function ambient(){ return [[40, 55], [66, 66]].map(function(p, i){ return '<div class="deco ripple amb" style="left:' + p[0] + '%;top:' + p[1] + '%;animation-delay:' + (i * 1.4) + 's"></div>'; }).join(""); }
// 水のふちの点（400×300の座標）
var EDGE = (function(){ var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("style", "position:absolute;width:0;height:0"); var p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", WATER); s.appendChild(p); document.body.appendChild(s);
  var L = p.getTotalLength(), out = []; for (var i = 0; i < 72; i++){ var a = p.getPointAtLength(L * i / 72), b = p.getPointAtLength(L * (i + .5) / 72); out.push({ x: a.x, y: a.y, tx: b.x - a.x, ty: b.y - a.y }); } s.remove(); return out; })();
function edgePts(n, off){ var r = []; for (var i = 0; i < n; i++){ var e = EDGE[Math.floor(i * EDGE.length / n)], dx = e.x - 204, dy = (e.y - 173) * 1.8, d = Math.sqrt(dx * dx + dy * dy) || 1; r.push({ x: e.x + dx / d * off, y: e.y + dy / d * off * .7, a: Math.atan2(e.ty, e.tx) * 180 / Math.PI }); } return r; }
var STONE_B = [[40, 112, 10], [56, 100, 6], [100, 74, 8], [122, 66, 13], [142, 64, 7], [196, 58, 6], [244, 60, 11], [262, 62, 6], [306, 62, 9], [346, 70, 7], [378, 94, 11], [392, 110, 6]];
var STONE_F = [[10, 168, 9], [16, 206, 11], [34, 228, 6], [62, 258, 13], [84, 270, 7], [150, 288, 9], [170, 292, 5], [236, 290, 7], [300, 276, 12], [320, 270, 6], [360, 244, 10], [388, 206, 8]];
function rimSvg(k){ var b = rimBody(k); return b ? '<svg class="prim" viewBox="0 0 400 300" preserveAspectRatio="none">' + b + '</svg>' : ""; }
function rimPrev(k){ return '<svg class="rimpv" viewBox="-20 30 440 280" xmlns="http://www.w3.org/2000/svg"><path d="' + WATER + '" fill="#6E4A26" stroke="#7A5230" stroke-width="11"/><path d="' + WATER + '" fill="#62C8FF"/>' + rimBody(k) + '</svg>'; }
function rimBody(k){
  var b = "", pts;
  if (k === "stone") b = STONE_B.concat(STONE_F).map(function(r){ return rock(r[0], r[1], r[2]); }).join("");
  else if (k === "flower") b = edgePts(34, 12).map(function(p, i){ var c = ["#FF8FB1", "#FFD84A", "#FFFFFF", "#B57CFF"][i % 4], s = ""; for (var j = 0; j < 5; j++){ var an = j * 72 * Math.PI / 180; s += '<circle cx="' + (p.x + Math.cos(an) * 3.4).toFixed(1) + '" cy="' + (p.y + Math.sin(an) * 2.6).toFixed(1) + '" r="2.8" fill="' + c + '"/>'; } return '<ellipse cx="' + p.x.toFixed(1) + '" cy="' + (p.y + 3).toFixed(1) + '" rx="7" ry="2.4" fill="#4E9A35"/>' + s + '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="1.8" fill="#F39C12"/>'; }).join("");
  else if (k === "fence"){ pts = edgePts(30, 16); var top = pts.map(function(p){ return p.x.toFixed(1) + "," + (p.y - 9).toFixed(1); }), mid = pts.map(function(p){ return p.x.toFixed(1) + "," + (p.y - 4).toFixed(1); });
    b = '<polyline points="' + top.concat(top[0]).join(" ") + '" fill="none" stroke="#8A5A2B" stroke-width="2.4"/><polyline points="' + mid.concat(mid[0]).join(" ") + '" fill="none" stroke="#8A5A2B" stroke-width="2.4"/>' + pts.map(function(p){ return '<rect x="' + (p.x - 2).toFixed(1) + '" y="' + (p.y - 13).toFixed(1) + '" width="4" height="15" rx="1" fill="#A0703F" stroke="#6B4420" stroke-width=".8"/>'; }).join(""); }
  else if (k === "tenbou") b = edgePts(30, 13).map(function(p, i){ return '<g transform="translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + p.a.toFixed(0) + ')"><rect x="-10" y="-2.2" width="20" height="4.4" rx="2.2" fill="#FFFDF5" stroke="#C9C2A8" stroke-width=".6"/>' + (i % 3 === 0 ? '<circle cx="0" cy="0" r="1.6" fill="#E33"/>' : i % 3 === 1 ? '<circle cx="-4" cy="0" r=".9" fill="#222"/><circle cx="0" cy="0" r=".9" fill="#222"/><circle cx="4" cy="0" r=".9" fill="#222"/>' : '<circle cx="-5" cy="0" r=".9" fill="#222"/><circle cx="5" cy="0" r=".9" fill="#222"/><circle cx="0" cy="0" r="1.3" fill="#E33"/>') + '</g>'; }).join("");
  else if (k === "lights"){ pts = edgePts(36, 14); b = '<polyline points="' + pts.map(function(p){ return p.x.toFixed(1) + "," + p.y.toFixed(1); }).concat(pts[0].x.toFixed(1) + "," + pts[0].y.toFixed(1)).join(" ") + '" fill="none" stroke="#2F3B3A" stroke-width="1.2"/>' + pts.map(function(p, i){ return '<circle cx="' + p.x.toFixed(1) + '" cy="' + (p.y + 2.5).toFixed(1) + '" r="3.2" fill="' + ["#FFD84A", "#FF7AA8", "#7FD3FF", "#B8F07A"][i % 4] + '" class="bulb" style="animation-delay:-' + (i % 4 * .4) + 's"/>'; }).join(""); }
  else if (k === "snow"){   // ★1205 雪のふち：もこもこ積もった雪（水色のかげ＋白いかたまり＋つらら＋キラキラ）
    pts = edgePts(44, 8);
    var sh = "", top = "", ice = "", kira = "";
    pts.forEach(function(p, i){ var r = 6.5 + (i * 7 % 5) * .7, rad = p.a * Math.PI / 180, cx = Math.cos(rad), cy = Math.sin(rad);
      sh += '<ellipse cx="' + p.x.toFixed(1) + '" cy="' + (p.y + 3.2).toFixed(1) + '" rx="' + (r + 3).toFixed(1) + '" ry="' + (r * .62).toFixed(1) + '" fill="#B9D3EC"/>';
      top += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#fff"/><circle cx="' + (p.x + cx * r * .9).toFixed(1) + '" cy="' + (p.y + cy * r * .9 - 1.4).toFixed(1) + '" r="' + (r * .62).toFixed(1) + '" fill="#fff"/>';
      if (i % 5 === 2 && p.y > 150) ice += '<path d="M' + (p.x - 1.6).toFixed(1) + ' ' + (p.y + 4).toFixed(1) + ' L' + p.x.toFixed(1) + ' ' + (p.y + 11).toFixed(1) + ' L' + (p.x + 1.6).toFixed(1) + ' ' + (p.y + 4).toFixed(1) + 'Z" fill="#DDEFFF" stroke="#A9CBEB" stroke-width=".6"/>';
      if (i % 4 === 1) kira += '<path d="M' + (p.x - 2).toFixed(1) + ' ' + (p.y - 2).toFixed(1) + ' l2 -3 l2 3 l-2 3Z" fill="#9FD3FF"/>'; });
    b = sh + '<g stroke="#CFE2F4" stroke-width="1.2">' + top.replace(/fill="#fff"\/>/g, 'fill="#fff" stroke="#CFE2F4"/>') + '</g><g>' + top + '</g>' + ice + kira; }
  return b;
}
// テーマのかざり（すなはまの貝がら・さくらの花びら）
var PETALS = ""; for (var pi = 0; pi < 10; pi++) PETALS += '<i style="left:' + (4 + pi * 9.7) + '%;animation-delay:-' + (pi * 1.1).toFixed(1) + 's;animation-duration:' + (8 + (pi % 3) * 2) + 's">🌸</i>';
// ★1205 テーマの「景色」（固定）：お庭の大きさに合わせて描く。W×H はお庭のpx
function themeHtml(t, W, H){
  W = Math.round(W || 360); H = Math.round(H || 330);
  var sv = function(body){ return '<svg class="thsv" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>'; };
  var rnd = prand(7), i, s = "";
  if (t === "sakura") return '<div class="petals">' + PETALS + '</div>';
  if (t === "neon"){   // 上のはしにビルのかげ（窓がぽつぽつ光る）＋道路の白い点線
    var x = -4, bh = H * .15, k = 0;
    while (x < W){ var w = 22 + Math.floor(rnd() * 26), h = bh * (.45 + rnd() * .55) + 8, c = ["#120D22", "#17112B", "#1D1534"][k % 3];
      s += '<rect x="' + x + '" y="' + (bh + 8 - h).toFixed(1) + '" width="' + w + '" height="' + (h + 4).toFixed(1) + '" fill="' + c + '"/>';
      if (k % 3 === 1) s += '<rect x="' + (x + w / 2 - 1) + '" y="' + (bh + 8 - h - 7).toFixed(1) + '" width="2" height="7" fill="' + c + '"/><circle cx="' + (x + w / 2) + '" cy="' + (bh + 8 - h - 8).toFixed(1) + '" r="1.8" fill="#FF5FA0" class="nglow"/>';
      for (var wy = bh + 8 - h + 6; wy < bh + 2; wy += 9) for (var wx = x + 4; wx < x + w - 5; wx += 8) if (rnd() < .45) s += '<rect x="' + wx.toFixed(1) + '" y="' + wy.toFixed(1) + '" width="4" height="4.5" rx=".6" fill="' + ["#FFE58A", "#FF8FC0", "#8FE3FF", "#FFE58A"][Math.floor(rnd() * 4)] + '" opacity=".95"/>';
      x += w + 2; k++; }
    s += '<rect x="0" y="' + (bh + 8).toFixed(1) + '" width="' + W + '" height="3" fill="#FF5FA0" opacity=".55"/>';
    [H * .955].forEach(function(y){ for (var dx = 10; dx < W - 10; dx += 26) s += '<rect x="' + dx + '" y="' + y.toFixed(1) + '" width="14" height="3" rx="1.5" fill="#FFFFFF" opacity=".85"/>'; });
    for (var dy = bh + 30; dy < H * .9; dy += 26){ s += '<rect x="' + (W * .03).toFixed(1) + '" y="' + dy.toFixed(1) + '" width="3" height="14" rx="1.5" fill="#FFFFFF" opacity=".7"/><rect x="' + (W * .97 - 3).toFixed(1) + '" y="' + dy.toFixed(1) + '" width="3" height="14" rx="1.5" fill="#FFFFFF" opacity=".7"/>'; }
    return sv(s);
  }
  if (t === "yuki"){   // 雪だまりのふくらみ・足あと・ふちのもこもこ
    [[.18, .14, 34], [.8, .12, 40], [.12, .93, 38], [.55, .97, 46], [.9, .9, 30]].forEach(function(d){ var cx = W * d[0], cy = H * d[1], r = d[2];
      s += '<ellipse cx="' + cx.toFixed(1) + '" cy="' + (cy + 4).toFixed(1) + '" rx="' + r + '" ry="' + (r * .32).toFixed(1) + '" fill="#C6DCF1"/><ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + (r * .92).toFixed(1) + '" ry="' + (r * .28).toFixed(1) + '" fill="#fff"/><ellipse cx="' + (cx - r * .25).toFixed(1) + '" cy="' + (cy - 1.5).toFixed(1) + '" rx="' + (r * .35).toFixed(1) + '" ry="2" fill="#EAF4FF"/>'; });
    for (i = 0; i < 9; i++){ var fx = W * (.3 + i * .045), fy = H * (.9 - Math.sin(i * .5) * .05), sd = i % 2 ? 5 : -5;
      s += '<ellipse cx="' + fx.toFixed(1) + '" cy="' + (fy + sd).toFixed(1) + '" rx="3.2" ry="2.2" fill="#B5D0EA"/><circle cx="' + (fx + 3.4).toFixed(1) + '" cy="' + (fy + sd - 2.2).toFixed(1) + '" r="1" fill="#B5D0EA"/><circle cx="' + (fx + 3.8).toFixed(1) + '" cy="' + (fy + sd).toFixed(1) + '" r="1" fill="#B5D0EA"/><circle cx="' + (fx + 3.4).toFixed(1) + '" cy="' + (fy + sd + 2.2).toFixed(1) + '" r="1" fill="#B5D0EA"/>'; }
    var per = 2 * (W + H), n = Math.round(per / 22);
    for (i = 0; i < n; i++){ var d0 = i * per / n, px, py; if (d0 < W){ px = d0; py = 0; } else if (d0 < W + H){ px = W; py = d0 - W; } else if (d0 < 2 * W + H){ px = 2 * W + H - d0; py = H; } else { px = 0; py = per - d0; }
      var r2 = 9 + (i * 5 % 4) * 1.6; s += '<circle cx="' + px.toFixed(1) + '" cy="' + (py + 2).toFixed(1) + '" r="' + (r2 + 1.6).toFixed(1) + '" fill="#C6DCF1"/>'; }
    for (i = 0; i < n; i++){ var e0 = i * per / n, qx, qy; if (e0 < W){ qx = e0; qy = 0; } else if (e0 < W + H){ qx = W; qy = e0 - W; } else if (e0 < 2 * W + H){ qx = 2 * W + H - e0; qy = H; } else { qx = 0; qy = per - e0; }
      s += '<circle cx="' + qx.toFixed(1) + '" cy="' + qy.toFixed(1) + '" r="' + (9 + (i * 5 % 4) * 1.6).toFixed(1) + '" fill="#fff"/>'; }
    return sv(s);
  }
  if (t === "beach"){   // 波のあと（白い線）
    [[.08, .2], [.62, .1], [.3, .9], [.75, .94], [.05, .62], [.86, .58]].forEach(function(q, j){ var x0 = W * q[0], y0 = H * q[1], L = 46 + j % 3 * 10;
      for (var m = 0; m < 2; m++){ var yy = y0 + m * 6; s += '<path d="M' + x0.toFixed(1) + ' ' + yy.toFixed(1) + ' q' + (L / 4) + ' -6 ' + (L / 2) + ' 0 t' + (L / 2) + ' 0" fill="none" stroke="#C9C9C4" stroke-width="3" stroke-linecap="round" transform="translate(0 1.4)"/><path d="M' + x0.toFixed(1) + ' ' + yy.toFixed(1) + ' q' + (L / 4) + ' -6 ' + (L / 2) + ' 0 t' + (L / 2) + ' 0" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>'; } });
    return sv(s);
  }
  return "";
}
// ★1205 テーマの「物」（動かせる・デコばこにしまえる・12こにはかぞえない・大きさも変えられる）
ART.palm = SV("0 0 80 120", SH(40, 116, 24) + '<path d="M36 116 Q34 80 44 40" fill="none" stroke="#8A5A2B" stroke-width="9" stroke-linecap="round"/>' + [0, 1, 2, 3, 4, 5, 6].map(function(i){ var t = i / 7, x = 36 + (44 - 36) * t + 2 * Math.sin(t * 3), y = 116 - 76 * t; return '<path d="M' + (x - 5).toFixed(1) + ' ' + y.toFixed(1) + ' q5 -4 10 0" fill="none" stroke="#6B4420" stroke-width="1.6"/>'; }).join("") +
  [[-34, 6], [-22, -14], [0, -20], [22, -14], [34, 6], [-12, 14], [14, 14]].map(function(q){ return '<path d="M44 40 Q' + (44 + q[0] * .5) + ' ' + (40 + q[1] - 12) + ' ' + (44 + q[0]) + ' ' + (40 + q[1]) + ' Q' + (44 + q[0] * .55) + ' ' + (40 + q[1] * .4 - 2) + ' 44 42Z" fill="#3E9B4F" stroke="#2F7D3C" stroke-width="1"/>'; }).join("") +
  '<circle cx="40" cy="44" r="4" fill="#6B4420"/><circle cx="47" cy="45" r="4" fill="#7A5230"/>');
ART.fir = SV("0 0 60 100", SH(30, 96, 20) + '<rect x="26" y="78" width="8" height="18" rx="2" fill="#7A4A22"/>' +
  [[30, 6, 16, 34], [30, 26, 22, 56], [30, 48, 27, 80]].map(function(q){ var cx = q[0], t = q[1], hw = q[2], b = q[3];
    return '<path d="M' + cx + ' ' + t + ' L' + (cx + hw) + ' ' + b + ' L' + (cx - hw) + ' ' + b + 'Z" fill="#2F7D4F"/><path d="M' + cx + ' ' + t + ' L' + (cx + hw * .55) + ' ' + (t + (b - t) * .55) + ' q-' + (hw * .28) + ' 5 -' + (hw * .55) + ' 0 q-' + (hw * .28) + ' 5 -' + (hw * .55) + ' 0Z" fill="#fff"/><path d="M' + (cx - hw) + ' ' + b + ' q' + (hw / 2) + ' -5 ' + hw + ' 0 q' + (hw / 2) + ' -5 ' + hw + ' 0" fill="#fff" stroke="#DCEAF7" stroke-width=".8"/>'; }).join("") + '<circle cx="30" cy="5" r="2.4" fill="#fff"/>');
ART.koke = SV("0 0 70 34", '<ellipse cx="35" cy="22" rx="32" ry="11" fill="#6FA552"/><ellipse cx="24" cy="18" rx="16" ry="8" fill="#86B866"/><ellipse cx="46" cy="19" rx="14" ry="7" fill="#86B866"/>' + [[18, 16], [30, 20], [44, 15], [52, 22], [26, 24]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="#A9D38A"/>'; }).join(""));
var THOBJ = {
  palm: { n: "ヤシの木", svg: ART.palm, th: "beach", land: 1 }, shell: { n: "貝がら", e: "🐚", th: "beach", sm: 1 }, hitode: { n: "ヒトデ", e: "⭐", th: "beach", sm: 1 },
  fir: { n: "雪のもみの木", svg: ART.fir, th: "yuki", land: 1, tall: 1 }, koke: { n: "こけ", svg: ART.koke, th: "wa", land: 1 }
};
// はじめに置く場所（お庭の％）
var THSPOT = {
  beach: [["palm", 7, 44], ["palm", 93, 42], ["shell", 12, 93], ["shell", 50, 97], ["hitode", 86, 94], ["shell", 30, 8], ["hitode", 70, 7]],
  yuki: [["fir", 7, 44], ["fir", 6, 74], ["fir", 30, 8]],
  wa: [["koke", 10, 12], ["koke", 18, 16], ["koke", 90, 12]]
};
function thPlace(p){   // そのテーマの物が まだなければ、はじめの場所に置く（テーマごとに1回だけ）
  p.thDone = p.thDone || {}; if (p.thDone[p.theme] || !THSPOT[p.theme]) return; p.thDone[p.theme] = 1;
  THSPOT[p.theme].forEach(function(q){ p.deco.push({ d: q[0], x: q[1], y: q[2], th: p.theme }); });
}
// セットの部品の絵
function partArt(q0){ return DEC[q0] ? (DEC[q0].svg || DEC[q0].e) : ART[q0] || q0; }

// ★1205 お店の「お庭」の小さい見本（すなはま・雪の庭・ネオンの街は絵で見せる）
function swHtml(k){
  var v = function(b){ return '<svg viewBox="0 0 100 34" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>'; };
  if (k === "beach") return v('<rect width="100" height="34" fill="#E4E4E0"/><path d="M10 12 q8 -5 16 0 t16 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M56 24 q8 -5 16 0 t16 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><text x="78" y="13" font-size="10">🐚</text><text x="8" y="31" font-size="9">⭐</text><rect width="100" height="34" fill="none" stroke="#C8C8C3" stroke-width="2"/>');
  if (k === "yuki") return v('<rect width="100" height="34" fill="#fff"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function(i){ return '<circle cx="' + (i * 12.5) + '" cy="1" r="6" fill="#fff" stroke="#C6DCF1"/>'; }).join("") + '<ellipse cx="30" cy="26" rx="18" ry="4" fill="#C6DCF1"/><ellipse cx="30" cy="25" rx="16" ry="3.4" fill="#fff"/><ellipse cx="72" cy="22" rx="2" ry="1.4" fill="#B5D0EA"/><ellipse cx="78" cy="26" rx="2" ry="1.4" fill="#B5D0EA"/><ellipse cx="84" cy="22" rx="2" ry="1.4" fill="#B5D0EA"/><rect width="100" height="34" fill="none" stroke="#C6DCF1" stroke-width="2"/>');
  if (k === "neon"){ var b = '<rect width="100" height="34" fill="#231B3A"/>', x = 0, r = prand(3);
    while (x < 100){ var w = 9 + Math.floor(r() * 8), h = 7 + r() * 7; b += '<rect x="' + x + '" y="' + (15 - h).toFixed(1) + '" width="' + w + '" height="' + h.toFixed(1) + '" fill="#120D22"/>'; for (var wy = 17 - h; wy < 14; wy += 3) for (var wx = x + 2; wx < x + w - 2; wx += 3) if (r() < .5) b += '<rect x="' + wx + '" y="' + wy.toFixed(1) + '" width="1.4" height="1.6" fill="' + ["#FFE58A", "#FF8FC0", "#8FE3FF"][Math.floor(r() * 3)] + '"/>'; x += w + 1; }
    for (var dx = 4; dx < 100; dx += 12) b += '<rect x="' + dx + '" y="28" width="6" height="1.6" fill="#fff"/>';
    return v(b + '<rect x="0" y="15" width="100" height="1.4" fill="#FF5FA0"/><rect width="100" height="34" fill="none" stroke="#FF5FA0" stroke-width="2.4"/>'); }
  return "";
}

// ★1205 ママとごっちゃん（ママの絵の切り抜き・ママは茶色の横長スクエアめがね・2人ともドラパンのロゴの服）：みんなの池に はじめからいる・自分の池なら動かせる・大きさも変えられる・12こにかぞえない・しまえない
var GUEST = {
  g_gocchan: { n: "ごっちゃん", img: "data:image/webp;base64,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" },
  g_mama: { n: "ママ", img: "data:image/webp;base64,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" }
};
GUEST.g_gocchan.svg = '<img class="gst" src="' + GUEST.g_gocchan.img + '" alt="ごっちゃん" draggable="false">';
GUEST.g_mama.svg = '<img class="gst" src="' + GUEST.g_mama.img + '" alt="ママ" draggable="false">';
GUEST.g_gocchan.gm = .8; GUEST.g_mama.gm = .72;   // ★ママは ごっちゃんの9わりの背
function guestPlace(p){ if (p.gstDone) return; p.gstDone = 1; p.deco.push({ d: "g_gocchan", x: 35, y: 97, gst: 1 }, { d: "g_mama", x: 48, y: 97, gst: 1 }); }

// ★1205 ママとごっちゃんの ぼうし・小物（絵の上に重ねる。絵の座標：横100×たて173）
var GL = { g_gocchan: { hy: 0, ny: 85, by: 7, hx: [13, 87], hh: 137 }, g_mama: { hy: 2, ny: 92, hx: [14, 84], hh: 136 } };
var HATS = {
  none: { n: "なし", e: "⭕", p: 0 },
  santa: { p: 20, n: "サンタぼうし", e: "🎅", d: function(){ return '<path d="M15 23 Q22 -6 52 -12 Q72 -15 84 0 Q88 8 84 12 Q76 2 68 2 Q82 10 85 23Z" fill="#E0303C" stroke="#A81E28" stroke-width="1.4"/><path d="M40 -4 Q56 -10 66 -6" fill="none" stroke="#FF7A82" stroke-width="2" stroke-linecap="round"/><rect x="10" y="15" width="80" height="13" rx="6.5" fill="#fff" stroke="#D5DCE6" stroke-width="1.2"/><circle cx="86" cy="10" r="6" fill="#fff" stroke="#D5DCE6" stroke-width="1.2"/>'; } },
  knit: { p: 20, n: "ニット帽", e: "🧶", d: function(){ var r = ""; for (var x = 20; x <= 80; x += 6) r += '<path d="M' + x + ' ' + (x < 30 || x > 70 ? 10 : 0) + ' L' + x + ' 18" stroke="#E25D90" stroke-width="1.2" opacity=".6"/>'; return '<path d="M14 22 Q14 -12 50 -12 Q86 -12 86 22Z" fill="#FF8FB5" stroke="#C94A7B" stroke-width="1.4"/>' + r + '<rect x="11" y="15" width="78" height="12" rx="5" fill="#F26E9E" stroke="#C94A7B" stroke-width="1.2"/>' + [16, 24, 32, 40, 48, 56, 64, 72, 80].map(function(x){ return '<line x1="' + x + '" y1="17" x2="' + x + '" y2="25" stroke="#C94A7B" stroke-width="1"/>'; }).join("") + '<circle cx="50" cy="-15" r="7.5" fill="#fff" stroke="#E7D3DC" stroke-width="1.2"/>'; } },
  mugi: { p: 20, n: "麦わら帽子", e: "👒", d: function(){ return '<ellipse cx="50" cy="20" rx="55" ry="10" fill="#EAC76E" stroke="#B98F33" stroke-width="1.4"/><ellipse cx="50" cy="18" rx="46" ry="6" fill="#F3D88A"/><path d="M27 19 Q27 -10 50 -10 Q73 -10 73 19Z" fill="#F0CF7C" stroke="#B98F33" stroke-width="1.4"/><path d="M27 11 Q50 16 73 11 L73 18 Q50 23 27 18Z" fill="#E0303C"/><path d="M66 13 l9 -6 l1 10Z" fill="#E0303C"/>'; } },
  crown: { p: 20, n: "王冠", e: "👑", d: function(){ return '<g transform="rotate(-8 50 4)"><path d="M30 14 L32 -8 L41 3 L50 -14 L59 3 L68 -8 L70 14 Q50 19 30 14Z" fill="#FFD84A" stroke="#E0A21A" stroke-width="1.6" stroke-linejoin="round"/><path d="M30.6 9 Q50 14 69.4 9 L70 14 Q50 19 30 14Z" fill="#F2B92A"/><circle cx="50" cy="12.5" r="3" fill="#FF5FA0"/><circle cx="39" cy="11.5" r="1.8" fill="#5DB3E6"/><circle cx="61" cy="11.5" r="1.8" fill="#5DB3E6"/><circle cx="32" cy="-8" r="2" fill="#FFF3B0"/><circle cx="50" cy="-14" r="2.2" fill="#FFF3B0"/><circle cx="68" cy="-8" r="2" fill="#FFF3B0"/></g>'; } },
  usamimi: { p: 20, n: "うさ耳", e: "🐰", d: function(){ return '<g transform="rotate(-12 38 6)"><ellipse cx="38" cy="-12" rx="7.5" ry="19" fill="#fff" stroke="#E4CBD6" stroke-width="1.4"/><ellipse cx="38" cy="-10" rx="3.6" ry="13" fill="#FFB3CC"/></g><g transform="rotate(14 62 6)"><ellipse cx="62" cy="-12" rx="7.5" ry="19" fill="#fff" stroke="#E4CBD6" stroke-width="1.4"/><ellipse cx="62" cy="-10" rx="3.6" ry="13" fill="#FFB3CC"/></g><path d="M16 24 Q50 -6 84 24" fill="none" stroke="#FF5FA0" stroke-width="4.4" stroke-linecap="round"/>'; } }
};
var ACCS = {
  none: { n: "なし", e: "⭕", p: 0 },
  muffler: { p: 15, n: "マフラー", e: "🧣", an: function(L){ return [50, L.ny + 6]; }, d: function(L){ var y = L.ny; return '<path d="M26 ' + (y - 3) + ' Q50 ' + (y + 6) + ' 74 ' + (y - 3) + ' L75 ' + (y + 5) + ' Q50 ' + (y + 15) + ' 25 ' + (y + 5) + 'Z" fill="#E0303C" stroke="#A81E28" stroke-width="1.2"/><path d="M34 ' + (y + 1) + ' Q50 ' + (y + 8) + ' 66 ' + (y + 1) + '" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/><path d="M58 ' + (y + 6) + ' L68 ' + (y + 6) + ' L70 ' + (y + 30) + ' L59 ' + (y + 31) + 'Z" fill="#E0303C" stroke="#A81E28" stroke-width="1.2"/><path d="M59 ' + (y + 24) + ' L70 ' + (y + 23) + '" stroke="#fff" stroke-width="2" opacity=".8"/>' + [60, 63, 66, 69].map(function(x){ return '<line x1="' + x + '" y1="' + (y + 31) + '" x2="' + x + '" y2="' + (y + 35) + '" stroke="#A81E28" stroke-width="1.2"/>'; }).join(""); } },
  bow: { p: 15, n: "蝶ネクタイ", e: "🎀", an: function(L){ return [50, L.ny + (L.by || 2)]; }, d: function(L){ var y = L.ny + (L.by || 2); return '<path d="M50 ' + y + ' L38 ' + (y - 6) + ' L38 ' + (y + 6) + 'Z M50 ' + y + ' L62 ' + (y - 6) + ' L62 ' + (y + 6) + 'Z" fill="#FF5FA0" stroke="#C93B78" stroke-width="1.2" stroke-linejoin="round"/><circle cx="50" cy="' + y + '" r="3" fill="#E8436F" stroke="#C93B78" stroke-width="1"/>'; } },
  pai: { p: 15, n: "麻雀牌", e: "🀄", an: function(L){ return [L.hx[1], L.hh - 9]; }, d: function(L){ var x = L.hx[1], y = L.hh; return '<g transform="rotate(10 ' + x + ' ' + y + ')"><rect x="' + (x - 6) + '" y="' + (y - 16) + '" width="14" height="18" rx="2.4" fill="#2E8B57"/><rect x="' + (x - 7) + '" y="' + (y - 18) + '" width="14" height="17" rx="2.4" fill="#FFFDF5" stroke="#B9B39A" stroke-width="1"/><circle cx="' + x + '" cy="' + (y - 9.5) + '" r="4" fill="none" stroke="#E8436F" stroke-width="2"/><circle cx="' + x + '" cy="' + (y - 9.5) + '" r="1.3" fill="#1A8BA3"/></g>'; } },
  balloon: { p: 15, n: "風船", e: "🎈", an: function(L){ return [L.hx[0], L.hh]; }, d: function(L){ var x = L.hx[0], y = L.hh; return '<path d="M' + x + ' ' + (y - 2) + ' Q' + (x - 6) + ' ' + (y - 30) + ' ' + (x - 4) + ' ' + (y - 52) + '" fill="none" stroke="#777" stroke-width="1"/><ellipse cx="' + (x - 4) + '" cy="' + (y - 64) + '" rx="10" ry="12" fill="#FF7AA8" stroke="#D9487D" stroke-width="1.2"/><path d="M' + (x - 6) + ' ' + (y - 52) + ' l2 -2 l2 2Z" fill="#D9487D"/><ellipse cx="' + (x - 7) + '" cy="' + (y - 68) + '" rx="2.4" ry="4" fill="#fff" opacity=".6"/>'; } },
  flower: { p: 15, n: "花束", e: "💐", an: function(L){ return [L.hx[1], L.hh - 8]; }, d: function(L){ var x = L.hx[1], y = L.hh; return '<path d="M' + (x - 4) + ' ' + (y - 8) + ' L' + (x + 4) + ' ' + (y - 8) + ' L' + (x + 1) + ' ' + (y + 6) + ' L' + (x - 1) + ' ' + (y + 6) + 'Z" fill="#A6D98A" stroke="#5C9C46" stroke-width="1"/>' + [[-5, -12, "#FF5FA0"], [4, -13, "#FFD84A"], [0, -18, "#B57CFF"], [-7, -19, "#FF8A3D"], [6, -20, "#FF5FA0"]].map(function(q){ return '<circle cx="' + (x + q[0]) + '" cy="' + (y + q[1]) + '" r="3.6" fill="' + q[2] + '" stroke="#fff" stroke-width=".8"/>'; }).join("") + '<path d="M' + (x - 3) + ' ' + (y - 3) + ' l3 2 l3 -2" fill="none" stroke="#FF5FA0" stroke-width="1.6"/>'; } }
};
function accT(o, ax, ay){ o = o || {}; var s = o.s || 1; return 'translate(' + (ax + (o.x || 0)) + ' ' + (ay + (o.y || 0)) + ') rotate(' + (o.r || 0) + ') scale(' + (o.f ? -s : s) + ' ' + s + ') translate(' + (-ax) + ' ' + (-ay) + ')'; }   // ★1211h f＝ぼうし・小物の反転
function guestArt(d){ var G = GUEST[d.d], L = GL[d.d], h = HATS[d.hat || "none"], a = ACCS[d.acc || "none"], an = a.an ? a.an(L) : [50, 100];
  return '<span class="gwrap"><img class="gst" src="' + G.img + '" alt="' + G.n + '" draggable="false"><svg class="gacc" viewBox="0 0 100 173" xmlns="http://www.w3.org/2000/svg">' + (a.d ? '<g transform="' + accT(d.accO, an[0], an[1]) + '">' + a.d(L) + '</g>' : "") + (h.d ? '<g transform="translate(0 ' + L.hy + ')"><g transform="' + accT(d.hatO, 50, 10) + '">' + h.d(L) + '</g></g>' : "") + '</svg></span>'; }

// ★たまたまさんぽ デコの絵 描きなおし（見本）。どれも viewBox 0 0 100 100・下のかげは y=94 くらい
// 動くのは transform と opacity だけ（かるい）。夜は .night の中で光が強くなる
var GND = '<ellipse cx="50" cy="94" rx="30" ry="5" fill="#000" opacity=".13"/>';
var NEW_ART = {};
function glow(cx, cy, r, c, extra){ var id = "nwG" + c.replace("#", ""); return '<defs><radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '" stop-opacity=".95"/><stop offset=".45" stop-color="' + c + '" stop-opacity=".45"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient></defs><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#' + id + ')" class="nw-glow' + (extra || '') + '"/>'; }

// 木：葉っぱを3つの色で重ねて、ふっくら。赤い実つき
NEW_ART.ki = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M47 93 L47 66 Q40 60 34 58 L36 55 Q43 57 48 61 L49 50 L53 50 L53 60 Q58 55 65 54 L66 57 Q59 59 55 65 L55 93 Z" fill="#8A5A34"/>' +
  '<path d="M51 93 L51 62 L55 60 L55 93 Z" fill="#6E4527"/>' +
  '<g class="nw-sway">' +
  '<circle cx="30" cy="44" r="17" fill="#2F8A42"/><circle cx="70" cy="44" r="17" fill="#2F8A42"/><circle cx="50" cy="30" r="22" fill="#2F8A42"/><circle cx="50" cy="52" r="16" fill="#2F8A42"/>' +
  '<circle cx="34" cy="38" r="14" fill="#4DB052"/><circle cx="64" cy="37" r="14" fill="#4DB052"/><circle cx="49" cy="25" r="17" fill="#4DB052"/>' +
  '<circle cx="42" cy="19" r="8" fill="#7FD06A"/><circle cx="29" cy="33" r="6" fill="#7FD06A"/><circle cx="60" cy="27" r="5" fill="#7FD06A"/>' +
  '<circle cx="38" cy="47" r="3.6" fill="#FF5A5A"/><circle cx="62" cy="46" r="3.6" fill="#FF5A5A"/><circle cx="53" cy="35" r="3.6" fill="#FF5A5A"/>' +
  '<circle cx="37" cy="46" r="1.1" fill="#fff" opacity=".8"/><circle cx="61" cy="45" r="1.1" fill="#fff" opacity=".8"/><circle cx="52" cy="34" r="1.1" fill="#fff" opacity=".8"/></g></svg>';

// お花：ピンク・黄色・白の3つ＋葉っぱ
function flower(cx, cy, r, c1, c2, cc){ var h = ''; for (var i = 0; i < 5; i++){ var a = i * 72 * Math.PI / 180 - Math.PI / 2; h += '<ellipse cx="' + (cx + Math.cos(a) * r * .62).toFixed(1) + '" cy="' + (cy + Math.sin(a) * r * .62).toFixed(1) + '" rx="' + (r * .5).toFixed(1) + '" ry="' + (r * .62).toFixed(1) + '" fill="' + c1 + '" transform="rotate(' + (i * 72) + ' ' + (cx + Math.cos(a) * r * .62).toFixed(1) + ' ' + (cy + Math.sin(a) * r * .62).toFixed(1) + ')"/>'; }
  return h + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .42).toFixed(1) + '" fill="' + c2 + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .22).toFixed(1) + '" fill="' + cc + '"/>'; }
NEW_ART.hana = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M33 92 Q31 70 30 52 M52 92 Q52 66 50 40 M70 92 Q70 74 71 60" stroke="#3E9A4A" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
  '<path d="M31 78 Q20 72 18 62 Q29 64 31 74 Z M51 70 Q62 62 66 54 Q55 55 51 66 Z M70 84 Q80 80 84 72 Q74 72 70 80 Z M52 86 Q42 80 38 74 Q48 75 52 82 Z" fill="#5CB85C"/>' +
  '<g class="nw-sway">' + flower(30, 48, 14, "#FF8FB8", "#FFD54A", "#F29B2C") + flower(50, 32, 16, "#FFFFFF", "#FFD54A", "#F29B2C") + flower(71, 55, 13, "#FFC93C", "#FF8A3C", "#E0622C") + '</g>' +
  '<ellipse cx="46" cy="27" rx="3" ry="2" fill="#fff" opacity=".9"/></svg>';

// きのこ：大きい赤と小さい茶色
NEW_ART.kino = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M38 92 Q36 72 41 58 L59 58 Q64 72 62 92 Z" fill="#FFF3DD"/><path d="M54 92 Q57 74 59 58 L62 58 Q66 74 62 92 Z" fill="#EFD9B4"/>' +
  '<path d="M16 60 Q18 22 50 20 Q82 22 84 60 Q50 70 16 60 Z" fill="#E8382F"/><path d="M16 60 Q50 70 84 60 Q82 66 50 69 Q18 66 16 60 Z" fill="#B8261F"/>' +
  '<ellipse cx="38" cy="34" rx="7" ry="6" fill="#fff"/><ellipse cx="62" cy="31" rx="6" ry="5" fill="#fff"/><ellipse cx="51" cy="47" rx="8" ry="6" fill="#fff"/><ellipse cx="25" cy="50" rx="4" ry="4" fill="#fff"/><ellipse cx="75" cy="49" rx="4.5" ry="4" fill="#fff"/>' +
  '<path d="M26 34 Q32 25 42 23" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>' +
  '<path d="M76 93 Q75 84 77 78 L84 78 Q86 84 85 93 Z" fill="#FFF3DD"/><path d="M70 79 Q71 66 80 65 Q90 66 91 79 Q80 82 70 79 Z" fill="#B0703A"/><circle cx="77" cy="71" r="1.8" fill="#F5D3A8"/><circle cx="84" cy="72" r="1.5" fill="#F5D3A8"/></svg>';

// はす：葉っぱの上に ピンクの花（グラデーション）
NEW_ART.hasu = '<svg viewBox="0 0 100 100"><defs><linearGradient id="nwHs" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFD3E6"/><stop offset="1" stop-color="#F06FA4"/></linearGradient></defs>' +
  '<ellipse cx="50" cy="84" rx="44" ry="10" fill="#9BD3F5" opacity=".55"/>' +
  '<path d="M8 80 Q10 66 50 66 Q90 66 92 80 Q90 92 50 93 Q10 92 8 80 Z" fill="#3E9A4A"/><path d="M50 80 L74 70 Q80 74 78 78 Z" fill="#9BD3F5" opacity=".9"/>' +
  '<path d="M14 80 Q20 72 50 71 Q80 72 86 80" stroke="#6CC46A" stroke-width="2" fill="none"/>' +
  '<path d="M50 74 Q28 70 22 48 Q40 50 50 70 Z" fill="url(#nwHs)"/><path d="M50 74 Q72 70 78 48 Q60 50 50 70 Z" fill="url(#nwHs)"/>' +
  '<path d="M50 74 Q32 62 34 34 Q48 44 50 70 Z" fill="url(#nwHs)"/><path d="M50 74 Q68 62 66 34 Q52 44 50 70 Z" fill="url(#nwHs)"/>' +
  '<path d="M50 74 Q40 52 50 22 Q60 52 50 74 Z" fill="#FF9CC4"/><path d="M50 70 Q46 52 50 30" stroke="#fff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>' +
  '<ellipse cx="50" cy="70" rx="8" ry="3.4" fill="#FFD54A"/></svg>';

// クリスマスツリー：3だん・金のモール・電球がチカチカ・星がきらり・プレゼント
(function(){ var L = [[50, 40], [38, 50], [62, 52], [44, 62], [58, 66], [32, 74], [50, 76], [68, 75], [42, 33], [57, 30]], C = ["#FF4D4D", "#FFD54A", "#4DB2FF", "#FF8FE0", "#7CFF7C"], b = '';
  L.forEach(function(p, i){ b += '<g class="nw-blink" style="animation-delay:' + (i % 3 * .5) + 's">' + glow(p[0], p[1], 7, C[i % 5]) + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="' + C[i % 5] + '"/></g>'; });
  NEW_ART.tree = '<svg viewBox="0 0 100 100">' + GND +
    '<rect x="45" y="80" width="10" height="10" fill="#7A4A26"/>' +
    '<path d="M50 50 L84 84 Q50 90 16 84 Z" fill="#1E7A3A"/><path d="M50 50 L84 84 Q67 87 50 87 Z" fill="#166331"/>' +
    '<path d="M50 32 L76 64 Q50 70 24 64 Z" fill="#26914A"/><path d="M50 32 L76 64 Q63 67 50 67 Z" fill="#1E7A3A"/>' +
    '<path d="M50 14 L68 44 Q50 49 32 44 Z" fill="#33A857"/><path d="M50 14 L68 44 Q59 46 50 47 Z" fill="#26914A"/>' +
    '<path d="M34 42 Q52 52 66 40 M28 62 Q52 74 74 60 M22 80 Q52 92 80 78" stroke="#FFD54A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    b +
    '<g class="nw-star">' + glow(50, 13, 16, "#FFE27A") + '<path d="M50 4 L53 10.5 L60 11 L54.6 15.4 L56.5 22 L50 18.3 L43.5 22 L45.4 15.4 L40 11 L47 10.5 Z" fill="#FFD23F" stroke="#E8A800" stroke-width="1"/></g>' +
    '<rect x="16" y="80" width="14" height="12" rx="1.5" fill="#E8382F"/><rect x="22" y="80" width="2.6" height="12" fill="#FFD54A"/><rect x="16" y="84.6" width="14" height="2.6" fill="#FFD54A"/>' +
    '<rect x="68" y="83" width="16" height="9" rx="1.5" fill="#4DB2FF"/><rect x="75" y="83" width="2.4" height="9" fill="#fff"/><rect x="68" y="86.5" width="16" height="2.4" fill="#fff"/></svg>';
})();

// おたまのふんすい：2だん・水がぴょこぴょこ・てっぺんに おたま
NEW_ART.fountain = '<svg viewBox="0 0 100 100"><defs><linearGradient id="nwSt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#C9CED6"/><stop offset="1" stop-color="#8D95A3"/></linearGradient></defs>' + GND +
  '<path d="M10 74 L14 90 Q50 97 86 90 L90 74 Z" fill="url(#nwSt)"/><ellipse cx="50" cy="74" rx="40" ry="9" fill="#A8AFBB"/><ellipse cx="50" cy="74" rx="35" ry="6.5" fill="#4FB4F5"/>' +
  '<ellipse cx="50" cy="74" rx="35" ry="6.5" fill="none" stroke="#fff" stroke-width="1.2" opacity=".6" class="nw-ripple"/>' +
  '<rect x="45" y="54" width="10" height="20" fill="#9AA2AE"/><path d="M28 54 Q50 62 72 54 L68 50 Q50 46 32 50 Z" fill="url(#nwSt)"/><ellipse cx="50" cy="51" rx="19" ry="4.5" fill="#4FB4F5"/>' +
  '<g class="nw-drop"><circle cx="40" cy="40" r="2.2" fill="#7FD0FF"/><circle cx="60" cy="40" r="2.2" fill="#7FD0FF"/></g>' +
  '<g class="nw-drop" style="animation-delay:.45s"><circle cx="33" cy="48" r="1.8" fill="#7FD0FF"/><circle cx="67" cy="48" r="1.8" fill="#7FD0FF"/></g>' +
  '<path d="M50 30 Q36 30 30 50 M50 30 Q64 30 70 50" stroke="#9BDCFF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/>' +
  '<path d="M57 26 Q72 20 76 30 Q68 26 58 32 Z" fill="#2B2D6E"/><circle cx="50" cy="28" r="9" fill="#2B2D6E"/>' +
  '<circle cx="46.5" cy="26" r="3" fill="#fff"/><circle cx="53.5" cy="26" r="3" fill="#fff"/><circle cx="47" cy="26.5" r="1.5" fill="#111"/><circle cx="54" cy="26.5" r="1.5" fill="#111"/>' +
  '<path d="M47 31 Q50 33 53 31" stroke="#FF8FB8" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>';

// ランタン：木のさおに つるした ランタン・あたたかい光（夜に強く）
NEW_ART.lantern = '<svg viewBox="0 0 100 100">' + GND +
  '<rect x="30" y="20" width="4.5" height="72" rx="2" fill="#6E4527"/><path d="M32 22 Q50 14 60 22" stroke="#6E4527" stroke-width="3.5" fill="none" stroke-linecap="round"/><line x1="60" y1="22" x2="60" y2="32" stroke="#444" stroke-width="1.4"/>' +
  glow(60, 51, 30, "#FFC85A", " nw-pulse") +
  '<path d="M52 33 L68 33 L66 37 L54 37 Z" fill="#3A3A3A"/><rect x="51" y="37" width="18" height="28" rx="4" fill="#FFE9A8" stroke="#3A3A3A" stroke-width="2.2"/>' +
  '<line x1="60" y1="37" x2="60" y2="65" stroke="#3A3A3A" stroke-width="1.6"/><path d="M60 46 Q56 52 60 57 Q64 52 60 46 Z" fill="#FF9A2E" class="nw-flame"/><path d="M53 65 L67 65 L65 69 L55 69 Z" fill="#3A3A3A"/>' +
  '<rect x="24" y="88" width="16" height="5" rx="2" fill="#4E3018"/></svg>';

// おしゃれな街灯：くるっとした飾り・ガラスが光る
NEW_ART.lamp = '<svg viewBox="0 0 100 100">' + GND +
  glow(50, 20, 30, "#FFE38A", " nw-pulse") +
  '<path d="M44 92 L56 92 L54 84 L46 84 Z" fill="#244038"/><rect x="47.6" y="30" width="4.8" height="56" fill="#2E5248"/>' +
  '<path d="M50 44 Q38 42 38 34 Q38 30 42 30 Q45 30 45 33" stroke="#2E5248" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M50 44 Q62 42 62 34 Q62 30 58 30 Q55 30 55 33" stroke="#2E5248" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
  '<path d="M41 12 L59 12 L56 7 Q50 3 44 7 Z" fill="#2E5248"/><circle cx="50" cy="4" r="2" fill="#2E5248"/>' +
  '<path d="M41 12 L59 12 L57 28 L43 28 Z" fill="#FFF2B8" stroke="#2E5248" stroke-width="2"/><line x1="50" y1="12" x2="50" y2="28" stroke="#2E5248" stroke-width="1.4"/>' +
  '<ellipse cx="50" cy="20" rx="4" ry="5" fill="#FFC93C"/><rect x="42" y="28" width="16" height="3" fill="#2E5248"/></svg>';

// さくらの木：こんもり3色・花びらが ひらひら
NEW_ART.sakuraki = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M46 93 L47 64 Q38 56 30 55 L32 52 Q41 54 48 60 L50 46 L54 46 L53 58 Q61 50 70 50 L70 53 Q61 55 55 63 L56 93 Z" fill="#7A4A30"/>' +
  '<circle cx="28" cy="44" r="16" fill="#F48FB8"/><circle cx="72" cy="42" r="16" fill="#F48FB8"/><circle cx="50" cy="28" r="21" fill="#F48FB8"/><circle cx="50" cy="50" r="14" fill="#F48FB8"/>' +
  '<circle cx="34" cy="36" r="13" fill="#FFB3CF"/><circle cx="64" cy="34" r="13" fill="#FFB3CF"/><circle cx="48" cy="22" r="15" fill="#FFB3CF"/>' +
  '<circle cx="42" cy="17" r="7" fill="#FFE0EC"/><circle cx="27" cy="34" r="5" fill="#FFE0EC"/><circle cx="62" cy="25" r="5" fill="#FFE0EC"/>' +
  '<g fill="#FFC2D8"><path class="nw-petal" d="M20 60 q3 -3 6 0 q-3 3 -6 0 Z"/><path class="nw-petal" style="animation-delay:1.2s" d="M70 58 q3 -3 6 0 q-3 3 -6 0 Z"/><path class="nw-petal" style="animation-delay:2.3s" d="M44 62 q3 -3 6 0 q-3 3 -6 0 Z"/></g></svg>';

// ボート：木の板・オール・小さい旗
NEW_ART.boat = '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="86" rx="44" ry="8" fill="#9BD3F5" opacity=".6"/>' +
  '<path d="M8 62 L92 62 Q86 86 50 87 Q14 86 8 62 Z" fill="#A8683A"/><path d="M8 62 L92 62 L90 68 L10 68 Z" fill="#C9874E"/>' +
  '<path d="M14 74 Q50 80 86 74 M20 81 Q50 85 80 81" stroke="#7E4C28" stroke-width="1.6" fill="none"/><path d="M8 62 L92 62" stroke="#6E4122" stroke-width="2.6" stroke-linecap="round"/>' +
  '<rect x="30" y="62" width="40" height="5" fill="#8A5530"/>' +
  '<path d="M18 50 L60 80" stroke="#C9A27A" stroke-width="2.6" stroke-linecap="round"/><path d="M58 78 Q66 84 64 90 Q57 86 56 80 Z" fill="#C9A27A"/>' +
  '<line x1="70" y1="62" x2="70" y2="30" stroke="#6E4122" stroke-width="2"/><path d="M70 31 L88 37 L70 43 Z" fill="#FF6FA5" class="nw-flag"/></svg>';

// 電球のガーランド：色とりどりの電球がチカチカ
(function(){ var C = ["#FF4D4D", "#FFD54A", "#4DB2FF", "#7CFF7C", "#FF8FE0", "#FFA94D"], b = '';
  for (var i = 0; i < 8; i++){ var x = 16 + i * 9.7, y = 38 + Math.sin((i + .5) / 8 * Math.PI) * 16;
    b += '<line x1="' + x.toFixed(1) + '" y1="' + (y - 1).toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (y + 3).toFixed(1) + '" stroke="#333" stroke-width="1.6"/><g class="nw-blink" style="animation-delay:' + (i % 2 * .6) + 's">' + glow(x.toFixed(1), (y + 7).toFixed(1), 9, C[i % 6]) + '<ellipse cx="' + x.toFixed(1) + '" cy="' + (y + 7).toFixed(1) + '" rx="3" ry="4" fill="' + C[i % 6] + '"/></g>'; }
  NEW_ART.garland = '<svg viewBox="0 0 100 100">' + GND +
    '<rect x="8" y="26" width="4" height="66" rx="1.5" fill="#6E4527"/><rect x="88" y="26" width="4" height="66" rx="1.5" fill="#6E4527"/><circle cx="10" cy="26" r="3" fill="#8A5A34"/><circle cx="90" cy="26" r="3" fill="#8A5A34"/>' +
    '<path d="M10 30 Q50 62 90 30" stroke="#333" stroke-width="1.6" fill="none"/>' + b + '</svg>'; })();

// カエルのおうち：まどの明かり（夜に光る）・えんとつのけむり
NEW_ART.house = '<svg viewBox="0 0 100 100">' + GND +
  '<rect x="64" y="22" width="9" height="20" fill="#B0703A"/><rect x="62" y="20" width="13" height="5" rx="1.5" fill="#8A5530"/>' +
  '<g fill="#fff" opacity=".8"><circle class="nw-smoke" cx="68" cy="14" r="4"/><circle class="nw-smoke" style="animation-delay:1.3s" cx="70" cy="14" r="3"/></g>' +
  '<path d="M12 92 L12 58 Q12 26 50 26 Q88 26 88 58 L88 92 Z" fill="#5CB85C"/><path d="M50 26 Q88 26 88 58 L88 92 L72 92 L72 58 Q72 34 50 26 Z" fill="#4AA34B"/>' +
  '<circle cx="34" cy="28" r="11" fill="#5CB85C"/><circle cx="66" cy="28" r="11" fill="#5CB85C"/><circle cx="34" cy="28" r="7" fill="#fff"/><circle cx="66" cy="28" r="7" fill="#fff"/><circle cx="35" cy="29" r="3.6" fill="#222"/><circle cx="67" cy="29" r="3.6" fill="#222"/><circle cx="36" cy="27.6" r="1.2" fill="#fff"/><circle cx="68" cy="27.6" r="1.2" fill="#fff"/>' +
  '<ellipse cx="26" cy="54" rx="4" ry="2.6" fill="#FF9CC4" opacity=".8"/><ellipse cx="74" cy="54" rx="4" ry="2.6" fill="#FF9CC4" opacity=".8"/>' +
  '<path d="M38 92 L38 70 Q38 58 50 58 Q62 58 62 70 L62 92 Z" fill="#6E4527"/><circle cx="57" cy="77" r="1.6" fill="#FFD54A"/>' +
  glow(24, 70, 18, "#FFC85A", " nw-pulse") + '<rect x="18" y="64" width="12" height="12" rx="3" fill="#FFE9A8" stroke="#6E4527" stroke-width="2"/><path d="M24 64 L24 76 M18 70 L30 70" stroke="#6E4527" stroke-width="1.4"/>' +
  '<path d="M12 92 Q30 88 50 92 Q70 88 88 92" stroke="#3E9A4A" stroke-width="3" fill="none"/></svg>';

var NEW_CSS = '' +
  '.nw-sway{transform-origin:50% 90%;animation:nwSway 4s ease-in-out infinite}@keyframes nwSway{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}' +
  '.nw-blink{animation:nwBlink 1.5s steps(1) infinite}@keyframes nwBlink{0%,100%{opacity:1}50%{opacity:.35}}' +
  '.nw-star{transform-origin:50% 13%;animation:nwStar 2.4s ease-in-out infinite}@keyframes nwStar{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}' +
  '.nw-drop{animation:nwDrop 1s ease-in infinite}@keyframes nwDrop{0%{transform:translateY(-8px);opacity:0}30%{opacity:1}100%{transform:translateY(8px);opacity:0}}' +
  '.nw-ripple{transform-origin:50% 74%;animation:nwRip 2s ease-out infinite}@keyframes nwRip{0%{transform:scale(.6);opacity:.8}100%{transform:scale(1);opacity:0}}' +
  '.nw-glow{opacity:.22}.night .nw-glow{opacity:1}' +
  '.nw-pulse{transform-box:fill-box;transform-origin:center;animation:nwPulse 2.6s ease-in-out infinite}@keyframes nwPulse{0%,100%{transform:scale(.92)}50%{transform:scale(1.06)}}' +
  '.nw-flame{transform-box:fill-box;transform-origin:50% 100%;animation:nwFlame .9s ease-in-out infinite alternate}@keyframes nwFlame{from{transform:scaleY(.85)}to{transform:scaleY(1.1)}}' +
  '.nw-petal{animation:nwPetal 3.6s linear infinite;opacity:0}@keyframes nwPetal{0%{transform:translate(0,-6px) rotate(0);opacity:0}15%{opacity:1}100%{transform:translate(6px,28px) rotate(160deg);opacity:0}}' +
  '.nw-flag{transform-box:fill-box;transform-origin:0 50%;animation:nwFlag 1.4s ease-in-out infinite alternate}@keyframes nwFlag{from{transform:scaleX(1)}to{transform:scaleX(.82)}}' +
  '.nw-smoke{animation:nwSmoke 2.6s ease-out infinite;opacity:0}@keyframes nwSmoke{0%{transform:translate(0,4px) scale(.6);opacity:0}25%{opacity:.8}100%{transform:translate(4px,-14px) scale(1.4);opacity:0}}' +
  '@media (prefers-reduced-motion:reduce){[class*="nw-"]{animation:none!important}}';

// ★たまたまさんぽ デコの絵 描きなおし（のこりの23こ）。new_art.js のあとに読む
// 水草：ゆらゆら3本＋あわ
NEW_ART.kusa = '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="92" rx="26" ry="5" fill="#2F7D9A" opacity=".25"/><g class="nw-sway">' +
  '<path d="M38 92 Q28 74 36 58 Q44 42 34 24" stroke="#2F8A42" stroke-width="7" fill="none" stroke-linecap="round"/>' +
  '<path d="M52 92 Q60 70 52 52 Q44 34 54 14" stroke="#4DB052" stroke-width="7" fill="none" stroke-linecap="round"/>' +
  '<path d="M64 92 Q72 78 66 64 Q60 52 70 40" stroke="#7FD06A" stroke-width="6" fill="none" stroke-linecap="round"/>' +
  '<path d="M36 58 Q26 56 22 48 M53 52 Q64 50 68 42 M46 72 Q38 70 34 64 M66 64 Q76 62 80 56" stroke="#4DB052" stroke-width="4" fill="none" stroke-linecap="round"/></g>' +
  '<g fill="#BFE8FF" stroke="#fff" stroke-width="1"><circle class="nw-bub" cx="44" cy="30" r="3"/><circle class="nw-bub" style="animation-delay:1.1s" cx="60" cy="38" r="2.2"/><circle class="nw-bub" style="animation-delay:2s" cx="30" cy="44" r="1.8"/></g></svg>';

// はすの葉：2まい・すじ・水のつぶ
NEW_ART.ha = '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="78" rx="46" ry="12" fill="#9BD3F5" opacity=".5"/>' +
  '<path d="M6 66 Q8 50 36 49 Q60 50 62 64 Q60 78 34 80 Q8 79 6 66 Z" fill="#2F8A42"/><path d="M34 64 L56 56 L60 62 Z" fill="#9BD3F5"/>' +
  '<path d="M34 64 L14 60 M34 64 L18 72 M34 64 L36 76 M34 64 L50 74 M34 64 L30 52" stroke="#5CB85C" stroke-width="1.6"/>' +
  '<path d="M40 78 Q42 62 68 61 Q94 62 95 77 Q94 92 68 93 Q42 92 40 78 Z" fill="#4DB052"/><path d="M68 77 L44 70 L42 76 Z" fill="#9BD3F5"/>' +
  '<path d="M68 77 L90 72 M68 77 L88 86 M68 77 L66 91 M68 77 L52 88 M68 77 L72 64" stroke="#7FD06A" stroke-width="1.6"/>' +
  '<ellipse cx="80" cy="70" rx="3.4" ry="2.4" fill="#E8F8FF"/><ellipse cx="79" cy="69.4" rx="1.2" ry=".8" fill="#fff"/></svg>';

// 岩：3つ・こけつき・ひかり
NEW_ART.iwa = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M14 92 Q10 70 26 60 Q42 52 54 66 Q62 80 56 92 Z" fill="#8D95A3"/><path d="M14 92 Q12 76 22 68 Q30 74 30 92 Z" fill="#737B89"/>' +
  '<path d="M48 92 Q50 64 70 58 Q90 56 92 78 Q93 88 88 92 Z" fill="#A3ABB8"/><path d="M76 92 Q86 80 90 70 Q94 84 88 92 Z" fill="#858D9A"/>' +
  '<path d="M38 92 Q38 80 48 78 Q58 78 58 92 Z" fill="#B8BFCA"/>' +
  '<path d="M22 62 Q34 54 46 60 Q40 64 30 64 Z" fill="#6CC46A"/><path d="M62 60 Q72 54 84 58 Q76 63 66 63 Z" fill="#6CC46A"/>' +
  '<path d="M26 68 Q32 62 40 63" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/><path d="M62 68 Q68 62 76 62" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/></svg>';

// 竹：3本・ふし・葉っぱ
NEW_ART.take = '<svg viewBox="0 0 100 100">' + GND + '<g class="nw-sway">' +
  [[34, 10, 6], [50, 4, 7], [66, 14, 6]].map(function(b){ var x = b[0], t = b[1], w = b[2], h = '<rect x="' + (x - w / 2) + '" y="' + t + '" width="' + w + '" height="' + (92 - t) + '" rx="2" fill="#5CB85C"/><rect x="' + (x - w / 2) + '" y="' + t + '" width="' + (w * .35) + '" height="' + (92 - t) + '" fill="#7FD06A"/>';
    for (var y = t + 16; y < 90; y += 18) h += '<rect x="' + (x - w / 2 - 1) + '" y="' + y + '" width="' + (w + 2) + '" height="2.4" rx="1" fill="#3E9A4A"/>'; return h; }).join("") +
  '<path d="M50 20 Q62 12 74 14 Q64 20 52 22 Z M34 30 Q22 24 12 26 Q22 32 34 33 Z M66 34 Q78 30 88 32 Q78 38 66 37 Z M50 40 Q38 36 28 40 Q38 44 50 43 Z" fill="#3E9A4A"/></g></svg>';

// ひまわり：2本
function sunflower(cx, cy, r){ var h = ''; for (var i = 0; i < 14; i++){ var a = i * 360 / 14; h += '<ellipse cx="' + cx + '" cy="' + (cy - r * .82) + '" rx="' + (r * .22).toFixed(1) + '" ry="' + (r * .5).toFixed(1) + '" fill="' + (i % 2 ? "#FFC21A" : "#FFD84A") + '" transform="rotate(' + a + ' ' + cx + ' ' + cy + ')"/>'; }
  return h + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .5).toFixed(1) + '" fill="#7A4A26"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .34).toFixed(1) + '" fill="#5A3418"/><circle cx="' + (cx - r * .15).toFixed(1) + '" cy="' + (cy - r * .15).toFixed(1) + '" r="' + (r * .1).toFixed(1) + '" fill="#9A6A3A"/>'; }
NEW_ART.hima = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M36 92 Q34 60 38 36 M64 92 Q66 70 64 52" stroke="#3E9A4A" stroke-width="4" fill="none" stroke-linecap="round"/>' +
  '<path d="M36 70 Q22 66 18 54 Q32 56 36 66 Z M37 56 Q50 50 54 40 Q42 42 37 52 Z M65 78 Q78 74 82 64 Q70 66 65 74 Z" fill="#5CB85C"/>' +
  '<g class="nw-sway">' + sunflower(38, 30, 20) + sunflower(65, 48, 14) + '</g></svg>';

// 飛び石：4つ・手前ほど大きい
NEW_ART.stones = '<svg viewBox="0 0 100 100">' +
  [[20, 84, 15, 6], [46, 72, 12, 5], [70, 60, 10, 4.2], [88, 50, 8, 3.4]].map(function(s){ return '<ellipse cx="' + s[0] + '" cy="' + (s[1] + 2) + '" rx="' + s[2] + '" ry="' + s[3] + '" fill="#000" opacity=".14"/><ellipse cx="' + s[0] + '" cy="' + s[1] + '" rx="' + s[2] + '" ry="' + s[3] + '" fill="#9AA2AE"/><ellipse cx="' + s[0] + '" cy="' + (s[1] - 1) + '" rx="' + (s[2] * .86) + '" ry="' + (s[3] * .7) + '" fill="#C2C8D2"/><ellipse cx="' + (s[0] - s[2] * .3) + '" cy="' + (s[1] - s[3] * .3) + '" rx="' + (s[2] * .28) + '" ry="' + (s[3] * .26) + '" fill="#fff" opacity=".6"/>'; }).join("") + '</svg>';

// 石灯籠：夜に火がともる
NEW_ART.tourou = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M34 92 L66 92 L62 84 L38 84 Z" fill="#8D95A3"/><rect x="44" y="60" width="12" height="24" fill="#A3ABB8"/><rect x="44" y="60" width="4" height="24" fill="#BCC3CE"/>' +
  '<path d="M32 60 L68 60 L64 54 L36 54 Z" fill="#8D95A3"/>' + glow(50, 42, 22, "#FFC85A", " nw-pulse") +
  '<rect x="38" y="32" width="24" height="22" fill="#9AA2AE"/><rect x="43" y="36" width="14" height="14" fill="#FFE9A8"/><path d="M50 38 Q46 44 50 48 Q54 44 50 38 Z" fill="#FF9A2E" class="nw-flame"/>' +
  '<path d="M24 32 Q50 18 76 32 Z" fill="#7A828F"/><path d="M24 32 L76 32 L74 35 L26 35 Z" fill="#646C79"/><circle cx="50" cy="19" r="4" fill="#8D95A3"/>' +
  '<path d="M30 30 Q40 24 50 23" stroke="#fff" stroke-width="2" fill="none" opacity=".45" stroke-linecap="round"/></svg>';

// 麻雀卓：緑のマット・牌の山・木のあし
NEW_ART.taku = '<svg viewBox="0 0 100 100">' + GND +
  '<rect x="20" y="64" width="6" height="26" fill="#6E4527"/><rect x="74" y="64" width="6" height="26" fill="#6E4527"/><rect x="47" y="64" width="6" height="22" fill="#5A3418"/>' +
  '<path d="M8 50 L92 50 L84 64 L16 64 Z" fill="#8A5530"/><path d="M14 46 L86 46 L92 50 L8 50 Z" fill="#A8683A"/>' +
  '<path d="M20 26 L80 26 L86 46 L14 46 Z" fill="#1F8A5B"/><path d="M26 29 L74 29 L78 43 L22 43 Z" fill="#26A06A"/>' +
  '<g fill="#FFF8E8" stroke="#E0D2B0" stroke-width=".5">' + [0, 1, 2, 3, 4, 5, 6].map(function(i){ return '<rect x="' + (31 + i * 5.6) + '" y="30" width="5" height="3.4" rx=".6"/><rect x="' + (28 + i * 6.4) + '" y="39" width="5.8" height="3.8" rx=".6"/>'; }).join("") + '</g>' +
  '<g fill="#F5A3C0"><rect x="31" y="33.4" width="39" height="1" opacity=".8"/></g>' +
  '<rect x="45" y="34.5" width="10" height="4" rx="1" fill="#183D2C"/><circle cx="48" cy="36.5" r=".9" fill="#FF4D4D"/><circle cx="52" cy="36.5" r=".9" fill="#FF4D4D"/></svg>';

// 点棒のさく：白い点棒に赤・黒の点
NEW_ART.tenbou = '<svg viewBox="0 0 100 100">' + GND +
  [14, 32, 50, 68, 86].map(function(x, i){ return '<rect x="' + (x - 3) + '" y="40" width="6" height="52" rx="3" fill="#FFFDF5" stroke="#D9CFB8" stroke-width="1"/><circle cx="' + x + '" cy="' + (i % 2 ? 52 : 60) + '" r="2" fill="' + (i % 2 ? "#E8382F" : "#222") + '"/><circle cx="' + x + '" cy="' + (i % 2 ? 76 : 70) + '" r="1.4" fill="' + (i % 2 ? "#222" : "#E8382F") + '"/>'; }).join("") +
  '<rect x="6" y="50" width="88" height="6" rx="3" fill="#FFFDF5" stroke="#D9CFB8" stroke-width="1"/><rect x="6" y="72" width="88" height="6" rx="3" fill="#FFFDF5" stroke="#D9CFB8" stroke-width="1"/>' +
  '<circle cx="50" cy="53" r="2.2" fill="#E8382F"/>' + [22, 38, 62, 78].map(function(x){ return '<circle cx="' + x + '" cy="75" r="1.3" fill="#222"/>'; }).join("") + '</svg>';

// サイコロ：大きい1こ＋小さい1こ
NEW_ART.dice = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M20 44 L50 32 L80 44 L50 56 Z" fill="#FFFFFF"/><path d="M20 44 L50 56 L50 90 L20 78 Z" fill="#E6E8EE"/><path d="M80 44 L50 56 L50 90 L80 78 Z" fill="#D0D4DD"/>' +
  '<ellipse cx="50" cy="44" rx="7" ry="3.6" fill="#E8382F"/>' +
  '<g fill="#2A2A33"><ellipse cx="29" cy="59" rx="2.6" ry="3.2"/><ellipse cx="41" cy="77" rx="2.6" ry="3.2"/><ellipse cx="59" cy="63" rx="2.6" ry="3.2"/><ellipse cx="71" cy="57" rx="2.6" ry="3.2"/><ellipse cx="59" cy="79" rx="2.6" ry="3.2"/><ellipse cx="71" cy="73" rx="2.6" ry="3.2"/></g>' +
  '<path d="M26 44 L50 34" stroke="#fff" stroke-width="2" opacity=".9"/></svg>';

// 牌の山：2だん
NEW_ART.yama = '<svg viewBox="0 0 100 100">' + GND +
  [0, 1].map(function(row){ var y = 54 - row * 10, h = ''; for (var i = 0; i < 7; i++){ var x = 13 + i * 11; h += '<rect x="' + x + '" y="' + (y + 14) + '" width="10" height="16" rx="1.6" fill="#1F8A5B"/><rect x="' + x + '" y="' + y + '" width="10" height="16" rx="1.6" fill="#FFF8E8" stroke="#E0D2B0" stroke-width=".8"/><rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="3" height="14" rx="1" fill="#fff" opacity=".8"/>'; } return h; }).join("") + '</svg>';

// リーチ棒のベンチ
NEW_ART.riichi = '<svg viewBox="0 0 100 100">' + GND +
  '<rect x="18" y="64" width="5" height="26" fill="#6E4527"/><rect x="77" y="64" width="5" height="26" fill="#6E4527"/><rect x="24" y="68" width="5" height="22" fill="#5A3418"/><rect x="71" y="68" width="5" height="22" fill="#5A3418"/>' +
  '<rect x="8" y="54" width="84" height="12" rx="6" fill="#FFFDF5" stroke="#D9CFB8" stroke-width="1.4"/><rect x="10" y="56" width="80" height="3" rx="1.5" fill="#fff"/>' +
  '<circle cx="50" cy="60" r="4.4" fill="#E8382F"/><circle cx="49" cy="58.6" r="1.3" fill="#fff" opacity=".7"/>' +
  '<rect x="8" y="34" width="84" height="10" rx="5" fill="#FFFDF5" stroke="#D9CFB8" stroke-width="1.4"/><circle cx="50" cy="39" r="3.4" fill="#E8382F"/>' +
  '<rect x="18" y="44" width="4" height="12" fill="#8A5530"/><rect x="78" y="44" width="4" height="12" fill="#8A5530"/></svg>';

// 麻雀牌の飛び石：大きい牌を3まい
NEW_ART.pai = '<svg viewBox="0 0 100 100">' +
  [[22, 74, 1], [52, 62, .86], [79, 52, .72]].map(function(t, i){ var w = 26 * t[2], h = 18 * t[2], x = t[0] - w / 2, y = t[1] - h / 2;
    return '<rect x="' + x + '" y="' + (y + 5 * t[2]) + '" width="' + w + '" height="' + h + '" rx="' + (3 * t[2]) + '" fill="#1F8A5B"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (3 * t[2]) + '" fill="#FFF8E8" stroke="#E0D2B0" stroke-width="1"/>' +
      '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="' + (6 * t[2]) + '" ry="' + (5 * t[2]) + '" fill="none" stroke="' + ["#E8382F", "#1F8A5B", "#2F6FD6"][i] + '" stroke-width="' + (2.4 * t[2]) + '"/><circle cx="' + t[0] + '" cy="' + t[1] + '" r="' + (1.8 * t[2]) + '" fill="' + ["#E8382F", "#1F8A5B", "#2F6FD6"][i] + '"/>'; }).join("") + '</svg>';

// すべり台：はしご・ピンクのすべり・てっぺんの旗
NEW_ART.slide = '<svg viewBox="0 0 100 100">' + GND +
  '<rect x="16" y="26" width="4" height="66" fill="#3E8EDB"/><rect x="34" y="26" width="4" height="66" fill="#3E8EDB"/>' + [36, 48, 60, 72, 84].map(function(y){ return '<rect x="18" y="' + y + '" width="18" height="3" fill="#7CC3FF"/>'; }).join("") +
  '<rect x="14" y="22" width="30" height="6" rx="2" fill="#FFD54A"/><path d="M16 22 L16 12 L42 12 L42 22" stroke="#FFB000" stroke-width="3" fill="none"/>' +
  '<path d="M40 24 Q62 30 70 60 Q76 82 92 88 L92 94 Q72 90 64 64 Q56 36 40 32 Z" fill="#FF7FB0"/><path d="M42 27 Q62 32 68 60" stroke="#FFC2D8" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
  '<line x1="29" y1="12" x2="29" y2="2" stroke="#6E4527" stroke-width="1.6"/><path d="M29 2 L40 5 L29 8 Z" fill="#5CB85C" class="nw-flag"/></svg>';

// ベンチ：木の板・黒いあし
NEW_ART.bench = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M16 90 L20 62 M84 90 L80 62 M24 90 L26 70 M76 90 L74 70" stroke="#2F3640" stroke-width="3.4" stroke-linecap="round"/>' +
  '<rect x="8" y="58" width="84" height="8" rx="2" fill="#B9773F"/><rect x="8" y="58" width="84" height="2.6" rx="1" fill="#D4935A"/>' +
  '<rect x="10" y="32" width="80" height="7" rx="2" fill="#B9773F"/><rect x="10" y="42" width="80" height="7" rx="2" fill="#A8683A"/><rect x="10" y="32" width="80" height="2.2" rx="1" fill="#D4935A"/>' +
  '<path d="M18 58 L20 30 M82 58 L80 30" stroke="#2F3640" stroke-width="3.4" stroke-linecap="round"/><circle cx="20" cy="30" r="2.6" fill="#2F3640"/><circle cx="80" cy="30" r="2.6" fill="#2F3640"/></svg>';

// ブランコ：ゆらゆら
NEW_ART.swing = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M10 92 L24 14 M42 92 L28 14 M58 92 L72 14 M90 92 L76 14" stroke="#E8382F" stroke-width="4.4" stroke-linecap="round"/><rect x="20" y="10" width="60" height="7" rx="3.5" fill="#C9261F"/>' +
  '<g class="nw-swing"><line x1="42" y1="16" x2="42" y2="70" stroke="#777" stroke-width="1.6"/><line x1="58" y1="16" x2="58" y2="70" stroke="#777" stroke-width="1.6"/><rect x="38" y="69" width="24" height="5" rx="2" fill="#FFD54A"/><rect x="38" y="69" width="24" height="1.6" rx=".8" fill="#FFE98A"/></g></svg>';

// 花だん：レンガ・チューリップ
NEW_ART.kadan = '<svg viewBox="0 0 100 100">' + GND +
  '<g class="nw-sway">' + [[18, "#FF5A7A"], [30, "#FFD54A"], [42, "#B57CFF"], [54, "#FF8A3C"], [66, "#FF7FB0"], [78, "#FFFFFF"]].map(function(t, i){ var x = t[0], y = 40 + (i % 2) * 6;
    return '<path d="M' + x + ' 72 L' + x + ' ' + (y + 8) + '" stroke="#3E9A4A" stroke-width="2.4"/><path d="M' + x + ' ' + (y + 22) + ' Q' + (x - 7) + ' ' + (y + 16) + ' ' + (x - 6) + ' ' + (y + 10) + ' Q' + (x - 1) + ' ' + (y + 14) + ' ' + x + ' ' + (y + 20) + ' Z" fill="#5CB85C"/>' +
      '<path d="M' + (x - 5) + ' ' + y + ' Q' + (x - 5) + ' ' + (y + 10) + ' ' + x + ' ' + (y + 10) + ' Q' + (x + 5) + ' ' + (y + 10) + ' ' + (x + 5) + ' ' + y + ' L' + (x + 2.5) + ' ' + (y + 3) + ' L' + x + ' ' + (y - 1) + ' L' + (x - 2.5) + ' ' + (y + 3) + ' Z" fill="' + t[1] + '" stroke="rgba(0,0,0,.08)"/>'; }).join("") + '</g>' +
  '<rect x="8" y="70" width="84" height="22" rx="3" fill="#C8553D"/><rect x="8" y="70" width="84" height="5" rx="2" fill="#8A5530"/>' +
  [0, 1].map(function(r){ var h = ''; for (var i = 0; i < 6; i++) h += '<rect x="' + (9 + i * 14 + (r ? 7 : 0)) + '" y="' + (77 + r * 7.4) + '" width="12.4" height="6" rx="1" fill="#E06A4E"/>'; return h; }).join("") + '</svg>';

// 小さな橋：赤い太鼓橋
NEW_ART.bridge = '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="88" rx="46" ry="7" fill="#9BD3F5" opacity=".55"/>' +
  '<path d="M4 84 Q50 44 96 84 L96 90 Q50 52 4 90 Z" fill="#C9261F"/><path d="M4 84 Q50 44 96 84" stroke="#E8574C" stroke-width="2.4" fill="none"/>' +
  '<path d="M10 76 Q50 36 90 76" stroke="#E8382F" stroke-width="3.4" fill="none"/>' + [14, 30, 50, 70, 86].map(function(x){ var y = 84 - 40 * (1 - Math.pow((x - 50) / 46, 2)), t = y - 12; return '<line x1="' + x + '" y1="' + (y + 1).toFixed(1) + '" x2="' + x + '" y2="' + t.toFixed(1) + '" stroke="#E8382F" stroke-width="3"/><circle cx="' + x + '" cy="' + t.toFixed(1) + '" r="2.6" fill="#FFC93C"/>'; }).join("") + '</svg>';

// 門松
NEW_ART.kadomatsu = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M28 48 Q14 40 10 30 Q24 30 30 40 Z M72 48 Q86 40 90 30 Q76 30 70 40 Z M30 44 Q22 30 26 20 Q34 28 34 40 Z M70 44 Q78 30 74 20 Q66 28 66 40 Z" fill="#2F8A42"/>' +
  [[40, 18], [50, 8], [60, 24]].map(function(b){ return '<path d="M' + (b[0] - 5) + ' 66 L' + (b[0] - 5) + ' ' + (b[1] + 6) + ' L' + (b[0] + 5) + ' ' + b[1] + ' L' + (b[0] + 5) + ' 66 Z" fill="#5CB85C"/><path d="M' + (b[0] - 5) + ' ' + (b[1] + 6) + ' L' + (b[0] + 5) + ' ' + b[1] + ' L' + (b[0] + 2) + ' ' + (b[1] + 7) + ' Z" fill="#E8F5C8"/><rect x="' + (b[0] - 5) + '" y="' + (b[1] + 26) + '" width="10" height="2" fill="#3E9A4A"/>'; }).join("") +
  '<circle cx="24" cy="54" r="3.4" fill="#FF7FB0"/><circle cx="76" cy="56" r="3.4" fill="#FF7FB0"/><circle cx="24" cy="54" r="1.2" fill="#FFE27A"/><circle cx="76" cy="56" r="1.2" fill="#FFE27A"/>' +
  '<path d="M22 62 L78 62 L74 92 L26 92 Z" fill="#E3C27A"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function(i){ return '<line x1="' + (27 + i * 6.6) + '" y1="62" x2="' + (29 + i * 6) + '" y2="92" stroke="#C9A55A" stroke-width="1.2"/>'; }).join("") +
  '<rect x="22" y="70" width="56" height="4" fill="#B8862E"/><rect x="23" y="82" width="54" height="4" fill="#B8862E"/></svg>';

// ハートのアーチ：お花でできたハート・リボン・きらきら
NEW_ART.heart = '<svg viewBox="0 0 100 100">' + GND +
  '<rect x="18" y="56" width="4" height="36" fill="#E8A0B8"/><rect x="78" y="56" width="4" height="36" fill="#E8A0B8"/>' +
  (function(){ var h = '', pts = []; for (var i = 0; i <= 26; i++){ var t = i / 26 * Math.PI * 2, x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); pts.push([50 + x * 2.1, 46 + y * 2.1]); }
    pts.forEach(function(p, i){ h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (i % 3 ? 4.6 : 5.6) + '" fill="' + ["#FF7FB0", "#FFB3CF", "#FF5A8F"][i % 3] + '"/>'; if (i % 3 === 0) h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="1.6" fill="#FFE27A"/>'; });
    for (var j = 0; j < 26; j += 4){ var q = pts[j]; h += '<ellipse cx="' + (q[0] + 4).toFixed(1) + '" cy="' + (q[1] + 3).toFixed(1) + '" rx="3" ry="1.6" fill="#5CB85C" transform="rotate(30 ' + (q[0] + 4).toFixed(1) + ' ' + (q[1] + 3).toFixed(1) + ')"/>'; } return h; })() +
  '<path d="M44 82 L50 78 L56 82 L54 90 L50 86 L46 90 Z" fill="#FF5A8F"/><circle cx="50" cy="80" r="2.4" fill="#E0407A"/>' +
  '<g fill="#FFE27A"><path class="nw-twinkle" d="M80 18 l1.4 3.6 3.6 1.4 -3.6 1.4 -1.4 3.6 -1.4 -3.6 -3.6 -1.4 3.6 -1.4 Z"/><path class="nw-twinkle" style="animation-delay:.9s" d="M16 26 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2 Z"/></g></svg>';

// こいのぼり：ぱたぱた
function koi(y, c1, c2, w){ return '<g class="nw-flag" style="animation-delay:' + (y / 40).toFixed(2) + 's"><path d="M22 ' + y + ' Q' + (22 + w * .5) + ' ' + (y - 5) + ' ' + (22 + w) + ' ' + (y - 2) + ' L' + (22 + w - 6) + ' ' + (y + 5) + ' L' + (22 + w) + ' ' + (y + 12) + ' Q' + (22 + w * .5) + ' ' + (y + 15) + ' 22 ' + (y + 10) + ' Z" fill="' + c1 + '"/>' +
  '<path d="M' + (30) + ' ' + (y + 2) + ' q4 3 0 6 M' + (40) + ' ' + (y + 1) + ' q4 4 0 8 M' + (50) + ' ' + (y + 1) + ' q4 4 0 8" stroke="' + c2 + '" stroke-width="1.6" fill="none"/><circle cx="27" cy="' + (y + 4) + '" r="3" fill="#fff"/><circle cx="27" cy="' + (y + 4) + '" r="1.5" fill="#222"/></g>'; }
NEW_ART.koi = '<svg viewBox="0 0 100 100">' + GND +
  '<rect x="18" y="6" width="4" height="86" fill="#B9773F"/><circle cx="20" cy="6" r="3.6" fill="#FFC93C"/>' +
  '<g class="nw-flag"><path d="M22 12 L78 12 L74 16 L80 20 L22 20 Z" fill="#4DB2FF"/><path d="M22 14 L72 14 M22 18 L72 18" stroke="#FFD54A" stroke-width="1.2"/></g>' +
  koi(26, "#2A2A33", "#888", 56) + koi(46, "#E8382F", "#FFB0A8", 48) + koi(64, "#2F6FD6", "#A8CCFF", 40) + '</svg>';

// 七夕のささ：たんざくが ゆらゆら
NEW_ART.tanabata = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M48 92 Q50 50 46 8" stroke="#3E9A4A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M47 40 Q30 30 16 34 M47 56 Q66 46 84 50 M47 24 Q62 16 76 20 M48 72 Q32 66 20 70" stroke="#3E9A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
  [[24, 32], [36, 36], [70, 18], [60, 22], [74, 48], [62, 52], [26, 68], [34, 70], [40, 12], [52, 30]].map(function(l){ return '<ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="5" ry="1.8" fill="#5CB85C" transform="rotate(-25 ' + l[0] + ' ' + l[1] + ')"/>'; }).join("") +
  '<g class="nw-sway">' + [[28, 36, "#FF5A7A"], [66, 24, "#4DB2FF"], [78, 54, "#FFD54A"], [24, 72, "#B57CFF"], [58, 54, "#7CD67C"]].map(function(t){ return '<rect x="' + (t[0] - 2.6) + '" y="' + t[1] + '" width="5.2" height="16" fill="' + t[2] + '"/><line x1="' + t[0] + '" y1="' + (t[1] - 3) + '" x2="' + t[0] + '" y2="' + t[1] + '" stroke="#777" stroke-width=".8"/>'; }).join("") + '</g>' +
  '<g fill="#FFD23F"><path class="nw-twinkle" d="M40 46 l1.4 3.6 3.6 1.4 -3.6 1.4 -1.4 3.6 -1.4 -3.6 -3.6 -1.4 3.6 -1.4 Z"/><path class="nw-twinkle" style="animation-delay:.8s" d="M72 34 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2 Z"/></g></svg>';

// かぼちゃ：夜に中が光る・小さいかぼちゃ
NEW_ART.kabocha = '<svg viewBox="0 0 100 100">' + GND +
  glow(44, 62, 30, "#FFB347", " nw-pulse") +
  '<path d="M44 38 Q46 30 52 28" stroke="#3E7A2A" stroke-width="4" fill="none" stroke-linecap="round"/>' +
  '<ellipse cx="30" cy="64" rx="16" ry="24" fill="#F07B1E"/><ellipse cx="58" cy="64" rx="16" ry="24" fill="#F07B1E"/><ellipse cx="44" cy="64" rx="18" ry="26" fill="#FF8C2A"/>' +
  '<path d="M30 42 Q24 64 30 86 M58 42 Q64 64 58 86" stroke="#D9661A" stroke-width="1.6" fill="none"/>' +
  '<path d="M30 56 L37 50 L40 58 Z M58 56 L51 50 L48 58 Z" fill="#5A2A0A"/><path d="M28 70 Q44 82 60 70 L56 74 L52 70 L48 76 L44 71 L40 76 L36 70 L32 74 Z" fill="#5A2A0A"/>' +
  '<g class="nw-glow"><path d="M30 56 L37 50 L40 58 Z M58 56 L51 50 L48 58 Z" fill="#FFE27A"/><path d="M28 70 Q44 82 60 70 L56 74 L52 70 L48 76 L44 71 L40 76 L36 70 L32 74 Z" fill="#FFE27A"/></g>' +
  '<ellipse cx="80" cy="84" rx="11" ry="9" fill="#FF9A3C"/><path d="M80 75 Q81 71 84 70" stroke="#3E7A2A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M76 77 Q74 84 76 92 M84 77 Q86 84 84 92" stroke="#E07A20" stroke-width="1.2" fill="none"/></svg>';

NEW_CSS += '.nw-bub{animation:nwBub 3s ease-in infinite;opacity:0}@keyframes nwBub{0%{transform:translateY(8px);opacity:0}20%{opacity:.9}100%{transform:translateY(-16px);opacity:0}}' +
  '.nw-swing{transform-origin:50% 16%;animation:nwSwing 2.6s ease-in-out infinite}@keyframes nwSwing{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}' +
  '.nw-twinkle{transform-box:fill-box;transform-origin:center;animation:nwTw 1.8s ease-in-out infinite}@keyframes nwTw{0%,100%{transform:scale(.5);opacity:.3}50%{transform:scale(1.1);opacity:1}}';

// ★はじめの大きさ（大きさ1のとき）。大きいものは大きめ・小さいものは小さめ
var NEW_BM = { kusa: .9, ha: .95, hasu: .95, iwa: .9, hana: .9, kino: .8, ki: 1.5, take: 1.3, hima: 1.15, stones: 1.1,
  lamp: 1.3, lantern: 1.1, garland: 1.4, tourou: 1.15, taku: 1.25, tenbou: 1.3, dice: .75, yama: 1.05, riichi: 1.2, pai: 1.15,
  house: 1.35, slide: 1.35, fountain: 1.35, bench: 1.15, swing: 1.35, kadan: 1.2, bridge: 1.4, boat: 1.1,
  tree: 1.6, kadomatsu: 1.3, heart: 1.45, sakuraki: 1.6, koi: 1.5, tanabata: 1.45, kabocha: .95 };

var SP_GARDEN_CSS = ".dk{position:absolute;transform:translate(-50%,-80%);line-height:1;text-align:center;touch-action:none;user-select:none}\n.dk.mine{cursor:grab}\n.dk.drag{z-index:600!important;filter:drop-shadow(0 4px 4px rgba(0,0,0,.35));cursor:grabbing}\n.dk.swing{transform-origin:50% 0;animation:swing 3s ease-in-out infinite}\n@keyframes swing{0%,100%{rotate:-6deg}50%{rotate:6deg}}\n.dk svg{width:100%;height:auto;display:block}\n.dk.new{animation:dpop .5s cubic-bezier(.3,1.6,.5,1)}\n@keyframes dpop{0%{scale:.2}100%{scale:1}}\n.dk{font-size:var(--dfs,24px)}\n.dk svg{width:1.8em}\n.garden{position:relative;border-radius:22px;padding:14% 3% 12%;margin:4px 0 6px;background:radial-gradient(circle at 30% 40%,#BDE6A0 0 2px,transparent 3px) 0 0/22px 22px,radial-gradient(circle at 70% 70%,#A8D98A 0 2px,transparent 3px) 0 0/27px 27px,linear-gradient(#D3F0BD,#AEDD90);box-shadow:inset 0 0 0 3px #9ED08A}\n.garden .pondwrap{margin:0}\n.dland{position:absolute;inset:0;z-index:400;pointer-events:none}\n.dland .dk.mine{pointer-events:auto}\n.dland .dk{pointer-events:auto}\n.garden.wx-cloud{filter:saturate(.85)}\n.garden::before{content:\"\";position:absolute;inset:0;border-radius:22px;pointer-events:none;z-index:450;transition:background 1s}\n.garden.wx-cloud::before{background:rgba(90,100,120,.14)}\n.garden.wx-rain::before{background:rgba(40,60,100,.2)}\n.garden.wx-snow::before{background:rgba(235,245,255,.32)}\n.nightf{position:absolute;inset:0;border-radius:22px;pointer-events:none;z-index:455;background:rgba(18,26,70,0);transition:background .6s}\n@keyframes snowfall{0%{transform:translate(0,0)}50%{transform:translate(10px,55vw)}100%{transform:translate(-6px,115vw);opacity:.2}}\n@keyframes wob{0%,100%{rotate:-4deg}50%{rotate:4deg}}\n@keyframes push{0%,100%{translate:-50% -50%}50%{translate:-50% -62%}}\n.stars{position:absolute;inset:0;z-index:3;pointer-events:none;opacity:var(--lamp,0);transition:opacity 1s}\n.garden.wx-rain .stars,.garden.wx-cloud .stars,.garden.wx-snow .stars{display:none}\n.stars i{position:absolute;font-style:normal;color:#FFF6C8;font-size:11px;text-shadow:0 0 4px #FFE58A;animation:twk 2.6s ease-in-out infinite}\n@keyframes twk{0%,100%{opacity:.25;scale:.7}50%{opacity:1;scale:1.1}}\n.stars .moon{position:absolute;left:66%;top:38%;width:9%;aspect-ratio:1.6;border-radius:50%;background:radial-gradient(ellipse,rgba(255,250,215,.95) 0 35%,rgba(255,240,180,.4) 60%,transparent 72%);animation:moonw 4s ease-in-out infinite}\n@keyframes moonw{0%,100%{transform:scaleX(1)}50%{transform:scaleX(1.25) scaleY(.85)}}\n.garden .thx{position:absolute;inset:0;border-radius:22px;overflow:hidden;pointer-events:none;z-index:0}\n.garden .pondwrap{position:relative;z-index:1}\n.prim{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;overflow:visible}\n@keyframes twk2{0%,100%{opacity:1}50%{opacity:calc(1 - var(--lamp,0) * .45)}}\n.garden.th-rasha{background:radial-gradient(circle at 30% 40%,rgba(255,255,255,.05) 0 1px,transparent 2px) 0 0/9px 9px,linear-gradient(#1F8A50,#17703F);box-shadow:inset 0 0 0 7px #8A5A2B,inset 0 0 0 10px #5E3A18,inset 0 0 18px 10px rgba(0,0,0,.25)}\n.garden.th-sakura{background:radial-gradient(circle at 30% 40%,#FFD1E0 0 2px,transparent 3px) 0 0/24px 24px,linear-gradient(#FFF0F5,#FBD9E5);box-shadow:inset 0 0 0 3px #F7B3C7}\n.garden.th-beach{background:#E4E4E0;box-shadow:inset 0 0 0 3px #C8C8C3}\n.garden.th-beach .pbg{filter:hue-rotate(-18deg) saturate(1.15) brightness(1.05)}\n.garden.th-wa{background:repeating-linear-gradient(0deg,#ECEAE2 0 7px,#DCD8CB 7px 9px);box-shadow:inset 0 0 0 4px #9C9789}\n.garden.th-yuki{background:#FFFFFF;box-shadow:inset 0 0 0 2px #D5E5F4}\n.garden.th-neon{background:#231B3A;box-shadow:inset 0 0 0 3px #FF5FA0,0 0 12px rgba(255,95,160,.5)}\n.thx .thsv{position:absolute;left:0;top:0;width:100%;height:100%;display:block}\n.thx .nglow{animation:twk2 1.6s ease-in-out infinite}\n.thx .petals i{position:absolute;top:-6%;font-style:normal;font-size:11px;opacity:.85;animation:snowfall linear infinite}\n.seti{position:relative;display:block}\n.seti>span{position:absolute;transform:translateX(-50%);line-height:1}\n.seti>span svg{width:1.8em;display:block}\n.dk.set{transform:translate(-50%,-92%)}\n@keyframes swg{0%,100%{rotate:-10deg}50%{rotate:10deg}}\n@keyframes spr{50%{opacity:.4}}\n.dk.set{font-size:calc(var(--dfs) * 1.12)!important}\n.dk img.gst{width:1.6em;height:auto;display:block;pointer-events:none;-webkit-user-drag:none;filter:drop-shadow(0 2px 1.5px rgba(0,0,0,.25))}\n.dk .gwrap{position:relative;display:block;width:1.6em}\n.dk .gwrap img.gst{width:100%}\n.gwrap .gacc{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}\n.gwrap svg.gacc{width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;position:absolute!important;left:0!important;top:0!important}";
var SP_IKE_CSS = ".sp-ike{margin:0 -4px 0}.sp-ike .pondscroll{position:relative}.dk.spd{position:absolute;transform:translate(-50%,-80%);line-height:1;pointer-events:none!important}.dk.spd svg{width:1.8em;height:auto;display:block}.sp-ike .wtint,.sp-ike .wcv{display:none!important}.sp-ike.sp-zoom .dland{display:none}.sp-ike .dland{z-index:2}.sp-ike .pondscroll{z-index:3}.sp-bar{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 4px 8px}.sp-lk{font-weight:800;color:#E0407A;font-size:15px;white-space:nowrap}.sp-go{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:14px;background:#1A8BA3;color:#fff;text-decoration:none;font-weight:800;font-size:15px;box-shadow:0 3px 0 #0E6A7D;white-space:nowrap}.sp-go small{font-size:11px;font-weight:700;opacity:.9}.sp-dot{position:relative}.sp-dot::after{content:\"\";position:absolute;top:5px;right:7px;width:11px;height:11px;border-radius:50%;background:#FF3B5C;box-shadow:0 0 0 2px #fff;pointer-events:none}";

// ===== ★【1205e】描きなおした絵を つかう（セットの部品は いままでの絵のまま） =====
var OLD_ART = {};
(function(){ for (var k in NEW_ART) if (DEC[k]){ OLD_ART[k] = DEC[k].svg || DEC[k].e; DEC[k].svg = NEW_ART[k]; delete DEC[k].e; }
  for (var b in NEW_BM) if (DEC[b]) DEC[b].bm = NEW_BM[b]; })();
partArt = function(q0){ return OLD_ART[q0] || (DEC[q0] ? (DEC[q0].svg || DEC[q0].e) : ART[q0] || q0); };
// 大きさ：0.5〜2.5倍の8だんかい
var SP_SIZES = [.5, .75, 1, 1.25, 1.5, 1.75, 2, 2.5];
function spBase(d){   // 大きさ1のときの文字の大きさ（--dfs の何倍）と絵
  if (d.pi !== undefined){ var q = SETS[d.d].parts[d.pi], pa = DEC[q[0]]; return { m: q[3] * 1.12 * (pa && pa.tall ? .72 : 1), art: partArt(q[0]) }; }
  var it = DEC[d.d] || THOBJ[d.d] || GUEST[d.d]; return { m: it.gm || it.bm || (it.big ? 1.6 : it.wide ? 1.25 : it.tall ? .72 : it.sm ? .8 : 1), art: d.gst ? guestArt(d) : it.svg || it.e };
}
// ★1211g ↔ 反転（f:1）。字が入っているデコ（ドラパンの看板）は 反転しない
// ★1211h ママとごっちゃんは 本体は反転しない（ぼうし・小物だけ 反転できる：hatO.f・accO.f）
var SP_NOFLIP = { kanban: 1, g_mama: 1, g_gocchan: 1 };
// ===== ★【新1212a】新しいデコ29こ・セット4つ（🏮おまつり・🎡ゆうえんち の棚を足した）。どれも viewBox 0 0 100 100・下のかげは y=94 くらい =====
//   ねだんは 係の ねだん表と そろえてね（係【新1212a】）
// ---- 小さな部品 ----
function ndFrog(x, y, s, o){   // 前を向いたカエル。(x, y) は おしりの下。o.body:0 で顔だけ・o.top：頭にのせるもの・o.mouth：口
  o = o || {};
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    (o.body === 0 ? '' : '<ellipse cx="0" cy="-7" rx="11" ry="8" fill="#47A84C"/><ellipse cx="0" cy="-5.5" rx="7" ry="5" fill="#CDEFA6"/><ellipse cx="-9" cy="-1.5" rx="4.5" ry="2.4" fill="#47A84C"/><ellipse cx="9" cy="-1.5" rx="4.5" ry="2.4" fill="#47A84C"/>') +
    '<ellipse cx="0" cy="-17" rx="12" ry="8.5" fill="#5CC15A"/><circle cx="-6.5" cy="-24" r="5" fill="#5CC15A"/><circle cx="6.5" cy="-24" r="5" fill="#5CC15A"/>' +
    '<circle cx="-6.5" cy="-24" r="3.4" fill="#fff"/><circle cx="6.5" cy="-24" r="3.4" fill="#fff"/><circle cx="-6" cy="-23.6" r="1.9" fill="#1B2B4A"/><circle cx="7" cy="-23.6" r="1.9" fill="#1B2B4A"/>' +
    '<circle cx="-5.4" cy="-24.3" r=".6" fill="#fff"/><circle cx="7.6" cy="-24.3" r=".6" fill="#fff"/><ellipse cx="-8.4" cy="-15" rx="2.2" ry="1.4" fill="#F7A8C8"/><ellipse cx="8.4" cy="-15" rx="2.2" ry="1.4" fill="#F7A8C8"/>' +
    (o.mouth || '<path d="M-3.5 -15.6 Q0 -12.4 3.5 -15.6" stroke="#1B2B4A" stroke-width="1.1" fill="none" stroke-linecap="round"/>') + (o.top || '') + '</g>';
}
function ndOta(x, y, s, r, c, cls){   // おたま（頭が左・しっぽが右）
  c = c || "#1B2B4A";
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + s + ')"><g' + (cls ? ' class="' + cls + '"' : '') + '><path d="M5 -2.2 C10 -5.6 14 1 22 -3.8 C15.6 3.2 10.4 -1 5.4 2.4 Z" fill="' + c + '" opacity=".9"/><circle cx="0" cy="0" r="7" fill="' + c + '" stroke="#fff" stroke-width="1.2"/>' +
    '<circle cx="-3" cy="-1" r="2.2" fill="#fff"/><circle cx="-3.4" cy="-.6" r="1.2" fill="#1B2B4A"/><circle cx="2.2" cy="-1" r="2.2" fill="#fff"/><circle cx="1.8" cy="-.6" r="1.2" fill="#1B2B4A"/><circle cx="-4.2" cy="3" r="1.2" fill="#F7A8C8"/><circle cx="3.4" cy="3" r="1.2" fill="#F7A8C8"/></g></g>';
}
function ndOtaUp(x, y, s, c){   // 顔は前むき・しっぽは うしろの上へ にょろっ（メリーゴーランドで のる おたま）
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M2.4 -5 C7 -9 2 -14 7 -21 C9.6 -14 6.6 -10 5.6 -4 Z" fill="' + c + '" opacity=".9"/><circle cx="0" cy="0" r="7" fill="' + c + '" stroke="#fff" stroke-width="1.2"/>' +
    '<circle cx="-2.6" cy="-1" r="2.2" fill="#fff"/><circle cx="-2.6" cy="-.6" r="1.2" fill="#1B2B4A"/><circle cx="2.6" cy="-1" r="2.2" fill="#fff"/><circle cx="2.6" cy="-.6" r="1.2" fill="#1B2B4A"/><circle cx="-4" cy="3" r="1.2" fill="#F7A8C8"/><circle cx="4" cy="3" r="1.2" fill="#F7A8C8"/><path d="M-1.6 3 Q0 4.4 1.6 3" stroke="#fff" stroke-width=".7" fill="none"/></g>';
}
function ndTx(x, y, t, fs, c, w){ return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-weight="900" fill="' + c + '" font-family="sans-serif"' + (w ? ' textLength="' + w + '" lengthAdjust="spacingAndGlyphs"' : '') + '>' + t + '</text>'; }
function ndChochin(x, y, s, c){   // ちょうちん（夜に光る）
  c = c || "#E8382F";
  return glow(x, y, 12 * s, "#FFB347", " nw-pulse") + '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><line x1="0" y1="-10" x2="0" y2="-7" stroke="#3A3A3A" stroke-width="1"/><rect x="-3.4" y="-7.6" width="6.8" height="2" rx=".6" fill="#3A3A3A"/><ellipse cx="0" cy="0" rx="5.6" ry="6.6" fill="' + c + '"/>' +
    '<path d="M-5.4 -2.4 Q0 -1.4 5.4 -2.4 M-5.6 1 Q0 2 5.6 1 M-5 4 Q0 5 5 4" stroke="#000" stroke-width=".5" opacity=".25" fill="none"/><ellipse cx="-2" cy="-2.6" rx="1.4" ry="2.2" fill="#fff" opacity=".35"/><rect x="-3.4" y="5.6" width="6.8" height="2" rx=".6" fill="#3A3A3A"/></g>';
}
function ndSteam(x, y){ return '<g fill="#fff" opacity=".85"><circle class="nw-smoke" cx="' + x + '" cy="' + y + '" r="3.4"/><circle class="nw-smoke" style="animation-delay:.9s" cx="' + (x - 5) + '" cy="' + y + '" r="2.6"/><circle class="nw-smoke" style="animation-delay:1.7s" cx="' + (x + 5) + '" cy="' + y + '" r="2.8"/></g>'; }
function ndTw(x, y, s, d){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path class="nw-twinkle" style="animation-delay:' + (d || 0) + 's" d="M0 -4 l1.2 2.8 2.8 1.2 -2.8 1.2 -1.2 2.8 -1.2 -2.8 -2.8 -1.2 2.8 -1.2 Z" fill="#FFE27A"/></g>'; }
// 屋台（しまの屋根・看板・カウンター）。o.c1 屋根の色・o.sign 看板の字・o.sc 看板の色・o.tc 字の色・o.back 中・o.top カウンターの上・o.front カウンターの前
function ndStall(o){
  var s = '<svg viewBox="0 0 100 100">' + GND + (o.under || '') +
    '<rect x="11" y="24" width="4" height="68" fill="#8A5A34"/><rect x="85" y="24" width="4" height="68" fill="#8A5A34"/>' +
    '<rect x="15" y="33" width="70" height="30" fill="#5E4129"/><rect x="15" y="33" width="70" height="6" fill="#000" opacity=".18"/>' + (o.back || '');
  for (var i = 0; i < 7; i++){ var x = 8 + i * 12; s += '<path d="M' + x + ' 21 L' + (x + 12) + ' 21 L' + (x + 12) + ' 32 Q' + (x + 6) + ' 38 ' + x + ' 32 Z" fill="' + (i % 2 ? "#FFFDF5" : o.c1) + '"/>'; }
  s += '<rect x="6" y="18" width="88" height="4.4" rx="1.5" fill="' + o.c1 + '"/><rect x="6" y="20.6" width="88" height="1.8" fill="#000" opacity=".15"/>' +
    '<rect x="22" y="3" width="56" height="15.5" rx="3" fill="' + o.sc + '" stroke="#fff" stroke-width="1.4"/>' + ndTx(50, 14.4, o.sign, o.fs || 9, o.tc || "#fff", o.tw) +
    (o.lamp === 0 ? '' : ndChochin(13, 42, .9) + ndChochin(87, 42, .9)) +
    (o.top || '') + '<rect x="8" y="61" width="84" height="5" rx="1.5" fill="#B57A45"/><rect x="12" y="66" width="76" height="25" fill="' + (o.fc || "#D9A066") + '"/><rect x="12" y="66" width="76" height="3" fill="#000" opacity=".15"/>' + (o.front || '') + '</svg>';
  return s;
}
// 屋台の車（おでん・ラーメン）：木の屋根・のれん・車輪
function ndCart(o){
  return '<svg viewBox="0 0 100 100">' + GND +
    '<rect x="14" y="16" width="4" height="50" fill="#6E4527"/><rect x="82" y="16" width="4" height="50" fill="#6E4527"/><rect x="18" y="30" width="64" height="30" fill="#5E4129"/>' + (o.back || '') +
    '<path d="M6 16 L50 6 L94 16 L94 20 L6 20 Z" fill="#7A4A26"/><path d="M6 16 L50 6 L94 16" stroke="#5A3418" stroke-width="2" fill="none"/>' + (o.noren || '') + (o.lamp || '') + (o.top || '') +
    '<rect x="10" y="58" width="80" height="5" rx="1.5" fill="#B57A45"/><rect x="14" y="63" width="72" height="20" fill="#9A6234"/>' +
    [20, 32, 44, 56, 68, 80].map(function(x){ return '<line x1="' + x + '" y1="63" x2="' + x + '" y2="83" stroke="#7A4A26" stroke-width="1"/>'; }).join("") + (o.front || '') +
    [26, 74].map(function(x){ return '<circle cx="' + x + '" cy="85" r="8" fill="#4A2C12"/><circle cx="' + x + '" cy="85" r="5.6" fill="#8A5A34"/><circle cx="' + x + '" cy="85" r="1.8" fill="#4A2C12"/>' + [0, 45, 90, 135].map(function(a){ return '<line x1="' + x + '" y1="85" x2="' + (x + 5.6 * Math.cos(a * Math.PI / 180)).toFixed(1) + '" y2="' + (85 + 5.6 * Math.sin(a * Math.PI / 180)).toFixed(1) + '" stroke="#4A2C12" stroke-width="1"/><line x1="' + x + '" y1="85" x2="' + (x - 5.6 * Math.cos(a * Math.PI / 180)).toFixed(1) + '" y2="' + (85 - 5.6 * Math.sin(a * Math.PI / 180)).toFixed(1) + '" stroke="#4A2C12" stroke-width="1"/>'; }).join(""); }).join("") + '</svg>';
}
var ND_HACHI = '<rect x="-12.2" y="-20.2" width="24.4" height="3" rx="1.4" fill="#fff" stroke="#E8382F" stroke-width=".6"/><path d="M10.5 -19 l6 -3.4 l-.6 3.6 Z M10.5 -18.4 l6 1.6 l-2.4 2.4 Z" fill="#fff" stroke="#E8382F" stroke-width=".5"/>';
var ND_PAPERHAT = '<path d="M-9 -26 L9 -26 L7 -33 Q0 -35 -7 -33 Z" fill="#fff" stroke="#C9C2A8" stroke-width=".6"/>';
var ND = {};

// 🏮 おたますくいの屋台：水そうで おたまが すいすい・ポイ
ND.sukuiya = ndStall({ c1: "#E8382F", sign: "おたますくい", sc: "#1A8BA3", fs: 8, tw: 48,
  back: ndFrog(50, 66, .95),
  top: '<rect x="14" y="52" width="72" height="11" rx="3" fill="#4FB4F5" stroke="#2A7FB8" stroke-width="1.6"/><path d="M17 55 Q30 53 44 55 T72 55" stroke="#fff" stroke-width=".9" fill="none" opacity=".7"/>' +
    '<g class="nd-swim">' + ndOta(26, 58, .42, -8) + ndOta(46, 57, .4, 6, "#E8436F") + '</g><g class="nd-swim" style="animation-delay:-1.3s">' + ndOta(62, 59, .42, 4) + ndOta(36, 60, .36, -4) + '</g>' +
    '<g transform="rotate(-28 80 56)"><rect x="79" y="54" width="2.4" height="13" rx="1" fill="#E8436F"/><circle cx="80.2" cy="49" r="5.4" fill="#fff" fill-opacity=".8" stroke="#E8436F" stroke-width="1.6"/></g>',
  fc: "#F3E2C0", front: '<g opacity=".9">' + ndOta(50, 79, .9, 0, "#1A8BA3") + '</g><path d="M16 88 L84 88" stroke="#E8382F" stroke-width="2"/>' });

// 🐙 おたまのたこやき屋台：ハチマキのカエル店長・鉄板の たこやきが くるっ
ND.takoyaki = ndStall({ c1: "#FF8A1E", sign: "たこやき", sc: "#E8382F",
  back: ndFrog(50, 66, .95, { top: ND_HACHI, mouth: '<path d="M-3.5 -15.4 Q0 -11.6 3.5 -15.4 Z" fill="#C2406A"/>' }),
  top: '<rect x="20" y="53" width="60" height="9" rx="2" fill="#2B2B2B"/>' +
    [26, 35.6, 45.2, 54.8, 64.4, 74].map(function(x, i){ return '<circle cx="' + x + '" cy="57.6" r="3.6" fill="#111"/>' + (i === 2 ? '' : '<circle cx="' + x + '" cy="56.8" r="3.3" fill="#E0A050"/><path d="M' + (x - 2.4) + ' 55.6 Q' + x + ' 54.4 ' + (x + 2.4) + ' 55.6" stroke="#7A3A12" stroke-width="1.6" fill="none"/><circle cx="' + (x - 1) + '" cy="55.4" r=".5" fill="#3E9A4A"/><circle cx="' + (x + 1.2) + '" cy="56" r=".5" fill="#3E9A4A"/>'); }).join("") +
    '<g class="nd-roll" style="transform-origin:45.2px 56.8px"><circle cx="45.2" cy="56.8" r="3.3" fill="#E0A050"/><path d="M42 56.8 Q45.2 54 48.4 56.8" stroke="#C47A2C" stroke-width="1" fill="none"/><line x1="45.2" y1="56" x2="52" y2="46" stroke="#D9B98A" stroke-width=".9"/></g>' + ndSteam(40, 48) + ndSteam(64, 49),
  fc: "#2B3A67", front: [32, 50, 68].map(function(x){ return '<circle cx="' + x + '" cy="79" r="6" fill="#E0A050"/><path d="M' + (x - 4) + ' 77 Q' + x + ' 74 ' + (x + 4) + ' 77" stroke="#7A3A12" stroke-width="2.2" fill="none"/><path d="M' + (x - 3) + ' 79 l1.4 -1 1.4 1 1.4 -1 1.4 1" stroke="#FFF3DD" stroke-width=".7" fill="none"/>'; }).join("") });

// 🐟 おたま焼き屋台：たい焼きの おたまバージョン（1つは わって しっぽまで あんこ）
function ndYaki(x, y, s, r, cut){
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + s + ')"><path d="M5 -2.8 C10 -6.6 14 .6 22 -4.4 C15.6 3.6 10.4 -.6 5.4 3 Z" fill="#D9973F" stroke="#A8652A" stroke-width=".8"/><circle cx="0" cy="0" r="7.4" fill="#E0A04A" stroke="#A8652A" stroke-width=".8"/>' +
    '<path d="M-4 -4 l8 8 M0 -6 l6 6 M-6 0 l6 6" stroke="#B8732E" stroke-width=".7" opacity=".7"/><circle cx="-3" cy="-1.4" r="1.4" fill="#5A3418"/>' +
    (cut ? '<path d="M1.6 -5 Q6 -4.6 7 -2.6 C11 -4.4 14.6 -.4 20.4 -3.6 C15 1.8 10.6 .2 6.6 1.4 Q4 4 0 3.6 Z" fill="#5A2A3A"/><circle cx="3.6" cy="-.6" r="1" fill="#7A3E52"/><circle cx="12" cy="-.6" r=".6" fill="#7A3E52"/>' : '') + '</g>';
}
ND.otamayaki = ndStall({ c1: "#2E7FD6", sign: "おたま焼き", sc: "#8A5A34", fs: 8.4,
  back: ndFrog(50, 66, .95, { top: ND_PAPERHAT }),
  top: '<rect x="20" y="57" width="60" height="5" rx="1.5" fill="#C9CED6"/><path d="M20 57 L80 57" stroke="#8D95A3" stroke-width="1"/>' + ndYaki(26, 53, .78, -6) + ndYaki(44, 52, .78, 4) + ndYaki(64, 53, .78, -3, 1) + ndSteam(50, 45),
  fc: "#FFF3DD", front: ndYaki(42, 80, 1.15, 0) + '<path d="M16 88 L84 88" stroke="#2E7FD6" stroke-width="2"/>' });

// 🎯 射的屋台：いちばん上の景品は おたまキング👑・コルクが ぽん
var ND_CROWN = '<path d="M-6 -6 L-5 -13 L-2 -9 L0 -15 L2 -9 L5 -13 L6 -6 Q0 -4 -6 -6 Z" fill="#FFD84A" stroke="#E0A21A" stroke-width=".8" stroke-linejoin="round"/><circle cx="0" cy="-7" r="1.1" fill="#FF5FA0"/>';
ND.shateki = ndStall({ c1: "#2FA05A", sign: "しゃてき", sc: "#FFD54A", tc: "#6B3A12",
  back: '<rect x="18" y="45" width="64" height="2.4" fill="#B57A45"/><rect x="18" y="54" width="64" height="2.4" fill="#B57A45"/>' +
    '<g transform="translate(50 42)"><g transform="scale(1.1)">' + ndOta(0, 0, .55, 0, "#5B3FA0") + '<g transform="scale(.55)">' + ND_CROWN + '</g></g></g>' + ndTw(60, 34, .7, 0) + ndTw(40, 36, .55, .8) +
    '<rect x="24" y="38" width="7" height="7" rx="1" fill="#FF6FA5"/><rect x="24" y="40.5" width="7" height="1.6" fill="#FFD54A"/><rect x="69" y="39" width="7" height="6" rx="1" fill="#4DB2FF"/><rect x="72" y="39" width="1.6" height="6" fill="#fff"/>' +
    '<ellipse cx="27" cy="52" rx="3.8" ry="2.6" fill="#FFD84A"/><circle cx="29.4" cy="49.6" r="2" fill="#FFD84A"/><path d="M31.2 49.6 l1.6 .5 -1.6 .5 Z" fill="#FF8A1E"/><circle cx="29.8" cy="49.2" r=".5" fill="#1B2B4A"/>' +
    '<rect x="45" y="48.6" width="10" height="5.4" rx="1" fill="#B57CFF"/><path d="M50 48.6 L50 54" stroke="#fff" stroke-width="1.1"/><path d="M47.6 48.6 Q50 45.6 52.4 48.6" stroke="#fff" stroke-width=".9" fill="none"/>' +
    '<rect x="66" y="48" width="3.4" height="6" rx="1" fill="#E8382F"/><rect x="72" y="49.6" width="4.4" height="4.4" rx="1" fill="#7CD67C"/>',
  top: '<g transform="rotate(-4 40 59)"><rect x="22" y="57" width="18" height="4.2" rx="1.6" fill="#8A5A34"/><rect x="38" y="57.8" width="24" height="2.4" rx="1" fill="#333"/></g>' +
    '<circle class="nd-cork" cx="64" cy="58" r="1.6" fill="#D9B98A"/><circle cx="78" cy="59.6" r="1.6" fill="#D9B98A"/><circle cx="81.6" cy="59.8" r="1.6" fill="#D9B98A"/>',
  fc: "#2FA05A", front: '<circle cx="50" cy="78.5" r="9" fill="#fff"/><circle cx="50" cy="78.5" r="6.4" fill="#E8382F"/><circle cx="50" cy="78.5" r="3.8" fill="#fff"/><circle cx="50" cy="78.5" r="1.6" fill="#E8382F"/>' });

// 🍭 わたあめ屋台：わたあめが 雲みたいに ぷかぷか
function ndCloud(x, y, s, c, d){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="nd-bob" style="animation-delay:' + (d || 0) + 's"><line x1="0" y1="2" x2="0" y2="18" stroke="#F3E2C0" stroke-width="1.6"/><circle cx="-5" cy="-1" r="6" fill="' + c + '"/><circle cx="5" cy="-1" r="6" fill="' + c + '"/><circle cx="0" cy="-6" r="7" fill="' + c + '"/><circle cx="0" cy="1" r="6" fill="' + c + '"/><circle cx="-2" cy="-7" r="2.4" fill="#fff" opacity=".55"/></g></g>'; }
ND.wataame = ndStall({ c1: "#FF7FB0", sign: "わたあめ", sc: "#fff", tc: "#E8436F",
  under: ndCloud(10, 10, .75, "#FFC2DE", 0) + ndCloud(90, 8, .75, "#BFE4FF", 1.1),
  back: ndFrog(36, 66, .9) + [62, 70, 78].map(function(x, i){ return '<path d="M' + (x - 4) + ' 38 L' + (x + 4) + ' 38 L' + (x + 3.4) + ' 52 L' + (x - 3.4) + ' 52 Z" fill="#fff" opacity=".85"/><circle cx="' + x + '" cy="44" r="2.6" fill="' + ["#FF7FB0", "#4DB2FF", "#FFD54A"][i] + '"/><circle cx="' + (x - .8) + '" cy="43.6" r=".5" fill="#1B2B4A"/><circle cx="' + (x + .8) + '" cy="43.6" r=".5" fill="#1B2B4A"/>'; }).join(""),
  top: '<ellipse cx="56" cy="59" rx="16" ry="4" fill="#C9CED6"/><path d="M40 59 Q40 52 56 52 Q72 52 72 59" fill="#E6E9EE" opacity=".6"/><g class="nd-bob"><circle cx="52" cy="53" r="5" fill="#FFC2DE"/><circle cx="59" cy="52" r="5.4" fill="#FFC2DE"/><circle cx="56" cy="48" r="5" fill="#FFD3E6"/></g>',
  fc: "#FFE3EE", front: ndCloud(50, 77, .85, "#FF9CC4", .5) });

// 🍢 おでん屋台：ちくわから カエルが ひょっこり
ND.oden = ndCart({
  noren: [24, 42, 60].map(function(x, i){ return '<rect x="' + x + '" y="20" width="16" height="16" fill="#C2312A"/>' + ndTx(x + 8, 31.6, ["お", "で", "ん"][i], 10, "#fff"); }).join(""),
  lamp: ndChochin(88, 30, 1.1),
  back: '',
  top: '<rect x="22" y="48" width="56" height="11" rx="1.5" fill="#B5BCC8" stroke="#8D95A3" stroke-width="1"/><rect x="24" y="49.5" width="52" height="6" fill="#C98A3C"/><line x1="41" y1="49" x2="41" y2="56" stroke="#8D95A3" stroke-width="1"/><line x1="59" y1="49" x2="59" y2="56" stroke="#8D95A3" stroke-width="1"/>' +
    '<path d="M27 51 L33 48 L35 53 Z" fill="#7C7C7C"/><ellipse cx="36" cy="51" rx="3" ry="2.4" fill="#fff"/><ellipse cx="36" cy="51" rx="1.4" ry="1.2" fill="#FFD54A"/>' +
    '<rect x="62" y="47" width="9" height="6" rx="1" fill="#FFF8E8"/><rect x="62" y="47" width="9" height="1.6" fill="#E8E0CC"/>' +
    '<ellipse cx="50" cy="38" rx="5.5" ry="1.8" fill="#3A220E"/><g class="nd-peek">' + ndFrog(50, 46, .5, { body: 0 }) + '</g><rect x="44.5" y="38" width="11" height="15" rx="4" fill="#C98A3C"/><rect x="44.5" y="40" width="11" height="2" fill="#E0B070" opacity=".6"/><path d="M44.5 38 A5.5 1.8 0 0 0 55.5 38" fill="#8A5A34"/>' +
    '<path d="M44.5 44 h11 M44.5 48 h11" stroke="#A8652A" stroke-width=".7"/>' + ndSteam(32, 42) + ndSteam(68, 43),
  front: '' });

// 🍜 ケロ麺ラーメン屋台：のれんに「ケロ麺」・湯気もくもく
ND.ramen = ndCart({
  noren: [24, 42, 60].map(function(x, i){ return '<rect x="' + x + '" y="20" width="16" height="16" fill="#2B3A67"/>' + ndTx(x + 8, 31.6, ["ケ", "ロ", "麺"][i], 10, "#fff"); }).join(""),
  lamp: ndChochin(88, 30, 1.1),
  back: ndFrog(36, 60, .8, { top: ND_HACHI }),
  top: '<path d="M48 50 L72 50 Q71 59 60 59 Q49 59 48 50 Z" fill="#E8382F"/><path d="M50 52 Q60 54 70 52" stroke="#FFD54A" stroke-width="1" fill="none"/><ellipse cx="60" cy="50" rx="12" ry="2.6" fill="#F2D28A"/>' +
    '<path d="M51 50 q2 -1.4 4 0 t4 0 t4 0 t4 0" stroke="#E0B85A" stroke-width="1" fill="none"/><circle cx="56" cy="49.6" r="2.4" fill="#fff"/><path d="M56 49.6 m-1.4 0 a1.4 1.4 0 1 1 1.4 1.4" stroke="#FF6FA5" stroke-width=".7" fill="none"/><rect x="62" y="47" width="4" height="3" fill="#1E3A2A"/><rect x="66" y="48.6" width="3.4" height="1.6" fill="#B57A45"/>' +
    '<line x1="70" y1="44" x2="58" y2="50" stroke="#D9B98A" stroke-width="1.1"/><line x1="71" y1="45.6" x2="59" y2="50.4" stroke="#D9B98A" stroke-width="1.1"/>' + ndSteam(58, 42) + ndSteam(64, 40),
  front: '' });

// 🎈 ふうせん売り：おたまの形の ふうせん
ND.fuusen = '<svg viewBox="0 0 100 100">' + GND +
  [[30, 22, "#FF5A7A", 0], [48, 12, "#FFD54A", .5], [66, 20, "#4DB2FF", 1], [40, 34, "#7CD67C", 1.4], [60, 36, "#FF8FE0", .8]].map(function(b){
    return '<line x1="56" y1="70" x2="' + (b[0] + 2) + '" y2="' + (b[1] + 8) + '" stroke="#888" stroke-width=".7"/>'; }).join("") +
  [[30, 22, "#FF5A7A", 0], [48, 12, "#FFD54A", .5], [66, 20, "#4DB2FF", 1], [40, 34, "#7CD67C", 1.4], [60, 36, "#FF8FE0", .8]].map(function(b){
    return '<g class="nd-bob" style="animation-delay:' + b[3] + 's"><g transform="translate(' + b[0] + ' ' + b[1] + ') rotate(-70)"><path d="M5 -2.4 C10 -6 13.6 .6 21 -4 C15 3 10 -1.2 5.6 2.6 Z" fill="' + b[2] + '" opacity=".9"/><ellipse cx="0" cy="0" rx="8" ry="8.6" fill="' + b[2] + '"/><ellipse cx="-3" cy="-3" rx="2" ry="3" fill="#fff" opacity=".5"/>' +
      '<circle cx="-2.4" cy="2" r="1.2" fill="#1B2B4A"/><circle cx="2.4" cy="2" r="1.2" fill="#1B2B4A"/></g><path d="M' + (b[0] + 1) + ' ' + (b[1] + 8.4) + ' l1.2 1.6 l1.2 -1.6 Z" fill="' + b[2] + '"/></g>'; }).join("") +
  '<ellipse cx="57" cy="72" rx="3" ry="2.4" fill="#47A84C" transform="rotate(-30 57 72)"/>' + ndFrog(48, 93, 1.35, { mouth: '<path d="M-3.5 -15.4 Q0 -11.6 3.5 -15.4 Z" fill="#C2406A"/>' }) + '</svg>';

// 🎡 ミニ観覧車：ゴンドラに おたまが1ぴきずつ（ゆっくり回る）
ND.kanransha = (function(){
  var g = '', C = ["#FF5A7A", "#FFD54A", "#4DB2FF", "#7CD67C", "#B57CFF", "#FF8A3C", "#FF8FE0", "#2EC4B6"];
  for (var i = 0; i < 8; i++){ var a = i * 45 * Math.PI / 180, x = (50 + 33 * Math.cos(a)).toFixed(1), y = (44 + 33 * Math.sin(a)).toFixed(1);
    g += '<line x1="50" y1="44" x2="' + x + '" y2="' + y + '" stroke="#E6E9EE" stroke-width="1.2"/>';
    g += '<g transform="translate(' + x + ' ' + y + ')"><g class="nd-unspin"><line x1="0" y1="0" x2="0" y2="2" stroke="#777" stroke-width=".8"/><rect x="-5.6" y="2" width="11.2" height="10" rx="3" fill="' + C[i] + '"/><rect x="-4" y="3.6" width="8" height="4.4" rx="1.4" fill="#E8F7FF"/>' + ndOta(-.6, 6.6, .3, 0) + '</g></g>'; }
  return '<svg viewBox="0 0 100 100">' + GND +
    '<path d="M50 44 L30 92 M50 44 L70 92" stroke="#8D95A3" stroke-width="3.4" stroke-linecap="round"/><path d="M36 78 L64 78" stroke="#8D95A3" stroke-width="2"/>' +
    '<g class="nd-spin" style="transform-origin:50px 44px">' + '<circle cx="50" cy="44" r="33" fill="none" stroke="#FF6FA5" stroke-width="2.6"/><circle cx="50" cy="44" r="29" fill="none" stroke="#FFC2DE" stroke-width="1"/>' + g + '</g>' +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function(i){ var a = i * 30 * Math.PI / 180; return '<circle class="nw-blink" style="animation-delay:' + (i % 3 * .5) + 's" cx="' + (50 + 33 * Math.cos(a)).toFixed(1) + '" cy="' + (44 + 33 * Math.sin(a)).toFixed(1) + '" r=".9" fill="#FFF3B0"/>'; }).join("") +
    '<circle cx="50" cy="44" r="4.4" fill="#FFD54A" stroke="#E0A21A" stroke-width="1"/>' + '<rect x="22" y="88" width="56" height="5" rx="2" fill="#B5BCC8"/></svg>';
})();

// 🎠 カエルのメリーゴーランド：お馬さんのかわりに カエルが ぴょこぴょこ
ND.merry = (function(){
  var roof = '', i;
  for (i = 0; i < 8; i++){ var x0 = 12 + i * 9.5; roof += '<path d="M50 8 L' + x0 + ' 34 L' + (x0 + 9.5) + ' 34 Z" fill="' + (i % 2 ? "#FFFDF5" : "#E8382F") + '"/>'; }
  for (i = 0; i < 8; i++){ var x1 = 12 + i * 9.5; roof += '<path d="M' + x1 + ' 34 Q' + (x1 + 4.75) + ' 40 ' + (x1 + 9.5) + ' 34 Z" fill="' + (i % 2 ? "#FFFDF5" : "#E8382F") + '"/>'; }
  return '<svg viewBox="0 0 100 100">' + GND +
    '<ellipse cx="50" cy="86" rx="40" ry="7" fill="#E0A21A"/><ellipse cx="50" cy="83" rx="40" ry="7" fill="#FFD54A"/><rect x="47" y="34" width="6" height="50" fill="#FFC2DE"/><rect x="46" y="34" width="8" height="50" fill="#FFF3B0" opacity=".5"/>' +
    [[26, 0, 0], [42, 0, .7, "#1B2B4A"], [58, 0, .35], [74, 0, 1.05, "#E8436F"]].map(function(p){ return '<line x1="' + p[0] + '" y1="36" x2="' + p[0] + '" y2="84" stroke="#E0A21A" stroke-width="1.6"/><g class="nd-hop" style="animation-delay:' + p[2] + 's">' + (p[3] ? ndOtaUp(p[0], 67, .95, p[3]) + '<path d="M' + (p[0] - 6) + ' 74 Q' + p[0] + ' 71 ' + (p[0] + 6) + ' 74 Z" fill="#FFD54A"/>' : ndFrog(p[0], 74, .78)) + '<rect x="' + (p[0] - 6) + '" y="73" width="12" height="3" rx="1.4" fill="#FF6FA5"/></g>'; }).join("") +
    roof + '<path d="M12 34 L88 34" stroke="#C2312A" stroke-width="1.4"/>' +
    [16, 26, 36, 46, 56, 66, 76, 86].map(function(x, j){ return '<circle class="nw-blink" style="animation-delay:' + (j % 2 * .7) + 's" cx="' + x + '" cy="36" r="1.2" fill="#FFF3B0"/>'; }).join("") +
    '<line x1="50" y1="8" x2="50" y2="1" stroke="#6E4527" stroke-width="1.2"/><path d="M50 1 L60 3.4 L50 6 Z" fill="#FFD54A" class="nw-flag"/></svg>';
})();

// 🎤 カラオケステージ：マイクで うたうカエル・ミラーボール・♪
function ndNote(x, y, c, d){ return '<g class="nd-note" style="animation-delay:' + d + 's"><g transform="translate(' + x + ' ' + y + ')"><ellipse cx="0" cy="0" rx="2.6" ry="2" fill="' + c + '" transform="rotate(-20)"/><path d="M2.2 -.6 L2.2 -10 Q6 -8 6.6 -5" stroke="' + c + '" stroke-width="1.2" fill="none"/></g></g>'; }
ND.karaoke = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M8 20 Q14 50 10 76 L26 76 Q22 50 26 20 Z" fill="#C2312A"/><path d="M92 20 Q86 50 90 76 L74 76 Q78 50 74 20 Z" fill="#C2312A"/><path d="M14 24 Q18 50 15 74 M86 24 Q82 50 85 74" stroke="#8E1F1A" stroke-width="1.4" fill="none"/>' +
  '<rect x="6" y="14" width="88" height="7" rx="2" fill="#8E1F1A"/><path d="M6 21 Q17 26 28 21 Q39 26 50 21 Q61 26 72 21 Q83 26 94 21 Z" fill="#E8382F"/>' +
  glow(30, 60, 22, "#7FD0FF", " nw-pulse") + glow(70, 60, 22, "#FF8FE0", " nw-pulse") +
  '<rect x="8" y="76" width="84" height="6" fill="#B57A45"/><rect x="10" y="82" width="80" height="10" fill="#8A5A34"/><path d="M10 86 h80" stroke="#6E4527" stroke-width=".8"/>' +
  '<line x1="50" y1="21" x2="50" y2="27" stroke="#777" stroke-width=".8"/><g class="nd-spin" style="transform-origin:50px 32px;animation-duration:6s"><circle cx="50" cy="32" r="5.4" fill="#C9CED6"/><path d="M45 30 h10 M44.8 33 h10.4 M48 27 v10 M52 27 v10" stroke="#fff" stroke-width=".8"/></g>' + ndTw(41, 30, .7, 0) + ndTw(59, 35, .6, .6) + ndTw(56, 26, .5, 1.1) +
  ndFrog(46, 76, 1.15, { mouth: '<ellipse cx="0" cy="-14.6" rx="2.6" ry="2.4" fill="#C2406A"/>' }) +
  '<line x1="54.4" y1="69" x2="50.6" y2="63.6" stroke="#333" stroke-width="2" stroke-linecap="round"/><circle cx="50" cy="62.6" r="2.4" fill="#555"/><path d="M48.4 61.6 h3.2 M48 63 h4" stroke="#999" stroke-width=".5"/><ellipse cx="55.4" cy="69.6" rx="3.2" ry="2.4" fill="#47A84C" transform="rotate(-30 55.4 69.6)"/>' +
  ndNote(66, 46, "#FF5FA0", 0) + ndNote(74, 54, "#4DB2FF", .9) + ndNote(30, 50, "#FFD54A", 1.6) + '</svg>';

// 🛸 UFO：光で おたまを 1ぴき すいこみ中
ND.ufo = '<svg viewBox="0 0 100 100"><defs><linearGradient id="ndBeam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFF3A0" stop-opacity=".85"/><stop offset="1" stop-color="#FFF3A0" stop-opacity=".1"/></linearGradient></defs>' + GND +
  '<path d="M40 38 L24 92 L76 92 L60 38 Z" fill="url(#ndBeam)" class="nd-beam"/>' + ndOta(50, 82, .7, 80, "#1B2B4A", "nd-abduct") +
  '<g class="nd-hover"><path d="M36 26 Q36 12 50 12 Q64 12 64 26 Z" fill="#9FE0FF" opacity=".85"/>' + ndFrog(50, 30, .52, { body: 0 }) + '<path d="M39 18 Q42 14 47 13.6" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7" stroke-linecap="round"/>' +
  '<ellipse cx="50" cy="31" rx="34" ry="9" fill="#A8AFBB"/><ellipse cx="50" cy="28.6" rx="34" ry="7" fill="#C9CED6"/><ellipse cx="50" cy="26" rx="18" ry="3" fill="#E6E9EE"/>' +
  [22, 34, 50, 66, 78].map(function(x, i){ return '<circle class="nw-blink" style="animation-delay:' + (i % 2 * .6) + 's" cx="' + x + '" cy="' + (31 + (x === 50 ? 2.4 : x === 34 || x === 66 ? 1.8 : 0)) + '" r="1.8" fill="' + ["#FF5A7A", "#FFD54A", "#7CFF7C", "#4DB2FF", "#FF8FE0"][i] + '"/>'; }).join("") +
  '<ellipse cx="50" cy="38" rx="10" ry="2" fill="#8D95A3"/></g></svg>';

// 📸 カエルの顔ハメパネル（ケロケロ王国の王さま）
ND.kaohame = '<svg viewBox="0 0 100 100">' + GND +
  '<rect x="26" y="70" width="4" height="22" fill="#6E4527"/><rect x="70" y="70" width="4" height="22" fill="#6E4527"/><path d="M30 76 L40 92 M70 76 L60 92" stroke="#6E4527" stroke-width="2"/>' +
  '<rect x="14" y="8" width="72" height="72" rx="6" fill="#F3E2C0" stroke="#B57A45" stroke-width="2.4"/><rect x="17" y="11" width="66" height="44" rx="4" fill="#9FD8F5"/><path d="M17 44 Q32 38 50 44 T83 42 L83 55 L17 55 Z" fill="#7CC36A"/>' +
  '<path d="M30 78 Q26 54 40 48 L60 48 Q74 54 70 78 Z" fill="#C2312A"/><path d="M36 78 Q36 58 44 50 L56 50 Q64 58 64 78 Z" fill="#5CC15A"/><ellipse cx="50" cy="66" rx="8" ry="9" fill="#CDEFA6"/>' +
  '<path d="M40 48 Q50 54 60 48 L58 52 Q50 57 42 52 Z" fill="#fff"/><circle cx="44" cy="52" r=".9" fill="#1B2B4A"/><circle cx="56" cy="52" r=".9" fill="#1B2B4A"/>' +
  '<line x1="68" y1="62" x2="78" y2="36" stroke="#E0A21A" stroke-width="2"/><circle cx="78.6" cy="34.4" r="3" fill="#FF5FA0" stroke="#E0A21A" stroke-width="1"/><ellipse cx="68" cy="62" rx="3.4" ry="2.6" fill="#5CC15A"/>' +
  '<path d="M38 30 L39 18 L44 24 L50 14 L56 24 L61 18 L62 30 Q50 33 38 30 Z" fill="#FFD84A" stroke="#E0A21A" stroke-width="1" stroke-linejoin="round"/><circle cx="50" cy="27" r="1.6" fill="#FF5FA0"/>' +
  '<ellipse cx="50" cy="39" rx="9" ry="8.4" fill="#3A2A1A"/><ellipse cx="50" cy="40" rx="7.4" ry="6.6" fill="#1E140C"/>' +
  '<rect x="22" y="70" width="56" height="8" rx="2" fill="#FFD54A"/>' + ndTx(50, 76.4, "ケロケロ王国", 6, "#8E1F1A", 40) + ndTw(24, 18, .8, 0) + ndTw(76, 16, .7, .9) + '</svg>';

// 🐌 カタツムリのレース場：ゴールテープつき・ぜんぜん進まない
function ndSnail(x, y, c, d){ return '<g class="nd-crawl" style="animation-delay:' + d + 's"><g transform="translate(' + x + ' ' + y + ')"><path d="M-8 0 Q-9 -3 -6 -3 L4 -3 Q8 -3 9 0 Z" fill="#E9D7A8"/><path d="M7 -3 L9 -8 M5 -3 L6 -8" stroke="#C9B37A" stroke-width=".8"/><circle cx="9" cy="-8.4" r=".9" fill="#1B2B4A"/><circle cx="6" cy="-8.4" r=".9" fill="#1B2B4A"/>' +
  '<circle cx="-1" cy="-6" r="5.4" fill="' + c + '"/><path d="M-1 -6 m-3 0 a3 3 0 1 1 3 3 a1.6 1.6 0 1 1 -1.4 -2" stroke="#fff" stroke-width=".9" fill="none" opacity=".8"/></g></g>'; }
ND.kataturi = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M4 58 L96 58 L96 92 L4 92 Z" fill="#D9B98A"/>' + [58, 69.5, 81, 92].map(function(y){ return '<line x1="4" y1="' + y + '" x2="96" y2="' + y + '" stroke="#fff" stroke-width="1.4"/>'; }).join("") +
  '<line x1="14" y1="58" x2="14" y2="92" stroke="#fff" stroke-width="1.6"/>' +
  (function(){ var s = ''; for (var r = 0; r < 6; r++) for (var c = 0; c < 2; c++) s += '<rect x="' + (84 + c * 3) + '" y="' + (58 + r * 5.67).toFixed(1) + '" width="3" height="5.67" fill="' + ((r + c) % 2 ? "#fff" : "#222") + '"/>'; return s; })() +
  '<rect x="80" y="30" width="2.4" height="62" fill="#8D95A3"/><rect x="92" y="30" width="2.4" height="62" fill="#8D95A3"/><path d="M82 40 Q87 44 92 40" stroke="#E8382F" stroke-width="1.8" fill="none"/>' +
  '<path d="M82 30 L94 30 L94 36 L82 36 Z" fill="#222"/>' + [0, 1, 2, 3].map(function(i){ return '<rect x="' + (82 + i * 3) + '" y="' + (i % 2 ? 33 : 30) + '" width="3" height="3" fill="#fff"/>'; }).join("") +
  ndSnail(24, 68, "#FF8A3C", 0) + ndSnail(22, 79.5, "#4DB2FF", .8) + ndSnail(27, 91, "#FF5FA0", 1.6) +
  ndFrog(14, 50, .78, { top: '<g transform="translate(9 -12) rotate(20)"><line x1="0" y1="0" x2="0" y2="-12" stroke="#6E4527" stroke-width="1.2"/><path d="M0 -12 L8 -10 L0 -8 Z" fill="#E8382F" class="nw-flag"/></g>' }) + '</svg>';

// 🦢 スワンボート：カエルが こいでる
ND.swan = '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="86" rx="44" ry="9" fill="#9BD3F5" opacity=".55"/><ellipse cx="50" cy="86" rx="40" ry="7" fill="none" stroke="#fff" stroke-width="1.2" opacity=".6" class="nw-ripple" style="transform-origin:50% 86%"/>' +
  '<g class="nd-bob">' +
  '<path d="M14 66 Q12 86 40 88 L70 88 Q86 86 86 70 Q80 76 70 74 L30 74 Q20 74 14 66 Z" fill="#fff" stroke="#D6DCE4" stroke-width="1"/><path d="M22 72 Q30 80 44 80 Q36 74 30 70 Z" fill="#E6E9EE"/>' +
  '<path d="M74 76 Q86 70 80 52 Q76 40 82 30 Q86 24 92 28" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M74 76 Q86 70 80 52 Q76 40 82 30 Q86 24 92 28" stroke="#D6DCE4" stroke-width="1" fill="none" transform="translate(3 0)" opacity=".6"/>' +
  '<path d="M93 26 L99 30 L93 31 Z" fill="#FF8A1E"/><path d="M91 26 L94 25 L94 31 Z" fill="#222"/><circle cx="88.6" cy="27" r="1.2" fill="#1B2B4A"/><ellipse cx="88" cy="30.4" rx="1.6" ry="1" fill="#F7A8C8"/>' +
  '<path d="M18 64 Q26 56 30 66" fill="#fff" stroke="#D6DCE4" stroke-width="1"/></g></svg>';

// ♨️ カエルの露天風呂：湯気だけ（★1212c わたしの池のカエルを 入れて遊べるように、中のカエルは なし）
ND.roten = '<svg viewBox="0 0 100 100">' + GND +
  '<rect x="78" y="34" width="3" height="40" fill="#6E4527"/><rect x="70" y="24" width="20" height="16" rx="2" fill="#B57A45" stroke="#6E4527" stroke-width="1.4"/><circle cx="80" cy="36" r="2.4" fill="none" stroke="#C2312A" stroke-width="1.6"/>' +
  '<path d="M76 32 q-1.4 -2 0 -4 q1.4 -2 0 -4 M80 32 q-1.4 -2 0 -4 q1.4 -2 0 -4 M84 32 q-1.4 -2 0 -4 q1.4 -2 0 -4" stroke="#C2312A" stroke-width="1.3" fill="none"/>' +
  '<ellipse cx="46" cy="78" rx="38" ry="13" fill="#7C7C7C"/><ellipse cx="46" cy="76" rx="32" ry="9.6" fill="#7FD0FF"/><ellipse cx="46" cy="76" rx="32" ry="9.6" fill="none" stroke="#fff" stroke-width="1" opacity=".6" class="nw-ripple" style="transform-origin:46px 76px"/>' +
  '<path d="M14 76 Q14 86 46 87 Q78 86 78 76 Q78 82 46 83 Q14 82 14 76 Z" fill="#7FD0FF" opacity=".9"/>' +
  [[12, 74, 7], [22, 84, 6], [36, 89, 7], [56, 89, 7], [70, 84, 6], [80, 74, 7], [18, 68, 5], [76, 67, 5]].map(function(r){ return '<ellipse cx="' + r[0] + '" cy="' + r[1] + '" rx="' + r[2] + '" ry="' + (r[2] * .7) + '" fill="#9AA2AE"/><ellipse cx="' + (r[0] - 1.4) + '" cy="' + (r[1] - 1.4) + '" rx="' + (r[2] * .5) + '" ry="' + (r[2] * .3) + '" fill="#C9CED6"/>'; }).join("") +
  '<path d="M62 72 L70 72 L69 78 L63 78 Z" fill="#D9B98A" stroke="#8A5A34" stroke-width=".8"/>' +
  '<g stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8">' + [[30, 0], [46, 1.2], [62, .6]].map(function(w){ return '<path class="nd-yuge" style="animation-delay:' + w[1] + 's" d="M' + w[0] + ' 66 q-4 -5 0 -10 q4 -5 0 -10"/>'; }).join("") + '</g>' +
  '<g fill="#fff" opacity=".9"><circle class="nw-smoke" cx="30" cy="64" r="4"/><circle class="nw-smoke" style="animation-delay:.8s" cx="56" cy="62" r="4.4"/><circle class="nw-smoke" style="animation-delay:1.6s" cx="40" cy="58" r="3.6"/><circle class="nw-smoke" style="animation-delay:2.2s" cx="66" cy="66" r="3"/></g></svg>';

// 👻 いじりぃおばけ：シーツをかぶってるけど、なまずの ひげと しっぽが 出てる
ND.ijiobake = '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="94" rx="20" ry="4" fill="#000" opacity=".12" class="nd-shadow"/>' +
  '<g class="nd-hover"><path d="M66 70 Q80 66 84 54 Q90 58 88 66 Q86 74 70 76 Z" fill="#8E5BD0"/><ellipse cx="86" cy="56" rx="5" ry="3.6" fill="#B38AF0" transform="rotate(-40 86 56)"/>' +
  '<path d="M24 74 Q20 40 30 24 Q40 10 54 12 Q72 14 76 36 Q80 56 78 74 Q74 70 70 76 Q66 70 61 77 Q56 71 51 78 Q46 71 41 77 Q36 70 31 76 Q27 70 24 74 Z" fill="#FBF8FF" stroke="#D9C8F3" stroke-width="1.2"/>' +
  '<path d="M30 30 Q36 18 48 16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M62 30 Q70 42 72 60" stroke="#E3D3FF" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>' +
  '<ellipse cx="42" cy="38" rx="4.4" ry="5.4" fill="#2A1650"/><ellipse cx="60" cy="38" rx="4.4" ry="5.4" fill="#2A1650"/><path d="M36.6 34.4 L47 36.6 L47 32 Z M65.4 34.4 L55 36.6 L55 32 Z" fill="#FBF8FF"/><circle cx="43" cy="40" r="1.2" fill="#fff"/><circle cx="61" cy="40" r="1.2" fill="#fff"/>' +
  '<path d="M45 49 Q51 53 57 48" stroke="#2A1650" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M53 51 Q55 55 57.4 51.4" fill="#FF6FA5"/>' +
  '<path d="M30 50 Q16 48 10 56 Q8 60 12 60" stroke="#7444B8" stroke-width="2" fill="none" stroke-linecap="round" class="nd-whisk"/><path d="M72 50 Q86 46 92 52" stroke="#7444B8" stroke-width="2" fill="none" stroke-linecap="round" class="nd-whisk" style="animation-delay:.5s"/>' +
  '<ellipse cx="36" cy="46" rx="3" ry="1.8" fill="#F7A8C8" opacity=".7"/><ellipse cx="66" cy="46" rx="3" ry="1.8" fill="#F7A8C8" opacity=".7"/></g></svg>';

// 🚏 おたまバス停「いけまえ」：ベンチで おたまが まってる
ND.busstop = '<svg viewBox="0 0 100 100">' + GND +
  '<ellipse cx="34" cy="91" rx="10" ry="3" fill="#9AA2AE"/><rect x="32" y="22" width="4" height="69" fill="#8D95A3"/><rect x="32" y="22" width="1.4" height="69" fill="#C9CED6"/>' +
  '<circle cx="34" cy="20" r="15" fill="#E8382F"/><circle cx="34" cy="20" r="12" fill="#fff"/>' + ndTx(34, 16.4, "バス", 5.4, "#E8382F") + ndTx(34, 25.6, "いけまえ", 6.6, "#1B2B4A", 20) +
  '<rect x="26" y="40" width="16" height="20" rx="1.4" fill="#fff" stroke="#8D95A3" stroke-width="1"/>' + [44, 47.4, 50.8, 54.2].map(function(y){ return '<line x1="29" y1="' + y + '" x2="39" y2="' + y + '" stroke="#9AA2AE" stroke-width="1"/>'; }).join("") + '<rect x="28" y="41.6" width="12" height="1.8" fill="#4DB2FF"/>' +
  '<rect x="50" y="78" width="40" height="4" rx="1.4" fill="#4DB2FF"/><rect x="50" y="68" width="40" height="4" rx="1.4" fill="#4DB2FF"/><rect x="54" y="82" width="3" height="10" fill="#555"/><rect x="83" y="82" width="3" height="10" fill="#555"/><rect x="54" y="72" width="2" height="6" fill="#555"/><rect x="84" y="72" width="2" height="6" fill="#555"/>' +
  ndFrog(64, 79, .8) + ndOta(78, 74, .55, 0) +
  '<g class="nd-note" style="animation-delay:.4s"><text x="74" y="60" font-size="6" font-weight="900" fill="#8D95A3" font-family="sans-serif">まだかな〜</text></g></svg>';

// 🎰 ラビのガチャガチャ機：ハンドルが くるっ・うさぎのシール
ND.gacha = '<svg viewBox="0 0 100 100">' + GND +
  '<circle cx="50" cy="34" r="19" fill="#E8F7FF" opacity=".7" stroke="#B5D9EE" stroke-width="1.4"/>' +
  [[42, 40, "#FF5A7A"], [52, 44, "#FFD54A"], [58, 36, "#4DB2FF"], [46, 30, "#7CD67C"], [38, 32, "#FF8FE0"], [55, 27, "#B57CFF"], [62, 44, "#FF8A3C"], [36, 44, "#4DB2FF"]].map(function(c){ return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="4.4" fill="#fff"/><path d="M' + (c[0] - 4.4) + ' ' + c[1] + ' A4.4 4.4 0 0 1 ' + (c[0] + 4.4) + ' ' + c[1] + ' Z" fill="' + c[2] + '"/>'; }).join("") +
  '<path d="M38 22 Q42 18 48 17" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/>' +
  '<rect x="30" y="52" width="40" height="38" rx="4" fill="#E8382F"/><rect x="30" y="52" width="40" height="4" rx="2" fill="#C2312A"/>' +
  '<circle cx="50" cy="66" r="7" fill="#fff"/><g class="nd-turn" style="transform-origin:50px 66px"><rect x="43" y="64.4" width="14" height="3.2" rx="1.6" fill="#C9CED6"/></g><circle cx="50" cy="66" r="2" fill="#8D95A3"/>' +
  '<rect x="60" y="58" width="6" height="2.4" rx="1" fill="#333"/><rect x="38" y="78" width="14" height="8" rx="2" fill="#5A1A16"/>' +
  '<circle cx="62" cy="80" r="4.4" fill="#fff"/><ellipse cx="60.4" cy="75.6" rx="1.2" ry="2.6" fill="#fff"/><ellipse cx="63.6" cy="75.6" rx="1.2" ry="2.6" fill="#fff"/><circle cx="60.8" cy="80" r=".6" fill="#1B2B4A"/><circle cx="63.2" cy="80" r=".6" fill="#1B2B4A"/><circle cx="62" cy="81.4" r=".6" fill="#FF8FB8"/></svg>';

// 🧺 ピクニックシート：赤いチェック・バスケット・サンドイッチ
ND.picnic = '<svg viewBox="0 0 100 100"><defs><pattern id="ndChk" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#fff"/><rect width="4" height="8" fill="#E8382F" opacity=".75"/><rect width="8" height="4" fill="#E8382F" opacity=".55"/></pattern></defs>' +
  '<path d="M6 90 L94 90 L82 62 L18 62 Z" fill="url(#ndChk)" stroke="#C2312A" stroke-width="1"/><path d="M6 90 L94 90 L94 92 L6 92 Z" fill="#C2312A" opacity=".5"/>' +
  '<path d="M24 58 Q32 44 40 58" stroke="#8A5A34" stroke-width="2" fill="none"/><path d="M20 58 L44 58 L41 74 L23 74 Z" fill="#D9A066"/><path d="M21 62 h22 M22 66 h20 M22.6 70 h19" stroke="#A8652A" stroke-width=".9"/><path d="M30 58 L38 52 L42 58 Z" fill="#E8382F" opacity=".9"/>' +
  '<ellipse cx="60" cy="78" rx="12" ry="4" fill="#fff" stroke="#C9CED6" stroke-width="1"/><path d="M52 77 L60 70 L62 78 Z" fill="#FFE9A8" stroke="#E0B85A" stroke-width=".6"/><path d="M58 76 L66 69 L68 77 Z" fill="#FFE9A8" stroke="#E0B85A" stroke-width=".6"/><path d="M54.6 75 L60.4 70.6 M60.6 74 L66.4 69.6" stroke="#7CD67C" stroke-width="1.2"/>' +
  '<rect x="74" y="70" width="6" height="7" rx="1" fill="#4DB2FF"/><rect x="82" y="72" width="6" height="7" rx="1" fill="#FF8FE0"/><circle cx="36" cy="84" r="4" fill="#E8382F"/><path d="M36 80 q1 -2 2.6 -2.4" stroke="#3E7A2A" stroke-width="1" fill="none"/><ellipse cx="34.8" cy="83" rx="1" ry="1.4" fill="#fff" opacity=".5"/></svg>';

// 🀄 牌のドミノ：たおれかけの牌が ずらっと
ND.domino = (function(){
  var s = '<svg viewBox="0 0 100 100">' + GND.replace('rx="30"', 'rx="44"'), A = [-90, -72, -52, -32, -14, 0, 0, 0];
  for (var i = A.length - 1; i >= 0; i--){ var x = 22 + i * 9.4;
    s += '<g transform="rotate(' + A[i] + ' ' + x + ' 92)"><g' + (i === 4 ? ' class="nd-wob" style="transform-origin:' + x + 'px 92px"' : '') + '><g transform="translate(' + x + ' 92)"><rect x="0" y="-22" width="11" height="22" rx="1.8" fill="#2E8B57"/><rect x="-1.6" y="-22" width="11" height="22" rx="1.8" fill="#FFFDF5" stroke="#C9C2A8" stroke-width=".7"/>' +
      [[-1.6 + 5.5, -16], [-1.6 + 5.5, -11], [-1.6 + 5.5, -6]].slice(0, 1 + i % 3).map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.8" fill="none" stroke="' + (i % 2 ? "#E8382F" : "#1A8BA3") + '" stroke-width="1"/>'; }).join("") + '</g></g></g>';
  }
  return s + '</svg>';
})();

// 🏆 役満トロフィー：金ぴか
ND.yakuman = '<svg viewBox="0 0 100 100"><defs><linearGradient id="ndGold" x1="0" x2="1"><stop offset="0" stop-color="#E0A21A"/><stop offset=".45" stop-color="#FFE27A"/><stop offset="1" stop-color="#D08A12"/></linearGradient></defs>' + GND +
  glow(50, 36, 30, "#FFE27A", " nw-pulse") +
  '<path d="M30 20 Q14 20 16 32 Q18 44 34 44" stroke="url(#ndGold)" stroke-width="4" fill="none"/><path d="M70 20 Q86 20 84 32 Q82 44 66 44" stroke="url(#ndGold)" stroke-width="4" fill="none"/>' +
  '<path d="M28 14 L72 14 Q72 46 50 52 Q28 46 28 14 Z" fill="url(#ndGold)"/><ellipse cx="50" cy="14" rx="22" ry="4" fill="#FFF3B0"/><path d="M34 20 Q34 36 42 44" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>' +
  '<rect x="43" y="22" width="14" height="18" rx="2" fill="#FFFDF5" stroke="#C9C2A8" stroke-width=".8"/>' + ndTx(50, 35.6, "中", 11, "#E8382F") +
  '<rect x="46" y="52" width="8" height="10" fill="url(#ndGold)"/><path d="M38 62 L62 62 L64 68 L36 68 Z" fill="url(#ndGold)"/>' +
  '<rect x="30" y="68" width="40" height="24" rx="2" fill="#4A2C12"/><rect x="36" y="73" width="28" height="13" rx="1.4" fill="url(#ndGold)"/>' + ndTx(50, 83.4, "役満", 9, "#6B3A12") +
  ndTw(24, 14, 1, 0) + ndTw(78, 10, .8, .7) + ndTw(80, 52, .7, 1.3) + '</svg>';

// 🌷 チューリップ：赤・黄・ピンク
function ndTulip(x, y, c1, c2){   // まるい つぼみ形・上が ふわっと3つ山
  return '<path d="M' + (x - 8) + ' ' + (y - 4) + ' Q' + (x - 9) + ' ' + (y + 8) + ' ' + x + ' ' + (y + 8) + ' Q' + (x + 9) + ' ' + (y + 8) + ' ' + (x + 8) + ' ' + (y - 4) + ' Q' + (x + 7) + ' ' + (y - 10) + ' ' + (x + 3.4) + ' ' + (y - 7) + ' Q' + x + ' ' + (y - 12) + ' ' + (x - 3.4) + ' ' + (y - 7) + ' Q' + (x - 7) + ' ' + (y - 10) + ' ' + (x - 8) + ' ' + (y - 4) + ' Z" fill="' + c1 + '"/>' +
    '<path d="M' + (x - 3.4) + ' ' + (y - 7) + ' Q' + x + ' ' + (y - 12) + ' ' + (x + 3.4) + ' ' + (y - 7) + ' Q' + (x + 5) + ' ' + (y + 2) + ' ' + x + ' ' + (y + 7) + ' Q' + (x - 5) + ' ' + (y + 2) + ' ' + (x - 3.4) + ' ' + (y - 7) + ' Z" fill="' + c2 + '"/>' +
    '<ellipse cx="' + (x - 4.4) + '" cy="' + (y - 1) + '" rx="1.4" ry="3.4" fill="#fff" opacity=".45"/>'; }
ND.tulip = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M32 92 Q30 70 30 48 M50 92 Q50 60 50 34 M68 92 Q70 72 70 52" stroke="#3E9A4A" stroke-width="3" fill="none" stroke-linecap="round"/>' +
  '<path d="M30 90 Q16 76 20 58 Q30 72 32 88 Z M50 90 Q36 70 42 50 Q50 66 52 86 Z M70 90 Q86 74 82 56 Q72 70 68 88 Z M52 92 Q64 76 60 62 Q52 76 50 90 Z" fill="#5CB85C"/>' +
  '<g class="nw-sway">' + ndTulip(30, 46, "#E8382F", "#FF5A5A") + ndTulip(50, 32, "#FFC93C", "#FFE27A") + ndTulip(70, 50, "#FF7FB0", "#FFA8CB") + '</g></svg>';

// 🍀 クローバー：みつばの中に 四つ葉が1つ（きらっ）
function ndLeaf(x, y, s, n, c){ var h = ''; for (var i = 0; i < n; i++){ var a = i * 360 / n - 90; h += '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + s + ')"><path d="M0 0 C-2 -3 -7 -4 -7 -8 C-7 -11 -3 -12 0 -9 C3 -12 7 -11 7 -8 C7 -4 2 -3 0 0 Z" fill="' + c + '" transform="rotate(90)"/><path d="M0 0 L7 0" stroke="#fff" stroke-width=".5" opacity=".4"/></g>'; } return h; }
ND.clover = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M30 92 Q28 80 26 72 M44 92 Q44 76 42 62 M58 92 Q60 72 62 52 M72 92 Q74 82 76 74" stroke="#3E9A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
  '<g class="nw-sway">' + ndLeaf(26, 70, 1, 3, "#4DB052") + ndLeaf(42, 60, 1.1, 3, "#5CC15A") + ndLeaf(76, 72, .95, 3, "#4DB052") + ndLeaf(62, 48, 1.2, 4, "#3FAF5A") +
  '<path d="M34 92 Q33 86 34 82" stroke="#3E9A4A" stroke-width="1.6" fill="none"/>' + (function(){ var h = '<circle cx="34" cy="79" r="4.6" fill="#E8F5E0"/>'; for (var a = 0; a < 360; a += 30){ var r = a % 60 ? 2.8 : 4.2, x = 34 + Math.cos(a * Math.PI / 180) * r, y = 79 + Math.sin(a * Math.PI / 180) * r * .9; h += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="1.5" ry="1" fill="#fff" stroke="#DDE8D6" stroke-width=".4" transform="rotate(' + a + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>'; } return h + '<circle cx="34" cy="79" r="1.2" fill="#F7E3EE"/>'; })() + '</g>' + ndTw(72, 36, .9, 0) + ndTw(52, 40, .6, .9) + '</svg>';

// ⛄ 雪だるま（12〜2月）：バケツのぼうし・赤いマフラー
ND.snowman = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M30 58 L14 46 M16 48 L12 44 M18 50 L14 52 M70 58 L86 46 M84 48 L88 44 M82 50 L86 52" stroke="#6E4527" stroke-width="2" fill="none" stroke-linecap="round"/>' +
  '<circle cx="50" cy="72" r="21" fill="#fff"/><path d="M34 82 Q50 92 66 82" stroke="#D6E4F0" stroke-width="5" fill="none" opacity=".7"/><circle cx="50" cy="40" r="15" fill="#fff"/><path d="M38 46 Q50 54 62 46" stroke="#D6E4F0" stroke-width="4" fill="none" opacity=".7"/>' +
  '<circle cx="50" cy="66" r="2" fill="#333"/><circle cx="50" cy="74" r="2" fill="#333"/><circle cx="50" cy="82" r="2" fill="#333"/>' +
  '<path d="M36 51 Q50 58 64 51 L64 56 Q50 62 36 56 Z" fill="#E8382F"/><path d="M58 55 L60 70 L66 69 L63 55 Z" fill="#C2312A"/><path d="M59 66 h6 M59.4 63 h5.4" stroke="#FFD54A" stroke-width="1"/>' +
  '<circle cx="44" cy="37" r="2" fill="#222"/><circle cx="56" cy="37" r="2" fill="#222"/><circle cx="44.6" cy="36.4" r=".6" fill="#fff"/><circle cx="56.6" cy="36.4" r=".6" fill="#fff"/><path d="M49 41 L60 43 L49 44 Z" fill="#FF8A1E"/>' +
  '<ellipse cx="40" cy="43" rx="2.4" ry="1.4" fill="#F7A8C8"/><ellipse cx="60" cy="45" rx="2.4" ry="1.4" fill="#F7A8C8"/>' +
  '<path d="M38 28 L41 14 L59 14 L62 28 Z" fill="#4DB2FF" transform="rotate(-8 50 26)"/><ellipse cx="50" cy="28" rx="13" ry="2.6" fill="#2E8FD6" transform="rotate(-8 50 26)"/>' +
  '<g fill="#fff"><circle class="nd-snow" cx="20" cy="20" r="1.6"/><circle class="nd-snow" style="animation-delay:1.2s" cx="82" cy="24" r="1.4"/><circle class="nd-snow" style="animation-delay:2.1s" cx="74" cy="10" r="1.2"/></g></svg>';


// 🍎 りんごあめ屋台：つやつや・1こだけ みどりの おたまあめ
function ndApple(x, y, s, c, hi){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><line x1="0" y1="2" x2="0" y2="12" stroke="#F3E2C0" stroke-width="1.4"/><circle cx="0" cy="0" r="5" fill="' + c + '"/><path d="M-5 0 A5 5 0 0 0 5 0" fill="#000" opacity=".12"/><ellipse cx="-1.8" cy="-1.8" rx="1.4" ry="2" fill="#fff" opacity=".75"/><path d="M0 -5 q1 -2.4 2.6 -2.8" stroke="#6E4527" stroke-width=".8" fill="none"/>' + (hi || '') + '</g>'; }
ND.ringoame = ndStall({ c1: "#8E5BD0", sign: "りんごあめ", sc: "#E8382F", fs: 8.4,
  back: ndFrog(36, 66, .9),
  top: '<rect x="50" y="52" width="32" height="9" rx="1.5" fill="#FFFDF5" stroke="#D9D2BC" stroke-width=".8"/>' +
    [[54, 44, "#E8382F"], [61, 42, "#E8382F"], [68, 44, "#5CC15A"], [75, 42, "#E8382F"], [57.5, 48, "#E8382F"], [71.5, 48, "#E8382F"]].map(function(a){ return ndApple(a[0], a[1], .82, a[2], a[2] === "#5CC15A" ? '<circle cx="-1.6" cy=".4" r=".8" fill="#1B2B4A"/><circle cx="1.6" cy=".4" r=".8" fill="#1B2B4A"/>' : ''); }).join("") + ndTw(66, 36, .6, 0) + ndTw(80, 40, .5, .8),
  fc: "#F3E9FF", front: ndApple(50, 76, 1.6, "#E8382F") + '<path d="M16 88 L84 88" stroke="#8E5BD0" stroke-width="2"/>' });

// ⭕ わなげ屋台：けいひんに わっかが ひゅーん
ND.wanage = ndStall({ c1: "#F2B92A", sign: "わなげ", sc: "#2E7FD6",
  back: '<path d="M18 63 L18 56 L82 56 L82 63 Z M24 56 L24 49 L76 49 L76 56 Z" fill="#B57A45"/><path d="M18 56 h64 M24 49 h52" stroke="#8A5A34" stroke-width="1"/>' +
    '<rect x="28" y="42" width="5" height="7" rx="1" fill="#4DB2FF"/><rect x="29.4" y="39.6" width="2.2" height="2.6" fill="#4DB2FF"/>' + ndOta(50, 45, .38, 0, "#5B3FA0") + '<g transform="translate(50 45) scale(.38)">' + ND_CROWN.replace('M-6 -6', 'M-6 -7') + '</g>' +
    '<rect x="66" y="43" width="6" height="6" rx="1" fill="#FF6FA5"/><rect x="66" y="45.4" width="6" height="1.4" fill="#FFD54A"/>' +
    '<rect x="24" y="50" width="4" height="6" rx="1" fill="#E8382F"/><ellipse cx="40" cy="53" rx="3.6" ry="3" fill="#FFD84A"/><rect x="58" y="50" width="5" height="6" rx="1" fill="#7CD67C"/><rect x="72" y="51" width="4" height="5" rx="1" fill="#FF8A3C"/>' +
    '<ellipse cx="60.5" cy="54.6" rx="5" ry="1.6" fill="none" stroke="#E8382F" stroke-width="1.4"/>',
  top: [[26, "#E8382F"], [27, "#2E7FD6"], [26.5, "#F2B92A"]].map(function(r, i){ return '<ellipse cx="' + r[0] + '" cy="' + (59.6 - i * 1.6) + '" rx="6" ry="2" fill="none" stroke="' + r[1] + '" stroke-width="1.6"/>'; }).join("") +
    '<g class="nd-toss"><ellipse cx="34" cy="50" rx="4.4" ry="1.6" fill="none" stroke="#7CD67C" stroke-width="1.6"/></g>',
  fc: "#2E7FD6", tc: "#fff", front: [[36, "#E8382F"], [50, "#FFD54A"], [64, "#7CD67C"]].map(function(r){ return '<circle cx="' + r[0] + '" cy="78.5" r="6" fill="none" stroke="' + r[1] + '" stroke-width="2.6"/>'; }).join("") });


// 🐸⛄ カエルの雪だるま（12〜2月）：頭がカエルの形・はっぱの ぼうし
ND.snowfrog = '<svg viewBox="0 0 100 100">' + GND +
  '<path d="M32 66 L16 56 M18 58 L14 54 M20 60 L16 62 M68 66 L84 56 M82 58 L86 54 M80 60 L84 62" stroke="#6E4527" stroke-width="2" fill="none" stroke-linecap="round"/>' +
  '<circle cx="50" cy="74" r="20" fill="#fff"/><path d="M35 84 Q50 93 65 84" stroke="#D6E4F0" stroke-width="5" fill="none" opacity=".7"/>' +
  '<circle cx="39" cy="34" r="8" fill="#fff"/><circle cx="61" cy="34" r="8" fill="#fff"/><ellipse cx="50" cy="46" rx="19" ry="13" fill="#fff"/><path d="M34 52 Q50 60 66 52" stroke="#D6E4F0" stroke-width="4" fill="none" opacity=".7"/>' +
  '<circle cx="39" cy="34" r="3.2" fill="#222"/><circle cx="61" cy="34" r="3.2" fill="#222"/><circle cx="40" cy="33" r="1" fill="#fff"/><circle cx="62" cy="33" r="1" fill="#fff"/>' +
  '<ellipse cx="35" cy="45" rx="3" ry="1.8" fill="#F7A8C8"/><ellipse cx="65" cy="45" rx="3" ry="1.8" fill="#F7A8C8"/>' +
  '<path d="M33 56 Q50 63 67 56 L67 61 Q50 67 33 61 Z" fill="#3E9A4A"/><path d="M58 60 L60 74 L66 73 L63 60 Z" fill="#2F7D3A"/><path d="M59 70 h6 M59.4 67 h5.4" stroke="#FFD54A" stroke-width="1"/>' +
  '<circle cx="50" cy="70" r="2" fill="#333"/><circle cx="50" cy="78" r="2" fill="#333"/>' +
  '<path d="M50 30 Q42 22 46 16 Q52 20 50 30 Z" fill="#5CB85C"/><path d="M50 30 Q56 22 60 22 Q58 30 50 30 Z" fill="#4DB052"/><path d="M50 30 L50 26" stroke="#3E7A2A" stroke-width="1.2"/>' +
  '<g fill="#fff"><circle class="nd-snow" cx="18" cy="18" r="1.6"/><circle class="nd-snow" style="animation-delay:1.2s" cx="84" cy="22" r="1.4"/><circle class="nd-snow" style="animation-delay:2.1s" cx="76" cy="8" r="1.2"/></g></svg>';

// 🌀⛄ おたまの雪だるま（12〜2月）：雪の しっぽが にょろっと
ND.snowotama = '<svg viewBox="0 0 100 100">' + GND.replace('cx="50"', 'cx="56"').replace('rx="30"', 'rx="38"') +
  '<path d="M52 64 C64 56 72 72 82 62 Q88 56 94 58 C90 70 78 80 66 80 C60 80 56 82 52 84 Z" fill="#fff"/><path d="M58 80 C70 80 82 74 90 64" stroke="#D6E4F0" stroke-width="3" fill="none" opacity=".8"/>' +
  '<circle cx="38" cy="68" r="22" fill="#fff"/><path d="M22 78 Q38 92 54 78" stroke="#D6E4F0" stroke-width="5" fill="none" opacity=".7"/>' +
  '<circle cx="30" cy="64" r="3.4" fill="#222"/><circle cx="46" cy="64" r="3.4" fill="#222"/><circle cx="31" cy="63" r="1.1" fill="#fff"/><circle cx="47" cy="63" r="1.1" fill="#fff"/>' +
  '<ellipse cx="24" cy="72" rx="3.2" ry="2" fill="#F7A8C8"/><ellipse cx="52" cy="72" rx="3.2" ry="2" fill="#F7A8C8"/>' +
  '' +
  '<g transform="rotate(-14 38 46)"><path d="M28 50 L31 36 L45 36 L48 50 Z" fill="#E8382F"/><ellipse cx="38" cy="50" rx="12" ry="2.6" fill="#C2312A"/><circle cx="38" cy="34.4" r="2.6" fill="#fff"/></g>' +
  ndTw(70, 40, .8, 0) + '<g fill="#fff"><circle class="nd-snow" cx="16" cy="20" r="1.6"/><circle class="nd-snow" style="animation-delay:1.4s" cx="84" cy="26" r="1.4"/><circle class="nd-snow" style="animation-delay:2.3s" cx="62" cy="10" r="1.2"/></g></svg>';

// ---- 表に入れる ----
var ND_DEC = {
  sukuiya:   { n: "おたますくいの屋台", p: 30, c: "fes", land: 1, bm: 1.45 },
  takoyaki:  { n: "おたまのたこやき屋台", p: 30, c: "fes", land: 1, bm: 1.45 },
  otamayaki: { n: "おたま焼き屋台", p: 30, c: "fes", land: 1, bm: 1.45 },
  shateki:   { n: "射的屋台", p: 30, c: "fes", land: 1, bm: 1.45 },
  wataame:   { n: "わたあめ屋台", p: 25, c: "fes", land: 1, bm: 1.45 },
  ringoame:  { n: "りんごあめ屋台", p: 25, c: "fes", land: 1, bm: 1.45 },
  wanage:    { n: "わなげ屋台", p: 30, c: "fes", land: 1, bm: 1.45 },
  oden:      { n: "おでん屋台", p: 30, c: "fes", land: 1, bm: 1.45 },
  ramen:     { n: "ケロ麺ラーメン屋台", p: 30, c: "fes", land: 1, bm: 1.45 },
  fuusen:    { n: "ふうせん売り", p: 20, c: "fes", land: 1, bm: 1.3 },
  kanransha: { n: "ミニ観覧車", p: 30, c: "park", land: 1, bm: 1.75 },
  merry:     { n: "メリーゴーランド", p: 30, c: "park", land: 1, bm: 1.55 },
  karaoke:   { n: "カラオケステージ", p: 30, c: "park", land: 1, bm: 1.5 },
  ufo:       { n: "UFO", p: 25, c: "park", bm: 1.35 },
  kaohame:   { n: "カエルの顔ハメパネル", p: 15, c: "park", land: 1, bm: 1.3 },
  kataturi:  { n: "カタツムリのレース場", p: 20, c: "park", land: 1, bm: 1.4 },
  swan:      { n: "スワンボート", p: 25, c: "park", bm: 1.25 },
  roten:     { n: "カエルの露天風呂", p: 30, c: "frog", land: 1, bm: 1.45 },
  ijiobake:  { n: "いじりぃおばけ", p: 15, c: "frog", bm: 1 },
  busstop:   { n: "おたまバス停", p: 15, c: "tool", land: 1, bm: 1.3 },
  gacha:     { n: "ラビのガチャガチャ機", p: 20, c: "tool", land: 1, bm: 1.05 },
  picnic:    { n: "ピクニックシート", p: 15, c: "tool", land: 1, bm: 1.3 },
  domino:    { n: "牌のドミノ", p: 20, c: "dp", land: 1, bm: 1.2 },
  yakuman:   { n: "役満トロフィー", p: 25, c: "dp", land: 1, bm: .95 },
  tulip:     { n: "チューリップ", p: 10, c: "nat", bm: .9 },
  clover:    { n: "クローバー", p: 5, c: "nat", bm: .75 },
  snowman:   { n: "雪だるま", p: 20, c: "sea", season: "12〜2月", land: 1, bm: 1.15 },
  snowfrog:  { n: "カエルの雪だるま", p: 20, c: "sea", season: "12〜2月", land: 1, bm: 1.15 },
  snowotama: { n: "おたまの雪だるま", p: 20, c: "sea", season: "12〜2月", land: 1, bm: 1.15 }
};
(function(){ for (var k in ND_DEC){ ND_DEC[k].svg = ND[k]; DEC[k] = ND_DEC[k]; } })();
CATS.splice(4, 0, ["fes", "🏮 おまつり"], ["park", "🎡 ゆうえんち"]);
SETS.fesfood = { n: "たべもの屋台セット", p: 60, w: 5.2, h: 2.1, parts: [["takoyaki", -1.65, 0, .95], ["oden", 0, 0, .95], ["ramen", 1.65, 0, .95]] };
SETS.fessweet = { n: "スイーツ屋台セット", p: 60, w: 5.2, h: 2.1, parts: [["wataame", -1.65, 0, .95], ["otamayaki", 0, 0, .95], ["ringoame", 1.65, 0, .95]] };
SETS.fesplay = { n: "あそび屋台セット", p: 60, w: 5.2, h: 2.1, parts: [["sukuiya", -1.65, 0, .95], ["shateki", 0, 0, .95], ["wanage", 1.65, 0, .95]] };
SETS.yuenchi = { n: "ゆうえんちセット", p: 50, w: 6.2, h: 3.4, parts: [["kanransha", -1.4, 0, 1.4], ["merry", 1.2, 0, 1.15], ["fuusen", 3.2, 0, .7]] };
SETS.fesfood.e = "🐙"; SETS.fessweet.e = "🍭"; SETS.fesplay.e = "🎯"; SETS.yuenchi.e = "🎡";
// 字が入っているデコは 反転しない
["sukuiya", "takoyaki", "otamayaki", "shateki", "wataame", "ringoame", "wanage", "oden", "ramen", "kaohame", "busstop", "yakuman"].forEach(function(k){ SP_NOFLIP[k] = 1; });
NEW_CSS += '.nd-swim{animation:ndSwim 3.2s ease-in-out infinite alternate}@keyframes ndSwim{from{transform:translateX(-3px)}to{transform:translateX(3px)}}' +
  '.nd-roll{animation:ndRoll 1.6s ease-in-out infinite}@keyframes ndRoll{0%,40%{transform:rotate(0)}70%,100%{transform:rotate(180deg)}}' +
  '.nd-bob{animation:ndBob 2.8s ease-in-out infinite}@keyframes ndBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.4px)}}' +
  '.nd-hover{animation:ndHov 3s ease-in-out infinite}@keyframes ndHov{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}' +
  '.nd-hop{animation:ndHop 1.6s ease-in-out infinite}@keyframes ndHop{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}' +
  '.nd-peek{animation:ndPeek 3.4s ease-in-out infinite}@keyframes ndPeek{0%,30%{transform:translateY(7px)}45%,80%{transform:translateY(0)}100%{transform:translateY(7px)}}' +
  '.nd-cork{animation:ndCork 2.4s ease-in infinite;opacity:0}@keyframes ndCork{0%{transform:translate(0,0);opacity:0}8%{opacity:1}45%{transform:translate(-12px,-14px);opacity:1}55%,100%{transform:translate(-13px,-15px);opacity:0}}' +
  '.nd-spin{animation:ndSpin 24s linear infinite}@keyframes ndSpin{to{transform:rotate(360deg)}}' +
  '.nd-unspin{transform-box:fill-box;transform-origin:50% 0;animation:ndUnspin 24s linear infinite}@keyframes ndUnspin{to{transform:rotate(-360deg)}}' +
  '.nd-turn{animation:ndTurn 3s ease-in-out infinite}@keyframes ndTurn{0%,50%{transform:rotate(0)}80%,100%{transform:rotate(180deg)}}' +
  '.nd-note{animation:ndNote 2.6s ease-out infinite;opacity:0}@keyframes ndNote{0%{transform:translateY(4px);opacity:0}25%{opacity:1}100%{transform:translateY(-10px);opacity:0}}' +
  '.nd-abduct{animation:ndAbd 3.6s ease-in infinite}@keyframes ndAbd{0%{transform:translateX(0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateX(-38px);opacity:0}}' +
  '.nd-beam{animation:ndBeam 1.8s ease-in-out infinite alternate}@keyframes ndBeam{from{opacity:.7}to{opacity:1}}' +
  '.nd-crawl{animation:ndCrawl 9s ease-in-out infinite alternate}@keyframes ndCrawl{from{transform:translateX(0)}to{transform:translateX(2px)}}' +
  '.nd-whisk{transform-box:fill-box;transform-origin:100% 0;animation:ndWhisk 1.2s ease-in-out infinite alternate}@keyframes ndWhisk{from{transform:rotate(-6deg)}to{transform:rotate(8deg)}}' +
  '.nd-wob{animation:ndWob 2.2s ease-in-out infinite}@keyframes ndWob{0%,100%{transform:rotate(0)}50%{transform:rotate(-4deg)}}' +
  '.nd-yuge{animation:ndYuge 2.8s ease-in-out infinite}@keyframes ndYuge{0%,100%{transform:translateY(0);opacity:.35}50%{transform:translateY(-4px);opacity:.95}}' +
  '.nd-toss{animation:ndToss 2.6s ease-in-out infinite;opacity:0}@keyframes ndToss{0%{transform:translate(-6px,8px);opacity:0}10%{opacity:1}50%{transform:translate(12px,-6px)}85%{transform:translate(26px,4px);opacity:1}100%{transform:translate(26px,4px);opacity:0}}' +
  '.nd-snow{animation:ndSnow 4s linear infinite;opacity:0}@keyframes ndSnow{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(40px);opacity:0}}';
function spCanFlip(d){ return !!d && !d.gst && !SP_NOFLIP[d.d]; }
function spInner(d){ var b = spBase(d), t = (d.r ? "rotate(" + d.r + "deg)" : "") + (d.f && spCanFlip(d) ? " scaleX(-1)" : ""); return t ? '<span class="rot" style="transform:' + t + '">' + b.art + '</span>' : b.art; }
(function(){ try { var s = document.createElement("style"); s.textContent = ".dk .rot{display:block;transform-origin:50% 85%}"; document.head.appendChild(s); } catch (e) {} })();
// 夜の明るさ（さんぽと同じ）
var SP_SKY = [ // [時, R, G, B, こさ, 街灯]
  [0, 14, 20, 64, .52, 1], [4.5, 14, 20, 64, .52, 1], [5.5, 80, 60, 130, .38, .8], [6.5, 255, 150, 110, .26, .3], [8, 255, 205, 150, .13, 0],
  [10, 255, 255, 255, 0, 0], [15.5, 255, 255, 255, 0, 0], [16.8, 255, 135, 55, .26, .25], [18, 150, 60, 110, .36, .7], [19, 28, 28, 78, .48, 1], [24, 14, 20, 64, .52, 1]];;   // さんぽの SKY と同じ
function spSkyAt(h){ for (var i = 0; i < SP_SKY.length - 1; i++){ var a = SP_SKY[i], b = SP_SKY[i + 1]; if (h >= a[0] && h <= b[0]){ var k = (h - a[0]) / (b[0] - a[0] || 1), f = function(n){ return a[n] + (b[n] - a[n]) * k; }; return { r: Math.round(f(1)), g: Math.round(f(2)), b: Math.round(f(3)), a: f(4), lamp: f(5) }; } } return { r: 0, g: 0, b: 0, a: 0, lamp: 0 }; }
(function(){ try { var s = document.createElement("style"); s.textContent = NEW_CSS.replace(".nw-glow{opacity:.22}.night .nw-glow{opacity:1}", ".nw-glow{opacity:calc(.22 + var(--lamp,0) * .78)}"); document.head.appendChild(s); } catch (e) {} })();

// ★【1211e】夕方・夜・天気の色を、デコそのものに つける（上にはみ出した ところも 同じ色に）
//   お庭のデコの紙を 色の幕より上に出して、デコの絵に フィルターで 同じ色を まぜる（幕と同じ計算：もとの色×(1−こさ)＋幕の色×こさ）
var SP_WXT = { cloud: [90, 100, 120, .14], rain: [40, 60, 100, .2], snow: [235, 245, 255, .32] };
function spTod(g, k, wx){
  if (!g) return;
  if (!document.getElementById("sptodf")){
    var ns = "http://www.w3.org/2000/svg", sv = document.createElementNS(ns, "svg");
    sv.setAttribute("width", "0"); sv.setAttribute("height", "0"); sv.setAttribute("aria-hidden", "true"); sv.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    sv.innerHTML = '<filter id="sptodf" color-interpolation-filters="sRGB"><feColorMatrix id="sptodw" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/><feColorMatrix id="sptods" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/></filter>';
    document.body.appendChild(sv);
    var st = document.createElement("style");
    st.textContent = "#dland,#spland{z-index:456!important}.garden.tod .dland .dk>*,.garden.tod .dland .frog svg{filter:url(#sptodf)}";
    document.head.appendChild(st);
  }
  var mx = function(r, gg, b, m){ var q = (1 - m).toFixed(3); return [q, 0, 0, 0, (m * r / 255).toFixed(3), 0, q, 0, 0, (m * gg / 255).toFixed(3), 0, 0, q, 0, (m * b / 255).toFixed(3), 0, 0, 0, 1, 0].join(" "); };
  var w = SP_WXT[wx] || null, ms = k ? k.a * .8 : 0;   // デコは お庭のはしに多いので、はしの こさに近く
  document.getElementById("sptodw").setAttribute("values", w ? mx(w[0], w[1], w[2], w[3]) : mx(0, 0, 0, 0));
  document.getElementById("sptods").setAttribute("values", mx(k ? k.r : 0, k ? k.g : 0, k ? k.b : 0, ms));
  g.classList.toggle("tod", !!w || ms > .01);
}

// ===== ★【1205e】わたしの池に、たまたまさんぽでデコった池を出す（見るだけ） =====
//   ike.html から使う：SPIKE.set(係の sp)・SPIKE.after()（池を描いたあと）・SPIKE.bg()（池の下の絵）
var SPIKE = (function(){
  var G = null, P = null, ok = false, built = false;
  function $i(id){ return document.getElementById(id); }
  function cache(){ try { var C = JSON.parse(localStorage.getItem("sanpo_cache_v1") || "null"); if (C && C.me) return { theme: C.me.theme, rim: C.me.rim, deco: C.me.deco, likes: C.me.likes, un: 0, ls: C.ls || 0, at: C.at || 0 }; } catch (e) {} return null; }
  // ★1212e さんぽで いま動かしたばかり（2分以内）で、係の答えが それより古いときは、スマホに おぼえた並べ方を出す（係に とどくまでの あいだ）
  function fresh(sp){ var C = cache(); if (!sp || !C || !C.ls || !C.at || Date.now() - C.at > 120000 || (sp.ls || 0) >= C.ls) return sp;
    var o = {}; for (var k in sp) o[k] = sp[k]; o.theme = C.theme; o.rim = C.rim; o.deco = C.deco; return o; }
  function mount(){
    if (built) return !!G; var sc = $i("pscroll"); if (!sc) return false; built = true;
    var st = document.createElement("style"); st.textContent = SP_GARDEN_CSS + SP_IKE_CSS; document.head.appendChild(st);
    G = document.createElement("div"); G.className = "garden sp-ike"; G.id = "spg";
    G.innerHTML = '<div class="thx" id="spthx"></div><div class="dland" id="spland"></div><div class="nightf" id="spnight"></div>';
    sc.parentNode.insertBefore(G, sc); G.insertBefore(sc, $i("spland"));
    var bar = document.createElement("div"); bar.className = "sp-bar"; bar.innerHTML = '<span class="sp-lk" id="splk"></span><a class="sp-go" href="sanpo.html#mine">🎨 デコる<small>たまたまさんぽ</small></a>';
    var pw = sc.closest(".pondwrap"); if (pw && pw.parentNode) pw.parentNode.insertBefore(bar, pw.nextSibling);
    window.addEventListener("resize", function(){ clearTimeout(mount.t); mount.t = setTimeout(after, 200); });
    setInterval(sky, 60000);
    return true;
  }
  function set(sp){ if (!sp) return; P = fresh(sp); ok = true; if (mount()) after(); dot(); }
  function dot(){ var n = P && P.un || 0;
    document.querySelectorAll('[data-t="mise"],.sanpo-go').forEach(function(b){ b.classList.toggle("sp-dot", n > 0); });
    var lk = $i("splk"); if (lk) lk.textContent = P ? "💕 " + (P.likes || 0) : ""; }
  function sky(){ if (!G) return; var d = new Date(), k = spSkyAt(d.getHours() + d.getMinutes() / 60), rgb = k.r + "," + k.g + "," + k.b, A = function(m){ return "rgba(" + rgb + "," + (k.a * m).toFixed(3) + ")"; };
    $i("spnight").style.background = "radial-gradient(ellipse 62% 56% at 50% 55%, " + A(.3) + " 0%, " + A(.55) + " 58%, " + A(1) + " 100%)"; G.style.setProperty("--lamp", k.lamp.toFixed(2));
    spTod(G, k, (typeof D !== "undefined" && D && D.wx) || "sun"); }   // ★1211e デコにも 同じ色
  function after(){
    if (!P || !mount()) return; var sc = $i("pscroll"), pond = $i("pond"); if (!sc || !pond) return;
    if (!pond.querySelector("#wg2") && typeof drawPond === "function" && typeof D !== "undefined" && D && !after.re){ after.re = 1; try { drawPond(); } finally { after.re = 0; } return; }   // 池の下の絵を さんぽの形に
    var wx = (typeof D !== "undefined" && D && D.wx) || "sun";
    G.className = "garden sp-ike th-" + (P.theme || "kusa") + " wx-" + wx + (sc.classList.contains("zoom") ? " sp-zoom" : "");
    $i("spthx").innerHTML = themeHtml(P.theme || "kusa", G.clientWidth, G.clientHeight); sky();
    pond.querySelectorAll(".spd,.prim").forEach(function(e){ e.remove(); });
    var land = $i("spland"); land.querySelectorAll(".dk").forEach(function(e){ e.remove(); });   // ★1211b お庭のカエルは のこす
    // ★1205f さんぽの池と同じ：夜の星と月・雨の水の輪（わたしの池の 天気の色と雨・雪の絵は かくす）
    var ex = document.createElement("div"); ex.className = "stars spd"; ex.innerHTML = [[18,30],[27,46],[36,28],[44,60],[52,36],[60,52],[68,30],[75,62],[82,42],[30,66],[56,70],[40,44],[64,40],[22,56]].map(function(q, i){ return '<i style="left:' + q[0] + '%;top:' + q[1] + '%;animation-delay:-' + (i * .43).toFixed(2) + 's">✦</i>'; }).join("") + '<b class="moon"></b>'; pond.appendChild(ex);
    if (wx === "rain") [[30, 50], [62, 44], [48, 72], [76, 68], [22, 70]].forEach(function(q, i){ var rp = document.createElement("div"); rp.className = "deco ripple amb spd"; rp.style.cssText = "left:" + q[0] + "%;top:" + q[1] + "%;animation-delay:" + (i * .6) + "s;z-index:340"; pond.appendChild(rp); });
    var bg = pond.querySelector(".pbg"), rim = rimSvg(P.rim || "none");
    if (rim){ var t = document.createElement("div"); t.innerHTML = rim; var r = t.firstChild; if (r){ r.classList.add("spd"); if (bg && bg.nextSibling) pond.insertBefore(r, bg.nextSibling); else pond.appendChild(r); } }
    var Gr = G.getBoundingClientRect(), Q = sc.getBoundingClientRect(), dfsL = Q.width * .075, dfsP = pond.clientWidth * .075, anchor = pond.querySelector("canvas");
    (P.deco || []).forEach(function(d){
      if (d.th && d.th !== P.theme) return;
      var it = DEC[d.d] || THOBJ[d.d] || GUEST[d.d] || SETS[d.d]; if (!it) return;
      var x = d.x, y = d.y, q;
      if (d.pc) q = { x: x, y: y };
      else q = { x: (Gr.left + x / 100 * Gr.width - Q.left) / Q.width * 100, y: (Gr.top + y / 100 * Gr.height - Q.top) / Q.height * 100 };
      var wet = q.x > 0 && q.x < 100 && q.y > 0 && q.y < 100 && inPond(q.x, q.y);
      if (SETS[d.d] && d.pi === undefined) return;   // ばらしていないセットは さんぽで開いたときに ならぶ
      var b = spBase(d), e = document.createElement("div"); e.className = "dk spd d-" + d.d;
      e.innerHTML = spInner(d);
      // ★1212b 池の中のデコも、たまたまさんぽと同じく おたま・いじりぃ（池の絵）より上へ。カエルとは 下にあるほど手前（10＋たての位置）
      if (wet){ e.style.cssText = "left:" + q.x + "%;top:" + q.y + "%;z-index:" + (10 + Math.round(q.y)) + ";font-size:" + (dfsP * b.m * (d.s || 1)).toFixed(1) + "px"; pond.appendChild(e); }
      else { if (d.pc){ x = (Q.left - Gr.left + q.x / 100 * Q.width) / Gr.width * 100; y = (Q.top - Gr.top + q.y / 100 * Q.height) / Gr.height * 100; }
        e.style.cssText = "left:" + x + "%;top:" + y + "%;z-index:" + (10 + Math.round(y)) + ";font-size:" + (dfsL * b.m * (d.s || 1)).toFixed(1) + "px"; land.appendChild(e); }
    });
    if (typeof landFrogs === "function") landFrogs();
    room(); dot();
  }
  function room(){   // ★1211b デコが上にはみ出したら、そのぶん池を下げる（上のお知らせに かからないように）
    if (!G) return; G.style.marginTop = ""; if (G.classList.contains("sp-zoom")) return;
    var top = G.getBoundingClientRect().top, m = top, base = parseFloat(getComputedStyle(G).marginTop) || 0;
    G.querySelectorAll(".dland > *, .pond .dk").forEach(function(e){ var r = e.getBoundingClientRect(); if (r.height && r.top < m) m = r.top; });
    if (m < top - 1) G.style.marginTop = Math.ceil(base + top - m + 4) + "px";
    if (!room.n){ room.n = 1; setTimeout(function(){ room(); room.n = 0; }, 400); } }
  function bg(){ return POND_BG2; }
  (function(){ var c = cache(); if (c){ P = c; ok = true; } if (window.SP_LAST){ P = fresh(window.SP_LAST); ok = true; } if (ok && mount()) after(); })();
  return { set: set, after: after, bg: bg, on: function(){ return ok; } };
})();
