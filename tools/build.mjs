// Generates the site's HTML pages, i18n-site.js and sitemap.xml. No dependencies.
// Run from the repository root: node tools/build.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import { EMAIL, STAGES, PORTFOLIO, TOPICS, PILLARS, INDUSTRIES, MODULES, ROADMAP, AXIS_BUILT, AXIS_PLANNED } from './content.mjs';

const SITE = 'https://jagolabs.tech';
const LANGS = ['en', 'pt', 'es'];
const dict = { en: {}, pt: {}, es: {} };
const esc = (s) => s.replace(/&(?!\w+;|#)/g, '&amp;').replace(/"/g, '&quot;');

// Registers a text in the three languages and returns its key.
const key = (t) => {
  if (!Array.isArray(t) || t.length !== 3) throw new Error('Missing translation: ' + JSON.stringify(t));
  let h = 5381;
  for (const c of t.join('|')) h = ((h * 33) ^ c.codePointAt(0)) >>> 0;
  const k = 't.' + h.toString(36);
  LANGS.forEach((l, i) => {
    const v = t[i].replace(/&(?!\w+;|#)/g, '&amp;');
    if (dict[l][k] !== undefined && dict[l][k] !== v) throw new Error('Key collision: ' + t[0]);
    dict[l][k] = v;
  });
  return k;
};
const el = (tag, t, attrs = '') => `<${tag}${attrs ? ' ' + attrs : ''} data-i18n="${key(t)}">${dict.en[key(t)]}</${tag}>`;
const label = (t) => `aria-label="${esc(t[0])}" data-i18n-label="${key(t)}"`;
const alt = (t) => `alt="${esc(t[0])}" data-i18n-alt="${key(t)}"`;
const tag = (s) => el('span', STAGES[s].t, `class="tag ${STAGES[s].cls}"`);
const arrow = '<span aria-hidden="true">→</span>';
const more = (t, href, attrs = '') => `<a class="more" href="${href}"${attrs ? ' ' + attrs : ''}>${el('span', t)} ${arrow}</a>`;
const talk = (t, topic, cls = 'btn') => `<a class="${cls}" href="mailto:${EMAIL}" data-open-contact data-topic="${topic}">${el('span', t)}</a>`;
const popup = (id) => `<a class="more" href="${PORTFOLIO[id].url}" target="_blank" rel="noopener noreferrer" data-popup-name="${id}"><span data-i18n="${key(['Visit', 'Visitar', 'Visitar'])}">Visit</span> ${PORTFOLIO[id].url.slice(8)} ${arrow}</a>`.replace('class="more"', 'class="more popup-link"');
const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const list = (items, cls) => `<ul${cls ? ` class="${cls}"` : ''}>${items.map((t) => el('li', t)).join('')}</ul>`;
// An image that differs by language is swapped as HTML.
const langImg = (en, pt) => { const k = key([en, pt, en]); return `<div class="art" data-i18n="${k}">${en}</div>`; };
// The dashboard has one image per language, swapped as HTML. Redrawn by tools/branding/jagoaxis/dashboard.mjs.
const axisAlt = ['Illustrative JAGOAxis dashboard: revenue, EBITDA and net result, actual and forecast revenue by month, operating costs, profitability by equipment and depreciation', 'Painel ilustrativo do JAGOAxis: receita, EBITDA e resultado líquido, receita realizada e projetada por mês, custos operacionais, rentabilidade por equipamento e depreciação', 'Panel ilustrativo de JAGOAxis: ingresos, EBITDA y resultado neto, ingresos reales y previstos por mes, costes operativos, rentabilidad por equipo y depreciación'];
const byLang = (cls, f) => { const t = LANGS.map(f); return `<span class="${cls}" data-i18n="${key(t)}">${t[0]}</span>`; };
const axisArt = (sizes = '(max-width:900px) 94vw, 640px', load = 'loading="lazy"') => byLang('dashw', (l, i) => `<img class="dash" src="assets/jagoaxis-dashboard-${l}.webp" srcset="assets/jagoaxis-dashboard-${l}-900.webp 900w, assets/jagoaxis-dashboard-${l}.webp 1672w" sizes="${sizes}" width="1672" height="941" ${load} alt="${axisAlt[i]}">`);
const axisFull = () => byLang('full', (l, i) => `<a href="assets/jagoaxis-dashboard-${l}.webp" target="_blank" rel="noopener">${['Open the full image', 'Abrir a imagem completa', 'Abrir la imagen completa'][i]}</a>`);
const axisLogo = (attrs = ' loading="lazy"') => `<img src="assets/jagoaxis-lockup.svg" width="1502" height="202" alt="JAGOAxis"${attrs}>`;
const globilooArt = () => langImg(
  '<img src="assets/globiloo-roblox-en.jpg" width="1100" height="619" loading="lazy" alt="Globiloo artwork with London, Paris and Rio de Janeiro">',
  '<img src="assets/globiloo-roblox-pt.jpg" width="1100" height="619" loading="lazy" alt="Arte do Globiloo com Londres, Paris e Rio de Janeiro">');
const shot = (src, t, w = 520, h = 933) => `<img src="assets/${src}" width="${w}" height="${h}" loading="lazy" ${alt(t)}>`;
const sampleNote = ['Illustrative dashboard with sample data. Some of what it shows is still planned.', 'Painel ilustrativo com dados de demonstração. Parte do que aparece ainda está planejada.', 'Panel ilustrativo con datos de demostración. Parte de lo que muestra aún está planificado.'];

const N = {
  what: ['What we do', 'O que fazemos', 'Qué hacemos'], products: ['Products', 'Produtos', 'Productos'], industries: ['Industries', 'Setores', 'Sectores'],
  approach: ['Our approach', 'Abordagem', 'Enfoque'], about: ['About', 'Sobre', 'Nosotros'], impact: ['Impact', 'Impacto', 'Impacto'],
  portal: ['Client Portal', 'Portal do Cliente', 'Portal del Cliente'], contact: ['Contact', 'Contato', 'Contacto'], next: ["What's next", 'O que vem a seguir', 'Lo que viene'],
};
const NAV = [['what', 'what-we-do.html'], ['products', 'products.html'], ['industries', 'industries.html'], ['approach', 'index.html#approach'], ['about', 'about.html'], ['impact', 'impact.html']];

/* ---------- Shared blocks ---------- */
const jagoScreen = () => {
  const row = (id, t, s, st) => `<div class="rw"><span>${id} ${el('small', t)}</span>${el('span', s, `class="st ${st}"`)}</div>`;
  const cat = (t, w, n) => `<div class="br">${el('span', t)}<i style="width:${w}%"></i><span>${n}</span></div>`;
  const L = ['Laptop', 'Notebook', 'Portátil'], P = ['Projector', 'Projetor', 'Proyector'], M = ['Monitor', 'Monitor', 'Monitor'];
  const rental = ['On rental', 'Locado', 'Alquilado'], maint = ['Maintenance', 'Manutenção', 'Mantenimiento'], assets = ['Assets', 'Ativos', 'Activos'];
  return `<figure class="shot"><div class="app"><div class="app-side" aria-hidden="true"><b><img src="assets/jago360-wordmark.svg" width="1675" height="326" alt=""></b>${el('span', ['Overview', 'Visão geral', 'Resumen'], 'class="on"')}${[assets, ['Movements', 'Movimentos', 'Movimientos'], maint, ['Stock counts', 'Inventário', 'Recuentos'], ['Customers', 'Clientes', 'Clientes'], ['Contracts', 'Contratos', 'Contratos'], ['Reports', 'Relatórios', 'Informes']].map((t) => el('span', t)).join('')}</div>
<div class="app-main"><div class="kp"><div>${el('span', assets)}<b>480</b></div><div>${el('span', rental)}<b>312</b></div><div>${el('span', ['Available', 'Disponível', 'Disponible'])}<b>131</b></div><div>${el('span', maint)}<b>37</b></div></div>
<div class="two"><div class="bx">${el('strong', ['By category', 'Por categoria', 'Por categoría'])}${cat(['Laptops', 'Notebooks', 'Portátiles'], 100, 210)}${cat(['Monitors', 'Monitores', 'Monitores'], 62, 130)}${cat(['Projectors', 'Projetores', 'Proyectores'], 38, 80)}${cat(['Audio', 'Áudio', 'Audio'], 29, 60)}</div>
<div class="bx">${el('strong', ['Latest movements', 'Últimos movimentos', 'Últimos movimientos'])}${row('EQ-000214', L, rental, 'b')}${row('EQ-000087', P, ['Returned', 'Devolvido', 'Devuelto'], 'g')}${row('EQ-000342', M, maint, 'o')}${row('EQ-000129', L, rental, 'b')}</div></div></div></div>
${el('figcaption', ['Illustrative screen with sample data.', 'Tela ilustrativa com dados de exemplo.', 'Pantalla ilustrativa con datos de ejemplo.'], 'class="cap"')}</figure>`;
};
// JAGO360 tour: one asset followed through four illustrative phone screens.
const tour = () => {
  const L = ['Laptop', 'Notebook', 'Portátil'];
  const line = (k, v) => `<div class="ln">${el('span', k)}${Array.isArray(v) ? el('b', v) : `<b>${v}</b>`}</div>`;
  const step = (t) => el('span', t, 'class="ok"');
  const code = `<svg class="qr" viewBox="0 0 21 21" aria-hidden="true"><path d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0z"/><path class="in" d="M1 1h5v5H1zM15 1h5v5h-5zM1 15h5v5H1z"/><path d="M2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2zM9 0h2v2H9zM12 3h1v3h-1zM9 5h2v3H9zM0 9h3v2H0zM5 9h2v3H5zM9 10h4v1H9zM15 9h2v2h-2zM19 9h2v3h-2zM9 13h2v3H9zM13 13h2v2h-2zM17 14h3v2h-3zM12 17h3v2h-3zM9 19h2v2H9zM17 18h2v3h-2zM20 18h1v2h-1z"/></svg>`;
  const phone = (title, body, action) => `<div class="mob" aria-hidden="true"><div class="mt"><img src="assets/jago360-wordmark.svg" width="1675" height="326" alt="" loading="lazy"></div><div class="mb">${el('strong', title)}${body}${el('span', action, 'class="go"')}</div></div>`;
  const status = ['Status', 'Situação', 'Estado'], cond = ['Condition', 'Condição', 'Condición'], good = ['Good', 'Boa', 'Buena'];
  const S = [
    [['Register it', 'Cadastrar', 'Registrar'], ['The laptop gets its own record, with photo, serial number and QR label. A whole spreadsheet can be imported at once.', 'O notebook ganha um registro próprio, com foto, número de série e etiqueta QR. Uma planilha inteira pode ser importada de uma vez.', 'El portátil recibe su propio registro, con foto, número de serie y etiqueta QR. Se puede importar una hoja de cálculo entera.'],
      phone(['New asset', 'Novo ativo', 'Nuevo activo'], `<div class="lab">${code}<div><b>EQ-000214</b>${el('span', L)}</div></div>${line(['Serial number', 'Número de série', 'Número de serie'], 'SN-48207')}${line(['Location', 'Local', 'Ubicación'], ['Main warehouse', 'Depósito central', 'Almacén central'])}${line(cond, good)}`, ['Print label', 'Imprimir etiqueta', 'Imprimir etiqueta'])],
    [['Send it out', 'Enviar', 'Enviar'], ['Scan the label, choose the customer and the return date. The record shows who has it and when it is due back.', 'Basta ler a etiqueta, escolher o cliente e a data de devolução. O registro mostra com quem está e quando volta.', 'Se escanea la etiqueta y se elige el cliente y la fecha de devolución. El registro muestra quién lo tiene y cuándo vuelve.'],
      phone(['Rental checkout', 'Saída para locação', 'Salida por alquiler'], `${line(['Customer', 'Cliente', 'Cliente'], ['Sample Events', 'Eventos Exemplo', 'Eventos Ejemplo'])}${line(['Due back', 'Devolução', 'Devolución'], ['14 March', '14 de março', '14 de marzo'])}<div class="kit">${step(['EQ-000214 Laptop', 'EQ-000214 Notebook', 'EQ-000214 Portátil'])}${step(['Power adapter', 'Carregador', 'Cargador'])}${step(['Carry case', 'Maleta', 'Maletín'])}</div>`, ['Confirm checkout', 'Confirmar saída', 'Confirmar salida'])],
    [['Check it back in', 'Receber de volta', 'Recibir de vuelta'], ['On return, the team records the condition. If something is wrong, a service order opens and the item leaves the available list.', 'Na devolução, a equipe registra a condição. Se houver defeito, uma ordem de serviço é aberta e o item sai da lista de disponíveis.', 'En la devolución, el equipo registra el estado. Si hay un fallo, se abre una orden de servicio y el elemento sale de la lista de disponibles.'],
      phone(['Service order', 'Ordem de serviço', 'Orden de servicio'], `${line(['Asset', 'Ativo', 'Activo'], 'EQ-000214')}${line(['Reported fault', 'Defeito informado', 'Fallo informado'], ['Screen flickers', 'Tela piscando', 'Pantalla parpadea'])}<div class="ln">${el('span', status)}${el('span', ['Maintenance', 'Manutenção', 'Mantenimiento'], 'class="st o"')}</div><div class="kit">${step(['Inspected', 'Inspecionado', 'Inspeccionado'])}${step(['Part replaced', 'Peça trocada', 'Pieza cambiada'])}</div>`, ['Return to stock', 'Voltar ao estoque', 'Volver al inventario'])],
    [['Count and prove it', 'Conferir', 'Verificar'], ['Scan the shelf and the platform compares it with the records. Only the differences are left to resolve.', 'A equipe lê a prateleira e a plataforma compara com os registros. Só restam as diferenças para resolver.', 'El equipo escanea el estante y la plataforma lo compara con los registros. Solo quedan las diferencias por resolver.'],
      phone(['Stock count', 'Inventário', 'Recuento'], `<div class="big"><b>128</b>${el('span', ['of 131 items found', 'de 131 itens encontrados', 'de 131 elementos encontrados'])}<i><u></u></i></div>${line(['Not found', 'Não encontrados', 'No encontrados'], '3')}${line(['In another location', 'Em outro local', 'En otra ubicación'], '1')}`, ['Resolve differences', 'Resolver diferenças', 'Resolver diferencias'])],
  ];
  return `<ol class="tour">${S.map(([h, p, m], i) => `<li><div class="tx"><span class="n" aria-hidden="true">${i + 1}</span>${el('h3', h)}${el('p', p)}</div>${m}</li>`).join('')}</ol>`;
};
const illus = ['Illustrative screens with sample data.', 'Telas ilustrativas com dados de exemplo.', 'Pantallas ilustrativas con datos de ejemplo.'];
const built = ['Available modules', 'Módulos disponíveis', 'Módulos disponibles'];
const roadmap = ['On the roadmap', 'No roadmap', 'En la hoja de ruta'];
const planPortal = () => `<figure class="hubfig"><div class="hub"><div class="t">${el('span', ['Your organisation', 'Sua organização', 'Tu organización'])}${el('small', ['People and roles', 'Pessoas e perfis', 'Personas y roles'])}</div><svg viewBox="0 0 300 52" preserveAspectRatio="none" aria-hidden="true"><path d="M150 0v52"/></svg><div class="t d">${el('span', N.portal)}${el('small', ['One sign-in, only what you are allowed to see', 'Um só acesso, apenas ao que é permitido', 'Un solo acceso, solo a lo permitido'])}</div><svg viewBox="0 0 300 52" preserveAspectRatio="none" aria-hidden="true"><path d="M150 0v26M50 52V26H250V52M150 26v26"/></svg><div class="r">${[['JAGO360', 'JAGO360', 'JAGO360'], ['JAGOAxis', 'JAGOAxis', 'JAGOAxis'], ['Support', 'Suporte', 'Soporte']].map((t) => el('div', t, 'class="t"')).join('')}</div></div>${el('figcaption', ['Concept of the future portal.', 'Conceito do futuro portal.', 'Concepto del futuro portal.'], 'class="cap"')}</figure>`;
const helps = `${el('span', ["Let's build what", 'Vamos construir o que', 'Construyamos lo que'])} ${el('em', ['helps.', 'ajuda.', 'ayuda.'])}`;
const cta = () => `
    <section class="cta" id="contact"><div class="w">
      <div><h2>${helps}</h2>
        ${el('p', ['For organisations that want to work better and for people who deserve better tools. Tell us what you need to solve.', 'Para organizações que querem trabalhar melhor e para pessoas que merecem ferramentas melhores. Conte o que você precisa resolver.', 'Para organizaciones que quieren trabajar mejor y para personas que merecen mejores herramientas. Cuéntanos qué necesitas resolver.'], 'class="lead"')}
        <p class="mail"><a class="more" href="mailto:${EMAIL}">${EMAIL}</a></p>
        ${talk(['Start a conversation', 'Iniciar uma conversa', 'Iniciar una conversación'], 'other', 'btn p only')}</div>
      <ul class="path">${['jago360', 'jagoaxis', 'bespoke', 'product', 'ai', 'finance', 'partner'].map((t) => `<li><a href="mailto:${EMAIL}" data-open-contact data-topic="${t}">${el('span', TOPICS[t])}${arrow}</a></li>`).join('')}</ul>
    </div></section>`;
const head = (title, lead, extra = '', before = '') => `
    <section class="page-head"><svg class="wave" viewBox="0 0 1600 720" preserveAspectRatio="none" aria-hidden="true"><use href="#wave"/></svg><div class="w">${before}${el('h1', title)}${el('p', lead, 'class="lead"')}${extra}</div></section>`;
const wave = `<svg width="0" height="0" class="defs" aria-hidden="true"><defs><linearGradient id="g"><stop stop-color="#FF8A00"/><stop offset=".38" stop-color="#FF5A21"/><stop offset=".62" stop-color="#3B4BFF"/><stop offset="1" stop-color="#00C6FF"/></linearGradient><g id="wave" fill="none" stroke="url(#g)"><path d="M-40 620C210 475 315 410 525 560 710 695 870 700 1040 570 1220 395 1390 320 1660 410" stroke-width="82" opacity=".1"/><path d="M-40 620C210 475 315 410 525 560 710 695 870 700 1040 570 1220 395 1390 320 1660 410" stroke-width="4" opacity=".8"/><path d="M-40 585C220 430 350 450 520 590 700 715 880 670 1045 510 1200 360 1400 285 1660 350" stroke-width="1.500" opacity=".35"/></g></defs></svg>`;
const kids = ['Children learn to spend, save and grow their allowance, with a panel for parents. Part of Curumim Premium.', 'As crianças aprendem a gastar, poupar e fazer a mesada crescer, com um painel para os pais. Faz parte do Curumim Premium.', 'Los niños aprenden a gastar, ahorrar y hacer crecer su paga, con un panel para los padres. Forma parte de Curumim Premium.'];
const P = {
  curumim: ['Personal and family finance: plan the month, follow what really happened and decide with more confidence.', 'Finanças pessoais e da família: planejar o mês, acompanhar o que aconteceu de verdade e decidir com mais confiança.', 'Finanzas personales y familiares: planificar el mes, seguir lo que realmente pasó y decidir con más confianza.'],
  beeaware: ['Community safety: people share incidents anonymously and see them on a live map.', 'Segurança comunitária: as pessoas registram incidentes de forma anônima e os veem num mapa ao vivo.', 'Seguridad comunitaria: las personas comparten incidentes de forma anónima y los ven en un mapa en vivo.'],
  globiloo: ['Created at the request of a child psychology client. Children explore real cities, meet their landmarks and collect what they discover. On Roblox, the same world comes in 3D.', 'Criado a pedido de um cliente de psicologia infantil. As crianças exploram cidades reais, conhecem seus marcos e colecionam o que descobrem. No Roblox, o mesmo mundo aparece em 3D.', 'Creado a petición de un cliente de psicología infantil. Los niños exploran ciudades reales, conocen sus monumentos y coleccionan lo que descubren. En Roblox, el mismo mundo aparece en 3D.'],
};
const A = {
  curumim: ['Curumim monthly overview', 'Resumo do mês no Curumim', 'Resumen del mes en Curumim'],
  kids: ['Curumim Kids learning trail', 'Trilha de aprendizagem do Curumim Kids', 'Ruta de aprendizaje de Curumim Kids'],
  bee: ['BeeAware incident map', 'Mapa de incidentes do BeeAware', 'Mapa de incidentes de BeeAware'],
};
const axisIntro = ['A financial intelligence and planning platform. Budget, forecast and actuals sit side by side, so a leadership team can see what changed, why it changed and what to do next.', 'Uma plataforma de inteligência e planejamento financeiro. Orçamento, projeção e realizado ficam lado a lado, para a diretoria ver o que mudou, por que mudou e o que fazer a seguir.', 'Una plataforma de inteligencia y planificación financiera. Presupuesto, proyección y real están lado a lado, para que la dirección vea qué cambió, por qué cambió y qué hacer después.'];
const seeAxis = ['Explore JAGOAxis', 'Conheça o JAGOAxis', 'Conoce JAGOAxis'];
const aiNote = ['We adapt and integrate existing models, including open-weight options such as Llama. We don\'t train foundation models. Privacy and governance requirements are defined with you, for each project.', 'Adaptamos e integramos modelos existentes, incluindo opções de pesos abertos como o Llama. Não treinamos modelos fundacionais. Os requisitos de privacidade e governança são definidos com você, em cada projeto.', 'Adaptamos e integramos modelos existentes, incluidas opciones de pesos abiertos como Llama. No entrenamos modelos fundacionales. Los requisitos de privacidad y gobernanza se definen contigo, en cada proyecto.'];
const flow = () => `<div class="flow"><div>${el('h3', ['What you already have', 'O que você já tem', 'Lo que ya tienes'])}${list([['Contracts, manuals and policies', 'Contratos, manuais e políticas', 'Contratos, manuales y políticas'], ['Business systems and databases', 'Sistemas e bancos de dados', 'Sistemas y bases de datos'], ['Everyday questions and requests', 'Dúvidas e pedidos do dia a dia', 'Preguntas y solicitudes diarias']])}</div><div class="arr" aria-hidden="true"></div>
        <div class="core">${el('h3', ['A controlled AI layer', 'Uma camada de IA controlada', 'Una capa de IA controlada'])}<ul>${[['<path d="M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5z"/>', ['Access rules by person and team', 'Regras de acesso por pessoa e equipe', 'Reglas de acceso por persona y equipo']], ['<path d="M4 6h16v5H4zM4 13h16v5H4z"/>', ['Hosted privately, on dedicated servers or in your environment', 'Hospedagem privada, em servidores dedicados ou no seu ambiente', 'Alojamiento privado, en servidores dedicados o en tu entorno']], ['<path d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0"/>', ['Data separation and retention policies', 'Separação de dados e políticas de retenção', 'Separación de datos y políticas de retención']], ['<path d="M4 19V9M10 19V5M16 19v-7M21 19H3"/>', ['Usage and cost monitoring', 'Monitoramento de uso e custo', 'Seguimiento de uso y coste']]].map(([d, t]) => `<li>${svg(d)}${el('span', t)}</li>`).join('')}</ul></div><div class="arr" aria-hidden="true"></div>
        <div>${el('h3', ['What your team gets', 'O que a sua equipe ganha', 'Lo que gana tu equipo'])}${list([['Assistants that answer from your knowledge', 'Assistentes que respondem com o seu conhecimento', 'Asistentes que responden con tu conocimiento'], ['Documents read and organised', 'Documentos lidos e organizados', 'Documentos leídos y organizados'], ['Workflows that need fewer manual steps', 'Fluxos com menos passos manuais', 'Flujos con menos pasos manuales']])}</div></div>`;
const buildLabel = ['What we build', 'O que construímos', 'Qué construimos'], seenLabel = ['Seen in', 'Onde se vê', 'Dónde se ve'];
const facts = (x) => `<dl><div>${el('dt', buildLabel)}${el('dd', x.build)}</div><div>${el('dt', seenLabel)}${x.link ? `<dd><a href="${x.link}" data-i18n="${key(x.seen)}">${esc(x.seen[0])}</a></dd>` : el('dd', x.seen)}</div></dl>`;
const indImg = (x) => (x.wide ? axisArt() : shot(x.img, [`${x.name[0]}: example screen`, `${x.name[1]}: tela de exemplo`, `${x.name[2]}: pantalla de ejemplo`]));

/* ---------- Pages ---------- */
const pages = {};
pages['index.html'] = {
  meta: [['JAGO Labs — Technology. Intelligence. Human Impact.', 'JAGO Labs — Tecnologia. Inteligência. Impacto Humano.', 'JAGO Labs — Tecnología. Inteligencia. Impacto Humano.'],
    ['Digital products, enterprise platforms and intelligent solutions that bring together technology, business intelligence and human-centred design.', 'Produtos digitais, plataformas empresariais e soluções inteligentes que unem tecnologia, inteligência de negócios e design centrado nas pessoas.', 'Productos digitales, plataformas empresariales y soluciones inteligentes que unen tecnología, inteligencia de negocios y diseño centrado en las personas.']],
  body: () => `
    <section class="hero" id="about"><svg class="wave" viewBox="0 0 1600 720" preserveAspectRatio="none" aria-hidden="true"><use href="#wave"/></svg>
      <div class="w"><div>${el('p', ['Technology. Intelligence. Human Impact.', 'Tecnologia. Inteligência. Impacto Humano.', 'Tecnología. Inteligencia. Impacto Humano.'], 'class="pos"')}<h1>${el('span', ['Build what', 'Construa o que', 'Construye lo que'])} ${el('em', ['helps.', 'ajuda.', 'ayuda.'])}</h1>
        ${el('p', ['JAGO Labs brings together technology, business intelligence and human-centred design to build digital products, enterprise platforms and intelligent solutions that solve real-world challenges.', 'A JAGO Labs une tecnologia, inteligência de negócios e design centrado nas pessoas para construir produtos digitais, plataformas empresariais e soluções inteligentes que resolvem desafios reais.', 'JAGO Labs une tecnología, inteligencia de negocios y diseño centrado en las personas para construir productos digitales, plataformas empresariales y soluciones inteligentes que resuelven desafíos reales.'], 'class="lead"')}
        <div class="acts"><a class="btn p" href="#what">${el('span', ['Explore our solutions', 'Conheça nossas soluções', 'Conoce nuestras soluciones'])}</a>${talk(['Start a conversation', 'Iniciar uma conversa', 'Iniciar una conversación'], 'other')}</div></div>
        <div class="sym"><img src="assets/jago-symbol.png" width="721" height="566" alt="" fetchpriority="high"></div></div></section>

    <section class="what alt" id="what"><div class="w"><div class="side">${el('h2', ['Five capabilities. One integrated vision.', 'Cinco competências. Uma visão integrada.', 'Cinco capacidades. Una visión integrada.'])}${el('p', ['Most problems we are asked to solve sit between departments: part operations, part finance, part software. We work across all of it.', 'A maioria dos problemas que chegam até nós fica entre departamentos: parte operação, parte finanças, parte software. Trabalhamos em tudo isso.', 'La mayoría de los problemas que nos llegan están entre departamentos: parte operación, parte finanzas, parte software. Trabajamos en todo ello.'], 'class="lead"')}</div>
      <ul class="pil">${PILLARS.map((p, i) => `<li style="--c:${p.color};--n:${(PILLARS[i + 1] || p).color}"><span class="ic">${svg(p.icon)}</span><div><h3><a href="what-we-do.html#${p.id}" data-i18n="${key(p.name)}">${esc(p.name[0])}</a></h3>${el('p', p.short)}${el('small', p.skills)}<a class="more" href="what-we-do.html#${p.id}" aria-hidden="true" tabindex="-1">${el('span', ['Explore', 'Conhecer', 'Conocer'])} ${arrow}</a></div></li>`).join('\n      ')}</ul></div></section>

    <section class="plat" id="platforms"><div class="w">${el('h2', ['Built for the way businesses operate.', 'Feito para o jeito como as empresas operam.', 'Hecho para la forma en que operan las empresas.'])}
      <div class="p360"><div>${tag('live')}<h3 class="l360"><img src="assets/jago360-wordmark.svg" width="1675" height="326" alt="JAGO360" loading="lazy"></h3>${el('p', ['A modular platform that follows each asset from registration to rental, maintenance and return, so operations and finance work from the same record.', 'Uma plataforma modular que acompanha cada ativo do cadastro à locação, à manutenção e à devolução, para que operação e finanças trabalhem sobre o mesmo registro.', 'Una plataforma modular que sigue cada activo desde el registro hasta el alquiler, el mantenimiento y la devolución, para que operaciones y finanzas trabajen sobre el mismo registro.'])}
        ${el('p', ['It started from the needs of an equipment rental company, and new modules are added as the business needs them.', 'Nasceu das necessidades de uma empresa de locação de equipamentos, e novos módulos entram conforme o negócio precisa.', 'Nació de las necesidades de una empresa de alquiler de equipos, y se suman módulos según lo que el negocio necesita.'])}
        <div class="acts"><a class="btn p" href="jago360.html">${el('span', ['See JAGO360', 'Conhecer o JAGO360', 'Conocer JAGO360'])}</a>${talk(['Ask about it', 'Falar sobre ele', 'Consultar'], 'jago360')}</div></div>${jagoScreen()}</div>
      <div class="stage"><div>${el('h4', built)}${list(MODULES.map((m) => m[0]))}</div><div>${el('h4', roadmap)}${list(ROADMAP.map((m) => m[0]))}</div></div>
      <div class="fin"><div>${tag('live')}<h3 class="lax">${axisLogo()}</h3>${el('p', axisIntro)}${el('p', ['It works on its own. A connection with JAGO360 is planned.', 'Funciona de forma independente. A conexão com o JAGO360 está planejada.', 'Funciona de forma independiente. La conexión con JAGO360 está planificada.'])}<div class="acts"><a class="btn p" href="jagoaxis.html">${el('span', seeAxis)}</a>${talk(['Ask about it', 'Falar sobre ele', 'Consultar'], 'jagoaxis')}</div></div><figure>${axisArt()}${el('figcaption', sampleNote, 'class="cap"')}</figure></div></div></section>

    <section class="prod alt" id="products"><div class="w">${el('h2', ['Digital products with purpose.', 'Produtos digitais com propósito.', 'Productos digitales con propósito.'])}${el('p', ['Our own products, and one created for a client.', 'Produtos próprios e um criado para um cliente.', 'Productos propios y uno creado para un cliente.'], 'class="lead"')}
      <div class="pg"><article class="pc cu"><div><div class="nm"><img src="assets/curumim-icon.png" width="46" height="46" alt=""><h3>Curumim</h3></div>${el('p', P.curumim)}<div class="kid"><b>Curumim Kids</b>${el('p', kids)}</div>${tag('live')}<br>${popup('curumim')}</div><div class="duo"><div class="ph">${shot('curumim-app-shot.jpg', A.curumim)}</div><div class="ph">${shot('curumim-kids-app-shot.jpg', A.kids)}</div></div></article>
      <article class="pc be"><div><div class="nm"><img src="assets/beeaware-symbol.svg" width="46" height="46" alt=""><h3>BeeAware</h3></div>${el('p', P.beeaware)}${tag('live')}<br>${popup('beeaware')}</div><div class="ph">${shot('beeaware-app-shot.jpg', A.bee)}</div></article>
      <article class="pc gl"><div><div class="nm"><img src="assets/globiloo-icon.png" width="46" height="46" alt=""><h3>Globiloo</h3></div>${el('p', P.globiloo)}${tag('childPsychology')}</div>${globilooArt()}</article></div>
      <p class="after">${more(['More about our products', 'Mais sobre os produtos', 'Más sobre los productos'], 'products.html')}</p></div></section>

    <section id="industries"><div class="w">${el('h2', ['Different industries. Real challenges. Tailored solutions.', 'Setores diferentes. Desafios reais. Soluções sob medida.', 'Sectores diferentes. Desafíos reales. Soluciones a medida.'])}${el('p', ['Bespoke development is core to what we do. Choose a sector to see what we build for it.', 'O desenvolvimento sob medida é parte central do nosso trabalho. Escolha um setor para ver o que construímos para ele.', 'El desarrollo a medida es parte central de nuestro trabajo. Elige un sector para ver qué construimos para él.'], 'class="lead"')}
      <div class="ind" data-tabs><div class="tabs" role="tablist" ${label(N.industries)}>${INDUSTRIES.map((x, i) => el('button', x.name, `type="button" role="tab" id="tab-${x.id}" aria-controls="pan-${x.id}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}`)).join('')}</div>
        <div class="pans">${INDUSTRIES.map((x, i) => `<div class="pan${x.wide ? ' wide' : ''}${i ? '' : ' on'}" role="tabpanel" id="pan-${x.id}" aria-labelledby="tab-${x.id}" tabindex="0"><div>${el('h3', x.name)}${el('p', x.lead)}${facts(x)}</div><figure>${indImg(x)}</figure></div>`).join('\n        ')}</div></div>
      ${el('p', ['Client screens use demonstration data. Names are not shown.', 'As telas de clientes usam dados de demonstração. Os nomes não são mostrados.', 'Las pantallas de clientes usan datos de demostración. No se muestran los nombres.'], 'class="cap"')}${more(['See all industries', 'Ver todos os setores', 'Ver todos los sectores'], 'industries.html')}</div></section>

    <section class="ai" id="ai"><div class="w">${el('h2', ['Intelligence built around your business.', 'Inteligência construída em torno do seu negócio.', 'Inteligencia construida en torno a tu negocio.'])}${el('p', ['Assistants and automation that work with your documents, your systems and your rules.', 'Assistentes e automação que trabalham com os seus documentos, os seus sistemas e as suas regras.', 'Asistentes y automatización que trabajan con tus documentos, tus sistemas y tus reglas.'], 'class="lead"')}
      ${flow()}
      <div class="foot">${el('p', aiNote)}${talk(['Discuss an AI project', 'Conversar sobre um projeto de IA', 'Hablar de un proyecto de IA'], 'ai')}</div></div></section>

    <section id="approach"><div class="w">${el('h2', ['Our approach', 'Nossa abordagem', 'Nuestro enfoque'])}<ul class="apx">${[
      [['People first', 'Pessoas em primeiro lugar', 'Las personas primero'], ['We start with the people who will use it, whether a family or an operations team.', 'Começamos por quem vai usar, seja uma família ou uma equipe de operações.', 'Empezamos por quienes lo van a usar, sea una familia o un equipo de operaciones.']],
      [['Built to last', 'Feito para durar', 'Hecho para durar'], ['Clear architecture and maintainable code, ready for the next module.', 'Arquitetura clara e código fácil de manter, pronto para o próximo módulo.', 'Arquitectura clara y código fácil de mantener, listo para el próximo módulo.']],
      [['Privacy by design', 'Privacidade desde o início', 'Privacidad desde el diseño'], ['Access, data separation and retention are decided before the first screen.', 'Acesso, separação de dados e retenção são decididos antes da primeira tela.', 'El acceso, la separación de datos y la retención se deciden antes de la primera pantalla.']],
      [['Always evolving', 'Sempre evoluindo', 'Siempre evolucionando'], ['We release, listen and improve what helps next.', 'Lançamos, ouvimos e melhoramos o que ajuda a seguir.', 'Lanzamos, escuchamos y mejoramos lo que ayuda después.']],
    ].map(([a, b]) => `<li>${el('h3', a)}${el('p', b)}</li>`).join('')}</ul></div></section>

    <section class="imp" id="impact"><div class="w"><strong aria-hidden="true">10%</strong><div>${el('h2', ['10% for the Amazon.', '10% para a Amazônia.', '10% para la Amazonía.'])}${el('p', ['We commit 10% of all revenue to Amazon rainforest conservation. It isn\'t a campaign. It is a permanent commitment.', 'Destinamos 10% de toda a receita para a conservação da Amazônia. Não é campanha. É um compromisso permanente.', 'Destinamos el 10% de todos los ingresos a la conservación de la Amazonía. No es una campaña. Es un compromiso permanente.'])}${more(['See our commitment', 'Veja nosso compromisso', 'Ver nuestro compromiso'], 'impact.html')}</div></div></section>

    <section class="por" id="portal"><div class="w"><div>${tag('planning')}${el('h2', ['Your solutions. One place.', 'As suas soluções. Um só lugar.', 'Tus soluciones. Un solo lugar.'])}${el('p', ['We are preparing a single entry point where each client organisation will reach the platforms it uses, with its own people, permissions and support.', 'Estamos preparando uma entrada única onde cada organização cliente vai acessar as plataformas que usa, com suas próprias pessoas, permissões e suporte.', 'Estamos preparando un único punto de entrada donde cada organización cliente accederá a las plataformas que usa, con sus propias personas, permisos y soporte.'], 'class="lead"')}<a class="btn" href="client-portal.html">${el('span', ['About the Client Portal', 'Sobre o Portal do Cliente', 'Sobre el Portal del Cliente'])}</a>${el('p', ['Already a client? Keep using your current access link.', 'Já é cliente? Continue usando o seu link de acesso atual.', '¿Ya eres cliente? Sigue usando tu enlace de acceso actual.'], 'class="cap"')}</div>${planPortal()}</div></section>
${cta()}`,
};

const phones = (items) => `<div class="trio">${items.map(([src, t]) => `<div class="ph full">${shot(src, t)}</div>`).join('')}</div>`;
const evidence = {
  enterprise: () => `${jagoScreen()}<p>${more(['See JAGO360 and its modules', 'Ver o JAGO360 e seus módulos', 'Ver JAGO360 y sus módulos'], 'jago360.html')}</p>`,
  engineering: () => `${phones([['client-gym.jpg', ['Class booking for a gym', 'Reserva de aulas de uma academia', 'Reserva de clases de un gimnasio']], ['client-field.jpg', ['Plant records for field work', 'Registro de plantas no campo', 'Registro de plantas en el campo']], ['beeaware-app-shot.jpg', A.bee]])}${el('p', ['Two client projects shown with demonstration data, and BeeAware, our own product.', 'Dois projetos de clientes com dados de demonstração, e o BeeAware, produto próprio.', 'Dos proyectos de clientes con datos de demostración, y BeeAware, producto propio.'], 'class="cap"')}<p>${more(['See our products', 'Ver nossos produtos', 'Ver nuestros productos'], 'products.html')}</p>`,
  finance: () => `<figure>${axisArt()}${el('figcaption', sampleNote, 'class="cap"')}</figure><div class="aside">${tag('live')}<h3 class="lax">${axisLogo()}</h3>${el('p', axisIntro)}${more(seeAxis, 'jagoaxis.html')}</div>${talk(['Talk about finance', 'Falar sobre finanças', 'Hablar de finanzas'], 'finance')}`,
  ai: () => `<div class="aside">${el('h3', ['In use today', 'Em uso hoje', 'En uso hoy'])}${el('p', ['Curumim uses AI to read bank statements and turn them into an organised month.', 'O Curumim usa IA para ler extratos bancários e transformá-los num mês organizado.', 'Curumim usa IA para leer extractos bancarios y convertirlos en un mes organizado.'])}</div><div class="aside">${el('h3', ['How we use AI responsibly', 'Como usamos IA com responsabilidade', 'Cómo usamos la IA con responsabilidad'])}${el('p', aiNote)}</div>${talk(['Discuss an AI project', 'Conversar sobre um projeto de IA', 'Hablar de un proyecto de IA'], 'ai')}`,
  interactive: () => `${globilooArt()}${el('p', ['Globiloo, an exploration game created for a child psychology client. Curumim Kids applies the same idea to money.', 'Globiloo, jogo de exploração criado para um cliente de psicologia infantil. O Curumim Kids aplica a mesma ideia ao dinheiro.', 'Globiloo, juego de exploración creado para un cliente de psicología infantil. Curumim Kids aplica la misma idea al dinero.'], 'class="cap"')}<p>${more(['Meet Globiloo', 'Conhecer o Globiloo', 'Conocer Globiloo'], 'products.html#globiloo')}</p>`,
};
pages['what-we-do.html'] = { active: 'what',
  meta: [['What we do — JAGO Labs', 'O que fazemos — JAGO Labs', 'Qué hacemos — JAGO Labs'], ['Enterprise platforms, digital products, strategic finance, AI and interactive experiences, built by one team.', 'Plataformas empresariais, produtos digitais, finanças estratégicas, IA e experiências interativas, feitas por uma só equipe.', 'Plataformas empresariales, productos digitales, finanzas estratégicas, IA y experiencias interactivas, hechas por un solo equipo.']],
  body: () => head(['What we do', 'O que fazemos', 'Qué hacemos'], ['Five capabilities that work together. A client may come for one and need two.', 'Cinco competências que trabalham juntas. Um cliente pode chegar por uma e precisar de duas.', 'Cinco capacidades que trabajan juntas. Un cliente puede llegar por una y necesitar dos.'],
    `<ul class="jump">${PILLARS.map((p) => `<li><a href="#${p.id}" style="--c:${p.color}">${svg(p.icon)}${el('span', p.name)}</a></li>`).join('')}</ul>`)
    + PILLARS.map((p, i) => `
    <section class="cap-sec${i % 2 ? ' alt' : ''}" id="${p.id}" style="--c:${p.color}"><div class="w"><div class="txt"><span class="ic">${svg(p.icon)}</span>${el('h2', p.name)}${el('p', p.body, 'class="lead"')}${list(p.list, 'skills')}</div><div class="ev">${evidence[p.id]()}</div></div></section>`).join('') + cta(),
};

const rows = (m, cls) => `<ul class="mods ${cls}">${m.map(([a, b]) => `<li>${el('h3', a)}${el('p', b)}</li>`).join('')}</ul>`;
pages['jago360.html'] = { active: 'what',
  meta: [['JAGO360 — JAGO Labs', 'JAGO360 — JAGO Labs', 'JAGO360 — JAGO Labs'], ['A modular platform for assets, rentals, maintenance and contracts. From the first record to the return, in one place.', 'Uma plataforma modular para ativos, locações, manutenção e contratos. Do cadastro à devolução, num só lugar.', 'Una plataforma modular para activos, alquileres, mantenimiento y contratos. Del alta a la devolución, en un solo lugar.']],
  body: () => `
    <section class="page-head plat"><svg class="wave" viewBox="0 0 1600 720" preserveAspectRatio="none" aria-hidden="true"><use href="#wave"/></svg><div class="w p360"><div>${tag('live')}<h1 class="l360"><img src="assets/jago360-by-jago-labs.svg" width="1675" height="425" alt="JAGO360 by JAGO Labs"></h1>${el('p', ['Asset Lifecycle Management', 'Gestão do ciclo de vida de ativos', 'Gestión del ciclo de vida de activos'], 'class="desc"')}${el('p', ['Complete visibility. Smarter decisions.', 'Visibilidade completa. Decisões mais inteligentes.', 'Visibilidad completa. Decisiones más inteligentes.'], 'class="tl"')}${el('p', ['One record for each asset, from registration to rental, maintenance and return.', 'Um só registro para cada ativo, do cadastro à locação, à manutenção e à devolução.', 'Un solo registro para cada activo, del alta al alquiler, el mantenimiento y la devolución.'], 'class="lead"')}<div class="acts">${talk(['Ask about JAGO360', 'Falar sobre o JAGO360', 'Consultar sobre JAGO360'], 'jago360', 'btn p')}<a class="btn" href="#tour">${el('span', ['See how it works', 'Ver como funciona', 'Ver cómo funciona'])}</a></div></div>${jagoScreen()}</div></section>
    <section class="alt" id="about-jago360"><div class="w split"><div>${el('h2', ['What JAGO360 is', 'O que é o JAGO360', 'Qué es JAGO360'])}${el('p', ['JAGO360 is a web platform for companies that own and rent out equipment. It answers three daily questions: where is each item, who has it and what condition is it in.', 'O JAGO360 é uma plataforma web para empresas que têm e alugam equipamentos. Ela responde a três perguntas do dia a dia: onde está cada item, com quem está e em que condição.', 'JAGO360 es una plataforma web para empresas que tienen y alquilan equipos. Responde a tres preguntas diarias: dónde está cada elemento, quién lo tiene y en qué estado se encuentra.'], 'class="lead"')}</div>${list([['Instead of several spreadsheets, one record per asset', 'Em vez de várias planilhas, um registro por ativo', 'En lugar de varias hojas de cálculo, un registro por activo'], ['Instead of asking around, the history of who took it and when', 'Em vez de perguntar a todos, o histórico de quem levou e quando', 'En lugar de preguntar a todos, el historial de quién se lo llevó y cuándo'], ['Instead of finding the fault at the next rental, a service order on return', 'Em vez de descobrir o defeito na próxima locação, uma ordem de serviço na devolução', 'En lugar de descubrir el fallo en el próximo alquiler, una orden de servicio en la devolución']], 'skills one')}</div></section>
    <section id="tour"><div class="w">${el('h2', ['Follow one laptop through JAGO360.', 'Acompanhe um notebook no JAGO360.', 'Sigue un portátil en JAGO360.'])}${tour()}${el('p', illus, 'class="cap"')}</div></section>
    <section class="alt" id="modules"><div class="w">${el('h2', built)}${el('p', ['What the platform does today.', 'O que a plataforma já faz hoje.', 'Lo que la plataforma ya hace hoy.'], 'class="lead"')}${rows(MODULES, 'done')}</div></section>
    <section id="roadmap"><div class="w">${el('h2', roadmap)}${el('p', ['Planned, not built yet. The order may change with what the first users need.', 'Planejado, ainda não construído. A ordem pode mudar conforme o que os primeiros usuários precisarem.', 'Planificado, aún no construido. El orden puede cambiar según lo que necesiten los primeros usuarios.'], 'class="lead"')}${rows(ROADMAP, 'plan')}</div></section>
    <section class="alt"><div class="w split"><div>${el('h2', ['Who it is for', 'Para quem é', 'Para quién es'])}${el('p', ['Companies that own, rent or maintain equipment and have outgrown the spreadsheet.', 'Empresas que possuem, alugam ou mantêm equipamentos e já não cabem na planilha.', 'Empresas que poseen, alquilan o mantienen equipos y ya no caben en la hoja de cálculo.'], 'class="lead"')}</div>${list([['Equipment and event rental', 'Locação de equipamentos e para eventos', 'Alquiler de equipos y para eventos'], ['Operations with assets in several locations', 'Operações com ativos em vários locais', 'Operaciones con activos en varias ubicaciones'], ['Teams with their own maintenance workshop', 'Equipes com oficina de manutenção própria', 'Equipos con taller de mantenimiento propio'], ['Companies that need an audit trail of who did what', 'Empresas que precisam saber quem fez o quê', 'Empresas que necesitan saber quién hizo qué']], 'skills one')}</div></section>${cta()}`,
};

// JAGOAxis: one March revenue figure followed from plan to decision. Values in thousands.
const axisTour = () => {
  const T = ['thousand', 'mil', 'mil'];
  const K = (n) => `<b>${n} ${el('small', T)}</b>`;
  const bar = (t, w, n, cls = '') => `<div class="bl">${el('span', t)}${K(n)}<i class="${cls}" style="--w:${w}%"></i></div>`;
  const row = (t, n, cls = '') => `<div class="ln ${cls}">${el('span', t)}${K(n)}</div>`;
  const panel = (t, body, end) => `<div class="mob dk"><div class="mb">${el('strong', t)}${body}<p class="end">${el('span', end)}</p></div></div>`;
  const budget = ['Budget', 'Orçado', 'Presupuesto'], march = ['March revenue', 'Receita de março', 'Ingresos de marzo'];
  const months = [62, 70, 80, 84, 90, 96];
  const S = [
    [['Plan', 'Planejar', 'Planificar'], ['The budget sets a target for each month and each line of the P&L.', 'O orçamento define uma meta para cada mês e cada linha do P&L.', 'El presupuesto fija un objetivo para cada mes y cada línea del P&L.'],
      panel(march, `<div class="cols" aria-hidden="true">${months.map((h, i) => `<i${i === 2 ? ' class="on"' : ''} style="height:${h}%"></i>`).join('')}</div>${row(budget, '400')}`, ['Target agreed before the year starts', 'Meta combinada antes de o ano começar', 'Objetivo acordado antes de empezar el año'])],
    [['Compare', 'Comparar', 'Comparar'], ['When the month closes, the actual result sits next to the budget.', 'Quando o mês fecha, o realizado aparece ao lado do orçado.', 'Cuando cierra el mes, el resultado real aparece junto al presupuesto.'],
      panel(march, `${bar(budget, 100, '400', 'bu')}${bar(['Actual', 'Realizado', 'Real'], 93, '372')}${row(['Variance', 'Variação', 'Desviación'], '−28', 'neg')}`, ['7% below budget', '7% abaixo do orçado', '7% por debajo del presupuesto'])],
    [['Explain', 'Explicar', 'Explicar'], ['The variance is split into its causes, so the discussion starts from facts.', 'A variação é separada em causas, e a conversa começa pelos fatos.', 'La desviación se separa en sus causas y la conversación parte de los hechos.'],
      panel(['Why −28?', 'Por que −28?', '¿Por qué −28?'], `${row(['Contracts that started late', 'Contratos que começaram tarde', 'Contratos que empezaron tarde'], '−40', 'neg')}${row(['Higher prices', 'Preços maiores', 'Precios más altos'], '+12', 'pos')}${row(['Total variance', 'Variação total', 'Desviación total'], '−28', 'neg')}`, ['A delay, not a loss of demand', 'Um atraso, não falta de demanda', 'Un retraso, no falta de demanda'])],
    [['Decide', 'Decidir', 'Decidir'], ['The forecast is updated and leadership decides with the whole year in view.', 'A projeção é atualizada e a diretoria decide com o ano inteiro à vista.', 'La proyección se actualiza y la dirección decide con todo el año a la vista.'],
      panel(['Full-year revenue', 'Receita do ano', 'Ingresos del año'], `${bar(budget, 100, '4.800'.replace('.', '&#8239;'), 'bu')}${bar(['New forecast', 'Nova projeção', 'Nueva proyección'], 99.2, '4&#8239;760')}${row(['Difference', 'Diferença', 'Diferencia'], '−40', 'neg')}`, ['Decision: speed up contract starts', 'Decisão: acelerar o início dos contratos', 'Decisión: acelerar el inicio de los contratos'])],
  ];
  return `<ol class="tour">${S.map(([h, p, m], i) => `<li><div class="tx"><span class="n" aria-hidden="true">${i + 1}</span>${el('h3', h)}${el('p', p)}</div>${m}</li>`).join('')}</ol>`;
};
pages['jagoaxis.html'] = { active: 'what', cls: 'jagoaxis', font: '&family=Manrope:wght@600;700;800', og: 'jagoaxis-og.jpg',
  meta: [['JAGOAxis | Financial Intelligence & Planning | JAGO Labs', 'JAGOAxis | Inteligência e Planejamento Financeiro | JAGO Labs', 'JAGOAxis | Inteligencia y Planificación Financiera | JAGO Labs'], ['JAGOAxis by JAGO Labs: P&L analysis, budgeting, forecasting and cash flow for CFOs, FP&A teams and executives. Clarity in numbers. Confidence in decisions.', 'JAGOAxis by JAGO Labs: análise de P&L, orçamento, forecast e fluxo de caixa para CFOs, equipes de FP&A e executivos. Clareza nos números. Confiança nas decisões.', 'JAGOAxis by JAGO Labs: análisis de P&L, presupuesto, proyecciones y flujo de caja para CFO, equipos de FP&A y directivos. Claridad en los números. Confianza en las decisiones.']],
  body: () => `
    <section class="page-head axh"><svg class="wave" viewBox="0 0 1600 720" preserveAspectRatio="none" aria-hidden="true"><use href="#wave"/></svg><div class="w"><div class="top"><div>${tag('live')}<h1><img src="assets/jagoaxis-by-jago-labs.svg" width="1632" height="284" alt="JAGOAxis by JAGO Labs"></h1>${el('p', ['Financial Intelligence & Planning Platform', 'Plataforma de Inteligência e Planejamento Financeiro', 'Plataforma de Inteligencia y Planificación Financiera'], 'class="desc"')}</div>
      <div>${el('p', ['Clarity in numbers. Confidence in decisions.', 'Clareza nos números. Confiança nas decisões.', 'Claridad en los números. Confianza en las decisiones.'], 'class="tl"')}${el('p', ['For CFOs, FP&A teams, executives and managers who need one version of the numbers, and a clear next step.', 'Para CFOs, equipes de FP&A, executivos e gestores que precisam de uma só versão dos números e de um próximo passo claro.', 'Para CFO, equipos de FP&A, directivos y gestores que necesitan una sola versión de los números y un próximo paso claro.'], 'class="lead"')}<div class="acts">${talk(['Talk about JAGOAxis', 'Fale sobre o JAGOAxis', 'Habla sobre JAGOAxis'], 'jagoaxis', 'btn p')}<a class="btn" href="#process">${el('span', ['See how it works', 'Ver como funciona', 'Ver cómo funciona'])}</a></div></div></div>
      <figure>${axisArt('(max-width:1280px) 95vw, 1240px', 'fetchpriority="high"')}<figcaption class="cap">${el('span', sampleNote)} ${axisFull()}</figcaption></figure></div></section>
    <section class="alt" id="process"><div class="w">${el('h2', ['Follow one number to a decision.', 'Acompanhe um número até a decisão.', 'Sigue un número hasta la decisión.'])}${axisTour()}${el('p', ['Illustrative example with fictional figures, in thousands.', 'Exemplo ilustrativo com valores fictícios, em milhares.', 'Ejemplo ilustrativo con valores ficticios, en miles.'], 'class="cap"')}</div></section>
    <section id="capabilities"><div class="w">${el('h2', ['Available today', 'Disponível hoje', 'Disponible hoy'])}${rows(AXIS_BUILT, 'done')}<div class="pln">${el('h2', roadmap)}${el('p', ['Planned, not built yet. The illustrative dashboard above already shows where these fit.', 'Planejado, ainda não construído. O painel ilustrativo acima já mostra onde cada item entra.', 'Planificado, aún no construido. El panel ilustrativo de arriba ya muestra dónde encaja cada elemento.'], 'class="lead"')}${rows(AXIS_PLANNED, 'plan')}</div></div></section>
    <section class="alt" id="benefits"><div class="w">${el('h2', ['What changes for each team', 'O que muda para cada equipe', 'Qué cambia para cada equipo'])}<ul class="apx">${[
      [['CFOs', 'CFOs', 'CFO'], ['Explain the result to the board without rebuilding the numbers the night before.', 'Explicar o resultado ao conselho sem refazer os números na véspera.', 'Explicar el resultado al consejo sin rehacer los números la noche anterior.']],
      [['FP&A teams', 'Equipes de FP&A', 'Equipos de FP&A'], ['Less time joining spreadsheets, more time understanding the variance.', 'Menos tempo juntando planilhas, mais tempo entendendo a variação.', 'Menos tiempo uniendo hojas de cálculo, más tiempo entendiendo la desviación.']],
      [['Executives', 'Executivos', 'Directivos'], ['Open one overview and see where attention is needed.', 'Abrir uma só visão geral e ver onde é preciso atenção.', 'Abrir una sola visión general y ver dónde hace falta atención.']],
      [['Managers', 'Gestores', 'Gestores'], ['Know how their area is doing against the plan during the year.', 'Saber como a sua área está em relação ao plano durante o ano.', 'Saber cómo va su área frente al plan durante el año.']],
    ].map(([h, p]) => `<li>${el('h3', h)}${el('p', p)}</li>`).join('')}</ul></div></section>
    <section id="integration"><div class="w">${tag('planning')}${el('h2', ['Independent platforms. Connected intelligence.', 'Plataformas independentes. Inteligência conectada.', 'Plataformas independientes. Inteligencia conectada.'], 'class="it"')}${el('p', ['JAGOAxis and JAGO360 are independent, and a company can use only one of them. When connected, what happens in the operation will reach the financial plan without being typed again.', 'O JAGOAxis e o JAGO360 são independentes, e uma empresa pode usar apenas um deles. Quando estiverem conectados, o que acontece na operação vai chegar ao plano financeiro sem ser digitado de novo.', 'JAGOAxis y JAGO360 son independientes, y una empresa puede usar solo una de ellas. Cuando estén conectadas, lo que ocurre en la operación llegará al plan financiero sin volver a escribirse.'], 'class="lead"')}
      <div class="link2"><div><img src="assets/jago360-wordmark.svg" width="1675" height="326" alt="JAGO360" loading="lazy">${el('p', ['Operations', 'Operação', 'Operación'])}${list([['Assets and maintenance', 'Ativos e manutenção', 'Activos y mantenimiento'], ['Rentals and contracts', 'Locações e contratos', 'Alquileres y contratos'], ['Operating costs', 'Custos da operação', 'Costes de la operación']])}${more(['See JAGO360', 'Conhecer o JAGO360', 'Conocer JAGO360'], 'jago360.html')}</div><span class="arr" aria-hidden="true"></span><div>${axisLogo()}${el('p', ['Finance', 'Finanças', 'Finanzas'])}${list([['Budget and forecast', 'Orçamento e projeção', 'Presupuesto y proyección'], ['P&L and profitability', 'P&L e rentabilidade', 'P&L y rentabilidad'], ['Decisions on investment and cost', 'Decisões de investimento e custo', 'Decisiones de inversión y coste']])}</div></div></div></section>${cta()}`,
};

const prodPage = (id, icon, title, text, points, side, st, link) => `
    <section class="prow" id="${id}"><div class="w"><div class="txt"><div class="nm"><img src="assets/${icon}" width="60" height="60" alt=""><h2>${title}</h2></div>${tag(st)}${el('p', text, 'class="lead"')}${list(points, 'skills one')}${link}</div><div class="ev">${side}</div></div></section>`;
pages['products.html'] = { active: 'products',
  meta: [['Products — JAGO Labs', 'Produtos — JAGO Labs', 'Productos — JAGO Labs'], ['JAGO360, JAGOAxis, Curumim, Curumim Kids, BeeAware and Globiloo: digital products designed and built by JAGO Labs.', 'JAGO360, JAGOAxis, Curumim, Curumim Kids, BeeAware e Globiloo: produtos digitais desenhados e construídos pela JAGO Labs.', 'JAGO360, JAGOAxis, Curumim, Curumim Kids, BeeAware y Globiloo: productos digitales diseñados y construidos por JAGO Labs.']],
  body: () => head(['Digital products with purpose.', 'Produtos digitais com propósito.', 'Productos digitales con propósito.'], ['For companies, families, neighbourhoods and curious children. Designed and built by us.', 'Para empresas, famílias, bairros e crianças curiosas. Desenhados e construídos por nós.', 'Para empresas, familias, barrios y niños curiosos. Diseñados y construidos por nosotros.'])
    + prodPage('jago360', 'jago360-icon.png', 'JAGO360', ['For companies that own and rent out equipment. Know where each item is, who has it and what condition it is in.', 'Para empresas que têm e alugam equipamentos. Saber onde está cada item, com quem está e em que condição.', 'Para empresas que tienen y alquilan equipos. Saber dónde está cada elemento, quién lo tiene y en qué estado se encuentra.'], [['One record and QR label per asset', 'Um registro e uma etiqueta QR por ativo', 'Un registro y una etiqueta QR por activo'], ['Rental, return and maintenance in the same history', 'Locação, devolução e manutenção no mesmo histórico', 'Alquiler, devolución y mantenimiento en el mismo historial'], ['Stock counts by scanning', 'Inventário por leitura de etiquetas', 'Recuento de inventario por escaneo']], jagoScreen(), 'live', more(['See how JAGO360 works', 'Ver como o JAGO360 funciona', 'Ver cómo funciona JAGO360'], 'jago360.html'))
    + prodPage('jagoaxis', 'jagoaxis-icon.svg', 'JAGOAxis', axisIntro, [['P&L, budget against actuals and forecast', 'P&L, orçado contra realizado e forecast', 'P&L, presupuesto contra real y proyecciones'], ['Revenue, cost and cash flow analysis', 'Análise de receitas, custos e fluxo de caixa', 'Análisis de ingresos, costes y flujo de caja'], ['One overview for the results meeting', 'Uma visão geral para a reunião de resultados', 'Una visión general para la reunión de resultados']], `<figure>${axisArt()}${el('figcaption', sampleNote, 'class="cap"')}</figure>`, 'live', more(seeAxis, 'jagoaxis.html'))
    + prodPage('curumim', 'curumim-icon.png', 'Curumim', P.curumim, [['Monthly plan compared with what happened', 'Plano do mês comparado com o que aconteceu', 'Plan del mes comparado con lo que pasó'], ['Bank statements read with AI', 'Leitura de extratos com IA', 'Lectura de extractos con IA'], ['Reports that explain where the money went', 'Relatórios que explicam para onde foi o dinheiro', 'Informes que explican a dónde fue el dinero']], `<div class="trio two-up"><div class="ph full">${shot('curumim-app-shot.jpg', A.curumim)}</div><div class="ph full">${shot('curumim-kids-app-shot.jpg', A.kids)}</div></div>`, 'live', `<div class="kid"><b>Curumim Kids</b>${el('p', kids)}</div>${popup('curumim')}`)
    + prodPage('beeaware', 'beeaware-symbol.svg', 'BeeAware', P.beeaware, [['Anonymous reports', 'Registros anônimos', 'Avisos anónimos'], ['Incidents on a live map', 'Incidentes num mapa ao vivo', 'Incidentes en un mapa en vivo']], `<div class="trio one-up"><div class="ph full">${shot('beeaware-app-shot.jpg', A.bee)}</div></div>`, 'live', popup('beeaware'))
    + prodPage('globiloo', 'globiloo-icon.png', 'Globiloo', P.globiloo, [['London, Paris, Rio and New York', 'Londres, Paris, Rio e Nova York', 'Londres, París, Río y Nueva York'], ['A sticker album of discoveries', 'Um álbum de figurinhas das descobertas', 'Un álbum de cromos de los descubrimientos'], ['The app collects no personal data', 'O app não coleta dados pessoais', 'La app no recopila datos personales']], globilooArt(), 'childPsychology', '') + cta(),
};

pages['industries.html'] = { active: 'industries',
  meta: [['Industries — JAGO Labs', 'Setores — JAGO Labs', 'Sectores — JAGO Labs'], ['Tailored software for operations, healthcare, finance, community safety, fitness, education, faith organisations and field work.', 'Software sob medida para operações, saúde, finanças, segurança comunitária, fitness, educação, igrejas e trabalho de campo.', 'Software a medida para operaciones, salud, finanzas, seguridad comunitaria, fitness, educación, iglesias y trabajo de campo.']],
  body: () => head(['Different industries. Real challenges. Tailored solutions.', 'Setores diferentes. Desafios reais. Soluções sob medida.', 'Sectores diferentes. Desafíos reales. Soluciones a medida.'], ['We build for the way each sector already works, and say clearly what is our own product and what is a client project.', 'Construímos para o jeito como cada setor já trabalha, e dizemos com clareza o que é produto próprio e o que é projeto de cliente.', 'Construimos para la forma en que cada sector ya trabaja, y decimos con claridad qué es producto propio y qué es proyecto de cliente.'])
    + `
    <section class="alt inds"><div class="w">${INDUSTRIES.map((x) => `<article id="${x.id}"${x.wide ? ' class="wide"' : ''}><div>${el('h2', x.name)}${el('p', x.lead)}</div>${facts(x)}<figure>${indImg(x)}</figure></article>`).join('\n      ')}
      ${el('p', ['Client screens use demonstration data. Names are not shown.', 'As telas de clientes usam dados de demonstração. Os nomes não são mostrados.', 'Las pantallas de clientes usan datos de demostración. No se muestran los nombres.'], 'class="cap"')}</div></section>
    <section><div class="w split"><div>${el('h2', ['Your sector is not here?', 'O seu setor não está aqui?', '¿Tu sector no está aquí?'])}${el('p', ['Bespoke work starts with a conversation about how your operation runs today.', 'O trabalho sob medida começa com uma conversa sobre como a sua operação funciona hoje.', 'El trabajo a medida empieza con una conversación sobre cómo funciona hoy tu operación.'], 'class="lead"')}</div><div>${talk(['Describe your challenge', 'Conte o seu desafio', 'Cuéntanos tu desafío'], 'bespoke', 'btn p')}</div></div></section>${cta()}`,
};

pages['client-portal.html'] = { active: 'portal',
  meta: [['Client Portal — JAGO Labs', 'Portal do Cliente — JAGO Labs', 'Portal del Cliente — JAGO Labs'], ['A single entry point for client platforms, in planning at JAGO Labs.', 'Uma entrada única para as plataformas dos clientes, em planejamento na JAGO Labs.', 'Un único punto de entrada a las plataformas de clientes, en planificación en JAGO Labs.']],
  body: () => head(['Your solutions. One place.', 'As suas soluções. Um só lugar.', 'Tus soluciones. Un solo lugar.'], ['The Client Portal is being planned and is not open yet. When it opens, this page will be the way in.', 'O Portal do Cliente está sendo planejado e ainda não está aberto. Quando abrir, esta página será a entrada.', 'El Portal del Cliente se está planificando y aún no está abierto. Cuando abra, esta página será la entrada.'], '', tag('planning'))
    + `
    <section class="alt por"><div class="w"><div>${el('h2', ['What it will do', 'O que ele vai fazer', 'Qué hará'])}${list([['One sign-in for the platforms your organisation uses', 'Um só acesso às plataformas que a sua organização usa', 'Un solo acceso a las plataformas que usa tu organización'], ['Your own people, roles and permissions', 'Suas próprias pessoas, perfis e permissões', 'Tus propias personas, roles y permisos'], ['Only the platforms and modules your organisation has, such as JAGO360 or JAGOAxis', 'Só as plataformas e os módulos que a sua organização tem, como JAGO360 ou JAGOAxis', 'Solo las plataformas y los módulos que tiene tu organización, como JAGO360 o JAGOAxis'], ['Data kept separate from other clients', 'Dados separados dos outros clientes', 'Datos separados de otros clientes'], ['Dashboards, documents and support together', 'Painéis, documentos e suporte juntos', 'Paneles, documentos y soporte juntos']], 'skills one')}</div>${planPortal()}</div></section>
    <section><div class="w split"><div>${el('h2', ['Already a client?', 'Já é cliente?', '¿Ya eres cliente?'])}${el('p', ['Nothing changes for now. Keep using your current access link, and write to us if you need help or access for someone new.', 'Nada muda por enquanto. Continue usando o seu link de acesso atual e escreva se precisar de ajuda ou de acesso para alguém novo.', 'Nada cambia por ahora. Sigue usando tu enlace de acceso actual y escríbenos si necesitas ayuda o acceso para alguien nuevo.'], 'class="lead"')}</div><div>${talk(['Ask about access', 'Falar sobre acesso', 'Consultar sobre el acceso'], 'portal', 'btn p')}</div></div></section>${cta()}`,
};

/* ---------- Pages kept from the previous site ---------- */
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('i18n.js', 'utf8').split('const SUPPORTED_LANGS')[0] + ';globalThis.T=translations', ctx);
const legacy = (name) => fs.readFileSync(`tools/legacy/${name}.html`, 'utf8').replace(/(data-i18n="([^"]+)"[^>]*>)([^<]*)(<\/)/g, (m, a, k, _b, z) => {
  if (ctx.T.en[k] === undefined) throw new Error('Missing key ' + k);
  return a + ctx.T.en[k] + z;
});
const old = (name, prefix, active) => ({ active, prefix, legacy: true, meta: LANGS.map((l) => [ctx.T[l][prefix + 'meta.title'], ctx.T[l][prefix + 'meta.description']]), body: () => legacy(name) + cta() });
pages['about.html'] = old('about', 'about.', 'about');
pages['impact.html'] = old('impact', 'impact.', 'impact');
pages['whats-next.html'] = old('whats-next', 'roadmap.', 'next');
pages['globiloo/index.html'] = old('globiloo', 'globiloo.', '');

/* ---------- Layout ---------- */
const layout = (file, p) => {
  const path = file.replace(/index\.html$/, ''), url = `${SITE}/${path}`, up = file.includes('/') ? '../' : '';
  let prefix = p.prefix, title, desc;
  if (p.legacy) [title, desc] = p.meta[0];
  else {
    prefix = file.replace(/\.html$/, '') + '.'; [title, desc] = p.meta.map((m) => m[0]);
    LANGS.forEach((l, i) => { dict[l][prefix + 'meta.title'] = p.meta[0][i]; dict[l][prefix + 'meta.description'] = p.meta[1][i]; });
  }
  title = esc(title); desc = esc(desc);
  const link = ([k, href]) => `<a href="${href}"${p.active === k ? ' aria-current="page"' : ''} data-i18n="${key(N[k])}">${N[k][0]}</a>`;
  const ld = file === 'index.html' ? `\n  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'JAGO Labs', url: SITE + '/', logo: SITE + '/assets/jago-logo.png', slogan: 'Build what helps.', email: EMAIL, description: desc, contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: EMAIL, availableLanguage: ['en', 'pt', 'es'] } })}</script>` : '';
  const html = `<!doctype html>
<!-- Generated by tools/build.mjs. Edit the sources in tools/, not this file. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#050814">
  <meta name="description" content="${desc}">
  <title>${title}</title>
  <link rel="canonical" href="${url}">
${LANGS.map((l) => `  <link rel="alternate" hreflang="${l}" href="${url}?lang=${l}">`).join('\n')}
  <link rel="alternate" hreflang="x-default" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="JAGO Labs">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:image" content="${SITE}/assets/${p.og || 'jago-og-image.jpg'}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${desc}">
  <meta name="twitter:image" content="${SITE}/assets/${p.og || 'jago-og-image.jpg'}">
  <link rel="icon" type="image/png" href="@assets/favicon.png">
  <link rel="apple-touch-icon" href="@assets/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700${p.font || ''}&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="@styles.css">${ld}
</head>
<body data-meta-prefix="${prefix}">
  ${el('a', ['Skip to content', 'Ir para o conteúdo', 'Ir al contenido'], 'class="skip-link" href="#main"')}
  ${wave}
  <header class="site-header" id="top"><div class="w bar">
    <a class="brand" href="@index.html" ${label(['JAGO Labs home', 'Início, JAGO Labs', 'Inicio, JAGO Labs'])}><img src="@assets/jago-logo_white.png" width="148" height="47" alt="JAGO Labs"></a>
    <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav" ${label(['Menu', 'Menu', 'Menú'])}><span></span><span></span></button>
    <nav class="nav" id="nav" ${label(['Main', 'Principal', 'Principal'])}>
      ${NAV.map(link).join('\n      ')}
      <div class="lang-switch" role="group" ${label(['Language', 'Idioma', 'Idioma'])}>${[['en', 'English'], ['pt', 'Português'], ['es', 'Español']].map(([l, n]) => `<button type="button" class="lang-option" data-lang="${l}" lang="${l}" aria-label="${n}">${l.toUpperCase()}</button>`).join('')}</div>
      <a class="btn" href="client-portal.html"${p.active === 'portal' ? ' aria-current="page"' : ''} data-i18n="${key(N.portal)}">Client Portal</a>
      <a class="btn p" href="mailto:${EMAIL}" data-open-contact data-topic="other" data-i18n="${key(N.contact)}">Contact</a>
    </nav>
  </div></header>

  <main id="main"${p.legacy ? ' class="legacy"' : p.cls ? ` class="${p.cls}"` : ''}>${p.body().trimEnd()}
  </main>

  <footer class="site-footer"><div class="w">
    <img src="@assets/jago-logo_white.png" width="130" height="41" alt="JAGO Labs" loading="lazy">
    <nav ${label(['Footer', 'Rodapé', 'Pie de página'])}>${[...NAV, ['next', 'whats-next.html'], ['portal', 'client-portal.html']].map(link).join('')}<a href="mailto:${EMAIL}">${EMAIL}</a></nav>
    <p>© <span id="year">2026</span> JAGO Labs. ${el('span', ['All rights reserved.', 'Todos os direitos reservados.', 'Todos los derechos reservados.'])}</p>
  </div></footer>

  <dialog class="modal" id="contactModal" aria-labelledby="contactModalTitle">
    ${el('h2', ["Let's talk", 'Vamos conversar', 'Hablemos'], 'id="contactModalTitle"')}
    ${el('p', ["Tell us a bit about you and what you have in mind. We'll get back to you.", 'Conte um pouco sobre você e o que tem em mente. Responderemos em breve.', 'Cuéntanos un poco sobre ti y lo que tienes en mente. Te responderemos pronto.'])}
    <form id="contactForm">
      ${el('label', ['What is it about?', 'Qual é o assunto?', '¿De qué se trata?'], 'for="contactTopic"')}
      <select id="contactTopic" name="topic">${Object.entries(TOPICS).map(([k, t]) => el('option', t, `value="${k}"`)).join('')}</select>
      ${el('label', ['Name', 'Nome', 'Nombre'], 'for="contactName"')}
      <input type="text" id="contactName" name="name" autocomplete="name" maxlength="120" required>
      ${el('label', ['Email or phone', 'E-mail ou telefone', 'Correo o teléfono'], 'for="contactContact"')}
      <input type="text" id="contactContact" name="contact" autocomplete="email" maxlength="160" required>
      ${el('label', ['Message', 'Mensagem', 'Mensaje'], 'for="contactMessage"')}
      <textarea id="contactMessage" name="message" rows="4" maxlength="1500" required></textarea>
      <div class="acts">${el('button', ['Write the email', 'Escrever o e-mail', 'Escribir el correo'], 'type="submit" class="btn p"')}${el('button', ['Close', 'Fechar', 'Cerrar'], 'type="button" class="btn" id="contactModalClose"')}</div>
    </form>
    <p class="modal-alt" id="contactSent" role="status">${el('span', ['The message opens in your email app. If it doesn\'t, write to', 'A mensagem abre no seu aplicativo de e-mail. Se não abrir, escreva para', 'El mensaje se abre en tu aplicación de correo. Si no se abre, escribe a'])} <a href="mailto:${EMAIL}">${EMAIL}</a></p>
  </dialog>

  <script src="@i18n.js"></script>
  <script src="@i18n-site.js"></script>
  <script src="@script.js"></script>
</body>
</html>
`;
  // Pages in a subfolder reach the root with ../
  let out = html.replaceAll('"@', '"' + up);
  if (up) out = out.replace(/(href|src)="((?!\.\.\/|https?:|mailto:|#)[^"]+)"/g, `$1="${up}$2"`);
  return out;
};

for (const [file, p] of Object.entries(pages)) fs.writeFileSync(file, layout(file, p));
fs.writeFileSync('i18n-site.js', '// Generated by tools/build.mjs. Edit tools/content.mjs or tools/build.mjs instead.\n' + LANGS.map((l) => `Object.assign(translations.${l}, ${JSON.stringify(dict[l], null, 1)});`).join('\n') + '\n');
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.keys(pages).map((f) => { const u = `${SITE}/${f.replace(/index\.html$/, '')}`; return `  <url>\n    <loc>${u}</loc>\n${[...LANGS.map((l) => [l, u + '?lang=' + l]), ['x-default', u]].map(([l, h]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${h}" />`).join('\n')}\n  </url>`; }).join('\n')}
</urlset>
`);
console.log(Object.keys(pages).length + ' pages, ' + Object.keys(dict.en).length + ' texts in each language');
