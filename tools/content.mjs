// Single source for shared texts. Every text is [English, Portuguese, Spanish].
export const EMAIL = 'info@jagolabs.tech';

// Portfolio record. stage: a key of STAGES. Only what is not built yet stays planned.
export const STAGES = {
  live: { cls: 'live', t: ['Available', 'Disponível', 'Disponible'] },
  childPsychology: { cls: 'dev', t: ['Client project, child psychology', 'Projeto de cliente, psicologia infantil', 'Proyecto de cliente, psicología infantil'] },
  planning: { cls: '', t: ['In planning', 'Em planejamento', 'En planificación'] },
};

export const PORTFOLIO = {
  jago360: { name: 'JAGO360', type: 'Enterprise Platform', pillar: 'enterprise', industry: 'operations', stage: 'live', page: 'jago360.html' },
  jagoaxis: { name: 'JAGOAxis', type: 'Enterprise Platform', pillar: 'finance', industry: 'finance', stage: 'live', page: 'jagoaxis.html' },
  curumim: { name: 'Curumim', type: 'Proprietary Product', pillar: 'engineering', industry: 'finance', stage: 'live', page: 'products.html#curumim', url: 'https://curumim.io' },
  beeaware: { name: 'BeeAware', type: 'Proprietary Product', pillar: 'engineering', industry: 'safety', stage: 'live', page: 'products.html#beeaware', url: 'https://beeaware.io' },
  globiloo: { name: 'Globiloo', type: 'Bespoke Client Solution', pillar: 'interactive', industry: 'education', stage: 'childPsychology', page: 'products.html#globiloo' },
};

export const TOPICS = {
  jago360: ['JAGO360 for my company', 'JAGO360 para a minha empresa', 'JAGO360 para mi empresa'],
  jagoaxis: ['JAGOAxis for my company', 'JAGOAxis para a minha empresa', 'JAGOAxis para mi empresa'],
  bespoke: ['Custom solution', 'Solução sob medida', 'Solución a medida'],
  product: ['One of your products', 'Um dos produtos', 'Uno de los productos'],
  ai: ['Artificial intelligence project', 'Projeto de inteligência artificial', 'Proyecto de inteligencia artificial'],
  finance: ['Financial transformation', 'Transformação financeira', 'Transformación financiera'],
  partner: ['Partnership', 'Parceria', 'Alianza'],
  portal: ['Client Portal', 'Portal do Cliente', 'Portal del Cliente'],
  other: ['Something else', 'Outro assunto', 'Otro tema'],
};

