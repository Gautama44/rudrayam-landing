export const solutions = [
  { slug: 'company-office', title: 'Company Office', shortTitle: 'Company Office', summary: 'Coordinate departments, people, workflows, reports and knowledge from one governed operating model.', capabilities: ['Company and office management', 'Departments and employee access', 'Roles and capabilities', 'Notifications and workflows', 'Reports, audit and SOP knowledge'] },
  { slug: 'packaging-mes', title: 'Packaging Manufacturing MES', shortTitle: 'Packaging MES', summary: 'Connect planning, production, quality, inventory, warehouse and dispatch traceability for packaging operations.', capabilities: ['Planning and scheduling', 'Products, materials and specifications', 'Lines, machines and shifts', 'Production execution and quality', 'Inventory, warehouse and dispatch traceability'] },
  { slug: 'industrial-intelligence', title: 'Industrial Intelligence', shortTitle: 'Industrial Intelligence', summary: 'Turn approved evidence into governed research, opportunity signals and human-reviewed advisory workflows.', capabilities: ['Approved-source governance', 'Company research profiles', 'Opportunity and fit signals', 'Evidence lineage and citations', 'Human review before lead creation'] },
  { slug: 'implementation-support', title: 'Implementation and Managed Support', shortTitle: 'Implementation & Support', summary: 'Move from plant assessment to bounded pilot, go-live, hypercare and ongoing support.', capabilities: ['Plant and process assessment', 'Solution and master-data design', 'User training and UAT', 'Bounded production pilot', 'Go-live, hypercare and support'] },
  { slug: 'qr-traceability', title: 'QR Production and Traceability', shortTitle: 'QR Traceability', summary: 'Preserve the local QR differentiator with production identity, batch visibility and traceability workflows.', capabilities: ['QR-based production identity', 'Batch and roll traceability', 'Scan-ready operational events', 'Quality and dispatch evidence'] },
  { slug: 'mobile-operations', title: 'Mobile Operations', shortTitle: 'Mobile Operations', summary: 'Extend plant and warehouse workflows to the people and devices closest to the work.', capabilities: ['Mobile production updates', 'Warehouse and inventory actions', 'Field-ready task flows', 'Role-based mobile access'] },
  { slug: 'erp-integration', title: 'ERP and Cloud Integration', shortTitle: 'ERP Integration', summary: 'Connect enterprise systems with secure cloud infrastructure, analytics and controlled integration discovery.', capabilities: ['ERP integration discovery', 'Cloud infrastructure', 'Real-time analytics', 'Role-based access and security'] },
]

const solutionCapability = (title, summary) => ({ title, summary })

