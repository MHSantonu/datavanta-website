/* ==========================================================================
   DATAVANTA V2 — Bilingual Minimal Portfolio (EN / 简体中文)
   Edit DATAVANTA_CONFIG below before publishing with real contact details.
   ========================================================================== */

const DATAVANTA_CONFIG = {
  brandName: 'DATAVANTA',
  email: 'hello@datavanta.com',
  whatsappDisplay: '+880 1XXX-XXXXXX',
  whatsappNumber: '8801000000000',
  wechatId: 'datavanta_ops'
};

const CONTENT = {
  en: {
    htmlLang: 'en',
    pageTitle: 'DATAVANTA — Multilingual AI Data Solutions',
    brandSub: 'AI Data Solutions',
    navServices: 'Services',
    navWork: 'Work',
    navLanguages: 'Languages',
    navProcess: 'Process',
    navContact: 'Contact',
    navCta: 'Start a Pilot →',

    heroEyebrow: 'Multilingual AI Data Partner',
    heroTitle: 'Precision multilingual data for <span class="serif-accent">modern AI</span>.',
    heroLead: 'We help AI teams collect, annotate, transcribe, and evaluate high-accuracy datasets across South and Southeast Asian languages—backed by structured human QA.',
    heroPrimary: 'Start a Pilot →',
    heroSecondary: 'Selected Work',

    ledgerTitle: 'Operational Profile',
    ledger1Label: 'Core Languages',
    ledger1Value: 'Bengali · Hindi · English',
    ledger2Label: 'Partner Network',
    ledger2Value: 'Urdu · Indonesian +',
    ledger3Label: 'Onboarding',
    ledger3Value: 'Pilot-First (50–100 Samples)',
    ledger4Label: 'Channels',
    ledger4Value: 'Email · WhatsApp · WeChat',

    srvEyebrow: '01 · Services',
    srvTitle: 'End-to-end AI data operations, built for accuracy.',
    srvLead: 'Clear deliverables across text, speech, vision, and human evaluation—adapted to your guidelines and output schema.',

    workEyebrow: '02 · Capability Portfolio',
    workTitle: 'Sample workflows across core AI modalities.',
    workLead: 'Representative capability samples illustrating how we structure regional language nuance, acoustic tags, and human evaluation.',

    langEyebrow: '03 · Language Coverage',
    langTitle: 'Native fluency across regional dialects and code-mixing.',
    langLead: 'In-house core language teams complemented by vetted partner networks for scalable regional delivery.',

    procEyebrow: '04 · How We Work',
    procTitle: 'Simple, transparent delivery from pilot to scale.',
    procLead: 'Every engagement starts with guideline alignment and a small sample validation before full production.',

    contactEyebrow: '05 · Contact',
    contactTitle: "Let's discuss your next AI data project.",
    contactLead: 'Share your target languages, modality, and timeline. We respond promptly over Email, WhatsApp, or WeChat.',
    chEmail: 'Business Email',
    chWhatsapp: 'WhatsApp',
    chWechat: 'WeChat ID',

    fNameLabel: 'Your Name *',
    fCompanyLabel: 'Company',
    fEmailLabel: 'Work Email *',
    fServiceLabel: 'Service Needed',
    fBriefLabel: 'Project Brief *',
    phName: 'Alex Chen',
    phCompany: 'Company name',
    phEmail: 'name@company.com',
    phBrief: 'Target languages, estimated volume, and timeline...',
    btnEmail: 'Send via Email →',
    btnWhatsapp: 'WhatsApp',
    btnWechat: 'Copy for WeChat',

    rights: 'All rights reserved.',
    footerTag: 'Multilingual AI Data Operations',
    disclaimer: 'DATAVANTA is a provisional brand name. Sample workflows represent operational capabilities; language availability and capacity are confirmed per project.',

    toastCopied: (label, val) => `${label} copied: ${val}`,
    toastEmailOpen: 'Opening your email app with the inquiry.',
    toastWaOpen: 'Opening WhatsApp with your project brief.',
    toastWechatCopied: (id) => `Brief copied! Add WeChat ID: ${id} and paste.`,
    toastMissing: 'Please fill in your name, work email, and project brief.',

    services: [
      {
        num: '01',
        title: 'AI Data Annotation',
        desc: 'Structured labeling across text, images, video, OCR documents, and AI agent task trajectories.',
        tags: ['NLP / NER', 'Vision', 'OCR', 'JSON / COCO']
      },
      {
        num: '02',
        title: 'Audio & Speech Data',
        desc: 'Verbatim ASR transcription, TTS voice collection, speaker diarization, and acoustic noise tagging.',
        tags: ['ASR', 'TTS', 'WAV / FLAC', 'Timestamps']
      },
      {
        num: '03',
        title: 'Language & Localization',
        desc: 'Native linguistic review, cultural adaptation, parallel corpus collection, and code-mixed validation.',
        tags: ['Localization', 'Linguistic QA', 'Code-Mixed']
      },
      {
        num: '04',
        title: 'AI Evaluation (RLHF)',
        desc: 'Human preference ranking, rubric-based scoring, factual verification, and regional safety audits.',
        tags: ['RLHF', 'SFT', 'Model Ranking']
      },
      {
        num: '05',
        title: 'Quality Assurance',
        desc: 'Independent dataset audits, inter-annotator agreement checks, error analysis, and guideline refinement.',
        tags: ['IAA Audit', 'Validation', 'Guidelines']
      },
      {
        num: '06',
        title: 'Dedicated Project Teams',
        desc: 'Screened native contributors onboarded, trained, and coordinated around your delivery milestones.',
        tags: ['Sourcing', 'Calibration', 'Direct PM']
      }
    ],

    portfolio: [
      {
        category: 'Text & NLP',
        badge: 'CAPABILITY SAMPLE',
        sample: '"অর্ডারটা কালকে ঢাকায় deliver হবে..." → <code>intent: delivery_update</code> · <code>loc: Dhaka</code>',
        title: 'Code-Mixed Bengali–English NLU',
        desc: 'Intent, sentiment, and entity tagging on real-world customer messages blending Bengali script, Banglish, and English.',
        meta: ['Format: JSONL', 'QA: Dual-Pass Review', 'Use Case: Support AI']
      },
      {
        category: 'Audio & Speech',
        badge: 'CAPABILITY SAMPLE',
        sample: '[00:00.2–00:03.5] <code>spk_1</code> "আমি একাউন্ট পিন রিসেট করতে চাই" <code>noise: street</code>',
        title: 'Regional ASR & Acoustic Tagging',
        desc: 'Timestamped speech transcription preserving regional dialect pronunciation alongside speaker and background noise tags.',
        meta: ['Format: WAV + JSON', 'QA: Audio-Text Audit', 'Use Case: Voice AI']
      },
      {
        category: 'AI Evaluation',
        badge: 'CAPABILITY SAMPLE',
        sample: 'Model B preferred → <code>Accuracy 5/5</code> · <code>Cultural Fit 5/5</code> · Verified local UPI rule',
        title: 'Multilingual LLM Preference Ranking',
        desc: 'Side-by-side response evaluation in Hindi and English assessing factual accuracy, natural phrasing, and cultural safety.',
        meta: ['Format: RLHF JSONL', 'QA: Rubric Check', 'Use Case: LLM Alignment']
      },
      {
        category: 'Document & OCR',
        badge: 'CAPABILITY SAMPLE',
        sample: 'Retail Receipt → <code>merchant</code> · <code>invoice_no: 90211</code> · <code>total: 404.25 BDT</code>',
        title: 'Bilingual Receipt & Document OCR',
        desc: 'Structuring noisy regional printed and handwritten invoices into clean, field-verified key-value JSON.',
        meta: ['Format: Structured JSON', 'QA: Field Verification', 'Use Case: Fintech OCR']
      }
    ],

    languages: [
      { script: 'বাংলা', name: 'Bengali', tier: 'Core', core: true, desc: 'In-house teams covering Dhaka & Kolkata registers and Banglish.' },
      { script: 'हिन्दी', name: 'Hindi', tier: 'Core', core: true, desc: 'Native Devanagari and Romanized Hinglish for NLP & speech.' },
      { script: 'English', name: 'English', tier: 'Core Support', core: true, desc: 'Guideline alignment, prompt eval, and South Asian English ASR.' },
      { script: 'اردو', name: 'Urdu', tier: 'Partner', core: false, desc: 'Vetted partner linguists for Nastaliq script and Roman Urdu.' },
      { script: 'Bahasa', name: 'Indonesian', tier: 'Partner', core: false, desc: 'Partner network coverage for formal and colloquial Indonesian.' },
      { script: '+ More', name: 'On-Demand', tier: 'Extended', core: false, desc: 'Additional regional languages arranged via vetted partner pools.' }
    ],

    process: [
      { num: '01', title: 'Scope', desc: 'Align on guidelines, target languages, edge cases, and output format.' },
      { num: '02', title: 'Pilot', desc: 'Deliver a 50–100 sample test batch to benchmark quality early.' },
      { num: '03', title: 'Execute', desc: 'Onboard calibrated native contributors with steady milestone updates.' },
      { num: '04', title: 'Validate', desc: 'Run multi-tier human QA and schema checks before final handover.' }
    ]
  },

  zh: {
    htmlLang: 'zh-CN',
    pageTitle: 'DATAVANTA — 多语种人工智能数据解决方案',
    brandSub: 'AI 数据与外包服务',
    navServices: '核心服务',
    navWork: '能力案例',
    navLanguages: '支持语种',
    navProcess: '合作流程',
    navContact: '联系我们',
    navCta: '申请试标 →',

    heroEyebrow: '多语种 AI 数据合作伙伴',
    heroTitle: '为现代人工智能，提供<span class="serif-accent">高精度</span>多语种数据。',
    heroLead: '专注南亚与东南亚语种的 AI 数据采集、标注、语音转写与人工评估，以严谨的多级人工质检保障模型落地效果。',
    heroPrimary: '申请小批量试标 →',
    heroSecondary: '查看能力案例',

    ledgerTitle: '核心交付概况',
    ledger1Label: '核心自建语种',
    ledger1Value: '孟加拉语 · 印地语 · 英语',
    ledger2Label: '合作拓展语种',
    ledger2Value: '乌尔都语 · 印尼语等',
    ledger3Label: '启动方式',
    ledger3Value: '支持 50–100 条小批量试标',
    ledger4Label: '沟通渠道',
    ledger4Value: '邮箱 · 微信 · WhatsApp',

    srvEyebrow: '01 · 核心服务',
    srvTitle: '面向高准确率的端到端 AI 数据服务。',
    srvLead: '覆盖文本、语音、视觉与大模型人工评估，严格贴合您的标注规范与交付格式。',

    workEyebrow: '02 · 能力案例',
    workTitle: '核心 AI 模态的标准化交付示例。',
    workLead: '以下能力示例展示了我们在方言混合语境、声学标签及大模型偏好排序中的精细化处理标准。',

    langEyebrow: '03 · 语种覆盖',
    langTitle: '母语级语义理解，兼顾方言与混合语境。',
    langLead: '自建核心母语团队与严选区域合作网络相结合，确保项目灵活扩容与质量可控。',

    procEyebrow: '04 · 合作流程',
    procTitle: '从试标验证到规模交付，清晰透明。',
    procLead: '每个项目均从规范对齐与小批量试标开始，确认质量后再进入正式生产。',

    contactEyebrow: '05 · 联系我们',
    contactTitle: '欢迎沟通您的下一个 AI 数据项目。',
    contactLead: '请告知目标语种、数据类型与周期要求，我们支持通过微信、邮件或 WhatsApp 快速对接。',
    chEmail: '商务邮箱',
    chWhatsapp: 'WhatsApp',
    chWechat: '微信号 (WeChat)',

    fNameLabel: '您的姓名 *',
    fCompanyLabel: '公司 / 团队',
    fEmailLabel: '工作邮箱 *',
    fServiceLabel: '所需服务',
    fBriefLabel: '项目需求说明 *',
    phName: '例如：陈先生 / Alex',
    phCompany: '公司或项目组名称',
    phEmail: 'name@company.com',
    phBrief: '请填写目标语种、预估数据量、交付格式及时间节点...',
    btnEmail: '通过邮件发送 →',
    btnWhatsapp: 'WhatsApp 沟通',
    btnWechat: '复制需求发微信',

    rights: '保留所有权利。',
    footerTag: '多语种 AI 数据运营服务',
    disclaimer: 'DATAVANTA 为暂定品牌名称。以上示例用于展示交付能力与数据结构，具体语种排期与产能将根据项目需求单独确认。',

    toastCopied: (label, val) => `已复制${label}：${val}`,
    toastEmailOpen: '正在打开邮件客户端并填入项目需求。',
    toastWaOpen: '正在打开 WhatsApp 并附带您的项目需求。',
    toastWechatCopied: (id) => `需求已复制！请添加微信号 ${id} 并直接粘贴发送。`,
    toastMissing: '请填写您的姓名、工作邮箱及项目需求说明。',

    services: [
      {
        num: '01',
        title: 'AI 数据标注',
        desc: '覆盖文本分类、命名实体、图像框选、OCR 文档结构化及 AI Agent 任务轨迹标注。',
        tags: ['NLP / NER', '视觉标注', 'OCR', 'JSON / COCO']
      },
      {
        num: '02',
        title: '音频与语音数据',
        desc: '提供高精度 ASR 语音转写、TTS 语音录制采集、说话人分离及环境噪音标签标注。',
        tags: ['ASR 转写', 'TTS 采集', 'WAV / FLAC', '时间戳']
      },
      {
        num: '03',
        title: '语言与本地化服务',
        desc: '母语级审校、文化语境适配、多语种平行语料采集及混合语言（如孟英混合）校验。',
        tags: ['本地化', '语言质检', '混合语境']
      },
      {
        num: '04',
        title: '大模型人工评估 (RLHF)',
        desc: '提供模型回复偏好排序、多维度评分、事实核查及面向区域文化的安全性审核。',
        tags: ['RLHF 排序', 'SFT 精调', '模型评估']
      },
      {
        num: '05',
        title: '质量保证与审计 (QA)',
        desc: '独立数据集抽检审计、标注一致性（IAA）核验、错误归因分析与标注规范优化。',
        tags: ['IAA 抽检', '数据校验', '规范梳理']
      },
      {
        num: '06',
        title: '专属项目团队',
        desc: '按需筛选并培训母语标注员与质检员，提供专属项目经理全流程进度协同。',
        tags: ['人员招募', '岗前校准', '专属 PM']
      }
    ],

    portfolio: [
      {
        category: '文本与 NLP',
        badge: '能力示例',
        sample: '"অর্ডারটা কালকে ঢাকায় deliver হবে..." → <code>意图: 物流查询</code> · <code>地点: 达卡</code>',
        title: '孟加拉语-英语混合语境 NLU 标注',
        desc: '针对真实电商客服场景中夹杂孟加拉文、拉丁拼写与英文的混合语句进行意图与实体精准标注。',
        meta: ['格式: JSONL', '质检: 双人复核', '场景: 智能客服']
      },
      {
        category: '音频与语音',
        badge: '能力示例',
        sample: '[00:00.2–00:03.5] <code>说话人1</code> 孟加拉语逐字转写 + <code>噪音: 街道背景音</code>',
        title: '区域口音 ASR 转写与声学标签',
        desc: '保留真实方言发音特征的逐字时间戳转写，同步标注说话人切换与环境声学事件。',
        meta: ['格式: WAV + JSON', '质检: 音文核验', '场景: 语音助手']
      },
      {
        category: 'AI 模型评估',
        badge: '能力示例',
        sample: '优选 Model B → <code>准确性 5/5</code> · <code>本土语境 5/5</code> · 准确引用本地支付规则',
        title: '多语种大模型回复偏好排序 (RLHF)',
        desc: '从事实准确性、本土表达自然度与合规安全维度，对印地语与英语模型输出进行人工打分排序。',
        meta: ['格式: RLHF JSONL', '质检: 评分复审', '场景: 大模型对齐']
      },
      {
        category: '文档与 OCR',
        badge: '能力示例',
        sample: '本地双语票据 → <code>商户名</code> · <code>单号: 90211</code> · <code>总额: 404.25 BDT</code>',
        title: '南亚双语票据 OCR 结构化提取',
        desc: '将复杂背景下的双语打印及手写小票转化为字段完整、数值核验通过的结构化 JSON。',
        meta: ['格式: 结构化 JSON', '质检: 字段核验', '场景: 金融科技 OCR']
      }
    ],

    languages: [
      { script: 'বাংলা', name: '孟加拉语 (Bengali)', tier: '核心自建', core: true, desc: '覆盖达卡与加尔各答表达习惯及孟英混合语境。' },
      { script: 'हिन्दी', name: '印地语 (Hindi)', tier: '核心自建', core: true, desc: '精通天城文与拉丁化印英混合（Hinglish）语料。' },
      { script: 'English', name: '英语 (English)', tier: '项目支持', core: true, desc: '用于规范对齐、英文评估及南亚口音英语语音转写。' },
      { script: 'اردو', name: '乌尔都语 (Urdu)', tier: '合作网络', core: false, desc: '通过严选合作母语团队支持乌尔都文与罗马拼写。' },
      { script: 'Bahasa', name: '印尼语 (Indonesian)', tier: '合作网络', core: false, desc: '区域合作资源覆盖正式与口语化印尼语任务。' },
      { script: '+ 更多', name: '按需拓展语种', tier: '定制排期', core: false, desc: '可根据项目需求快速协调其他南亚与东南亚语种。' }
    ],

    process: [
      { num: '01', title: '需求对齐', desc: '明确标注规范、边界案例、目标语种与输出格式要求。' },
      { num: '02', title: '小批量试标', desc: '先交付 50–100 条试标样本，低风险验证准确率与细节。' },
      { num: '03', title: '规模执行', desc: '完成母语团队校准并按里程碑稳步推进批量生产。' },
      { num: '04', title: '多级质检', desc: '交付前完成独立人工复核与文件格式校验，确保即拿即用。' }
    ]
  }
};