export const PILLARS = [
  { id: 'enterprise', color: '#FF9A2E', icon: '<path d="M3 21V9l6-4v5l6-4v5l6-3v13zM8 21v-5M13 21v-5M18 21v-5"/>',
    name: ['Enterprise Technology & Business Solutions', 'Tecnologia Empresarial e Soluções de Negócio', 'Tecnología Empresarial y Soluciones de Negocio'],
    short: ['Platforms that connect assets, contracts, maintenance and daily operations.', 'Plataformas que ligam ativos, contratos, manutenção e a operação do dia a dia.', 'Plataformas que conectan activos, contratos, mantenimiento y la operación diaria.'],
    skills: ['ERP, asset lifecycle, inventory, rental and contract management, process automation', 'ERP, ciclo de vida de ativos, estoque, locação e contratos, automação de processos', 'ERP, ciclo de vida de activos, inventario, alquiler y contratos, automatización de procesos'],
    body: ['When stock lives in one spreadsheet, contracts in another and maintenance in someone\'s memory, nobody sees the whole operation. We build platforms where each team works on the same record.', 'Quando o estoque está numa planilha, os contratos em outra e a manutenção na memória de alguém, ninguém vê a operação inteira. Construímos plataformas em que todas as equipes trabalham sobre o mesmo registro.', 'Cuando el inventario está en una hoja de cálculo, los contratos en otra y el mantenimiento en la memoria de alguien, nadie ve la operación completa. Construimos plataformas donde todos los equipos trabajan sobre el mismo registro.'],
    list: [
      ['Business management systems and ERP', 'Sistemas de gestão e ERP', 'Sistemas de gestión y ERP'],
      ['Enterprise asset management and asset lifecycle', 'Gestão de ativos empresariais e ciclo de vida', 'Gestión de activos empresariales y ciclo de vida'],
      ['Inventory and stock control', 'Inventário e controle de estoque', 'Inventario y control de existencias'],
      ['Rental and contract management', 'Gestão de locações e contratos', 'Gestión de alquileres y contratos'],
      ['Maintenance management', 'Gestão da manutenção', 'Gestión del mantenimiento'],
      ['Operational intelligence', 'Inteligência operacional', 'Inteligencia operativa'],
      ['Process automation', 'Automação de processos', 'Automatización de procesos'],
      ['Integration with existing systems', 'Integração com sistemas existentes', 'Integración con sistemas existentes'],
    ] },
  { id: 'engineering', color: '#FF7A4D', icon: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14"/>',
    name: ['Digital Product Engineering', 'Engenharia de Produtos Digitais', 'Ingeniería de Productos Digitales'],
    short: ['Our own products and custom applications, from first idea to daily use.', 'Produtos próprios e aplicações sob medida, da primeira ideia ao uso diário.', 'Productos propios y aplicaciones a medida, de la primera idea al uso diario.'],
    skills: ['Web and mobile apps, service and patient platforms, integrations and APIs', 'Apps web e móveis, plataformas de atendimento e de pacientes, integrações e APIs', 'Apps web y móviles, plataformas de atención y de pacientes, integraciones y APIs'],
    body: ['We design and build applications people open every day: our own products and tailored solutions for clients. The same team follows the work from the first sketch to the version in use.', 'Desenhamos e construímos aplicações que as pessoas abrem todos os dias: produtos próprios e soluções sob medida para clientes. A mesma equipe acompanha o trabalho do primeiro esboço à versão em uso.', 'Diseñamos y construimos aplicaciones que las personas abren todos los días: productos propios y soluciones a medida para clientes. El mismo equipo acompaña el trabajo desde el primer boceto hasta la versión en uso.'],
    list: [
      ['Web applications and PWAs', 'Aplicações web e PWAs', 'Aplicaciones web y PWA'],
      ['Mobile applications', 'Aplicativos móveis', 'Aplicaciones móviles'],
      ['Bespoke software', 'Software sob medida', 'Software a medida'],
      ['Customer and patient platforms', 'Plataformas para clientes e pacientes', 'Plataformas para clientes y pacientes'],
      ['Digital services and workflows', 'Serviços digitais e fluxos de trabalho', 'Servicios digitales y flujos de trabajo'],
      ['Integrations and APIs', 'Integrações e APIs', 'Integraciones y APIs'],
      ['Modernisation of existing processes', 'Modernização de processos existentes', 'Modernización de procesos existentes'],
    ] },
  { id: 'finance', color: '#A296FF', icon: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    name: ['Strategic Finance & Business Intelligence', 'Finanças Estratégicas e Inteligência de Negócios', 'Finanzas Estratégicas e Inteligencia de Negocios'],
    short: ['Financial strategy and the tools to run it, built by people who know both.', 'Estratégia financeira e as ferramentas para executá-la, feitas por quem conhece as duas.', 'Estrategia financiera y las herramientas para ejecutarla, hechas por quienes conocen ambas.'],
    skills: ['FP&A, forecasting, scenario planning, profitability, cloud and AI FinOps, executive dashboards', 'FP&A, projeções, cenários, rentabilidade, FinOps de nuvem e IA, painéis executivos', 'FP&A, proyecciones, escenarios, rentabilidad, FinOps de nube e IA, paneles ejecutivos'],
    body: ['A budget only helps when it is compared with what really happened, and when someone can explain the difference. We bring financial planning experience together with the software that keeps it alive month after month.', 'Um orçamento só ajuda quando é comparado com o que aconteceu de verdade e alguém consegue explicar a diferença. Unimos experiência em planejamento financeiro ao software que o mantém vivo mês após mês.', 'Un presupuesto solo ayuda cuando se compara con lo que realmente ocurrió y alguien puede explicar la diferencia. Unimos experiencia en planificación financiera con el software que la mantiene viva mes tras mes.'],
    list: [
      ['Financial planning and analysis (FP&A)', 'Planejamento e análise financeira (FP&A)', 'Planificación y análisis financiero (FP&A)'],
      ['Budgeting and forecasting', 'Orçamento e projeções', 'Presupuesto y proyecciones'],
      ['Financial modelling and scenarios', 'Modelagem financeira e cenários', 'Modelado financiero y escenarios'],
      ['Profitability and cost management', 'Rentabilidade e gestão de custos', 'Rentabilidad y gestión de costes'],
      ['Cash flow planning', 'Planejamento do fluxo de caixa', 'Planificación del flujo de caja'],
      ['Management reporting and executive dashboards', 'Relatórios gerenciais e painéis executivos', 'Informes de gestión y paneles ejecutivos'],
      ['Technology economics, cloud and AI FinOps', 'Economia da tecnologia, FinOps de nuvem e IA', 'Economía de la tecnología, FinOps de nube e IA'],
      ['Financial transformation', 'Transformação financeira', 'Transformación financiera'],
    ] },
  { id: 'ai', color: '#6B97FF', icon: '<circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3.500 3.500M14.500 14.500L18 18"/>',
    name: ['AI, Data & Intelligent Automation', 'IA, Dados e Automação Inteligente', 'IA, Datos y Automatización Inteligente'],
    short: ['Assistants and automation designed around each organisation.', 'Assistentes e automação desenhados para cada organização.', 'Asistentes y automatización diseñados para cada organización.'],
    skills: ['Private AI, custom assistants, knowledge retrieval, document intelligence, AI governance', 'IA privada, assistentes sob medida, busca em conhecimento, leitura de documentos, governança de IA', 'IA privada, asistentes a medida, búsqueda en el conocimiento, lectura de documentos, gobernanza de IA'],
    body: ['We put AI to work on specific tasks: answering from your own documents, reading files, moving a request to the right person. We start from the task and choose the model afterwards.', 'Colocamos a IA para trabalhar em tarefas concretas: responder a partir dos seus documentos, ler arquivos, levar um pedido à pessoa certa. Começamos pela tarefa e só depois escolhemos o modelo.', 'Ponemos la IA a trabajar en tareas concretas: responder a partir de tus documentos, leer archivos, llevar una solicitud a la persona correcta. Empezamos por la tarea y después elegimos el modelo.'],
    list: [
      ['AI-powered business applications', 'Aplicações de negócio com IA', 'Aplicaciones de negocio con IA'],
      ['Custom assistants and chatbots', 'Assistentes e chatbots sob medida', 'Asistentes y chatbots a medida'],
      ['AI agents and workflow automation', 'Agentes de IA e automação de fluxos', 'Agentes de IA y automatización de flujos'],
      ['Private AI and open-weight models such as Llama', 'IA privada e modelos de pesos abertos, como o Llama', 'IA privada y modelos de pesos abiertos, como Llama'],
      ['Retrieval over your own knowledge (RAG)', 'Busca no seu próprio conhecimento (RAG)', 'Búsqueda en tu propio conocimiento (RAG)'],
      ['Document intelligence', 'Leitura inteligente de documentos', 'Lectura inteligente de documentos'],
      ['Data analytics', 'Análise de dados', 'Análisis de datos'],
      ['AI governance', 'Governança de IA', 'Gobernanza de IA'],
    ] },
  { id: 'interactive', color: '#2FD0FF', icon: '<path d="M7 8h10a5 5 0 0 1 4 8l-1 1c-2 1-3-3-5-3H9c-2 0-3 4-5 3l-1-1a5 5 0 0 1 4-8zM8 10v3M6.500 11.500h3M16 11.500h.01"/>',
    name: ['Creative Technology & Interactive Experiences', 'Tecnologia Criativa e Experiências Interativas', 'Tecnología Creativa y Experiencias Interactivas'],
    short: ['Games and interactive learning that make people curious.', 'Jogos e aprendizagem interativa que despertam a curiosidade.', 'Juegos y aprendizaje interactivo que despiertan la curiosidad.'],
    skills: ['Educational games, gamification, 3D environments, interactive storytelling', 'Jogos educativos, gamificação, ambientes 3D, narrativas interativas', 'Juegos educativos, gamificación, entornos 3D, narrativas interactivas'],
    body: ['Some ideas are better explored than explained. We create games and interactive experiences where learning is the reason to keep playing.', 'Algumas ideias se entendem melhor explorando do que ouvindo. Criamos jogos e experiências interativas em que aprender é o motivo para continuar jogando.', 'Algunas ideas se entienden mejor explorando que escuchando. Creamos juegos y experiencias interactivas donde aprender es la razón para seguir jugando.'],
    list: [
      ['Educational games', 'Jogos educativos', 'Juegos educativos'],
      ['Gamification', 'Gamificação', 'Gamificación'],
      ['Interactive learning', 'Aprendizagem interativa', 'Aprendizaje interactivo'],
      ['Immersive and 3D environments', 'Ambientes imersivos e 3D', 'Entornos inmersivos y 3D'],
      ['Digital storytelling', 'Narrativas digitais', 'Narrativas digitales'],
    ] },
];

