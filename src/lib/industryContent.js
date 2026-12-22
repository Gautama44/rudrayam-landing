import { VERTICALS } from './marketRegistry.js'

const workflows = {
  FMCG: ['Batch execution', 'Material availability', 'Packaging and dispatch'],
  PACKAGING: ['Artwork and job review', 'Material conversion', 'Roll and batch traceability'],
  AUTOMOTIVE: ['Work-order execution', 'Component genealogy', 'Quality checkpoints'],
  PHARMA: ['Batch workflow review', 'Material genealogy', 'Quality evidence review'],
  MEDICAL: ['Device production workflows', 'Lot traceability', 'Quality documentation'],
  FOOD: ['Batch and ingredient tracking', 'Quality checks', 'Stock rotation'],
  CHEMICAL: ['Formula-controlled workflows', 'Batch tracking', 'Safety review checkpoints'],
  STEEL_METAL: ['Heat and lot tracking', 'Production routing', 'Inspection records'],
  TEXTILE: ['Production orders', 'Material lots', 'Process quality'],
  ELECTRONICS: ['Assembly workflows', 'Component traceability', 'Test evidence'],
  PLASTIC: ['Material and mould tracking', 'Production runs', 'Quality checks'],
  PAPER: ['Production runs', 'Reel traceability', 'Material balance'],
  RUBBER: ['Compound batch tracking', 'Production routing', 'Inspection workflows'],
  SEMICONDUCTOR: ['Lot and process routing', 'Equipment context', 'Quality evidence'],
  AEROSPACE: ['Work-order routing', 'Part genealogy', 'Inspection evidence'],
}
const priorityContext = {
  PACKAGING: { pain: 'Artwork changes, material conversion and quality decisions can become disconnected from the production job.', coordination: 'Connect job and artwork review with production, material consumption, inspection and dispatch handoffs.', intelligence: 'Review job progress, material yield and quality exceptions using recorded operational data.' },
  FMCG: { pain: 'Batch execution, packaging and material availability require coordination across fast-moving production plans.', coordination: 'Review batch and packaging status alongside inventory, quality checks and dispatch priorities.', intelligence: 'Use recorded batch, stock and production status to identify exceptions for human review.' },
  FOOD: { pain: 'Ingredient lots, batch records, quality checks and stock rotation need a consistent operational history.', coordination: 'Connect ingredient and batch tracking to inventory and quality review, with explicit release responsibilities.', intelligence: 'Review lot history, quality exceptions and material availability with plant and office teams.' },
  PHARMA: { pain: 'Batch execution and material genealogy need reviewable records and clear quality ownership.', coordination: 'Explore batch workflows, material genealogy and quality evidence within the agreed validation scope.', intelligence: 'Bring batch status and evidence gaps into management review. Regulatory validation remains a separate implementation requirement.' },
  AUTOMOTIVE: { pain: 'Work orders, component genealogy and quality checkpoints must remain connected across production handoffs.', coordination: 'Review work-order progress, component records and quality checkpoints with production and quality owners.', intelligence: 'Use recorded work-order and inspection evidence to review operational exceptions and priorities.' },
}
export const INDUSTRIES = VERTICALS.map(v => ({
  ...v, solution: priorityContext[v.id] || null, shortDescription: `Explore governed ${v.name.toLowerCase()} manufacturing workflows, subject to discovery and configuration.`,
  workflows: workflows[v.id], modules: ['Production', 'Traceability', 'Quality', 'Inventory', 'Maintenance', 'Operational intelligence'],
  valueThemes: ['Connected operational records', 'Evidence-led review', 'Clear workflow ownership'],
  discoveryQuestions: [`Which ${v.name.toLowerCase()} workflows should be reviewed first?`, 'How are plant, material and quality records managed today?', 'Which systems and approval boundaries must be considered?'],
  cta: 'Discuss Your Plant', seoTitle: `${v.name} Manufacturing Operations | RUDRAYAMX`,
  seoDescription: `Discuss ${v.name.toLowerCase()} production, traceability, quality and material workflows with RUDRAYAMX. Scope, validation and implementation are agreed through discovery.`,
}))
export const industryBySlug = slug => INDUSTRIES.find(i => i.slug === slug)