/* ---------- State & Helpers ---------- */

let currentLang = localStorage.getItem('datavanta_v2_lang') === 'zh' ? 'zh' : 'en';
let toastTimer = null;

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3200);
}

function applyLanguage(lang) {
  currentLang = lang === 'zh' ? 'zh' : 'en';
  localStorage.setItem('datavanta_v2_lang', currentLang);
  const t = CONTENT[currentLang];

  document.documentElement.lang = t.htmlLang;
  document.title = t.pageTitle;

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.setLang === currentLang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (t[key]) el.innerHTML = t[key];
  });

  // Update form placeholders & service dropdown
  document.getElementById('fName').placeholder = t.phName;
  document.getElementById('fCompany').placeholder = t.phCompany;
  document.getElementById('fEmail').placeholder = t.phEmail;
  document.getElementById('fBrief').placeholder = t.phBrief;

  const select = document.getElementById('fService');
  const prevIdx = select.selectedIndex >= 0 ? select.selectedIndex : 0;
  select.innerHTML = t.services.map((s) => `<option value="${s.title}">${s.title}</option>`).join('');
  select.selectedIndex = Math.min(prevIdx, t.services.length - 1);

  // Render Services Grid
  document.getElementById('servicesGrid').innerHTML = t.services.map((s) => `
    <article class="service-item">
      <span class="service-num">${s.num}</span>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <div class="service-tags">
        ${s.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
      </div>
    </article>
  `).join('');

  // Render Portfolio Grid
  document.getElementById('portfolioGrid').innerHTML = t.portfolio.map((p) => `
    <article class="work-card">
      <div class="work-visual">
        <div class="work-visual-top">
          <span>${p.category}</span>
          <span>${p.badge}</span>
        </div>
        <div class="work-sample-line">${p.sample}</div>
      </div>
      <div class="work-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="work-meta">
          ${p.meta.map((m) => `<span>${m}</span>`).join('')}
        </div>
      </div>
    </article>
  `).join('');

  // Render Languages Grid
  document.getElementById('langGrid').innerHTML = t.languages.map((l) => `
    <article class="lang-card">
      <div class="lang-card-top">
        <span class="lang-script">${l.script}</span>
        <span class="lang-badge ${l.core ? 'lang-badge--core' : ''}">${l.tier}</span>
      </div>
      <h3>${l.name}</h3>
      <p>${l.desc}</p>
    </article>
  `).join('');

  // Render Process Grid
  document.getElementById('processGrid').innerHTML = t.process.map((st) => `
    <article class="process-card">
      <span class="service-num">${st.num}</span>
      <h3>${st.title}</h3>
      <p>${st.desc}</p>
    </article>
  `).join('');
}

