/* ITパスの用語表の点検: 全問題に用語が1つ以上当たるか、キーワードの重複、問題ごとの用語の数を表示する。
   node tools/check-itpass-gloss.js */
var fs = require("fs"), path = require("path");
global.window = {};
eval(fs.readFileSync(path.join(__dirname, "../itpass/units.js"), "utf8") + fs.readFileSync(path.join(__dirname, "../itpass/glossary.js"), "utf8") + ";global.I=ITPASS;global.G=ITPASS_GLOSS;");
eval(fs.readFileSync(path.join(__dirname, "../app.js"), "utf8").match(/\/\* GLOSSMATCH \*\/[\s\S]*?\/\* \/GLOSSMATCH \*\//)[0]);
var seen = {}, dup = [], none = [], hist = {};
G.forEach(function (e) { e.k.forEach(function (k) { if (seen[k]) dup.push(k + " (" + seen[k] + " / " + e.t + ")"); seen[k] = e.t; }); if (!e.c || !e.t || !e.d || !e.m) console.log("項目が足りない:", e.t); });
I.forEach(function (u) { u.ps.forEach(function (p, i) { var m = glossTerms(G, p); hist[m.length] = (hist[m.length] || 0) + 1; if (!m.length) none.push(u.id + "-" + i + " " + p.t); if (process.argv[2] === "-v") console.log(u.id + "-" + i, p.t, "=>", m.map(function (e) { return e.t; }).join(" / ")); }); });
console.log("用語", G.length, "語 / 問題", I.reduce(function (a, u) { return a + u.ps.length; }, 0), "問");
console.log("問題ごとの用語の数:", JSON.stringify(hist));
if (dup.length) console.log("キーワードの重複:", dup.join(", "));
if (none.length) { console.log("用語が当たらない問題:\n" + none.join("\n")); process.exit(1); }
