import { capabilities, deliverySteps, industries, industryProfiles, solutions, solutionProfiles } from '../../data/siteData'
import hi from './hi'

const translation = {
  About: 'نبذة عنا', Solutions: 'الحلول', Industries: 'الصناعات', Platform: 'المنصة', 'Company Office': 'مكتب الشركة', Contact: 'تواصل معنا',
  'Request Demo': 'طلب عرض توضيحي', 'Book a Manufacturing Discovery': 'احجز جلسة اكتشاف للتصنيع', 'Open menu': 'فتح القائمة', 'Close menu': 'إغلاق القائمة',
  'Switch to light theme': 'التبديل إلى الوضع الفاتح', 'Switch to dark theme': 'التبديل إلى الوضع الداكن', 'Primary navigation': 'التنقل الرئيسي', 'Choose language': 'اختر اللغة', NAVIGATE: 'التنقل', 'Manufacturing OS': 'نظام تشغيل التصنيع',
  'RUDRAYAMX PRIVATE LIMITED': 'رودرايام إكس الخاصة المحدودة', 'One operating system': 'نظام تشغيل واحد', 'for manufacturing': 'لعمليات التصنيع', 'and company': 'ولعمليات الشركة', operations: 'المتكاملة',
  'Connect Company Office, production, quality, inventory, warehouse, traceability, analytics and governed intelligence in one deliberate operating model.': 'اربط مكتب الشركة والإنتاج والجودة والمخزون والمستودعات والتتبع والتحليلات والذكاء المنضبط ضمن نموذج تشغيل متكامل ومدروس.',
  'Request Enterprise Demo': 'اطلب عرضاً توضيحياً للمؤسسات', 'Request a Demo': 'طلب عرض توضيحي', 'Explore Industry Solutions': 'استكشف حلول الصناعات',
  'Governed operations': 'عمليات منضبطة', 'MES Execution': 'تنفيذ MES', 'Plant-to-office visibility': 'رؤية من المصنع إلى المكتب', Traceability: 'التتبع', 'Evidence-led decisions': 'قرارات قائمة على الأدلة',
  'RUDRAYAMX OPERATING MODEL': 'نموذج تشغيل رودرايام إكس', 'Governed operations,': 'عمليات منضبطة،', 'from plant to office': 'من المصنع إلى المكتب',
  'Connect company office, plant operations, quality, inventory and traceability through a reviewed implementation approach.': 'اربط مكتب الشركة وعمليات المصنع والجودة والمخزون والتتبع عبر نهج تنفيذ تتم مراجعته بعناية.',
  'Aligned decisions': 'قرارات متسقة', 'Connected execution': 'تنفيذ مترابط', 'Quality & Traceability': 'الجودة والتتبع', 'Reviewed evidence': 'أدلة تمت مراجعتها', 'Scope, workflow and implementation are defined through discovery.': 'يتم تحديد النطاق وسير العمل والتنفيذ من خلال جلسة الاكتشاف.',
  'About RudrayamX': 'عن رودرايام إكس', 'One operating model from company office to shop floor': 'نموذج تشغيل واحد من مكتب الشركة إلى أرضية المصنع', 'Enterprise software, implementation, training and managed support for modern manufacturing operations.': 'برمجيات مؤسسية وتنفيذ وتدريب ودعم مُدار لعمليات التصنيع الحديثة.', 'Manufacturing digital transformation, delivered end to end': 'التحول الرقمي للتصنيع من البداية إلى النهاية',
  'Industrial Scale': 'النطاق الصناعي', 'Enterprise Security': 'أمن المؤسسات', 'Real-time Visibility': 'رؤية فورية', 'Implementation Support': 'دعم التنفيذ', 'People, departments, access and knowledge.': 'الأفراد والأقسام والصلاحيات والمعرفة.', 'Planning, execution, quality and traceability.': 'التخطيط والتنفيذ والجودة والتتبع.', 'Evidence, governance and operational visibility.': 'الأدلة والحوكمة والرؤية التشغيلية.', 'Insights that turn into better decisions.': 'رؤى تتحول إلى قرارات أفضل.',
  'Architecture for the way manufacturing works.': 'بنية مصممة لطريقة عمل التصنيع.', 'Company layer': 'طبقة الشركة', 'Plant layer': 'طبقة المصنع', 'Intelligence layer': 'طبقة الذكاء', 'Delivery layer': 'طبقة التسليم', 'Explore solution': 'استكشف الحل', 'Modular capabilities': 'قدرات معيارية',
  'Industry Explorer': 'مستكشف الصناعات', '15 industries.': '15 صناعة.', 'One operating context.': 'سياق تشغيلي واحد.', 'Explore governed workflows and manufacturing context, subject to discovery and configuration.': 'استكشف سير العمل المنضبط وسياق التصنيع وفقاً للاكتشاف والتهيئة.', 'View flagship vertical': 'عرض القطاع الرئيسي',
  Capabilities: 'القدرات', 'Core Manufacturing Capabilities': 'قدرات التصنيع الأساسية', 'One operating model for the work that matters from planning through knowledge and audit.': 'نموذج تشغيل واحد للأعمال المهمة من التخطيط إلى المعرفة والتدقيق.',
  'Client Delivery': 'تسليم العميل', 'A Reviewed Path from Discovery to Go-live': 'مسار تتم مراجعته من الاكتشاف إلى التشغيل الفعلي', 'Implementation is staged so scope, data, training, acceptance and support remain visible.': 'يتم التنفيذ على مراحل ليظل النطاق والبيانات والتدريب والقبول والدعم واضحاً.', 'Review the operating context, agree the next boundary, and document the decision before moving forward.': 'راجع السياق التشغيلي، واتفق على الحد التالي، ووثق القرار قبل التقدم.',
  'Security and Governance': 'الأمن والحوكمة', 'Designed for Controlled Manufacturing Operations': 'مصمم لعمليات تصنيع منضبطة', 'Operating scope, access and rollout are deliberately reviewed with implementation partners.': 'تتم مراجعة نطاق التشغيل والصلاحيات والإطلاق بعناية مع شركاء التنفيذ.', 'Explicit Operating Scope': 'نطاق تشغيل واضح', 'Controlled Access and Rollout': 'صلاحيات وإطلاق منضبطان', 'Implementation Partnership': 'شراكة التنفيذ',
  Engagement: 'التعاون', 'International scope. Deliberate delivery.': 'نطاق دولي. وتسليم مدروس.', 'Start with discovery, agree the operating scope, and move through implementation with clear acceptance criteria.': 'ابدأ بالاكتشاف، واتفق على نطاق التشغيل، ثم انتقل إلى التنفيذ بمعايير قبول واضحة.',
  'Does an industry page mean a certified solution?': 'هل تعني صفحة الصناعة أن الحل معتمد؟', 'Can we discuss existing ERP or plant systems?': 'هل يمكننا مناقشة أنظمة ERP أو المصنع الحالية؟', 'Does submitting an inquiry create an account or subscription?': 'هل يؤدي إرسال الاستفسار إلى إنشاء حساب أو اشتراك؟', 'How are security requirements addressed?': 'كيف تتم معالجة متطلبات الأمن؟', 'Every engagement is reviewed with the manufacturing context, systems, operating scope and implementation requirements in view.': 'تتم مراجعة كل تعاون مع مراعاة سياق التصنيع والأنظمة ونطاق التشغيل ومتطلبات التنفيذ.',
  'International Manufacturing Discovery': 'اكتشاف التصنيع الدولي', 'Discuss Your Manufacturing Digitalization Plan': 'ناقش خطة الرقمنة الخاصة بالتصنيع', 'Share enough context for a human review. No account, subscription, invoice or payment is created by submitting this form.': 'شارك ما يكفي من السياق للمراجعة البشرية. لا يؤدي إرسال هذا النموذج إلى إنشاء حساب أو اشتراك أو فاتورة أو دفعة.', 'Contact Sales / Request Demo': 'تواصل مع المبيعات / اطلب عرضاً توضيحياً', 'Complete the fields that help us understand your operating context. Required fields are marked with an asterisk.': 'أكمل الحقول التي تساعدنا على فهم سياق التشغيل. الحقول المطلوبة مميزة بعلامة النجمة.',
  'Inquiry details': 'تفاصيل الاستفسار', 'Inquiry type *': 'نوع الاستفسار *', 'Preferred meeting mode': 'طريقة الاجتماع المفضلة', 'Contact and company': 'جهة الاتصال والشركة', 'First name *': 'الاسم الأول *', 'Last name *': 'اسم العائلة *', 'Company name *': 'اسم الشركة *', 'Business email *': 'البريد الإلكتروني للعمل *', 'Business phone': 'هاتف العمل', Optional: 'اختياري',
  'Business and operational details': 'التفاصيل التجارية والتشغيلية', 'Add these details for a more relevant discussion.': 'أضف هذه التفاصيل لنقاش أكثر صلة.', 'Business context': 'السياق التجاري', Country: 'الدولة', 'State / region': 'الولاية / المنطقة', 'Industry vertical': 'قطاع الصناعة', Role: 'الدور', 'Plant count': 'عدد المصانع', 'Company size': 'حجم الشركة', 'Implementation timeline': 'الجدول الزمني للتنفيذ', 'Operating context': 'السياق التشغيلي', 'Current systems': 'الأنظمة الحالية', 'Primary challenge *': 'التحدي الرئيسي *', 'Request context': 'سياق الطلب', 'Interested modules': 'الوحدات محل الاهتمام', 'Acknowledgements and consent': 'الإقرارات والموافقة',
  'Submit for human review': 'إرسال للمراجعة البشرية', 'Validation passed. Submission integration is pending; no message has been sent.': 'نجح التحقق. تكامل الإرسال قيد الانتظار؛ لم يتم إرسال أي رسالة.', Sales: 'المبيعات', Information: 'المعلومات', 'Delivery approach': 'نهج التسليم', 'Human review': 'مراجعة بشرية', 'Discovery, scope, implementation, acceptance and support.': 'الاكتشاف والنطاق والتنفيذ والقبول والدعم.', 'Every inquiry is reviewed in context before any next step is proposed.': 'تتم مراجعة كل استفسار في سياقه قبل اقتراح أي خطوة تالية.',
  Company: 'الشركة', 'Support and Legal': 'الدعم والشؤون القانونية', Privacy: 'الخصوصية', Terms: 'الشروط', 'Data Deletion': 'حذف البيانات', Security: 'الأمن', 'Visit Website': 'زيارة الموقع', 'Loading page': 'جارٍ تحميل الصفحة', 'Back to top': 'العودة إلى الأعلى', 'Return to homepage': 'العودة إلى الصفحة الرئيسية', 'Page not found': 'الصفحة غير موجودة', 'The requested RudrayamX page does not exist or may have moved.': 'الصفحة المطلوبة من RudrayamX غير موجودة أو ربما تم نقلها.', Legal: 'قانوني', 'Last updated': 'آخر تحديث', 'Platform Architecture': 'بنية المنصة', Home: 'الرئيسية', 'RUDRAYAMX FOR': 'رودرايام إكس لـ', 'RUDRAYAMX SOLUTION': 'حل رودرايام إكس', 'Operating connection': 'الترابط التشغيلي', 'What this solution connects.': 'ما الذي يربطه هذا الحل.', 'Core capabilities': 'القدرات الأساسية', 'A focused layer in the operating model.': 'طبقة مركزة ضمن نموذج التشغيل.', 'Implementation clarity': 'وضوح التنفيذ', 'A controlled path from scope to support.': 'مسار منضبط من النطاق إلى الدعم.', 'Discuss this solution': 'ناقش هذا الحل', 'Start with discovery': 'ابدأ بالاكتشاف', 'Talk to RudrayamX': 'تحدث مع RudrayamX', 'RudrayamX Manufacturing OS': 'نظام تشغيل التصنيع RudrayamX',
  'First name is required.': 'الاسم الأول مطلوب.', 'Last name is required.': 'اسم العائلة مطلوب.', 'Company name is required.': 'اسم الشركة مطلوب.', 'Enter a valid business email.': 'أدخل بريداً إلكترونياً صالحاً للعمل.', 'Choose an inquiry type.': 'اختر نوع الاستفسار.', 'Please acknowledge the privacy notice.': 'يرجى الإقرار بإشعار الخصوصية.', 'Please consent to a human response.': 'يرجى الموافقة على الرد البشري.',
  'English': 'English', 'हिन्दी': 'हिन्दी', 'All rights reserved.': 'جميع الحقوق محفوظة.', 'Privacy Policy': 'سياسة الخصوصية', 'Website Terms': 'شروط الموقع', 'User Data Deletion Instructions': 'تعليمات حذف بيانات المستخدم',
  'Book a Discovery': 'احجز جلسة اكتشاف', 'Request a Demo': 'طلب عرض توضيحي', 'Packaging MES inquiry': 'استفسار Packaging MES', 'Not specified': 'غير محدد', 'Online discussion': 'مناقشة عبر الإنترنت', 'Phone discussion': 'مناقشة هاتفية', 'Discuss an on-site visit': 'مناقشة زيارة ميدانية', 'Select country': 'اختر الدولة', 'Select vertical': 'اختر القطاع', 'Select role': 'اختر الدور', 'Select company size': 'اختر حجم الشركة', 'Discovery required': 'الاكتشاف مطلوب', '+country code': '+رمز الدولة',
}

