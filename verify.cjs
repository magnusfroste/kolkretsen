#!/usr/bin/env node
/* verify.cjs – Kolkretsen. Kontrollerar uppgifterna mot en handskriven facitlista,
   som är skriven oberoende av appens egen data. Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');

require('./public/data.js');
const D = globalThis.KK;
let fel = 0;
const ok = (m) => console.log('ok: ' + m);
const bad = (m) => { fel += 1; console.log('FEL: ' + m); };

/* ---------- handskrivet facit: fråga -> [station, rätt svar] ---------- */
const FACIT = [
  ['En växt tar upp koldioxid', 'Växten', 'In i växten'],
  ['En hare äter växten', 'Djuret', 'In i haren'],
  ['Haren andas', 'Luften', 'Det lämnar kroppen som koldioxid'],
  ['Löv och grenar faller', 'Jorden', 'I jorden som humus'],
  ['Havet tar upp koldioxid ur luften', 'Havet', 'I havet'],
  ['Kol och olja bildades', 'Marken', 'I marken'],
  ['Ett kraftverk eldar kol', 'Luften', 'Ut i luften som koldioxid'],
  ['Cement görs av kalksten', 'Fabriken', 'I fabriken'],
  ['En skog får växa fritt', 'Skogen', 'I träden och i skogens jord'],
  ['Haven tar upp koldioxid från luften', 'Havet', 'Ner i havet'],
  ['Du äter en potatis', 'Maten', 'I maten'],
  ['Kolet från maten tas upp i tarmen', 'Blodet', 'Ut i blodet'],
  ['Socker förbränns med syre', 'Cellerna', 'I kroppens celler'],
  ['Koldioxiden lämnar cellerna', 'Lungorna', 'Till lungorna'],
  ['Du andas ut', 'Luften', 'I luften']
];

if (D.nivaer.length !== 3) bad('antal nivåer är ' + D.nivaer.length + ', väntat 3');
else ok('tre nivåer');

let antal = 0;
D.nivaer.forEach((nv, ni) => {
  if (nv.uppgifter.length !== 5) bad('nivå ' + (ni + 1) + ' har ' + nv.uppgifter.length + ' uppgifter');
  if (nv.stationer.length !== 5) bad('nivå ' + (ni + 1) + ' har inte fem stationer');
  if (typeof nv.start !== 'number' || nv.start < 0 || nv.start >= nv.stationer.length) bad('nivå ' + (ni + 1) + ' saknar giltig start');
  nv.uppgifter.forEach((u) => {
    antal += 1;
    const f = FACIT.find((x) => u.q.startsWith(x[0]));
    if (!f) { bad('frågan finns inte i facit: ' + u.q.slice(0, 50)); return; }
    const [pref, station, svar] = f;
    if (u.svar !== svar) bad('fel svar i "' + pref + '": ' + u.svar);
    if (u.alt.indexOf(u.svar) === -1) bad('rätt svar saknas bland brickorna: ' + pref);
    if (u.alt.length !== 3) bad('inte tre brickor: ' + pref);
    if (new Set(u.alt).size !== 3) bad('dubblett bland brickorna: ' + pref);
    if (u.alt.filter((a) => a === u.svar).length !== 1) bad('fler än ett rätt: ' + pref);
    if (u.q.indexOf(u.svar) !== -1) bad('frågan avslöjar svaret: ' + pref);
    if (nv.stationer[u.till] !== station) bad('fel station i "' + pref + '": ' + nv.stationer[u.till] + ' ≠ ' + station);
    if (!u.bra || u.bra.length < 20) bad('förklaring saknas: ' + pref);
    if (!u.fel2 || u.fel2.length < 15) bad('fel2 saknas: ' + pref);
    if (!nv.intro || !nv.fel1) bad('nivåtext saknas i nivå ' + (ni + 1));
  });
});
if (antal !== 15) bad('antal uppgifter är ' + antal + ', väntat 15');
else ok('15 uppgifter matchar handskrivet facit');

/* ---------- röst, talsyntes, skriptordning, kodsnutt, Lgr22 ---------- */
const ljudDir = path.join(__dirname, 'public', 'ljud');
const lines = fs.readFileSync(path.join(ljudDir, 'lines.js'), 'utf8');
const ROST = JSON.parse(lines.slice(lines.indexOf('{'), lines.lastIndexOf('}') + 1));
let meningar = 0;
D.nivaer.forEach((nv) => {
  meningar += 1; // intro
  meningar += 1; // fel1
  nv.uppgifter.forEach((u) => { meningar += 3; });
});
meningar += Object.keys(D.FRASER).length;
let saknas = 0;
const kolla = (t) => {
  if (!ROST[t]) { bad('saknar mp3: ' + t.slice(0, 60)); saknas += 1; return; }
  if (!fs.existsSync(path.join(ljudDir, ROST[t] + '.mp3'))) { bad('filen saknas: ' + ROST[t]); saknas += 1; }
};
Object.values(D.FRASER).forEach(kolla);
D.nivaer.forEach((nv) => {
  kolla(nv.intro); kolla(nv.fel1);
  nv.uppgifter.forEach((u) => { kolla(u.q); kolla(u.bra); kolla(u.fel2); });
});
if (!saknas) ok(Object.keys(ROST).length + ' meningar, alla med mp3-fil');

const app = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
if (/speechSynthesis/.test(app)) bad('app.js innehåller speechSynthesis'); else ok('ingen talsyntes i koden');

const html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
const iLines = html.indexOf('ljud/lines.js');
const iRost = html.indexOf('ljud/rosten.js');
const iData = html.indexOf('data.js');
const iApp = html.indexOf('app.js');
if (!(iLines !== -1 && iLines < iRost && iRost < iData && iData < iApp)) bad('fel skriptordning i index.html');
else ok('scriptordning: lines.js före rosten.js');
if (html.indexOf('https://www.skolappar.org/kotten.js') === -1) bad('kotten.js-kodsnutten saknas');
else ok('kotten.js-kodsnutten finns');

const citat = 'Kolatomens egenskaper och kretslopp i naturen, i samhället och i människokroppen.';
if (html.indexOf(citat) === -1) bad('Lgr22-citatet är inte ordagrant');
else ok('Lgr22-citatet är ordagrant (KE.7-9.1.5)');

console.log(fel === 0 ? '\n0 fel' : '\n' + fel + ' fel');
process.exit(fel === 0 ? 0 : 1);