const own = (n) => [n + ', our own product', n + ', produto próprio', n + ', producto propio'];
const client = ['Client project', 'Projeto de cliente', 'Proyecto de cliente'];
export const INDUSTRIES = [
  { id: 'operations', img: 'client-assets.jpg', name: ['Enterprise & Operations', 'Empresas e Operações', 'Empresas y Operaciones'],
    lead: ['Know where every asset is, who has it and what condition it is in.', 'Saber onde está cada ativo, com quem e em que condição.', 'Saber dónde está cada activo, quién lo tiene y en qué estado.'],
    build: ['Asset, rental, maintenance and contract management', 'Gestão de ativos, locações, manutenção e contratos', 'Gestión de activos, alquileres, mantenimiento y contratos'],
    seen: ['JAGO360, our own platform', 'JAGO360, plataforma própria', 'JAGO360, plataforma propia'], link: 'jago360.html' },
  { id: 'health', img: 'client-health.jpg', name: ['Healthcare', 'Saúde', 'Salud'],
    lead: ['Keep care teams, patients and families connected between appointments.', 'Manter equipe, pacientes e famílias em contato entre as consultas.', 'Mantener al equipo, los pacientes y las familias en contacto entre consultas.'],
    build: ['Follow-up protocols, medication reminders, exams and care dashboards', 'Protocolos de acompanhamento, lembretes de medicação, exames e painéis de cuidado', 'Protocolos de seguimiento, recordatorios de medicación, exámenes y paneles de cuidado'],
    seen: client },
  { id: 'finance', wide: 'fin', name: ['Financial Services & Personal Finance', 'Serviços Financeiros e Finanças Pessoais', 'Servicios Financieros y Finanzas Personales'],
    lead: ['Turn numbers into decisions, for a household or for a board.', 'Transformar números em decisões, numa família ou numa diretoria.', 'Convertir números en decisiones, en una familia o en una dirección.'],
    build: ['Executive dashboards, planning tools and personal finance', 'Painéis executivos, ferramentas de planejamento e finanças pessoais', 'Paneles ejecutivos, herramientas de planificación y finanzas personales'],
    seen: ['JAGOAxis and Curumim', 'JAGOAxis e Curumim', 'JAGOAxis y Curumim'], link: 'jagoaxis.html' },
  { id: 'safety', img: 'beeaware-app-shot.jpg', name: ['Community & Public Safety', 'Comunidade e Segurança Pública', 'Comunidad y Seguridad Pública'],
    lead: ['Help neighbours share what is happening, quickly and anonymously.', 'Ajudar vizinhos a avisar o que está acontecendo, rápido e de forma anônima.', 'Ayudar a los vecinos a avisar de lo que ocurre, rápido y de forma anónima.'],
    build: ['Incident reporting, live maps and prevention', 'Registro de incidentes, mapas ao vivo e prevenção', 'Registro de incidentes, mapas en vivo y prevención'],
    seen: own('BeeAware'), link: 'products.html#beeaware' },
  { id: 'fitness', img: 'client-gym.jpg', name: ['Fitness & Wellness', 'Fitness e Bem-estar', 'Fitness y Bienestar'],
    lead: ['Give members a simple way to book and coaches a clear week.', 'Dar aos alunos um jeito simples de reservar e aos professores uma semana clara.', 'Dar a los alumnos una forma simple de reservar y a los entrenadores una semana clara.'],
    build: ['Class booking, members and communication', 'Reserva de aulas, alunos e comunicação', 'Reserva de clases, alumnos y comunicación'], seen: client },
  { id: 'education', img: 'curumim-kids-app-shot.jpg', name: ['Education & Entertainment', 'Educação e Entretenimento', 'Educación y Entretenimiento'],
    lead: ['Make learning something children ask to do again.', 'Fazer da aprendizagem algo que as crianças pedem para repetir.', 'Hacer del aprendizaje algo que los niños piden repetir.'],
    build: ['Educational games and gamified learning', 'Jogos educativos e aprendizagem gamificada', 'Juegos educativos y aprendizaje gamificado'],
    seen: ['Globiloo, a child psychology client project, and Curumim Kids', 'Globiloo, projeto de cliente de psicologia infantil, e Curumim Kids', 'Globiloo, proyecto de cliente de psicología infantil, y Curumim Kids'], link: 'products.html#globiloo' },
  { id: 'faith', img: 'client-community.jpg', name: ['Faith & Community Organisations', 'Igrejas e Organizações Comunitárias', 'Iglesias y Organizaciones Comunitarias'],
    lead: ['Bring members, events and requests into one place.', 'Reunir membros, eventos e pedidos num só lugar.', 'Reunir miembros, eventos y solicitudes en un solo lugar.'],
    build: ['Member areas, groups, events and administration', 'Área de membros, grupos, eventos e administração', 'Área de miembros, grupos, eventos y administración'],
    seen: client },
  { id: 'field', img: 'client-field.jpg', name: ['Agriculture & Field Work', 'Agricultura e Trabalho de Campo', 'Agricultura y Trabajo de Campo'],
    lead: ['Record what happens in the field, even without a signal.', 'Registrar o que acontece no campo, mesmo sem sinal.', 'Registrar lo que ocurre en el campo, incluso sin señal.'],
    build: ['Offline records, plant tracking and activity history', 'Registros offline, acompanhamento de plantas e histórico de atividades', 'Registros sin conexión, seguimiento de plantas e historial de actividades'], seen: client },
];