const dataStrings = new Set()
const add = (value) => { if (typeof value === 'string') dataStrings.add(value) }
capabilities.forEach((item) => { add(item.title); add(item.summary) })
deliverySteps.forEach(add)
industries.forEach((item) => { add(item.name); add(item.summary) })
Object.values(industryProfiles).forEach((profile) => { add(profile.context); profile.capabilities.forEach((item) => { add(item.title); add(item.summary) }) })
solutions.forEach((item) => { add(item.title); add(item.shortTitle); add(item.summary); item.capabilities.forEach(add) })
Object.values(solutionProfiles).forEach((profile) => { add(profile.context); profile.connects.forEach(add); profile.capabilities.forEach((item) => { add(item.title); add(item.summary) }) })

const industryNames = {
  FMCG: 'السلع الاستهلاكية سريعة الحركة', Packaging: 'التغليف', Automotive: 'السيارات', Pharma: 'الأدوية', Medical: 'المنتجات الطبية', Food: 'الأغذية', Chemical: 'الكيماويات', 'Steel & Metal': 'الصلب والمعادن', Textile: 'المنسوجات', Electronics: 'الإلكترونيات', Plastic: 'البلاستيك', Paper: 'الورق', Rubber: 'المطاط', Semiconductor: 'أشباه الموصلات', Aerospace: 'الطيران والفضاء',
}
Object.entries(industryNames).forEach(([key, value]) => { translation[key] = value })
industries.forEach(({ name }) => { translation[`Explore governed workflows and operating context for ${name.toLowerCase()} manufacturing, subject to discovery and configuration.`] = `استكشف سير العمل المنضبط وسياق تشغيل تصنيع ${industryNames[name] || name} وفقاً للاكتشاف والتهيئة.` })