export const solutionProfiles = {
  'company-office': {
    connects: ['Departments and people', 'Roles, access and workflows', 'Reports, audit and SOP knowledge'],
    context: 'Company Office connects the people, departments, approvals and knowledge that help an operating team make decisions around manufacturing work.',
    capabilities: [solutionCapability('Company and office management', 'Bring departments, people and operating responsibilities into one governed context.'), solutionCapability('Roles and capabilities', 'Define access and responsibilities around the workflows that matter to each team.'), solutionCapability('Reports and knowledge', 'Keep reports, audit evidence and SOP knowledge useful to the people responsible for the operation.')],
  },
  'packaging-mes': {
    connects: ['Planning and scheduling', 'Production, quality and materials', 'Warehouse, dispatch and traceability'],
    context: 'Packaging Manufacturing MES connects the planning and production context with quality, inventory, warehouse and dispatch workflows that need to stay visible together.',
    capabilities: [solutionCapability('Planning and scheduling', 'Align products, materials, capacity, lines and shifts before work is released.'), solutionCapability('Production execution and quality', 'Give teams a governed view from planned work through execution, review and completion.'), solutionCapability('Inventory and dispatch traceability', 'Connect material movement, warehouse actions and dispatch evidence to the operating record.')],
  },
  'industrial-intelligence': {
    connects: ['Approved sources and evidence', 'Company research profiles', 'Opportunity signals and human review'],
    context: 'Industrial Intelligence organizes approved evidence and research context so opportunity and fit signals can be reviewed by people before any next action is proposed.',
    capabilities: [solutionCapability('Approved-source governance', 'Keep research inputs bounded to approved sources and a defined review approach.'), solutionCapability('Evidence lineage and citations', 'Make the supporting evidence and citations visible when a research conclusion is reviewed.'), solutionCapability('Human-reviewed advisory workflows', 'Keep opportunity signals and lead decisions subject to human review before creation.')],
  },
  'implementation-support': {
    connects: ['Plant and process assessment', 'Solution and master-data design', 'Training, UAT, go-live and support'],
    context: 'Implementation and Managed Support connects discovery, design, validation and support so the operating scope remains clear from the first assessment through ongoing review.',
    capabilities: [solutionCapability('Plant and process assessment', 'Understand the operating context, workflows and boundaries before configuration begins.'), solutionCapability('Solution and master-data design', 'Translate the agreed scope into workflows, data and acceptance criteria.'), solutionCapability('Training, UAT and support', 'Prepare teams, document acceptance and support the transition through go-live and hypercare.')],
  },
  'qr-traceability': {
    connects: ['Production identity', 'Batch and roll context', 'Quality and dispatch evidence'],
    context: 'QR Production and Traceability connects production identity, batch visibility and scan-ready events to the quality and dispatch evidence teams need to review.',
    capabilities: [solutionCapability('QR-based production identity', 'Support a consistent identity for production records and the work associated with them.'), solutionCapability('Batch and roll traceability', 'Keep batch and roll context connected across the relevant production workflow.'), solutionCapability('Quality and dispatch evidence', 'Bring quality decisions and dispatch context into the same reviewed operating record.')],
  },
  'mobile-operations': {
    connects: ['Production updates', 'Warehouse and inventory actions', 'Role-based mobile access'],
    context: 'Mobile Operations extends relevant plant and warehouse workflows to the people and devices closest to the work, within a defined role and access model.',
    capabilities: [solutionCapability('Mobile production updates', 'Give operating teams a practical way to record relevant production activity closer to the work.'), solutionCapability('Warehouse and inventory actions', 'Support material, stock and warehouse actions through focused mobile task flows.'), solutionCapability('Role-based mobile access', 'Keep mobile visibility and actions aligned to the responsibilities defined through discovery.')],
  },
  'erp-integration': {
    connects: ['ERP integration discovery', 'Cloud infrastructure', 'Analytics and role-based access'],
    context: 'ERP and Cloud Integration connects enterprise-system discovery with cloud infrastructure, analytics and a controlled approach to roles and security.',
    capabilities: [solutionCapability('ERP integration discovery', 'Map the systems, records and boundaries that need to be understood before integration work.'), solutionCapability('Cloud infrastructure', 'Use a defined cloud context for the platform, workflows and information under review.'), solutionCapability('Analytics and role-based access', 'Make relevant operating information available through governed access and reporting.')],
  },
}

export const industries = [
  ['fmcg', 'FMCG'], ['packaging', 'Packaging'], ['automotive', 'Automotive'], ['pharma', 'Pharma'], ['medical', 'Medical'], ['food', 'Food'], ['chemical', 'Chemical'], ['steel-metal', 'Steel & Metal'], ['textile', 'Textile'], ['electronics', 'Electronics'], ['plastic', 'Plastic'], ['paper', 'Paper'], ['rubber', 'Rubber'], ['semiconductor', 'Semiconductor'], ['aerospace', 'Aerospace'],
].map(([slug, name]) => ({ slug, name, summary: `Explore governed workflows and operating context for ${name.toLowerCase()} manufacturing, subject to discovery and configuration.` }))

const capability = (title, summary) => ({ title, summary })