export const MODULES = [
  [['Asset register and QR labels', 'Cadastro de ativos e etiquetas QR', 'Registro de activos y etiquetas QR'], ['Every item has its own record, photo and label, and can be imported from a spreadsheet.', 'Cada item tem registro, foto e etiqueta próprios, e pode ser importado de uma planilha.', 'Cada elemento tiene su registro, foto y etiqueta, y puede importarse desde una hoja de cálculo.']],
  [['Movements and location', 'Movimentações e localização', 'Movimientos y ubicación'], ['Who took it, when it left and when it is due back.', 'Quem levou, quando saiu e quando deve voltar.', 'Quién se lo llevó, cuándo salió y cuándo debe volver.']],
  [['Availability and status', 'Disponibilidade e situação', 'Disponibilidad y estado'], ['See what is free, on rental or in maintenance.', 'Ver o que está livre, locado ou em manutenção.', 'Ver qué está libre, alquilado o en mantenimiento.']],
  [['Kits and accessories', 'Kits e acessórios', 'Kits y accesorios'], ['Keep equipment and its parts together, out and back.', 'Manter o equipamento e suas partes juntos, na saída e na volta.', 'Mantener el equipo y sus partes juntos, a la salida y a la vuelta.']],
  [['Maintenance and service orders', 'Manutenção e ordens de serviço', 'Mantenimiento y órdenes de servicio'], ['From the reported fault to the return to stock.', 'Do defeito informado ao retorno para o estoque.', 'Del fallo informado al regreso al inventario.']],
  [['Physical stock counts', 'Inventário físico', 'Recuento físico'], ['Scan what is on the shelf and resolve the differences.', 'Ler o que está na prateleira e resolver as diferenças.', 'Escanear lo que hay en el estante y resolver las diferencias.']],
  [['Customers and rental contracts', 'Clientes e contratos de locação', 'Clientes y contratos de alquiler'], ['Contracts generated as PDF from the rental record.', 'Contratos gerados em PDF a partir da locação.', 'Contratos generados en PDF a partir del alquiler.']],
  [['Reports, permissions and audit trail', 'Relatórios, permissões e auditoria', 'Informes, permisos y auditoría'], ['Each person sees what their role allows, and every change is recorded.', 'Cada pessoa vê o que seu perfil permite, e cada mudança fica registrada.', 'Cada persona ve lo que su rol permite, y cada cambio queda registrado.']],
];
export const ROADMAP = [
  [['Proposals and logistics', 'Propostas e logística', 'Propuestas y logística'], ['From quote to delivery in the same flow.', 'Do orçamento à entrega no mesmo fluxo.', 'Del presupuesto a la entrega en el mismo flujo.']],
  [['Revenue by contract', 'Receita por contrato', 'Ingresos por contrato'], ['What each rental brings in.', 'Quanto cada locação gera.', 'Cuánto genera cada alquiler.']],
  [['Profitability by asset', 'Rentabilidade por ativo', 'Rentabilidad por activo'], ['Revenue, cost and depreciation side by side.', 'Receita, custo e depreciação lado a lado.', 'Ingresos, coste y depreciación lado a lado.']],
  [['Integration with JAGOAxis', 'Integração com o JAGOAxis', 'Integración con JAGOAxis'], ['Operational data feeding budgets and forecasts.', 'Dados da operação alimentando orçamento e projeções.', 'Datos de la operación alimentando presupuestos y proyecciones.']],
];