const solutionNames = {
  'Company Office': 'مكتب الشركة', 'Packaging Manufacturing MES': 'نظام MES لتصنيع التغليف', 'Packaging MES': 'نظام MES للتغليف', 'Industrial Intelligence': 'الذكاء الصناعي', 'Implementation and Managed Support': 'التنفيذ والدعم المُدار', 'Implementation & Support': 'التنفيذ والدعم', 'QR Production and Traceability': 'إنتاج QR والتتبع', 'QR Traceability': 'تتبع QR', 'Mobile Operations': 'العمليات المتنقلة', 'ERP and Cloud Integration': 'تكامل ERP والسحابة', 'ERP Integration': 'تكامل ERP',
}
Object.entries(solutionNames).forEach(([key, value]) => { translation[key] = value })
const solutionSummaries = {
  'Coordinate departments, people, workflows, reports and knowledge from one governed operating model.': 'نسّق الأقسام والأفراد وسير العمل والتقارير والمعرفة ضمن نموذج تشغيل منضبط واحد.',
  'Connect planning, production, quality, inventory, warehouse and dispatch traceability for packaging operations.': 'اربط التخطيط والإنتاج والجودة والمخزون والمستودعات وتتبع الشحن ضمن عمليات التغليف.',
  'Turn approved evidence into governed research, opportunity signals and human-reviewed advisory workflows.': 'حوّل الأدلة المعتمدة إلى أبحاث منضبطة وإشارات للفرص وسير عمل استشاري يراجعه الإنسان.',
  'Move from plant assessment to bounded pilot, go-live, hypercare and ongoing support.': 'انتقل من تقييم المصنع إلى تجربة محددة ثم التشغيل الفعلي والدعم المكثف والدعم المستمر.',
  'Preserve the local QR differentiator with production identity, batch visibility and traceability workflows.': 'حافظ على ميزة QR المحلية عبر هوية الإنتاج ورؤية الدُفعات وسير عمل التتبع.',
  'Extend plant and warehouse workflows to the people and devices closest to the work.': 'وسّع سير عمل المصنع والمستودع إلى الأفراد والأجهزة الأقرب إلى العمل.',
  'Connect enterprise systems with secure cloud infrastructure, analytics and controlled integration discovery.': 'اربط أنظمة المؤسسة بالبنية السحابية الآمنة والتحليلات واكتشاف التكامل المنضبط.',
}
Object.assign(translation, solutionSummaries)

