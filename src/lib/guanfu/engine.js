// 观复三问：八字与六爻计算，全部在浏览器里运行。与 github.com/majanys/guanfu-sanwen 的 Python 版结果一致。
import lunar from 'lunar-javascript';
import jing from './jing.json' with { type: 'json' };
const { Solar } = lunar;
export const G = '甲乙丙丁戊己庚辛壬癸', Z = '子丑寅卯辰巳午未申酉戌亥';
const CYC = '木火土金水';
export const WG = Object.fromEntries([...G].map((c, i) => [c, '木木火火土土金金水水'[i]]));
export const WZ = Object.fromEntries([...Z].map((c, i) => [c, '水土木木土火火土金金土水'[i]]));
const CANG = { 子: '癸', 丑: '己癸辛', 寅: '甲丙戊', 卯: '乙', 辰: '戊乙癸', 巳: '丙庚戊', 午: '丁己', 未: '己丁乙', 申: '庚壬戊', 酉: '辛', 戌: '戊辛丁', 亥: '壬甲' };
const HE = Object.fromEntries([...'子丑寅亥卯戌辰酉巳申午未'].map((c, i) => [c, '丑子亥寅戌卯酉辰申巳未午'[i]]));
const chong = (z) => Z[(Z.indexOf(z) + 6) % 12];
const mod = (a, n) => ((a % n) + n) % n;
export function shen(day, g) {
  const d = mod(CYC.indexOf(WG[g]) - CYC.indexOf(WG[day]), 5), same = G.indexOf(day) % 2 === G.indexOf(g) % 2;
  return [['比肩', '劫财'], ['食神', '伤官'], ['偏财', '正财'], ['七杀', '正官'], ['偏印', '正印']][d][same ? 0 : 1];
}
// 日期一律用 UTC 毫秒承载“墙上时间”，避免受浏览器所在时区影响
const parts = (ms) => { const d = new Date(ms); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()]; };
const ec = (ms) => { const e = Solar.fromYmdHms(...parts(ms)).getLunar().getEightChar(); e.setSect(2); return e; };
export function offsetAt(utcMs, tz) {   // 该时刻当地与 UTC 相差的毫秒
  const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
  const p = Object.fromEntries(f.formatToParts(new Date(utcMs)).map((x) => [x.type, +x.value]));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(utcMs / 1000) * 1000;
}
const toUtc = (wall, tz) => { const u = wall - offsetAt(wall, tz); const a = wall - offsetAt(u, tz); return a; };
function eot(ms) { const [y] = parts(ms), n = Math.floor((ms - Date.UTC(y, 0, 1)) / 864e5) + 1, b = 2 * Math.PI * (n - 81) / 364; return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b); }