// JAGOAxis: move an item from AXIS_PLANNED to AXIS_BUILT only when it is built.
export const AXIS_BUILT = [
  [['P&L analysis', 'Análise de P&L (DRE)', 'Análisis de P&L'], ['Revenue, costs, EBITDA and net result, month by month.', 'Receita, custos, EBITDA e resultado líquido, mês a mês.', 'Ingresos, costes, EBITDA y resultado neto, mes a mes.']],
  [['Budget against actuals', 'Orçado contra realizado', 'Presupuesto contra real'], ['See the variance and what caused it, not only the total.', 'Ver a variação e a causa dela, não apenas o total.', 'Ver la desviación y su causa, no solo el total.']],
  [['Forecasting', 'Forecast', 'Proyecciones'], ['Actual months and projected months in the same view of the year.', 'Meses realizados e meses projetados na mesma visão do ano.', 'Meses reales y meses proyectados en la misma vista del año.']],
  [['Revenue and cost intelligence', 'Inteligência de receitas e custos', 'Inteligencia de ingresos y costes'], ['Break both down by category and by month.', 'Detalhar os dois por categoria e por mês.', 'Desglosar ambos por categoría y por mes.']],
  [['Cash flow', 'Fluxo de caixa', 'Flujo de caja'], ['What comes in, what goes out and what is left.', 'O que entra, o que sai e o que sobra.', 'Lo que entra, lo que sale y lo que queda.']],
  [['Executive reporting', 'Relatórios executivos', 'Informes ejecutivos'], ['One overview for the monthly results meeting.', 'Uma visão geral para a reunião mensal de resultados.', 'Una visión general para la reunión mensual de resultados.']],
];
export const AXIS_PLANNED = [
  [['Scenario modelling', 'Modelagem de cenários', 'Modelado de escenarios'], ['Compare the effect of a decision before taking it.', 'Comparar o efeito de uma decisão antes de tomá-la.', 'Comparar el efecto de una decisión antes de tomarla.']],
  [['Profitability by asset and contract', 'Rentabilidade por ativo e contrato', 'Rentabilidad por activo y contrato'], ['Margin and payback for each piece of equipment.', 'Margem e payback de cada equipamento.', 'Margen y retorno de cada equipo.']],
  [['Assets and depreciation', 'Ativos e depreciação', 'Activos y depreciación'], ['Purchase value, accumulated depreciation and net book value.', 'Valor de aquisição, depreciação acumulada e valor líquido.', 'Valor de compra, depreciación acumulada y valor neto.']],
  [['Integration with JAGO360', 'Integração com o JAGO360', 'Integración con JAGO360'], ['Operational data feeding the financial plan.', 'Dados da operação alimentando o plano financeiro.', 'Datos de la operación alimentando el plan financiero.']],
];