export const industryProfiles = {
  fmcg: {
    context: 'High-volume, fast-moving operations depend on clear planning, consistent execution, quality evidence and reliable material movement across shifts and sites.',
    capabilities: [capability('Production execution', 'Keep planned work, line activity and completion evidence visible to operating teams.'), capability('Quality and traceability', 'Connect batch identity, quality decisions and production evidence through governed workflows.'), capability('Inventory and warehouse', 'Coordinate material availability, stock movement and dispatch readiness with the wider operating context.')],
  },
  packaging: {
    context: 'Packaging operations bring together customer specifications, materials, production planning, batch identity and dispatch evidence across converting and finishing workflows.',
    capabilities: [capability('Planning and scheduling', 'Align orders, materials, capacity and shifts before work is released to the floor.'), capability('QR production identity', 'Support scan-ready identity and traceability workflows for batches, rolls and finished output.'), capability('Quality and dispatch evidence', 'Keep quality decisions, approvals and dispatch context connected to the operating record.')],
  },
  automotive: {
    context: 'Automotive manufacturing requires disciplined planning, repeatable execution, quality evidence and traceability across parts, processes, lines and shifts.',
    capabilities: [capability('Production execution', 'Give teams a controlled view from released work through completion and exception handling.'), capability('Quality and traceability', 'Link process evidence, material identity and quality decisions to the relevant operating context.'), capability('Governance and audit', 'Make access, approvals and production evidence visible for controlled review.')],
  },
  pharma: {
    context: 'Pharmaceutical operations need carefully governed workflows for planning, production, quality decisions, material identity and documented operational evidence.',
    capabilities: [capability('Controlled production workflows', 'Structure execution steps, approvals and evidence around the agreed operating scope.'), capability('Batch traceability', 'Connect batch identity, quality events and supporting records through a reviewed workflow.'), capability('Governance and audit', 'Keep roles, access, approvals and operating evidence bounded and reviewable.')],
  },
  medical: {
    context: 'Medical manufacturing combines production discipline, material and batch context, quality review and controlled evidence across the operating lifecycle.',
    capabilities: [capability('Production execution', 'Coordinate released work, task context and completion evidence for operating teams.'), capability('Quality and traceability', 'Connect product identity, quality decisions and supporting evidence without assuming certification.'), capability('Role-based access', 'Define who can view, act on and approve workflow information through discovery.')],
  },
  food: {
    context: 'Food manufacturing depends on dependable planning, material and batch context, quality workflows and clear movement from production to dispatch.',
    capabilities: [capability('Planning and scheduling', 'Bring demand, materials, capacity and shifts into a shared planning context.'), capability('Batch traceability', 'Support governed batch identity and traceability events across the production workflow.'), capability('Inventory and dispatch', 'Connect material movement, stock context and dispatch readiness to operating decisions.')],
  },
  chemical: {
    context: 'Chemical operations require controlled planning, production records, material identity, quality decisions and access to the right evidence at the right stage.',
    capabilities: [capability('Production execution', 'Structure work release, operating steps and completion evidence for the plant context.'), capability('Material and batch identity', 'Keep materials, batches and related workflow evidence connected through reviewed processes.'), capability('Governance and audit', 'Bound access, approvals and operational records according to the agreed scope.')],
  },
  'steel-metal': {
    context: 'Steel and metal operations coordinate raw materials, production sequences, quality evidence, inventory and dispatch across demanding plant workflows.',
    capabilities: [capability('Production and shift planning', 'Align planned work, capacity, lines and shifts before execution begins.'), capability('Quality and traceability', 'Connect material identity, process evidence and quality decisions across the operating record.'), capability('Inventory and warehouse', 'Make stock, movement and dispatch context available to the teams managing the flow.')],
  },
  textile: {
    context: 'Textile manufacturing connects material preparation, planning, production, quality and finished-goods movement across multiple operating stages.',
    capabilities: [capability('Planning and scheduling', 'Coordinate materials, capacity and work sequencing across the production context.'), capability('QR and batch traceability', 'Support identity and scan-ready events across rolls, batches and finished output.'), capability('Mobile operations', 'Extend relevant production and warehouse actions to the people closest to the work.')],
  },
  electronics: {
    context: 'Electronics manufacturing benefits from clear work instructions, production execution, component context, quality evidence and controlled handoffs.',
    capabilities: [capability('Production execution', 'Give teams a clear view of released work, workflow steps and completion evidence.'), capability('Quality and traceability', 'Connect component or batch context with quality decisions and supporting records.'), capability('Reports and knowledge', 'Make operating reports, instructions and reviewed knowledge useful to teams.')],
  },
  plastic: {
    context: 'Plastic manufacturing brings together material planning, production sequences, batch context, quality review and inventory movement across plant workflows.',
    capabilities: [capability('Production execution', 'Coordinate work release, operating context and completion evidence across shifts.'), capability('Batch and roll traceability', 'Keep material identity and traceability events connected to production records.'), capability('Inventory and warehouse', 'Support material, stock and dispatch decisions with a shared operating view.')],
  },
  paper: {
    context: 'Paper operations coordinate raw materials, production planning, quality decisions, roll or batch identity and movement through warehouse and dispatch.',
    capabilities: [capability('Planning and scheduling', 'Align material availability, capacity and production sequencing before release.'), capability('QR production identity', 'Support scan-ready identity across rolls, batches and finished output.'), capability('Quality and traceability', 'Connect quality decisions and production evidence to the relevant material context.')],
  },
  rubber: {
    context: 'Rubber manufacturing requires a connected view of materials, batch processing, production execution, quality evidence and inventory movement.',
    capabilities: [capability('Batch production workflows', 'Keep work release, process context and completion evidence aligned for operating teams.'), capability('Quality and traceability', 'Connect batch identity, quality decisions and supporting evidence through governed workflows.'), capability('Mobile operations', 'Bring relevant production and warehouse actions closer to the people doing the work.')],
  },
  semiconductor: {
    context: 'Semiconductor operations depend on precise workflow context, material identity, quality review, controlled access and reliable evidence across stages.',
    capabilities: [capability('Controlled execution', 'Structure workflow steps, roles and evidence around the agreed operating boundary.'), capability('Material and process traceability', 'Connect identity, process events and quality decisions for human-reviewed discovery.'), capability('Governance and audit', 'Keep access, approvals and operational records bounded and reviewable.')],
  },
  aerospace: {
    context: 'Aerospace manufacturing requires deliberate planning, controlled execution, material and part identity, quality evidence and clear approval context.',
    capabilities: [capability('Planning and scheduling', 'Bring demand, materials, capacity and work sequencing into a shared operating context.'), capability('Part and process traceability', 'Connect identity, workflow events and quality evidence without making certification claims.'), capability('Governance and audit', 'Define roles, approvals and evidence boundaries through discovery and implementation planning.')],
  },
}

export const capabilities = [
  ['Planning and Scheduling', 'Align demand, materials, capacity, lines and shifts before work starts.'],
  ['Production Execution', 'Give teams a clear operating view from planned work through completion.'],
  ['Quality and Traceability', 'Connect quality decisions, batch identity, QR events and evidence.'],
  ['Inventory and Warehouse', 'Coordinate materials, stock, warehouse movement and dispatch readiness.'],
  ['Governance and Audit', 'Keep access, approvals, operating scope and audit evidence controlled.'],
  ['Reports and Knowledge', 'Make reports, SOPs, research and operational knowledge useful to teams.'],
].map(([title, summary]) => ({ title, summary }))

export const deliverySteps = ['Discovery and Plant Assessment', 'Solution and Company Office Setup', 'Plant and Master-data Setup', 'Training, UAT and Bounded Pilot', 'Go-live, Hypercare and Support']
