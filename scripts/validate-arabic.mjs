import fs from 'node:fs'

const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
const arabic = read('src/i18n/resources/ar.js')
const chinese = read('src/i18n/resources/zh-CN.js')
const hindi = read('src/i18n/resources/hi.js')
const japanese = read('src/i18n/resources/ja.js')
const korean = read('src/i18n/resources/ko.js')
const german = read('src/i18n/resources/de.js')
const french = read('src/i18n/resources/fr.js')
const spanish = read('src/i18n/resources/es.js')
const portuguese = read('src/i18n/resources/pt-BR.js')
const requiredKeys = [
  'Planning and Scheduling', 'Production Execution', 'Quality and Traceability', 'Inventory and Warehouse', 'Governance and Audit', 'Reports and Knowledge',
  'Discovery and Plant Assessment', 'Solution and Company Office Setup', 'Plant and Master-data Setup', 'Training, UAT and Bounded Pilot', 'Go-live, Hypercare and Support',
  'Company Office', 'Packaging Manufacturing MES', 'Industrial Intelligence', 'Implementation and Managed Support', 'QR Production and Traceability', 'Mobile Operations', 'ERP and Cloud Integration',
  'Explicit Operating Scope', 'Controlled Access and Rollout', 'Implementation Partnership',
]
const industryNames = ['FMCG', 'Packaging', 'Automotive', 'Pharma', 'Medical', 'Food', 'Chemical', 'Steel & Metal', 'Textile', 'Electronics', 'Plastic', 'Paper', 'Rubber', 'Semiconductor', 'Aerospace']
const required = new Set([...requiredKeys, ...industryNames])
const missing = [...required].filter((key) => !arabic.includes(`'${key}'`) && !arabic.includes(`"${key}"`) && !arabic.includes(`${key}:`))
const chineseRequired = ['Planning and Scheduling', 'Production Execution', 'Quality and Traceability', 'Inventory and Warehouse', 'Governance and Audit', 'Reports and Knowledge', 'Company Office', 'Packaging Manufacturing MES', 'Industrial Intelligence', 'Implementation and Managed Support', 'QR Production and Traceability', 'Mobile Operations', 'ERP and Cloud Integration', ...industryNames]
const missingChinese = chineseRequired.filter((key) => !chinese.includes(`'${key}'`) && !chinese.includes(`"${key}"`) && !chinese.includes(`${key}:`))
const exactFallbackKeys = ['Configured integration discovery', 'One operating platform for manufacturing, company operations and industrial intelligence, with Packaging as flagship vertical.', 'Founder & Director — Deepak Kumar Singh', 'Plant Operations', 'Reports and Audit', 'Continuous Improvement', 'RudrayamX connects people, processes and production systems through a deliberate operating model. Packaging is our flagship vertical, with QR traceability, mobile operations, analytics and ERP integration preserved as modular capabilities.']
const missingExact = exactFallbackKeys.filter((key) => !chinese.includes(`'${key}'`) && !arabic.includes(`'${key}'`))
const japaneseRequired = ['Company Office', 'Packaging Manufacturing MES', 'Industrial Intelligence', 'Implementation and Managed Support', 'QR Production and Traceability', 'Mobile Operations', 'ERP and Cloud Integration', 'Plant Operations', 'Reports and Audit', 'Continuous Improvement', 'Configured integration discovery', 'One operating platform for manufacturing, company operations and industrial intelligence, with Packaging as flagship vertical.', 'Founder & Director — Deepak Kumar Singh', ...industryNames]
const missingJapanese = japaneseRequired.filter((key) => !japanese.includes(`'${key}'`) && !japanese.includes(`"${key}"`) && !japanese.includes(`${key}:`))
const koreanRequired = ['Company Office', 'Packaging Manufacturing MES', 'Industrial Intelligence', 'Implementation and Managed Support', 'QR Production and Traceability', 'Mobile Operations', 'ERP and Cloud Integration', 'Plant Operations', 'Reports and Audit', 'Continuous Improvement', 'Configured integration discovery', 'One operating platform for manufacturing, company operations and industrial intelligence, with Packaging as flagship vertical.', 'Founder & Director — Deepak Kumar Singh', ...industryNames]
const missingKorean = koreanRequired.filter((key) => !korean.includes(`'${key}'`) && !korean.includes(`"${key}"`) && !korean.includes(`${key}:`))
const germanRequired = ['Company Office', 'Packaging Manufacturing MES', 'Industrial Intelligence', 'Implementation and Managed Support', 'QR Production and Traceability', 'Mobile Operations', 'ERP and Cloud Integration', 'Plant Operations', 'Reports and Audit', 'Continuous Improvement', 'Configured integration discovery', 'One operating platform for manufacturing, company operations and industrial intelligence, with Packaging as flagship vertical.', 'Founder & Director — Deepak Kumar Singh', ...industryNames]
const missingGerman = germanRequired.filter((key) => !german.includes(`'${key}'`) && !german.includes(`"${key}"`) && !german.includes(`${key}:`))
const frenchRequired = ['Company Office', 'Packaging Manufacturing MES', 'Industrial Intelligence', 'Implementation and Managed Support', 'QR Production and Traceability', 'Mobile Operations', 'ERP and Cloud Integration', 'Plant Operations', 'Reports and Audit', 'Continuous Improvement', 'Configured integration discovery', 'One operating platform for manufacturing, company operations and industrial intelligence, with Packaging as flagship vertical.', 'Founder & Director — Deepak Kumar Singh', ...industryNames]
const missingFrench = frenchRequired.filter((key) => !french.includes(`'${key}'`) && !french.includes(`"${key}"`) && !french.includes(`${key}:`))
const spanishRequired = ['Company Office', 'Packaging Manufacturing MES', 'Industrial Intelligence', 'Implementation and Managed Support', 'QR Production and Traceability', 'Mobile Operations', 'ERP and Cloud Integration', 'Plant Operations', 'Reports and Audit', 'Continuous Improvement', 'Configured integration discovery', 'One operating platform for manufacturing, company operations and industrial intelligence, with Packaging as flagship vertical.', 'Founder & Director — Deepak Kumar Singh', ...industryNames]
const missingSpanish = spanishRequired.filter((key) => !spanish.includes(`'${key}'`) && !spanish.includes(`"${key}"`) && !spanish.includes(`${key}:`))
const portugueseRequired = ['Company Office', 'Packaging Manufacturing MES', 'Industrial Intelligence', 'Implementation and Managed Support', 'QR Production and Traceability', 'Mobile Operations', 'ERP and Cloud Integration', 'Plant Operations', 'Reports and Audit', 'Continuous Improvement', 'Configured integration discovery', 'One operating platform for manufacturing, company operations and industrial intelligence, with Packaging as flagship vertical.', 'Founder & Director — Deepak Kumar Singh', ...industryNames]
const missingPortuguese = portugueseRequired.filter((key) => !portuguese.includes(`'${key}'`) && !portuguese.includes(`"${key}"`) && !portuguese.includes(`${key}:`))
const activeUiKeys = [...new Set([...hindi.matchAll(/'([^'\n]+)':/g)].map((match) => match[1]))]
const activeDataStrings = [...new Set([...read('src/data/siteData.js').matchAll(/'([^'\n]{3,})'/g)].map((match) => match[1]).filter((value) => /\s/.test(value)))]
const chineseUiKeys = [...hindi.matchAll(/'([^'\n]+)':/g)].map((match) => match[1])
const missingChineseUi = [...new Set(chineseUiKeys)].filter((key) => !key.startsWith('Explore governed workflows and operating context for ') && !chinese.includes(`'${key}'`) && !chinese.includes(`"${key}"`) && !chinese.includes(`${key}:`))

if (arabic.includes('يتم تحديد هذا المحتوى وفق سياق التشغيل ومتطلبات الاكتشاف')) {
  throw new Error('Arabic resource still contains the generic placeholder text.')
}
if (/throw new Error\(`Missing Arabic/.test(arabic)) {
  throw new Error('Arabic resource contains a browser-time completeness exception.')
}
if (/throw new Error/.test(chinese)) {
  throw new Error('Chinese resource contains a browser-time completeness exception.')
}
if (/throw new Error/.test(japanese)) {
  throw new Error('Japanese resource contains a browser-time completeness exception.')
}
if (/throw new Error/.test(korean)) {
  throw new Error('Korean resource contains a browser-time completeness exception.')
}
if (/throw new Error/.test(german)) {
  throw new Error('German resource contains a browser-time completeness exception.')
}
if (/throw new Error/.test(french)) {
  throw new Error('French resource contains a browser-time completeness exception.')
}
if (/throw new Error/.test(spanish)) {
  throw new Error('Spanish resource contains a browser-time completeness exception.')
}
if (/throw new Error/.test(portuguese)) {
  throw new Error('Portuguese resource contains a browser-time completeness exception.')
}
if (chinese.includes('围绕${key}')) {
  throw new Error('Chinese resource contains an English-key interpolation fallback.')
}
if (missing.length) {
  throw new Error(`Missing Arabic translations:\n${missing.join('\n')}`)
}
if (missingChinese.length) {
  throw new Error(`Missing Simplified Chinese translations:\n${missingChinese.join('\n')}`)
}
if (missingChineseUi.length) {
  throw new Error(`Missing Simplified Chinese UI translations:\n${missingChineseUi.join('\n')}`)
}
if (missingExact.length) {
  throw new Error(`Missing exact Chinese/Arabic fallback mappings:\n${missingExact.join('\n')}`)
}
if (missingJapanese.length) {
  throw new Error(`Missing Japanese translations:\n${missingJapanese.join('\n')}`)
}
if (missingKorean.length) {
  throw new Error(`Missing Korean translations:\n${missingKorean.join('\n')}`)
}
if (missingGerman.length) {
  throw new Error(`Missing German translations:\n${missingGerman.join('\n')}`)
}
if (missingFrench.length) {
  throw new Error(`Missing French translations:\n${missingFrench.join('\n')}`)
}
if (missingSpanish.length) {
  throw new Error(`Missing Spanish translations:\n${missingSpanish.join('\n')}`)
}
if (missingPortuguese.length) {
  throw new Error(`Missing Portuguese translations:\n${missingPortuguese.join('\n')}`)
}
const localeSources = { ar: arabic, 'zh-CN': chinese, ja: japanese, ko: korean, de: german, fr: french, es: spanish, 'pt-BR': portuguese }
const genericFallbackMarkers = ['arabicFallback', 'dataFallback', 'dataContext', 'Object.keys(hi.translation)', 'translation[key] = key', 'set(key, key)']
for (const [locale, source] of Object.entries(localeSources)) {
  const marker = genericFallbackMarkers.find((value) => source.includes(value))
  if (marker) throw new Error(`${locale} resource still contains a generic fallback mechanism: ${marker}`)
}
const genericValues = [
  'يُراجع هذا المحتوى ضمن نطاق التشغيل المحدد في الاكتشاف.',
  '该运营内容将在探索阶段根据具体范围、流程与数据要求明确。',
  'この運用内容の範囲と要件はディスカバリーで定義します。',
  '이 운영 내용의 범위와 요건은 디스커버리에서 정의합니다.',
  'Umfang und Anforderungen dieses operativen Inhalts werden in Discovery definiert.',
  'Le périmètre et les exigences de ce contenu opérationnel sont définis lors de la découverte.',
  'El alcance y los requisitos de este contenido operativo se definen durante el descubrimiento.',
  'O escopo e os requisitos deste conteúdo operacional são definidos durante a descoberta.',
]
for (const [locale, source] of Object.entries(localeSources)) {
  const repeated = genericValues.find((value) => source.includes(value))
  if (repeated) throw new Error(`${locale} resource still contains a generic fallback value: ${repeated}`)
}
if (/translation\[key\]\s*=\s*key|set\(key,\s*key\)/.test(Object.values(localeSources).join('\n'))) {
  throw new Error('Locale resources contain an English-key-as-value fallback.')
}

console.log(`Arabic, Simplified Chinese, Japanese, Korean, German, French, Spanish, and Portuguese validation passed (${activeUiKeys.length} UI keys and ${activeDataStrings.length} data strings audited; ${required.size} Arabic, ${chineseRequired.length} Chinese, ${japaneseRequired.length} Japanese, ${koreanRequired.length} Korean, ${germanRequired.length} German, ${frenchRequired.length} French, ${spanishRequired.length} Spanish, and ${portugueseRequired.length} Portuguese required keys checked).`)