const profileContexts = {
  'Packaging Manufacturing MES connects the planning and production context with quality, inventory, warehouse and dispatch workflows that need to stay visible together.': 'يربط نظام MES لتصنيع التغليف سياق التخطيط والإنتاج بسير عمل الجودة والمخزون والمستودعات والشحن التي يجب أن تبقى واضحة معاً.',
  'Company Office connects the people, departments, approvals and knowledge that help an operating team make decisions around manufacturing work.': 'يربط مكتب الشركة الأفراد والأقسام والموافقات والمعرفة التي تساعد فريق التشغيل على اتخاذ قرارات التصنيع.',
  'Industrial Intelligence organizes approved evidence and research context so opportunity and fit signals can be reviewed by people before any next action is proposed.': 'ينظم الذكاء الصناعي الأدلة المعتمدة وسياق البحث لكي يراجع الأشخاص إشارات الفرص والملاءمة قبل اقتراح أي خطوة تالية.',
  'Implementation and Managed Support connects discovery, design, validation and support so the operating scope remains clear from the first assessment through ongoing review.': 'يربط التنفيذ والدعم المُدار الاكتشاف والتصميم والتحقق والدعم ليظل نطاق التشغيل واضحاً من التقييم الأول حتى المراجعة المستمرة.',
}
Object.assign(translation, profileContexts)