function yearHits(gz, P, dy) {
  const z = gz[1], g = gz[0], out = []; let s = 0; const w = { 年: 1, 月: 2, 日: 3, 时: 2 };
  const GHE = ['甲己', '乙庚', '丙辛', '丁壬', '戊癸'], gh = (a, b) => GHE.includes(a + b) || GHE.includes(b + a);
  for (const [n, p] of Object.entries(P)) {
    if (z === chong(p[1])) { out.push(`${z}冲${n}支${p[1]}`); s += w[n] + 1; }
    if (z === p[1]) { out.push(`${z}与${n}支相同`); s += w[n] * .5; }
    if (HE[z] === p[1]) { out.push(`${z}合${n}支${p[1]}`); s += w[n] * .5; }
    if (gh(g, p[0])) { out.push(`${g}合${n}干${p[0]}`); s += w[n] * .3; }
  }
  const base = new Set([...Object.values(P).map((p) => p[1]), ...(dy ? [dy[1]] : [])]), all = new Set([...base, z]);
  for (const t of ['寅巳申', '丑未戌']) if (t.includes(z) && [...t].every((c) => all.has(c)) && ![...t].every((c) => base.has(c))) { out.push(`凑齐${t}三刑`); s += 2; }
  for (const [t, e] of [['申子辰', '水'], ['亥卯未', '木'], ['寅午戌', '火'], ['巳酉丑', '金']]) if (t.includes(z) && [...t].every((c) => all.has(c)) && ![...t].every((c) => base.has(c))) { out.push(`凑齐${t}三合${e}局`); s += 2; }
  if (dy && z === chong(dy[1])) { out.push(`${z}冲大运${dy[1]}`); s += 1.5; }
  if (dy && gz === dy) { out.push('岁运并临'); s += 2; }
  return [out, Math.round(s * 10) / 10];
}
/** birth: {y,m,d,h,mi} 当地钟表时间；h 为 null 表示时辰未知 */
export function chart({ y, m, d, h = null, mi = 0, sex, lon = null, tz = 'Asia/Shanghai', now }) {
  const noHour = h === null, wall = Date.UTC(y, m - 1, d, noHour ? 12 : h, noHour ? 0 : mi), utc = toUtc(wall, tz), bj = utc + 8 * 36e5, warn = [];
  const jan = offsetAt(Date.UTC(y, 0, 1), tz), jul = offsetAt(Date.UTC(y, 6, 1), tz), off = offsetAt(utc, tz), dst = off > Math.min(jan, jul) ? off - Math.min(jan, jul) : 0;
  if (dst) warn.push('出生时当地在用夏令时，已经扣除。');
  const st = lon === null || noHour ? wall - dst : utc + (lon * 4 + eot(utc)) * 6e4;
  const ey = ec(bj), ed = ec(st), P = { 年: ey.getYear(), 月: ey.getMonth(), 日: ed.getDay() };
  if (!noHour) {
    P.时 = ed.getTime(); const ck = ec(wall).getTime(), [, , , H, M] = parts(st), q = (H * 60 + M + 60) % 120;
    if (ck !== P.时) warn.push(`按出生地换算后，时辰从${ck[1]}时变成${P.时[1]}时。`);
    if (Math.min(q, 120 - q) <= 15) warn.push('出生时间离时辰交界不到 15 分钟，相邻时辰也值得参考。');
    if (H === 23) warn.push('23 点后出生：这里以 0 点换日，有的流派 23 点就换日。');
  }
  const day = P.日[0];
  const dys = ey.getYun(sex === '男' ? 1 : 0, 2).getDaYun().slice(1, 10).map((x) => ({ gz: x.getGanZhi(), from: x.getStartYear(), to: x.getEndYear() }));
  const cur = (yy) => dys.find((x) => x.from <= yy && yy <= x.to)?.gz ?? null;
  const yr = (yy) => { const gz = G[mod(yy - 4, 10)] + Z[mod(yy - 4, 12)]; let [hit, s] = yearHits(gz, P, cur(yy)); if (dys.some((x) => x.from === yy)) { hit.push('交接大运'); s = Math.round((s + 2) * 10) / 10; } return { y: yy, gz, g: shen(day, gz[0]), z: shen(day, CANG[gz[1]][0]), dy: cur(yy), hit, s }; };
  const cnt = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  for (const [n, p] of Object.entries(P)) { cnt[WG[p[0]]] += 1; const c = CANG[p[1]]; (c.length > 1 ? [.6, .3, .1] : [1]).slice(0, c.length).forEach((v, i) => { cnt[WG[c[i]]] += v * (n === '月' ? 2 : 1); }); }
  const past = []; for (let yy = Math.max(y + 18, now - 15); yy < now - 1; yy++) past.push(yr(yy));
  let blind = null;
  if (past.length >= 6) { const r = [...past].sort((a, b) => b.s - a.s || a.y - b.y); blind = { pick: r[0].y, years: [r[0].y, r[r.length - 1].y, r[r.length - 2].y].sort((a, b) => a - b) }; }
  return { P, day, wx: cnt, dys, years: [0, 1, 2, 3].map((i) => yr(now + i)), blind, warn, shi: Object.fromEntries(Object.entries(P).map(([n, p]) => [n, n === '日' ? '日主' : shen(day, p[0])])), solar: noHour || lon === null ? null : parts(st) };
}