function getFormBrief() {
  const name = document.getElementById('fName').value.trim() || '-';
  const company = document.getElementById('fCompany').value.trim() || '-';
  const email = document.getElementById('fEmail').value.trim() || '-';
  const service = document.getElementById('fService').value;
  const brief = document.getElementById('fBrief').value.trim() || '-';

  return [
    `Hello ${DATAVANTA_CONFIG.brandName} Team,`,
    '',
    `Name: ${name}`,
    `Company: ${company}`,
    `Email: ${email}`,
    `Service: ${service}`,
    '',
    `Project Brief:`,
    brief
  ].join('\n');
}

async function copyChannel(label, val) {
  const t = CONTENT[currentLang];
  try {
    await navigator.clipboard.writeText(val);
    showToast(t.toastCopied(label, val));
  } catch {
    showToast(`${label}: ${val}`);
  }
}

/* ---------- Bootstrap ---------- */

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  const emailBtn = document.getElementById('copyEmail');
  const waBtn = document.getElementById('copyWhatsapp');
  const wcBtn = document.getElementById('copyWechat');

  emailBtn.textContent = DATAVANTA_CONFIG.email;
  waBtn.textContent = DATAVANTA_CONFIG.whatsappDisplay;
  wcBtn.textContent = DATAVANTA_CONFIG.wechatId;

  emailBtn.addEventListener('click', () => copyChannel(CONTENT[currentLang].chEmail, DATAVANTA_CONFIG.email));
  waBtn.addEventListener('click', () => copyChannel(CONTENT[currentLang].chWhatsapp, DATAVANTA_CONFIG.whatsappDisplay));
  wcBtn.addEventListener('click', () => copyChannel(CONTENT[currentLang].chWechat, DATAVANTA_CONFIG.wechatId));

  // Language switcher
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.setLang));
  });

  // Mobile Menu + Backdrop Scrim
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  const navBackdrop = document.getElementById('navBackdrop');
  const closeMenu = () => {
    navLinks.classList.remove('is-open');
    navBackdrop?.classList.remove('is-open');
    menuBtn.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  };
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navBackdrop?.classList.toggle('is-open', open);
    menuBtn.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  navBackdrop?.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
      closeMenu();
    }
  });

  // Clean Scroll-Spy for Sticky Header
  const spyLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'))
    .filter((a) => !a.classList.contains('nav-mobile-cta'));
  const spyTargets = spyLinks
    .map((link) => ({ link, el: document.getElementById(link.getAttribute('href').slice(1)) }))
    .filter((t) => t.el);

  const updateSpy = () => {
    const clear = () => spyLinks.forEach((l) => l.classList.remove('is-active'));
    if (window.scrollY < 200) {
      clear();
      return;
    }
    let active = null;
    for (const item of spyTargets) {
      const r = item.el.getBoundingClientRect();
      if (r.top <= 150 && r.bottom > 150) {
        active = item.link;
        break;
      }
    }
    clear();
    if (active) active.classList.add('is-active');
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateSpy();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
  updateSpy();

  // Form Submission (Email)
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const t = CONTENT[currentLang];
    const name = document.getElementById('fName').value.trim();
    const emailInput = document.getElementById('fEmail');
    const brief = document.getElementById('fBrief').value.trim();

    if (!name || !emailInput.value.trim() || !emailInput.checkValidity() || !brief) {
      showToast(t.toastMissing);
      return;
    }

    const company = document.getElementById('fCompany').value.trim() || name;
    const subject = encodeURIComponent(`AI Data Project Inquiry — ${company}`);
    const body = encodeURIComponent(getFormBrief());
    window.location.href = `mailto:${DATAVANTA_CONFIG.email}?subject=${subject}&body=${body}`;
    showToast(t.toastEmailOpen);
  });

  // WhatsApp Handoff
  document.getElementById('btnWhatsapp').addEventListener('click', () => {
    const text = encodeURIComponent(getFormBrief());
    window.open(`https://wa.me/${DATAVANTA_CONFIG.whatsappNumber}?text=${text}`, '_blank', 'noopener');
    showToast(CONTENT[currentLang].toastWaOpen);
  });

  // WeChat Copy Handoff
  document.getElementById('btnWechat').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(getFormBrief());
      showToast(CONTENT[currentLang].toastWechatCopied(DATAVANTA_CONFIG.wechatId));
    } catch {
      showToast(`WeChat ID: ${DATAVANTA_CONFIG.wechatId}`);
    }
  });

  // Initial render
  applyLanguage(currentLang);
});
