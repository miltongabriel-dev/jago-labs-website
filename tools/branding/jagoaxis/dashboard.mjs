// Draws the public JAGOAxis dashboard in three languages. All figures are fictional; totals are computed from the data below.
// Usage: node tools/branding/jagoaxis/dashboard.mjs <output folder>   (needs Playwright)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2];
if (!out) throw new Error('Output folder missing');
const dir = path.dirname(new URL(import.meta.url).pathname);
const data = (f) => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(dir, f), 'base64');

const parent = 'data:image/png;base64,' + fs.readFileSync('assets/jago-logo_white.png', 'base64');

// Thousands of reais. January to October are actual, November and December projected.
const REV = [345, 362, 378, 402, 418, 431, 455, 486, 512, 537, 556, 574];
const CLOSED = 10;
const COSTS = [967, 683, 512, 398, 284]; // operating costs, before depreciation
const DEPRECIATION = 687, FINANCE = 45, TAX = 187, CONTRACTED = 5184;
const ASSETS = { cost: 8240, accumulated: 3812 };
const EQUIP = [[648, 320], [528, 286], [412, 247], [376, 242], [288, 190]];
const sum = (a) => a.reduce((x, y) => x + y, 0);
const revenue = sum(REV.slice(0, CLOSED)), cost = sum(COSTS), ebitda = revenue - cost, net = ebitda - DEPRECIATION - FINANCE - TAX;
const share = COSTS.map((c) => Math.round((c / cost) * 100));
if (sum(share) !== 100) throw new Error('Cost shares add up to ' + sum(share));