// ---------------- 六爻 ----------------
const T = { 乾: '111', 兑: '110', 离: '101', 震: '100', 巽: '011', 坎: '010', 艮: '001', 坤: '000' }, R = Object.fromEntries(Object.entries(T).map(([k, v]) => [v, k]));
const WX = { 乾: '金', 兑: '金', 离: '火', 震: '木', 巽: '木', 坎: '水', 艮: '土', 坤: '土' };
const NJ = { 乾: ['甲子寅辰', '壬午申戌'], 坎: ['戊寅辰午', '戊申戌子'], 艮: ['丙辰午申', '丙戌子寅'], 震: ['庚子寅辰', '庚午申戌'], 巽: ['辛丑亥酉', '辛未巳卯'], 离: ['己卯丑亥', '己酉未巳'], 坤: ['乙未巳卯', '癸丑亥酉'], 兑: ['丁巳卯丑', '丁亥酉未'] };
const ORD = '乾兑离震巽坎艮坤';
const NAMES = { 乾: '乾为天 天泽履 天火同人 天雷无妄 天风姤 天水讼 天山遁 天地否', 兑: '泽天夬 兑为泽 泽火革 泽雷随 泽风大过 泽水困 泽山咸 泽地萃', 离: '火天大有 火泽睽 离为火 火雷噬嗑 火风鼎 火水未济 火山旅 火地晋', 震: '雷天大壮 雷泽归妹 雷火丰 震为雷 雷风恒 雷水解 雷山小过 雷地豫', 巽: '风天小畜 风泽中孚 风火家人 风雷益 巽为风 风水涣 风山渐 风地观', 坎: '水天需 水泽节 水火既济 水雷屯 水风井 坎为水 水山蹇 水地比', 艮: '山天大畜 山泽损 山火贲 山雷颐 山风蛊 山水蒙 艮为山 山地剥', 坤: '地天泰 地泽临 地火明夷 地雷复 地风升 地水师 地山谦 坤为地' };
const flip = (b, ix) => [...b].map((c, i) => (ix.includes(i) ? 1 - +c : c)).join('');
const PAL = {};
for (const [t, b] of Object.entries(T)) for (const [ix, s, k] of [[[], 6, '本宫'], [[0], 1, '一世'], [[0, 1], 2, '二世'], [[0, 1, 2], 3, '三世'], [[0, 1, 2, 3], 4, '四世'], [[0, 1, 2, 3, 4], 5, '五世'], [[0, 1, 2, 4], 4, '游魂'], [[4], 3, '归魂']]) PAL[flip(b + b, ix)] = [t, s, k];
const zhi = (b) => { const a = NJ[R[b.slice(0, 3)]][0], c = NJ[R[b.slice(3)]][1]; return [...a.slice(1)].map((x) => a[0] + x).concat([...c.slice(1)].map((x) => c[0] + x)); };
const gname = (b) => NAMES[R[b.slice(3)]].split(' ')[ORD.indexOf(R[b.slice(0, 3)])];
const qin = (pe, e) => ['兄弟', '子孙', '妻财', '官鬼', '父母'][mod(CYC.indexOf(e) - CYC.indexOf(pe), 5)];
const rel = (s, d) => ['同气', '生', '克', '被克', '被生'][mod(CYC.indexOf(WZ[d]) - CYC.indexOf(WZ[s]), 5)];
const JIN = new Set(['寅卯', '巳午', '申酉', '亥子', '丑辰', '辰未', '未戌', '戌丑']);
export const YONG = { 流年: ['世'], 工作: ['官鬼'], 副业创业: ['妻财', '子孙'], 财运: ['妻财'], 投资: ['妻财'], 方向: ['世', '官鬼'], IP: ['子孙', '妻财'], 感情: ['应'], 孩子工作: ['子孙'], 孩子感情: ['子孙'], 学业: ['父母'],
  // 网页版：不按题目分类，只看这件事落在哪种关系上；说不清就看世爻
  self: ['世'], love: ['应'], child: ['子孙'], elder: ['父母'], friend: ['兄弟'], money: ['妻财'], work: ['官鬼'], paper: ['父母'], unsure: ['世'] };