Object.assign(translation, {
  'manufacturing operations, made clearer.': 'عمليات تصنيع أوضح وأكثر ترابطاً.',
  'Start with the operating context, then define the right scope through discovery.': 'ابدأ بسياق التشغيل، ثم حدّد النطاق المناسب من خلال الاكتشاف.',
  'Discuss your {{industry}} operating model': 'ناقش نموذج تشغيل {{industry}} الخاص بك',
  'Discuss your {{industry}} operating model.': 'ناقش نموذج تشغيل {{industry}} الخاص بك.',
  'A clearer view of the work behind the outcome.': 'رؤية أوضح للعمل الذي يقود إلى النتيجة.',
  'RudrayamX brings company office, plant operations, quality, inventory and traceability into a reviewed implementation conversation shaped around your environment.': 'تجمع RudrayamX مكتب الشركة وعمليات المصنع والجودة والمخزون والتتبع في نقاش تنفيذ تتم مراجعته وفق بيئتك.',
  'Relevant capabilities': 'القدرات ذات الصلة',
  'The operating layers to explore first.': 'طبقات التشغيل التي ينبغي استكشافها أولاً.',
  'A controlled path from discovery to support.': 'مسار منضبط من الاكتشاف إلى الدعم.',
  'Bring your plant context, systems and priorities to a human-reviewed conversation.': 'أحضر سياق مصنعك وأنظمتك وأولوياتك إلى نقاش يراجعه فريق مختص.',
  'Discuss this solution with RudrayamX.': 'ناقش هذا الحل مع RudrayamX.',
  'Final scope, configuration and acceptance criteria are defined through discovery.': 'يتم تحديد النطاق النهائي والتهيئة ومعايير القبول من خلال الاكتشاف.',
  'A focused layer in the operating model.': 'طبقة مركزة ضمن نموذج التشغيل.',
  'What this solution connects.': 'ما الذي يربطه هذا الحل.',
  'International Manufacturing Discovery': 'اكتشاف التصنيع الدولي',
  'Discuss Your Manufacturing Digitalization Plan': 'ناقش خطة الرقمنة الخاصة بالتصنيع',
  'Share enough context for a human review. No account, subscription, invoice or payment is created by submitting this form.': 'شارك ما يكفي من السياق للمراجعة البشرية. لا يؤدي إرسال هذا النموذج إلى إنشاء حساب أو اشتراك أو فاتورة أو دفعة.',
  'Complete the fields that help us understand your operating context. Required fields are marked with an asterisk.': 'أكمل الحقول التي تساعدنا على فهم سياق التشغيل. الحقول المطلوبة مميزة بعلامة النجمة.',
  'Inquiry details': 'تفاصيل الاستفسار', 'Contact and company': 'جهة الاتصال والشركة', 'Business context': 'السياق التجاري',
  'ERP, MES, quality, warehouse or other systems currently in use': 'أنظمة ERP أو MES أو الجودة أو المستودعات أو غيرها من الأنظمة المستخدمة حالياً',
  'What operational problem should we understand first?': 'ما المشكلة التشغيلية التي ينبغي أن نفهمها أولاً؟', 'Anything else that would help us prepare for the conversation': 'أي معلومات أخرى تساعدنا على الاستعداد للنقاش',
  'I acknowledge the': 'أقرّ بـ', 'privacy notice': 'إشعار الخصوصية', 'and understand this inquiry will be reviewed for business communication.': 'وأفهم أن هذا الاستفسار سيُراجع لأغراض التواصل التجاري.',
  'I consent to a human response about this inquiry. Submission does not create an account, subscription, invoice, payment or client relationship.': 'أوافق على تلقي رد بشري بشأن هذا الاستفسار. لا يؤدي الإرسال إلى إنشاء حساب أو اشتراك أو فاتورة أو دفعة أو علاقة عميل.',
  'Optional: send me occasional RudrayamX updates and manufacturing insights.': 'اختياري: أرسل إليّ من حين لآخر تحديثات RudrayamX ورؤى حول التصنيع.',
  'Discovery and scope': 'الاكتشاف وتحديد النطاق', 'Workflow and data design': 'تصميم سير العمل والبيانات', 'Controlled implementation': 'تنفيذ منضبط', 'Training, acceptance and support': 'التدريب والقبول والدعم', 'Controlled rollout': 'إطلاق منضبط',
  'Clarify the operating context, stakeholders, workflows and boundaries before configuration.': 'وضّح سياق التشغيل وأصحاب المصلحة وسير العمل والحدود قبل التهيئة.',
  'Translate the agreed scope into workflows, roles, records and information needs.': 'حوّل النطاق المتفق عليه إلى سير عمل وأدوار وسجلات واحتياجات معلومات.',
  'Configure and validate the defined operating model through bounded implementation steps.': 'هيّئ نموذج التشغيل المحدد وتحقق منه عبر خطوات تنفيذ محددة.',
  'Prepare teams, document acceptance and support the transition with a clear review path.': 'جهّز الفرق ووثّق القبول وادعم الانتقال عبر مسار مراجعة واضح.',
  'Configure, validate and release the defined solution through bounded implementation steps.': 'هيّئ الحل المحدد وتحقق منه وأطلقه عبر خطوات تنفيذ محددة.',
  'Prepare teams, document acceptance and support the transition through go-live and ongoing review.': 'جهّز الفرق ووثّق القبول وادعم الانتقال خلال التشغيل الفعلي والمراجعة المستمرة.',
  'Exact scope, workflow and implementation are defined through discovery.': 'يتم تحديد النطاق وسير العمل والتنفيذ من خلال الاكتشاف.',
  'Discovery and Plant Assessment': 'الاكتشاف وتقييم المصنع', 'Solution and Company Office Setup': 'إعداد الحل ومكتب الشركة', 'Plant and Master-data Setup': 'إعداد المصنع والبيانات الرئيسية', 'Training, UAT and Bounded Pilot': 'التدريب وUAT والتجربة المحددة', 'Go-live, Hypercare and Support': 'التشغيل الفعلي والدعم المكثف والمستمر',
  'Planning and Scheduling': 'التخطيط والجدولة', 'Planning and scheduling': 'التخطيط والجدولة', 'Production Execution': 'تنفيذ الإنتاج', 'Production execution': 'تنفيذ الإنتاج', 'Quality and Traceability': 'الجودة والتتبع', 'Quality and traceability': 'الجودة والتتبع', 'Inventory and Warehouse': 'المخزون والمستودعات', 'Inventory and warehouse': 'المخزون والمستودعات', 'Governance and Audit': 'الحوكمة والتدقيق', 'Governance and audit': 'الحوكمة والتدقيق', 'Reports and Knowledge': 'التقارير والمعرفة', 'Reports and knowledge': 'التقارير والمعرفة', 'QR production identity': 'هوية إنتاج QR', 'Quality and dispatch evidence': 'أدلة الجودة والشحن', 'Batch traceability': 'تتبع الدُفعات', 'Mobile operations': 'العمليات المتنقلة', 'Role-based access': 'صلاحيات قائمة على الأدوار', 'Controlled production workflows': 'سير عمل إنتاج منضبط', 'Material and batch identity': 'هوية المواد والدُفعات', 'Production and shift planning': 'تخطيط الإنتاج والورديات', 'QR and batch traceability': 'تتبع QR والدُفعات', 'Part and process traceability': 'تتبع القطع والعمليات', 'Controlled execution': 'تنفيذ منضبط', 'Material and process traceability': 'تتبع المواد والعمليات',
  'Align orders, materials, capacity and shifts before work is released to the floor.': 'وائم الطلبات والمواد والطاقة الاستيعابية والورديات قبل إطلاق العمل إلى أرضية المصنع.',
  'Support scan-ready identity and traceability workflows for batches, rolls and finished output.': 'ادعم هوية جاهزة للمسح وسير عمل التتبع للدُفعات واللفائف والمنتج النهائي.',
  'Keep quality decisions, approvals and dispatch context connected to the operating record.': 'أبقِ قرارات الجودة والموافقات وسياق الشحن مرتبطاً بسجل التشغيل.',
  'Keep planned work, line activity and completion evidence visible to operating teams.': 'أبقِ العمل المخطط ونشاط الخط وأدلة الإنجاز واضحة لفرق التشغيل.',
  'Connect batch identity, quality decisions and production evidence through governed workflows.': 'اربط هوية الدُفعات وقرارات الجودة وأدلة الإنتاج عبر سير عمل منضبط.',
  'Coordinate material availability, stock movement and dispatch readiness with the wider operating context.': 'نسّق توفر المواد وحركة المخزون والاستعداد للشحن ضمن سياق التشغيل الأوسع.',
})