const I = { // [English, Portuguese, Spanish]
  sub: ['Planning & Performance', 'Planejamento & Performance', 'Planificación y Rendimiento'], org: ['Demo Company', 'Empresa Demo', 'Empresa Demo'],
  nav: [['Overview', 'P&L', 'Forecast', 'Budget', 'Assets & Depreciation', 'Contracts & Revenue', 'Profitability', 'Scenarios', 'Reports'], ['Visão Geral', 'P&L', 'Forecast', 'Orçamento (Budget)', 'Ativos & Depreciação', 'Contratos & Receitas', 'Rentabilidade', 'Cenários', 'Relatórios'], ['Resumen', 'P&L', 'Previsión', 'Presupuesto', 'Activos y Depreciación', 'Contratos e Ingresos', 'Rentabilidad', 'Escenarios', 'Informes']],
  title: ['Financial Overview', 'Visão Geral Financeira', 'Resumen Financiero'], lead: ['Results, forecast and asset performance in one place.', 'Resultados, projeções e desempenho dos ativos em um único lugar.', 'Resultados, previsiones y rendimiento de los activos en un solo lugar.'],
  note: ['Illustrative data', 'Dados ilustrativos', 'Datos ilustrativos'], period: ['Jan – Dec / 2027', 'Jan – Dez / 2027', 'Ene – Dic / 2027'], ytd: ['Jan–Oct', 'Jan–Out', 'Ene–Oct'],
  k1: ['Revenue (actual)', 'Receita (realizada)', 'Ingresos (reales)'], k2: ['Revenue (contracted)', 'Receita (contratada)', 'Ingresos (contratados)'], k3: ['EBITDA', 'EBITDA', 'EBITDA'], k4: ['Net result', 'Resultado líquido', 'Resultado neto'],
  yoy: ['vs previous year', 'vs ano anterior', 'vs año anterior'], full: ['full year', 'ano completo', 'año completo'], margin: ['Margin', 'Margem', 'Margen'],
  chart: ['Revenue: Actual vs Forecast', 'Receita: Realizada vs. Projetada', 'Ingresos: Reales vs. Previstos'], act: ['Actual', 'Realizada', 'Reales'], fc: ['Forecast', 'Projetada', 'Previstos'], k: ['k', 'mil', 'mil'],
  mon: [['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'], ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']],
  costs: ['Operating Costs', 'Custos Operacionais', 'Costes Operativos'], total: ['Total', 'Total', 'Total'],
  cats: [['Staff', 'Maintenance', 'Transport & Logistics', 'Administration', 'Other'], ['Pessoal', 'Manutenção', 'Transporte & Logística', 'Administração', 'Outros'], ['Personal', 'Mantenimiento', 'Transporte y Logística', 'Administración', 'Otros']],
  prof: ['Profitability by Equipment (Top 5)', 'Rentabilidade por Equipamento (Top 5)', 'Rentabilidad por Equipo (Top 5)'],
  cols: [['Equipment', 'Revenue (12m)', 'Total cost', 'Result', 'Margin'], ['Equipamento', 'Receita (12m)', 'Custo total', 'Resultado', 'Margem'], ['Equipo', 'Ingresos (12m)', 'Coste total', 'Resultado', 'Margen']],
  eq: [['Generator 125 kVA', 'Lighting towers', 'Compressors', 'Lifting platforms', 'Pumps 60 HP'], ['Gerador 125 kVA', 'Torres de iluminação', 'Compressores', 'Plataformas elevatórias', 'Bombas 60 CV'], ['Generador 125 kVA', 'Torres de iluminación', 'Compresores', 'Plataformas elevadoras', 'Bombas 60 CV']],
  dep: ['Asset Depreciation', 'Depreciação dos Ativos', 'Depreciación de los Activos'], acq: ['Purchase value', 'Valor de aquisição', 'Valor de compra'], acc: ['Accumulated depreciation', 'Depreciação acumulada', 'Depreciación acumulada'], nbv: ['Net book value (NBV)', 'Valor líquido (NBV)', 'Valor neto (NBV)'],
  next: ['Next step', 'Próximo passo', 'Próximo paso'],
  call: [(n) => `${n} equipment types with margin of 40% or more. Review fleet expansion.`, (n) => `${n} equipamentos com margem de 40% ou mais. Avaliar ampliação da frota.`, (n) => `${n} equipos con margen del 40% o más. Evaluar la ampliación de la flota.`],
};
const ico = (d, c = 'currentColor', s = 28) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const N = ['<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>', '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>', '<path d="M3 17l6-6 4 4 8-9M16 6h5v5"/>', '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2v4M16 2v4M8 11h8M8 16h5"/>', '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V5h8v3M3 13h18"/>', '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3"/>', '<path d="M4 20V12M10 20V8M16 20v-9M21 20H2M4 7l6-4 5 3 6-4"/>', '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="19" r="2.5"/><path d="M6 8.500c0 5 6 3 6 8M18 8.500c0 5-6 3-6 8"/>', '<path d="M6 3h9l4 4v14H6zM9 17v-3M12.500 17v-6M16 17v-4"/>'];
const bld = '<path d="M4 21V4h10v17M14 9h6v12M2 21h20M8 8h2M8 12h2M8 16h2"/>', chev = ico('<path d="M6 9l6 6 6-6"/>', 'currentColor', 20);
const COL = ['#0652C2', '#017BE4', '#06BAB8', '#FBAD26', '#879BB4'];

const html = (l) => {
  const t = (k) => I[k][l], loc = ['en-GB', 'pt-BR', 'de-DE'][l];
  const brl = (n) => 'R$ ' + (n * 1000).toLocaleString(loc), pct = (n) => (n * 100).toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
  const X = (i) => 74 + i * 57.5, Y = (v) => 196 - v * 0.29;
  const pts = (a, b) => REV.slice(a, b).map((v, i) => `${X(a + i)} ${Y(v)}`).join('L');
  let acc = 0; const R = 82, C = 2 * Math.PI * R;
  const kpi = (d, c, name, v, chip) => `<div class="c kpi">${ico(d, c, 50)}<div><span>${name}</span><b>${v}</b><em>${chip}</em></div></div>`;
  const up = '<i class="up"></i>';
  return `<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&display=block" rel="stylesheet"><style>
*{box-sizing:border-box;margin:0}body{width:1672px;height:941px;background:linear-gradient(160deg,#041433,#020C22);color:#F5F8FC;font:500 17px/1.35 Inter;font-variant-numeric:tabular-nums;position:relative;overflow:hidden}
aside{position:absolute;inset:0 auto 0 0;width:294px;border-right:1px solid #1F4A7C;background:linear-gradient(180deg,#041433,#06204D)}.top{position:absolute;left:294px;right:0;top:0;height:72px;border-bottom:1px solid #1F4A7C}
.pl{height:78px;border-bottom:1px solid #1F4A7C;display:flex;align-items:center;padding-left:38px}.br{padding:20px 0 0 22px}.br img{width:248px;display:block}.br small{display:block;margin:7px 0 0 70px;font-size:14px;color:#D5E0EE}
nav{position:absolute;top:190px;left:14px;right:14px}nav div{white-space:nowrap;height:57px;display:flex;align-items:center;gap:18px;padding-left:20px;border-radius:12px;font-size:17.500px}nav .on{background:linear-gradient(100deg,#0652C2,#017BE4);font-weight:600}
.sel{border:1px solid #2F669F;border-radius:10px;background:#091D39;display:flex;align-items:center;gap:14px;padding:0 16px;font-weight:600;font-size:18px;position:absolute}.sel svg:last-child{margin-left:auto}
h1{position:absolute;left:338px;top:84px;font:700 32px/1.2 Manrope}.lead{position:absolute;left:338px;top:124px;font-size:18px;color:#D5E0EE}.note{position:absolute;right:284px;top:112px;font-style:italic;display:flex;gap:9px;align-items:center;padding-right:26px;border-right:1px solid #294664;height:32px}
.c{position:absolute;border:1px solid #245487;border-radius:12px;background:#091D39}.c h2{font:700 21px/1.2 Manrope;position:absolute;left:22px;top:18px}.kpi{top:170px;height:146px;width:317px;display:flex;gap:15px;align-items:center;padding-left:18px}.kpi span{display:block;font-size:16px;white-space:nowrap;color:#D5E0EE}.kpi b{display:block;font:700 27px/1.35 Manrope;white-space:nowrap}
em{font-style:normal;font-weight:600;font-size:15px;border-radius:99px;padding:3px 12px;display:inline-flex;gap:7px;align-items:center;background:#0D4A34;color:#A6F4C5}em.n{background:#183A60;color:#DCE8F5}.up{border:6px solid transparent;border-top:0;border-bottom:9px solid #A6F4C5}
.lg{position:absolute;right:24px;top:21px;display:flex;gap:26px;font-size:16px}.lg span{display:flex;gap:9px;align-items:center}
.ct{position:absolute;right:20px;top:62px;width:278px}.ct div{display:flex;align-items:center;gap:12px;height:37px;border-bottom:1px solid #294664;font-size:16px}.ct div:last-child{border:0}.ct i{width:16px;height:16px;border-radius:4px}.ct b{margin-left:auto;font-weight:600}
table{position:absolute;left:22px;right:22px;top:56px;width:calc(100% - 44px);border-collapse:collapse;font-size:16px}th{font-weight:600;color:#BDCDE0;height:34px;border-block:1px solid #294664}td{height:34.500px;border-bottom:1px solid #1D3957}tr:last-child td{border:0}th,td{text-align:right;padding:0}th:first-child,td:first-child{text-align:left}td em{padding:1px 11px}
.dv{position:absolute;right:16px;top:56px;width:350px;border:1px solid #294664;border-radius:10px;background:#0C2443;padding:4px 14px}.dv div{display:flex;justify-content:space-between;height:36px;align-items:center;font-size:15.500px;border-bottom:1px solid #294664;white-space:nowrap}.dv div:last-child{border:0}.dv b{font-weight:600}
.nx{position:absolute;left:16px;right:16px;bottom:14px;height:78px;border:1px solid #2F669F;border-radius:10px;background:#102947;display:flex;align-items:center;gap:18px;padding:0 18px}.nx b{font:700 19px/1.3 Manrope;display:block}.nx p{font-size:15.500px}.nx svg:last-child{margin-left:auto}
</style><body>
<aside><div class="pl"><img src="${parent}" style="height:52px"></div><div class="br"><img src="${data('logos/jagoaxis-lockup-dark.svg')}"><small>${t('sub')}</small></div><nav>${t('nav').map((n, i) => `<div${i ? '' : ' class="on"'}>${ico(N[i])}${n}</div>`).join('')}</nav><div class="sel" style="left:22px;width:256px;bottom:40px;height:60px">${ico(bld)}${t('org')}${chev}</div></aside>
<div class="top"><div class="sel" style="left:41px;top:13px;width:296px;height:44px">${ico(bld, 'currentColor', 24)}${t('org')}${chev}</div><div style="position:absolute;right:26px;top:14px;display:flex;gap:30px;align-items:center">${ico('<path d="M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>', 'currentColor', 32)}${ico('<circle cx="12" cy="12" r="9.500"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.300-1 .8-1 1.700M12 16.800h.01"/>', 'currentColor', 32)}<span style="width:44px;height:44px;border-radius:50%;background:#0652C2;display:grid;place-items:center;font-weight:600">ED</span></div></div>
<h1>${t('title')}</h1><p class="lead">${t('lead')}</p><div class="note">${ico('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', '#BDCDE0', 22)}${t('note')}</div><div class="sel" style="right:26px;top:102px;width:236px;height:46px;font-size:16.500px;font-weight:500;white-space:nowrap;gap:10px;padding:0 13px">${ico('<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>', 'currentColor', 24)}${t('period')}${chev}</div>
${kpi('<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.700 3 3 7 3s7-1.300 7-3V6M5 12v6c0 1.700 3 3 7 3s7-1.300 7-3v-6"/>', '#FBAD26', `${t('k1')} · ${t('ytd')}`, brl(revenue), `${up}+12% ${t('yoy')}`).replace('"c kpi"', '"c kpi" style="left:323px"')}
${kpi(N[5], '#65BDF5', t('k2'), brl(CONTRACTED), `${up}+16% ${t('full')}`).replace('"c kpi"', '"c kpi" style="left:660px"')}
${kpi('<path d="M4 20v-6M9 20V11M14 20V8M19 20V4M2 20h20"/>', '#FBAD26', `${t('k3')} · ${t('ytd')}`, brl(ebitda), `${t('margin')}: ${pct(ebitda / revenue)}`).replace('"c kpi"', '"c kpi" style="left:997px"')}
${kpi('<path d="M12 3v9h9A9 9 0 1 1 12 3z"/><path d="M16 3.500A9 9 0 0 1 20.500 8H16z"/>', '#65BDF5', `${t('k4')} · ${t('ytd')}`, brl(net), `${t('margin')}: ${pct(net / revenue)}`).replace('"c kpi"', '"c kpi" style="left:1334px"')}
<div class="c" style="left:323px;top:332px;width:746px;height:270px"><h2>${t('chart')}</h2><div class="lg"><span><svg width="26" height="12"><path d="M0 6h26" stroke="#06BAB8" stroke-width="3"/><circle cx="13" cy="6" r="4.500" fill="#06BAB8"/></svg>${t('act')}</span><span><svg width="26" height="12"><path d="M0 6h26" stroke="#65BDF5" stroke-width="3" stroke-dasharray="6 4"/></svg>${t('fc')}</span></div>
<svg style="position:absolute;left:8px;top:42px" width="730" height="222" font-family="Inter" font-size="14.500" fill="#D5E0EE">${[0, 100, 200, 300, 400, 500, 600].map((v) => `<path d="M74 ${Y(v)}H712" stroke="${v ? '#1D3957' : '#6E88A8'}"/><text x="62" y="${Y(v) + 5}" text-anchor="end">${v ? `${v} ${t('k')}` : 0}</text>`).join('')}
<path d="M${pts(0, CLOSED)}L${X(CLOSED - 1)} ${Y(0)}H${X(0)}Z" fill="#06BAB8" opacity=".22"/><path d="M${pts(0, CLOSED)}" fill="none" stroke="#06BAB8" stroke-width="3"/><path d="M${pts(CLOSED - 1, 12)}" fill="none" stroke="#65BDF5" stroke-width="3" stroke-dasharray="7 5"/>${REV.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="4.500" fill="${i < CLOSED ? '#06BAB8' : '#091D39'}" stroke="${i < CLOSED ? '#fff' : '#65BDF5'}" stroke-width="2"/><text x="${X(i)}" y="218" text-anchor="middle">${t('mon')[i]}</text>`).join('')}</svg></div>
<div class="c" style="left:1087px;top:332px;width:564px;height:270px"><h2>${t('costs')} · ${t('ytd')}</h2><svg style="position:absolute;left:30px;top:52px" width="206" height="206" viewBox="0 0 206 206"><g transform="rotate(-90 103 103)" fill="none" stroke-width="30">${share.map((s, i) => { const o = `<circle cx="103" cy="103" r="${R}" stroke="${COL[i]}" stroke-dasharray="${C * s / 100 - 2} ${C}" stroke-dashoffset="${-C * acc / 100}"/>`; acc += s; return o; }).join('')}</g><text x="103" y="102" text-anchor="middle" font-family="Manrope" font-weight="700" font-size="17.500" fill="#fff">${brl(cost)}</text><text x="103" y="123" text-anchor="middle" font-family="Inter" font-size="15" fill="#D5E0EE">${t('total')}</text></svg><div class="ct">${share.map((s, i) => `<div><i style="background:${COL[i]}"></i>${t('cats')[i]}<b>${s}%</b></div>`).join('')}</div></div>
<div class="c" style="left:323px;top:618px;width:712px;height:278px"><h2>${t('prof')}</h2><table><tr>${t('cols').map((h) => `<th>${h}</th>`).join('')}</tr>${EQUIP.map(([r, c], i) => `<tr><td>${t('eq')[i]}</td><td>${brl(r)}</td><td>${brl(c)}</td><td>${brl(r - c)}</td><td><em>${pct((r - c) / r)}</em></td></tr>`).join('')}</table></div>
<div class="c" style="left:1053px;top:618px;width:598px;height:278px"><h2>${t('dep')}</h2><div style="position:absolute;left:22px;top:68px"><b style="font:700 31px/1.25 Manrope;display:block;white-space:nowrap">${brl(DEPRECIATION)}</b><em class="n" style="margin-top:8px">${t('ytd')}</em></div><div class="dv"><div>${t('acq')}<b>${brl(ASSETS.cost)}</b></div><div>${t('acc')}<b>${brl(ASSETS.accumulated)}</b></div><div>${t('nbv')}<b>${brl(ASSETS.cost - ASSETS.accumulated)}</b></div></div><div class="nx">${ico('<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4"/><path d="M11 13l9-9M17 4v3h3"/>', '#FBAD26', 44)}<div><b>${t('next')}</b><p>${t('call')(EQUIP.filter(([r, c]) => (r - c) / r >= 0.4).length)}</p></div>${ico('<path d="M4 12h16M14 6l6 6-6 6"/>', 'currentColor', 26)}</div></div></body>`;
};
const b = await chromium.launch();
await Promise.all(['en', 'pt', 'es'].map(async (n, l) => {
  const p = await b.newPage({ viewport: { width: 1672, height: 941 }, deviceScaleFactor: 2 });
  await p.setContent(html(l), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(out, `dashboard-${n}.png`) });
}));
await b.close();
console.log({ revenue, cost, ebitda, net, share, fullYear: sum(REV) });