export const toss = () => { const a = crypto.getRandomValues(new Uint8Array(3)); return [...a].map((x) => 2 + (x & 1)); };
/** coins: 六个 6–9，自下而上；at: {y,m,d,h,mi} 当地时间 */
export function cast(topic, coins, at) {
  const e = ec(Date.UTC(at.y, at.m - 1, at.d, at.h, at.mi)), mz = e.getMonth()[1], dg = e.getDay(), kong = e.getDayXunKong();
  const b = coins.map((x) => (x === 7 || x === 9 ? '1' : '0')).join(''), mv = coins.flatMap((x, i) => (x === 6 || x === 9 ? [i] : [])), b2 = flip(b, mv);
  const [pal, shi, kind] = PAL[b], ying = (shi + 2) % 6 + 1, pe = WX[pal], Z1 = zhi(b), Z2 = zhi(b2), god = ['青龙', '朱雀', '勾陈', '螣蛇', '白虎', '玄武'], g0 = [0, 0, 1, 1, 2, 3, 4, 4, 5, 5][G.indexOf(dg[0])];
  const L = Z1.map((gz, i) => {
    const z = gz[1], good = [], bad = [];
    for (const [nm, s] of [['月建', mz], ['日辰', dg[1]]]) {
      const r = rel(s, z);
      if (s === z) good.push(`临${nm}${s}`); else if (s === chong(z)) bad.push((nm === '月建' ? '月破' : '日冲(旺则暗动,衰则日破)') + s);
      else if (r === '生') good.push(`${nm}${s}生`); else if (r === '同气') good.push(`${nm}${s}同气`); else if (r === '克') bad.push(`${nm}${s}克`);
      if (s === HE[z]) good.push(`${nm}${s}合`);
    }
    if (kong.includes(z)) bad.push('旬空');
    for (const j of mv) if (j !== i) { const r = rel(Z1[j][1], z); if (r === '生') good.push(`${j + 1}爻动来生`); if (r === '克') bad.push(`${j + 1}爻动来克`); }
    const ln = { n: i + 1, yang: b[i] === '1', gz: gz + WZ[z], qin: qin(pe, WZ[z]), god: god[(g0 + i) % 6], sy: i + 1 === shi ? '世' : i + 1 === ying ? '应' : '', mv: null, good, bad };
    if (mv.includes(i)) {
      const t = Z2[i][1], r = rel(t, z);
      if (r === '生') good.push('回头生'); if (r === '克') bad.push('回头克'); if (t === chong(z)) bad.push('化冲'); if (kong.includes(t)) bad.push('化空');
      if (JIN.has(z + t)) good.push('化进'); if (JIN.has(t + z)) bad.push('化退');
      ln.mv = `${Z2[i]}${WZ[t]} ${qin(pe, WZ[t])}`;
    }
    return ln;
  });
  const pure = zhi(T[pal] + T[pal]);
  const focus = YONG[topic].map((y) => { const f = L.filter((l) => l.sy === y || l.qin === y).map((l) => l.n); return f.length ? { y, at: f } : { y, hide: pure.flatMap((x, i) => (qin(pe, WZ[x[1]]) === y ? [`${i + 1}爻下伏${x}${WZ[x[1]]}`] : [])) }; });
  // 处境
  const w = L[shi - 1], md = (x) => ['月建', '日辰', '临', '月破', '旬空'].some((k) => x.startsWith(k)), strong = w.good.filter(md).length > w.bad.filter(md).length, st = [];
  const att = mv.filter((j) => j + 1 !== shi && rel(L[j].gz[1], w.gz[1]) === '克'), weak = (l) => ['化退', '化空', '月破', '日辰', '回头克'].some((k) => l.bad.some((x) => x.includes(k))), fade = ['化退', '化冲', '回头克'].filter((k) => w.bad.includes(k));
  if (att.length) st.push(['受压', att.map((j) => `${j + 1}爻`).join('、') + '发动克世']);
  if (att.length && att.every((j) => weak(L[j]))) st.push(['压力将缓', '来克之爻自身受制或化退']);
  if (mv.includes(shi - 1)) st.push(strong && fade.length ? ['盛极', '世爻旺而' + fade.join('、')] : ['转折', '世爻发动']);
  if (focus.some((x) => x.hide || x.at.every((i) => L[i - 1].bad.includes('旬空')))) st.push(['未现', '用神伏藏或旬空']);
  if (!strong) st.push(['蓄势', '世爻不旺']);
  if (mv.some((j) => L[j].qin === '兄弟')) st.push(['争执', '兄弟爻发动']);
  if (kind === '归魂') st.push(['归返', '归魂卦']); if (kind === '游魂') st.push(['徘徊', '游魂卦']);
  if (!mv.length) st.push(['静守', '六爻皆静']);
  if (strong && !att.length && !fade.length) st.push(['得势', '世爻得月日之助']);
  return { coins: coins.join(''), mz, dg, kong, name: gname(b), to: mv.length ? gname(b2) : null, pal: `${pal}宫${kind}`, lines: L, focus, states: st.slice(0, 3).map(([k, why]) => ({ k, why, ...jing.处境[k] })) };
}
/** 选一句：处境为主，用同一卦的铜钱记录决定取第几句，同一卦永远得到同一句 */
export function verse(states, coins) {
  const s = states.length > 1 && states[0].k === '受压' && states[1].k === '压力将缓' ? states[1] : states[0];
  const c = jing.句子.filter((q) => q.处境 === s.k && q.书 === '老子'), n = [...coins].reduce((a, x) => a + +x, 0);
  return { state: s, q: c[n % c.length] };
}