Object.assign(translation, {
  'Plant Operations': 'عمليات المصنع', 'Reports and Audit': 'التقارير والتدقيق', 'Continuous Improvement': 'التحسين المستمر',
  'RudrayamX connects people, processes and production systems through a deliberate operating model. Packaging is our flagship vertical, with QR traceability, mobile operations, analytics and ERP integration preserved as modular capabilities.': 'تربط RudrayamX الأفراد والعمليات وأنظمة الإنتاج عبر نموذج تشغيل مدروس. ويُعد التغليف قطاعنا الرئيسي، مع الحفاظ على قدرات QR للتتبع والعمليات المتنقلة والتحليلات وتكامل ERP كوحدات معيارية.',
  Production: 'الإنتاج', Planning: 'التخطيط', Inventory: 'المخزون', Quality: 'الجودة', Traceability: 'التتبع', Maintenance: 'الصيانة', 'Configured integration discovery': 'استكشاف تكامل مُهيأ',
  'One operating platform for manufacturing, company operations and industrial intelligence, with Packaging as flagship vertical.': 'منصة تشغيل واحدة للتصنيع وعمليات الشركة والذكاء الصناعي، مع اعتبار التغليف القطاع الرئيسي.', 'Founder & Director — Deepak Kumar Singh': 'المؤسس والمدير — Deepak Kumar Singh', 'Enterprise Platform': 'منصة المؤسسات',
  'Define what is in scope, which workflows are governed, and which decisions remain with the operating team.': 'حدد ما يدخل ضمن النطاق، وسير العمل الخاضع للحوكمة، والقرارات التي تبقى لدى فريق التشغيل.', 'Use role-based access, staged validation and bounded pilots before production release.': 'استخدم صلاحيات قائمة على الأدوار والتحقق المرحلي وتجارب محددة قبل الإصدار للإنتاج.', 'Pair platform capability with plant assessment, training, UAT, hypercare and support.': 'اربط قدرات المنصة بتقييم المصنع والتدريب وUAT والدعم المكثف والمستمر.', 'ERP, MES, quality, warehouse or other systems currently in use': 'أنظمة ERP أو MES أو الجودة أو المستودعات أو غيرها المستخدمة حالياً', 'What operational problem should we understand first?': 'ما المشكلة التشغيلية التي ينبغي أن نفهمها أولاً؟', 'Anything else that would help us prepare for the conversation': 'أي معلومات أخرى تساعدنا على الاستعداد للنقاش',
})

export default { translation }
