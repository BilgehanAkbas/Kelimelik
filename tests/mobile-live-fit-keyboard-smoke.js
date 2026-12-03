const fs=require("fs");
const path=require("path");
const assert=require("assert");
const ROOT=path.resolve(__dirname,"..");
const css=fs.readFileSync(path.join(ROOT,"src","css","mobile-fixes.css"),"utf8");
const app=fs.readFileSync(path.join(ROOT,"src","js","app.js"),"utf8");

// Türkçe klavye: Q ve W yok (ekran, online ve fiziksel klavye)
assert.strictEqual((app.match(/\["E","R","T","Y","U","I","O","P","Ğ","Ü"\]/g)||[]).length,2,"Tek oyunculu ve online ilk satır E ile başlamalı");
assert(!/\["Q","W"/.test(app),"Ekran klavyesinde Q/W kalmamalı");
assert(app.includes('..."ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZX"'),"Fiziksel klavyede Q/W kabul edilmemeli");

// Ana tahta render'ı kapanan bot penceresindeki .tile taşlarına dokunmaz
assert(app.includes('board.querySelectorAll(".tile").forEach(t=>{'));
assert(!app.includes('document.querySelectorAll(".tile").forEach'));

// Canlı/bot maç telefonda ekran yüksekliğine göre boyutlanır, klavye altta sabit kalır
assert(css.includes(".opponent-side .live-board-kelimelik{--live-s:clamp(14px,min(5vw,2.2dvh),24px)!important}"));
assert(css.includes(".self-side .live-board-kelimelik{--live-s:clamp(24px,min(8.4vw,4.1dvh),38px)!important}"));
assert(css.includes(".live-keyboard,.bot-keyboard-shell{\n    position:sticky!important;"));
assert(css.includes("@media (max-width: 760px) and (max-height: 700px){"));
// Tahtalar ortalı: kart içinde içerik genişliğinde ve Klasik'te boş sayaç sütunu yok
assert(css.includes('.live-side .live-board{width:max-content!important;margin-inline:auto!important;justify-self:center!important}'));
assert(css.includes(".live-board-classic .live-board-row{\n  grid-template-columns:max-content!important;\n  column-gap:0!important\n}"));
// Tablet/yatay telefonda yan yana tahtalar karta sığar
assert(css.includes("@media (min-width: 761px) and (max-width: 1100px){\n  .live-board-kelimelik{--live-s:clamp(24px,3.4vw,45px)!important}"));
console.log("✓ Mobil canlı maç tek ekrana sığıyor, klavye sabit, Q/W kaldırıldı, bot sonrası render güvenli");
