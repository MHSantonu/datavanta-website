/* ==========================================================================
   DATAVANTA — Interactive Modules & Conversational Conversion Flow
   Edit DATAVANTA_CONFIG below before publishing with real contact details.
   ========================================================================== */

const DATAVANTA_CONFIG = {
  brandName: 'DATAVANTA',
  email: 'hello@datavanta.com',          // Replace with real business email
  whatsappDisplay: '+880 1XXX-XXXXXX',   // Display format
  whatsappNumber: '8801000000000',       // Digits only with country code for wa.me link
  wechatId: 'datavanta_ops'              // Replace with real WeChat ID
};

/* ---------- Data Models ---------- */

const SERVICES = [
  {
    id: 'annotation',
    title: 'AI Data Annotation',
    short: 'Text, vision, OCR & agent tasks',
    pill: 'Multi-Modal Labeling',
    pitch: 'For ML teams who need clean, guideline-compliant training datasets across text, images, documents, and AI agent workflows.',
    deliverables: [
      'Text classification, NER, intent & sentiment tagging',
      'Image bounding boxes, polygons & video frame labeling',
      'Regional OCR transcription & structured document extraction',
      'AI agent trajectory & multi-step task labeling'
    ],
    formats: ['JSON / JSONL', 'COCO', 'CSV / TSV', 'YOLO', 'CoNLL'],
    useCase: 'Ideal for fintech OCR, regional e-commerce search, conversational NLU, and multimodal agent training.'
  },
  {
    id: 'audio',
    title: 'Audio & Speech Data',
    short: 'ASR transcription, TTS & validation',
    pill: 'Speech & Acoustic Ops',
    pitch: 'For voice AI and speech recognition teams building accurate models for South & Southeast Asian accents and noisy real-world environments.',
    deliverables: [
      'Verbatim & normalized ASR transcription with timestamps',
      'Speaker diarization, overlap & acoustic noise tagging',
      'Scripted & conversational TTS voice recording collection',
      'Audio clipping, SNR & pronunciation quality inspection'
    ],
    formats: ['WAV / FLAC', 'JSON Timestamps', 'SRT / VTT', 'TextGrid'],
    useCase: 'Ideal for call-center voicebots, regional voice assistants, and low-resource speech recognition.'
  },
  {
    id: 'language',
    title: 'Language Services',
    short: 'Linguistic review & localization',
    pill: 'Native Fluency',
    pitch: 'For product teams localizing AI interfaces, prompts, and datasets where cultural nuance matters more than literal translation.',
    deliverables: [
      'Native linguistic review & cultural adaptation',
      'Multilingual prompt & parallel corpus collection',
      'UI, chatbot & knowledge-base localization',
      'Code-mixed (Banglish / Hinglish) language validation'
    ],
    formats: ['XLIFF', 'JSON i18n', 'CSV', 'TMX'],
    useCase: 'Ideal for global AI apps expanding into Bangladesh, India, Pakistan, and Indonesia.'
  },
  {
    id: 'evaluation',
    title: 'AI Evaluation (RLHF)',
    short: 'Human feedback & model ranking',
    pill: 'Human-in-the-Loop',
    pitch: 'For LLM and generative AI teams measuring real-world helpfulness, factual accuracy, tone, and safety in regional languages.',
    deliverables: [
      'Side-by-side response preference ranking (A vs. B)',
      'Rubric-based scoring (accuracy, tone, instruction-following)',
      'Red-teaming, hallucination & cultural safety checks',
      'High-quality SFT prompt-response writing & rewriting'
    ],
    formats: ['JSONL (RLHF)', 'Rubric CSV', 'Custom Tooling'],
    useCase: 'Ideal for post-training alignment, multilingual LLM benchmarks, and production response audits.'
  },
  {
    id: 'qa',
    title: 'Quality Assurance',
    short: 'Dataset audits & guideline design',
    pill: 'Zero-Fluff QA',
    pitch: 'For data vendors and AI teams who already have raw or vendor-labeled data and need an independent accuracy audit.',
    deliverables: [
      'Multi-tier annotation review & Inter-Annotator Agreement (IAA)',
      'Systematic error taxonomy & root-cause analysis',
      'Edge-case documentation & annotation guideline refinement',
      'Pre-delivery schema, completeness & formatting validation'
    ],
    formats: ['QA Audit Report', 'Error Taxonomy Sheet', 'Cleaned Dataset'],
    useCase: 'Ideal for rescuing noisy datasets or establishing a golden benchmark before scaling.'
  },
  {
    id: 'workforce',
    title: 'Workforce & Training',
    short: 'Dedicated project pods & ops',
    pill: 'Flexible Teams',
    pitch: 'For growing AI projects that need vetted regional contributors onboarded, trained, and coordinated around changing sprint scopes.',
    deliverables: [
      'Language-specific contributor sourcing & screening tests',
      'Structured guideline onboarding & calibration workshops',
      'Dedicated project coordination & daily throughput tracking',
      'Flexible scaling from pilot pods to ongoing production'
    ],
    formats: ['Weekly Ops Reports', 'SLA Dashboard', 'Direct PM Channel'],
    useCase: 'Ideal for AI startups and data vendors needing a reliable regional delivery partner.'
  }
];

const PORTFOLIO_ITEMS = [
  {
    id: 'case-nlp',
    category: 'nlp',
    serviceName: 'AI Data Annotation',
    tag: 'Text & NLP',
    title: 'Bengali–English Code-Mixed NLU',
    desc: 'Handling real-world customer messages that mix Bengali script, Banglish, and English product terms.',
    format: 'JSONL',
    useCase: 'E-commerce Support AI',
    qaStandard: 'Dual-pass + Adjudication',
    rawLabel: 'Raw Input',
    annotatedLabel: 'Annotated JSON',
    rawContent: `"Amar order #4821 এখনও আসেনি, please Dhaka delivery update দিন urgent!"`,
    annotatedContent: `{
  "language": ["bn-Latn", "bn-Beng", "en"],
  "intent": "delivery_status_inquiry",
  "urgency": "high",
  "sentiment": "frustrated",
  "entities": [
    { "text": "#4821", "label": "ORDER_ID" },
    { "text": "Dhaka", "label": "LOCATION" }
  ]
}`
  },
  {
    id: 'case-audio',
    category: 'audio',
    serviceName: 'Audio & Speech Data',
    tag: 'Audio & Speech',
    title: 'Regional ASR Transcription & Acoustic Tags',
    desc: 'Timestamped speech transcription preserving regional dialect pronunciation alongside non-speech markers.',
    format: 'JSON + WAV',
    useCase: 'Voice Assistant / Call Center',
    qaStandard: 'Audio-to-Text Audit',
    rawLabel: 'Raw Audio Stream',
    annotatedLabel: 'Labeled Transcript',
    rawContent: `File: bn_call_0194.wav (16kHz · Mono · 00:06.4)
Environment: Mild street background noise, overlapping speech at 00:03.8
Status: Unsegmented raw audio recording`,
    annotatedContent: `[00:00.2 – 00:03.5] [spk_1] "হ্যালো, আমি আমার একাউন্টের পিন রিসেট করতে চাই।"
[00:03.6 – 00:04.1] [noise: traffic_horn]
[00:04.2 – 00:06.2] [spk_2] "জি অবশ্যই, আপনার রেজিস্টার্ড নম্বরটি বলবেন?"`
  },
  {
    id: 'case-eval',
    category: 'eval',
    serviceName: 'AI Evaluation (RLHF)',
    tag: 'AI Evaluation',
    title: 'Multilingual LLM Preference Ranking (RLHF)',
    desc: 'Evaluating two model responses in Hindi/English for factual accuracy, natural tone, and helpfulness.',
    format: 'RLHF JSONL',
    useCase: 'LLM Post-Training Alignment',
    qaStandard: 'Rubric + Rationale Check',
    rawLabel: 'Prompt & Models',
    annotatedLabel: 'Human Evaluation',
    rawContent: `Prompt: "UPI transaction fail hone par refund kitne din mein aata hai?"
Model A: Gives generic global credit card timeline (7–14 days).
Model B: Explains RBI T+1 auto-reversal rule clearly in natural Hinglish.`,
    annotatedContent: `{
  "preferred_model": "Model B",
  "scores": { "accuracy": 5, "cultural_fit": 5, "clarity": 5 },
  "rationale": "Model B accurately cites local T+1 UPI reversal rules in natural tone; Model A gives inaccurate generic advice."
}`
  },
  {
    id: 'case-ocr',
    category: 'ocr',
    serviceName: 'AI Data Annotation',
    tag: 'Document & OCR',
    title: 'South Asian Receipt & Invoice Extraction',
    desc: 'Converting noisy, bilingual printed/handwritten retail receipts into clean, validated key-value schemas.',
    format: 'Structured JSON',
    useCase: 'Fintech & Expense Automation',
    qaStandard: 'Field-Level Verification',
    rawLabel: 'Raw OCR Output',
    annotatedLabel: 'Validated Schema',
    rawContent: `SHAPNO SUPER SHOP - DHANMONDI
Date: 14/02/26  Inv# 90211
Miniket Rice 5kg .... 385.00
VAT (5%) ............  19.25
TOTAL BDT ........... 404.25`,
    annotatedContent: `{
  "merchant": "Shwapno Super Shop",
  "branch": "Dhanmondi",
  "invoice_no": "90211",
  "currency": "BDT",
  "subtotal": 385.00,
  "tax": 19.25,
  "total": 404.25,
  "verified": true
}`
  }
];

const LANGUAGES = [
  {
    id: 'bn',
    native: 'বাংলা',
    name: 'Bengali',
    tier: 'Core',
    isCore: true,
    codes: 'bn-BD · bn-IN · Banglish',
    nuance: 'Strong in-house native capability covering standard Dhaka and Kolkata registers, regional dialects, and everyday Bengali–English code-mixing.',
    tasks: ['ASR & TTS Speech', 'NLU / NER Annotation', 'RLHF & LLM Eval', 'OCR & Localization'],
    readiness: 'Immediate pilot readiness with core reviewers and linguistic QA leads.'
  },
  {
    id: 'hi',
    native: 'हिन्दी',
    name: 'Hindi',
    tier: 'Core',
    isCore: true,
    codes: 'hi-IN · Hinglish',
    nuance: 'Native Devanagari and Romanized Hinglish fluency for conversational AI, voicebots, and regional e-commerce or fintech datasets.',
    tasks: ['Text & Sentiment Labeling', 'ASR Transcription', 'RLHF Evaluation', 'Translation & QA'],
    readiness: 'Immediate pilot readiness with scalable contributor pools.'
  },
  {
    id: 'en',
    native: 'English',
    name: 'English',
    tier: 'Project Support',
    isCore: true,
    codes: 'en-US · en-GB · en-IN',
    nuance: 'Used for cross-border guideline alignment, QA documentation, English prompt evaluation, and South Asian accented English ASR.',
    tasks: ['Guideline Design', 'Prompt & Output Eval', 'Accented English ASR', 'QA Audits'],
    readiness: 'Available continuously across all project operations.'
  },
  {
    id: 'ur',
    native: 'اردو',
    name: 'Urdu',
    tier: 'Partner Network',
    isCore: false,
    codes: 'ur-PK · ur-IN · Roman Urdu',
    nuance: 'Delivered through vetted partner linguists fluent in Nastaliq script and Roman Urdu for conversational NLP and speech projects.',
    tasks: ['Multilingual Annotation', 'ASR Transcription', 'Linguistic Review', 'Content Evaluation'],
    readiness: 'Arranged quickly via vetted partner resources based on project scope.'
  },
  {
    id: 'id',
    native: 'Bahasa Indonesia',
    name: 'Indonesian',
    tier: 'Partner Network',
    isCore: false,
    codes: 'id-ID',
    nuance: 'Regional partner coverage supporting formal and colloquial Indonesian for Southeast Asian AI products and customer support models.',
    tasks: ['Text Classification', 'Localization & QA', 'Speech Validation', 'AI Evaluation'],
    readiness: 'Arranged via partner network with central DATAVANTA QA oversight.'
  },
  {
    id: 'custom',
    native: '+ Other',
    name: 'On-Demand',
    tier: 'Custom',
    isCore: false,
    codes: 'Custom Scope',
    nuance: 'Need Tamil, Marathi, Malay, Nepali, or another regional language? We can source and calibrate contributors through our extended network.',
    tasks: ['Custom Sourcing', 'Pilot Feasibility Check', 'Dedicated QA Setup'],
    readiness: 'Share your target language in the Scope Builder for a 24–48 hour feasibility check.'
  }
];

const PROCESS_STEPS = [
  {
    num: 'STEP 01',
    title: 'Understand',
    short: 'Align on goals, edge cases & output schema.',
    detail: 'We review your annotation guidelines, target languages, volume, and target schema (JSON, COCO, WAV, etc.) to catch ambiguities before labeling starts.',
    deliverable: 'Project Scope Sheet + Edge-Case Clarification Notes'
  },
  {
    num: 'STEP 02',
    title: 'Pilot Batch',
    short: 'Validate quality on 50–100 real samples.',
    detail: 'Before full production, we run a focused pilot batch so your ML engineers can inspect real outputs, give feedback, and lock in exact quality expectations.',
    deliverable: 'Annotated Pilot Sample + Accuracy Alignment Call'
  },
  {
    num: 'STEP 03',
    title: 'Calibrate',
    short: 'Assemble & train vetted native contributors.',
    detail: 'We onboard screened native contributors, walk them through approved examples and tricky edge cases, and require qualification tests before live access.',
    deliverable: 'Calibrated Contributor Pod + Dedicated PM Channel'
  },
  {
    num: 'STEP 04',
    title: 'Execute',
    short: 'Structured production with steady visibility.',
    detail: 'Tasks move through structured batches with clear daily pacing, ongoing edge-case Q&A, and transparent progress updates via Email, WhatsApp, or WeChat.',
    deliverable: 'Milestone Batch Deliveries + Progress Updates'
  },
  {
    num: 'STEP 05',
    title: 'Validate',
    short: 'Multi-tier QA review & schema verification.',
    detail: 'Independent reviewers audit samples for linguistic nuance, consistency, and strict file formatting—ensuring data drops straight into your training pipeline.',
    deliverable: 'Final QA-Verified Dataset + Error Summary'
  }
];

const FAQS = [
  {
    q: 'Can we start with a small test or pilot batch before committing?',
    a: 'Yes—in fact, we recommend it. Starting with a small 50–100 sample pilot lets both teams align on edge cases, formatting, and quality expectations with minimal risk before scaling.'
  },
  {
    q: 'How do you handle data confidentiality and NDA requirements?',
    a: 'We sign mutual NDAs prior to receiving any proprietary datasets or guidelines. Access is restricted strictly to project-assigned contributors and reviewers on a need-to-know basis.'
  },
  {
    q: 'Which annotation tools and file formats do you support?',
    a: 'We can work directly inside your preferred platform (Label Studio, Labelbox, Scale/custom internal tools) or deliver structured exports in JSON/JSONL, CSV, COCO, YOLO, WAV/FLAC, and SRT.'
  },
  {
    q: 'How fast can you assemble a team for a new project?',
    a: 'For core Bengali, Hindi, and English workflows, pilot calibration typically begins within 48–72 hours after guidelines are finalized. Partner-network languages are confirmed individually based on scope.'
  },
  {
    q: 'How do we communicate during an active project?',
    a: 'You get direct access to a dedicated project coordinator over Email, WhatsApp, or WeChat—whichever fits your engineering or vendor management team best.'
  }
];

const SCOPE_STAGES = [
  { id: 'pilot', title: 'Start with a Pilot Batch', sub: 'Recommended · 50–100 sample quality test' },
  { id: 'ongoing', title: 'Ongoing Monthly Pipeline', sub: 'Recurring weekly or monthly data deliveries' },
  { id: 'onetime', title: 'One-Time Dataset Build', sub: 'Fixed volume collection or annotation project' },
  { id: 'exploring', title: 'Just Exploring / Pricing', sub: 'Checking language availability & estimates' }
];

/* ---------- App State ---------- */

const state = {
  previewTab: 'nlp',
  asrPlaying: false,
  asrTimer: null,
  asrStep: 0,
  activeService: 'annotation',
  portfolioFilter: 'all',
  portfolioModes: { 'case-nlp': 'annotated', 'case-audio': 'annotated', 'case-eval': 'annotated', 'case-ocr': 'annotated' },
  activeLanguage: 'bn',
  activeProcess: 0,
  scopeStep: 1,
  selectedServices: ['AI Data Annotation'],
  selectedLanguages: ['Bengali'],
  otherLanguageText: '',
  selectedStage: 'Start with a Pilot Batch'
};

/* ---------- Utilities ---------- */

let toastTimeout = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

/* ---------- 1. Hero Live Data Preview ---------- */

const ASR_WORDS = [
  { text: 'হ্যালো,', tag: false },
  { text: 'আমি', tag: false },
  { text: 'ঢাকা', tag: false },
  { text: 'থেকে', tag: false },
  { text: 'বলছি', tag: false },
  { text: '[noise: street]', tag: true },
  { text: 'আমার', tag: false },
  { text: 'অর্ডার', tag: false },
  { text: 'আপডেট', tag: false },
  { text: 'দরকার।', tag: false }
];

const WAVE_HEIGHTS = [28, 52, 74, 44, 88, 62, 35, 92, 70, 48, 82, 56, 40, 68, 95, 58, 42, 76, 60, 34, 50, 72, 44, 30];

function stopAsrPlayback() {
  state.asrPlaying = false;
  if (state.asrTimer) {
    clearInterval(state.asrTimer);
    state.asrTimer = null;
  }
}

function renderHeroPreview() {
  stopAsrPlayback();
  const body = document.getElementById('previewBody');
  const badge = document.getElementById('previewBadge');
  if (!body || !badge) return;

  if (state.previewTab === 'nlp') {
    badge.textContent = 'IAA 99.1%';
    body.innerHTML = `
      <div>
        <div class="preview-label">Code-Mixed Bengali–English · NER &amp; Intent</div>
        <div class="annotated-sentence">
          "অর্ডারটা <span class="ent ent--time">কালকে <small>TIME</small></span>
          <span class="ent ent--loc">ঢাকায় <small>LOC</small></span> deliver হবে, কিন্তু
          <span class="ent ent--issue">payment link কাজ করছে না <small>ISSUE</small></span>"
        </div>
      </div>
      <div>
        <div class="preview-label">Structured Output (JSON)</div>
        <pre class="code-snippet">{
  "lang": ["bn", "en"],
  "intent": "payment_failure",
  "sentiment": "negative",
  "qa_verified": true
}</pre>
      </div>
      <div class="preview-footer">
        <span>Sample Preview</span>
        <span>bn-BD · Dual-Pass QA</span>
      </div>
    `;
  } else if (state.previewTab === 'asr') {
    badge.textContent = 'WER < 2.1%';
    state.asrStep = 0;
    const barsHtml = WAVE_HEIGHTS.map((h, i) => `<span class="wave-bar" data-bar="${i}" style="height:${h}%"></span>`).join('');
    const wordsHtml = ASR_WORDS.map((w, i) =>
      w.tag
        ? `<span class="asr-tag" data-word="${i}">${w.text}</span>`
        : `<span class="asr-word" data-word="${i}">${w.text}</span>`
    ).join(' ');

    body.innerHTML = `
      <div>
        <div class="preview-label">Simulated Speech Sample · bn-BD · 16kHz</div>
        <div class="asr-player">
          <div class="asr-controls">
            <button type="button" class="play-btn" id="asrPlayBtn" aria-label="Play simulated transcript sync">▶</button>
            <div class="waveform" id="asrWaveform">${barsHtml}</div>
            <span class="asr-time" id="asrTime">00:00.0</span>
          </div>
          <div class="asr-transcript" id="asrTranscript">${wordsHtml}</div>
        </div>
      </div>
      <div class="preview-footer">
        <span>Tap play for sync</span>
        <span>Speaker + Noise Tags</span>
      </div>
    `;

    const playBtn = document.getElementById('asrPlayBtn');
    playBtn.addEventListener('click', toggleAsrSimulation);
  } else {
    badge.textContent = 'Human Rubric';
    body.innerHTML = `
      <div>
        <div class="preview-label">RLHF Response Comparison · Regional Context</div>
        <div class="rlhf-grid">
          <div class="rlhf-box">
            <div class="rlhf-head"><span>Model A</span><span>3.1 / 5</span></div>
            Literal translation with awkward phrasing and missing local currency context.
          </div>
          <div class="rlhf-box rlhf-box--winner">
            <div class="rlhf-head"><span>Model B</span><span class="rlhf-winner-tag">Preferred ✓</span></div>
            Natural Bengali tone, accurate regional steps, and polite closing.
          </div>
        </div>
      </div>
      <div style="display:grid;gap:8px">
        <div class="rubric-row"><span>Accuracy</span><div class="rubric-bar"><div class="rubric-fill" style="width:96%"></div></div><span>5/5</span></div>
        <div class="rubric-row"><span>Cultural Nuance</span><div class="rubric-bar"><div class="rubric-fill" style="width:92%"></div></div><span>5/5</span></div>
        <div class="rubric-row"><span>Safety &amp; Tone</span><div class="rubric-bar"><div class="rubric-fill" style="width:100%"></div></div><span>5/5</span></div>
      </div>
      <div class="preview-footer">
        <span>Human Evaluator Rationale Logged</span>
        <span>JSONL Ready</span>
      </div>
    `;
  }
}

function toggleAsrSimulation() {
  const playBtn = document.getElementById('asrPlayBtn');
  const timeEl = document.getElementById('asrTime');
  if (!playBtn) return;

  if (state.asrPlaying) {
    stopAsrPlayback();
    playBtn.textContent = '▶';
    return;
  }

  state.asrPlaying = true;
  playBtn.textContent = '❚❚';
  const totalSteps = ASR_WORDS.length;

  // Reset visual state cleanly when starting a fresh play
  if (state.asrStep === 0) {
    document.querySelectorAll('#asrWaveform .wave-bar').forEach((b) => b.classList.remove('is-played'));
    document.querySelectorAll('#asrTranscript [data-word]').forEach((w) => w.classList.remove('is-active'));
  }

  const updateVisual = () => {
    const bars = document.querySelectorAll('#asrWaveform .wave-bar');
    const words = document.querySelectorAll('#asrTranscript [data-word]');
    const ratio = (state.asrStep + 1) / totalSteps;
    const filledBars = Math.round(ratio * bars.length);

    bars.forEach((b, i) => b.classList.toggle('is-played', i < filledBars));
    words.forEach((w, i) => w.classList.toggle('is-active', i === state.asrStep));
    if (timeEl) {
      const secs = ((state.asrStep + 1) * 0.42).toFixed(1).padStart(4, '0');
      timeEl.textContent = `00:${secs}`;
    }

    state.asrStep++;
    if (state.asrStep >= totalSteps) {
      stopAsrPlayback();
      playBtn.textContent = '↻';
      state.asrStep = 0;
    }
  };

  updateVisual();
  state.asrTimer = setInterval(updateVisual, 450);
}

/* ---------- 2. Services Explorer ---------- */

function renderServices() {
  const nav = document.getElementById('serviceNav');
  const detail = document.getElementById('serviceDetail');
  if (!nav || !detail) return;

  nav.innerHTML = SERVICES.map((s) => `
    <button type="button" class="service-tab ${s.id === state.activeService ? 'is-active' : ''}" role="tab" aria-selected="${s.id === state.activeService}" data-service="${s.id}">
      <span>
        <span class="service-tab-title">${s.title}</span>
        <span class="service-tab-sub">${s.short}</span>
      </span>
      <span aria-hidden="true">→</span>
    </button>
  `).join('');

  const active = SERVICES.find((s) => s.id === state.activeService) || SERVICES[0];
  detail.innerHTML = `
    <div class="service-detail-top">
      <div>
        <h3>${active.title}</h3>
      </div>
      <span class="service-pill">${active.pill}</span>
    </div>
    <p class="service-pitch">${active.pitch}</p>
    <div class="service-columns">
      <div>
        <div class="preview-label">Core Deliverables</div>
        <ul class="detail-list">
          ${active.deliverables.map((d) => `<li>${d}</li>`).join('')}
        </ul>
      </div>
      <div>
        <div class="preview-label">Supported Output Formats</div>
        <div class="format-chips">
          ${active.formats.map((f) => `<span class="format-chip">${f}</span>`).join('')}
        </div>
        <div class="preview-label">Best Fit</div>
        <div class="service-usecase">${active.useCase}</div>
      </div>
    </div>
    <div class="service-detail-actions">
      <button type="button" class="btn btn--primary btn--sm" id="addServiceToScope">+ Add "${active.title}" to My Scope</button>
      <a class="btn btn--ghost" href="#portfolio">See sample output ↓</a>
    </div>
  `;

  nav.querySelectorAll('.service-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeService = btn.dataset.service;
      renderServices();
    });
  });

  const addBtn = document.getElementById('addServiceToScope');
  if (addBtn) {
    addBtn.addEventListener('click', () => addServiceToScope(active.title));
  }

  // Mobile-native inline Services Accordion
  const accordion = document.getElementById('serviceAccordion');
  if (accordion) {
    accordion.innerHTML = SERVICES.map((s) => {
      const isOpen = s.id === state.activeService;
      return `
        <article class="acc-card ${isOpen ? 'is-open' : ''}">
          <button type="button" class="acc-trigger" aria-expanded="${isOpen}" data-acc-service="${s.id}">
            <span>
              <span class="acc-title">${s.title}</span>
              <span class="acc-sub">${s.short}</span>
            </span>
            <span class="acc-chevron" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </span>
          </button>
          <div class="acc-panel">
            <div style="margin-bottom:12px"><span class="service-pill">${s.pill}</span></div>
            <p class="service-pitch">${s.pitch}</p>
            <div class="service-columns">
              <div>
                <div class="preview-label">Core Deliverables</div>
                <ul class="detail-list">
                  ${s.deliverables.map((d) => `<li>${d}</li>`).join('')}
                </ul>
              </div>
              <div>
                <div class="preview-label">Supported Output Formats</div>
                <div class="format-chips">
                  ${s.formats.map((f) => `<span class="format-chip">${f}</span>`).join('')}
                </div>
                <div class="preview-label">Best Fit</div>
                <div class="service-usecase">${s.useCase}</div>
              </div>
            </div>
            <div class="service-detail-actions">
              <button type="button" class="btn btn--primary btn--sm" data-acc-add="${s.title}">+ Add "${s.title}" to My Scope</button>
              <a class="btn btn--ghost" href="#portfolio" style="justify-content:center">See sample output ↓</a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    accordion.querySelectorAll('[data-acc-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.accService;
        state.activeService = state.activeService === id ? '' : id;
        renderServices();
      });
    });

    accordion.querySelectorAll('[data-acc-add]').forEach((btn) => {
      btn.addEventListener('click', () => addServiceToScope(btn.dataset.accAdd));
    });
  }
}

function addServiceToScope(title) {
  if (!state.selectedServices.includes(title)) {
    state.selectedServices.push(title);
  }
  renderScopeOptions();
  updateScopeSummary();
  document.getElementById('scope').scrollIntoView({ behavior: 'smooth' });
  showToast(`Added "${title}" to your project scope.`);
}

/* ---------- 3. Interactive Portfolio ("Proof of Precision") ---------- */

function renderPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;

  const visibleCount = PORTFOLIO_ITEMS.filter(
    (item) => state.portfolioFilter === 'all' || item.category === state.portfolioFilter
  ).length;
  grid.classList.toggle('is-single', visibleCount === 1);

  grid.innerHTML = PORTFOLIO_ITEMS.map((item) => {
    const mode = state.portfolioModes[item.id] || 'annotated';
    const isHidden = state.portfolioFilter !== 'all' && item.category !== state.portfolioFilter;
    const content = mode === 'raw' ? item.rawContent : item.annotatedContent;

    return `
      <article class="case-card ${isHidden ? 'is-hidden' : ''}" data-category="${item.category}">
        <div class="case-meta">
          <span class="case-tag">${item.tag}</span>
          <span class="case-sample-label">CAPABILITY SAMPLE</span>
        </div>
        <div>
          <h3>${item.title}</h3>
          <p class="case-desc">${item.desc}</p>
        </div>
        <div class="case-inspector">
          <div class="inspector-bar">
            <div class="inspector-toggle" role="group" aria-label="Toggle raw or structured view">
              <button type="button" class="inspector-btn ${mode === 'raw' ? 'is-active' : ''}" data-case="${item.id}" data-mode="raw">${item.rawLabel}</button>
              <button type="button" class="inspector-btn ${mode === 'annotated' ? 'is-active' : ''}" data-case="${item.id}" data-mode="annotated">${item.annotatedLabel}</button>
            </div>
            <span class="inspector-format">${item.format}</span>
          </div>
          <div class="inspector-view">
            <pre>${escapeHtml(content)}</pre>
          </div>
        </div>
        <div class="case-specs">
          <div class="spec-item"><span>Use Case</span><strong>${item.useCase}</strong></div>
          <div class="spec-item"><span>Delivery</span><strong>${item.format}</strong></div>
          <div class="spec-item"><span>QA Layer</span><strong>${item.qaStandard}</strong></div>
        </div>
        <div class="case-footer-cta">
          <button type="button" class="btn btn--ghost btn--sm" data-request-service="${item.serviceName}">Request similar pilot →</button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.inspector-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.portfolioModes[btn.dataset.case] = btn.dataset.mode;
      renderPortfolio();
    });
  });

  grid.querySelectorAll('[data-request-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const srv = btn.dataset.requestService;
      if (!state.selectedServices.includes(srv)) {
        state.selectedServices.push(srv);
      }
      renderScopeOptions();
      updateScopeSummary();
      document.getElementById('scope').scrollIntoView({ behavior: 'smooth' });
      showToast(`Pre-selected "${srv}" for your pilot inquiry.`);
    });
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* ---------- 4. Interactive Language Explorer ---------- */

function renderLanguages() {
  const chips = document.getElementById('languageChips');
  const panel = document.getElementById('languagePanel');
  if (!chips || !panel) return;

  chips.innerHTML = LANGUAGES.map((l) => `
    <button type="button" class="lang-btn ${l.id === state.activeLanguage ? 'is-active' : ''}" role="tab" aria-selected="${l.id === state.activeLanguage}" data-lang="${l.id}">
      <span class="lang-native">${l.native}</span>
      <span class="lang-meta">
        <span>${l.name}</span>
        <span class="lang-tier ${l.isCore ? 'lang-tier--core' : ''}">${l.tier}</span>
      </span>
    </button>
  `).join('');

  const active = LANGUAGES.find((l) => l.id === state.activeLanguage) || LANGUAGES[0];
  panel.innerHTML = `
    <div class="lang-panel-head">
      <h3>${active.name} <span class="lang-native-inline">· ${active.native}</span></h3>
      <span class="lang-codes">${active.codes}</span>
    </div>
    <div class="lang-detail-grid">
      <div class="lang-detail-block">
        <h4>Linguistic &amp; Regional Coverage</h4>
        <p>${active.nuance}</p>
      </div>
      <div class="lang-detail-block">
        <h4>Available Workflows</h4>
        <div class="format-chips" style="margin:6px 0 0">
          ${active.tasks.map((t) => `<span class="format-chip">${t}</span>`).join('')}
        </div>
      </div>
      <div class="lang-detail-block">
        <h4>Operational Readiness</h4>
        <p>${active.readiness}</p>
      </div>
    </div>
  `;

  chips.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeLanguage = btn.dataset.lang;
      renderLanguages();
    });
  });
}

/* ---------- 5. Interactive HITL Process ---------- */

function renderProcess() {
  const stepsEl = document.getElementById('processSteps');
  const detailEl = document.getElementById('processDetail');
  if (!stepsEl || !detailEl) return;

  stepsEl.innerHTML = PROCESS_STEPS.map((st, idx) => `
    <button type="button" class="step-card ${idx === state.activeProcess ? 'is-active' : ''}" role="tab" aria-selected="${idx === state.activeProcess}" data-step-idx="${idx}">
      <div class="step-num">${st.num}</div>
      <h3>${st.title}</h3>
      <p>${st.short}</p>
    </button>
  `).join('');

  const active = PROCESS_STEPS[state.activeProcess];
  detailEl.innerHTML = `
    <div>
      <div class="preview-label">${active.num} · ${active.title}</div>
      <p style="margin:0;color:var(--ink-secondary);font-size:15px">${active.detail}</p>
    </div>
    <div class="process-deliverable">
      <div class="preview-label" style="margin-bottom:4px">What You Receive</div>
      <strong style="font-size:14.5px;color:var(--ink-primary)">${active.deliverable}</strong>
    </div>
  `;

  stepsEl.querySelectorAll('.step-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeProcess = Number(btn.dataset.stepIdx);
      renderProcess();
    });
  });
}

/* ---------- 6. Conversational Scope & Pilot Builder ---------- */

function renderScopeOptions() {
  const srvEl = document.getElementById('scopeServiceOptions');
  const langEl = document.getElementById('scopeLanguageOptions');
  const stageEl = document.getElementById('scopeStageOptions');
  if (!srvEl || !langEl || !stageEl) return;

  srvEl.innerHTML = SERVICES.map((s) => {
    const selected = state.selectedServices.includes(s.title);
    return `
      <button type="button" class="option-pill ${selected ? 'is-selected' : ''}" data-scope-srv="${s.title}">
        <strong>${s.title}</strong>
        <small>${s.short}</small>
      </button>
    `;
  }).join('');

  const langChoices = ['Bengali', 'Hindi', 'English', 'Urdu', 'Indonesian', 'Other / Multiple'];
  langEl.innerHTML = langChoices.map((lang) => {
    const selected = state.selectedLanguages.includes(lang);
    return `
      <button type="button" class="option-pill ${selected ? 'is-selected' : ''}" data-scope-lang="${lang}">
        <strong>${lang}</strong>
      </button>
    `;
  }).join('');

  stageEl.innerHTML = SCOPE_STAGES.map((st) => {
    const selected = state.selectedStage === st.title;
    return `
      <button type="button" class="option-pill ${selected ? 'is-selected' : ''}" data-scope-stage="${st.title}">
        <strong>${st.title}</strong>
        <small>${st.sub}</small>
      </button>
    `;
  }).join('');

  srvEl.querySelectorAll('[data-scope-srv]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.scopeSrv;
      if (state.selectedServices.includes(val)) {
        state.selectedServices = state.selectedServices.filter((x) => x !== val);
      } else {
        state.selectedServices.push(val);
      }
      renderScopeOptions();
      updateScopeSummary();
    });
  });

  langEl.querySelectorAll('[data-scope-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.scopeLang;
      if (state.selectedLanguages.includes(val)) {
        state.selectedLanguages = state.selectedLanguages.filter((x) => x !== val);
      } else {
        state.selectedLanguages.push(val);
      }
      renderScopeOptions();
      updateScopeSummary();
    });
  });

  const otherWrap = document.getElementById('otherLangWrap');
  if (otherWrap) {
    otherWrap.classList.toggle('is-visible', state.selectedLanguages.includes('Other / Multiple'));
  }

  stageEl.querySelectorAll('[data-scope-stage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedStage = btn.dataset.scopeStage;
      renderScopeOptions();
      updateScopeSummary();
    });
  });
}

function updateScopeStepUI() {
  document.querySelectorAll('.scope-step').forEach((el) => {
    el.classList.toggle('is-active', Number(el.dataset.step) === state.scopeStep);
  });

  document.querySelectorAll('#progressTrack .progress-seg').forEach((seg, i) => {
    seg.classList.toggle('is-done', i < state.scopeStep);
  });

  const label = document.getElementById('progressLabel');
  if (label) label.textContent = `Step ${state.scopeStep} of 4`;

  const prevBtn = document.getElementById('btnPrevStep');
  const nextBtn = document.getElementById('btnNextStep');
  if (prevBtn) prevBtn.style.visibility = state.scopeStep > 1 ? 'visible' : 'hidden';
  if (nextBtn) nextBtn.style.display = state.scopeStep < 4 ? 'inline-flex' : 'none';

  if (state.scopeStep === 4) updateScopeSummary();
}

function getFormattedLanguages() {
  const list = state.selectedLanguages.filter((l) => l !== 'Other / Multiple');
  if (state.selectedLanguages.includes('Other / Multiple')) {
    list.push(state.otherLanguageText.trim() || 'Other / Multiple');
  }
  return list.length ? list.join(', ') : 'To be discussed';
}

function updateScopeSummary() {
  const summaryEl = document.getElementById('scopeSummary');
  if (!summaryEl) return;
  const services = state.selectedServices.length ? state.selectedServices.join(', ') : 'To be discussed';
  const langs = getFormattedLanguages();
  summaryEl.innerHTML = `
    <div><strong>Services:</strong> ${escapeHtml(services)}</div>
    <div><strong>Languages:</strong> ${escapeHtml(langs)}</div>
    <div><strong>Starting Mode:</strong> ${escapeHtml(state.selectedStage)}</div>
  `;
}

function buildBriefText() {
  const name = document.getElementById('clientName').value.trim() || 'Not provided';
  const company = document.getElementById('clientCompany').value.trim() || 'Not provided';
  const email = document.getElementById('clientEmail').value.trim() || 'Not provided';
  const notes = document.getElementById('clientNotes').value.trim() || 'None';
  const services = state.selectedServices.length ? state.selectedServices.join(', ') : 'To be discussed';
  const langs = getFormattedLanguages();

  return [
    `Hello ${DATAVANTA_CONFIG.brandName} team,`,
    '',
    `Name: ${name}`,
    `Company: ${company}`,
    `Email: ${email}`,
    '',
    `Services Needed: ${services}`,
    `Target Languages: ${langs}`,
    `Engagement Mode: ${state.selectedStage}`,
    '',
    `Project Notes:`,
    notes
  ].join('\n');
}

/* ---------- 7. FAQ Accordion ---------- */

function renderFaq() {
  const list = document.getElementById('faqList');
  if (!list) return;

  list.innerHTML = FAQS.map((item, idx) => `
    <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
      <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
        <span>${item.q}</span>
        <span class="faq-icon" aria-hidden="true">+</span>
      </button>
      <div class="faq-answer">${item.a}</div>
    </div>
  `).join('');

  list.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.faq-item');
      const willOpen = !parent.classList.contains('is-open');
      list.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('is-open');
        el.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        parent.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ---------- Bootstrap ---------- */

document.addEventListener('DOMContentLoaded', () => {
  // Populate dynamic config values
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const emailEl = document.getElementById('displayEmail');
  const waEl = document.getElementById('displayWhatsapp');
  const wcEl = document.getElementById('displayWechat');
  if (emailEl) {
    emailEl.textContent = DATAVANTA_CONFIG.email;
    emailEl.addEventListener('click', () => copyDirectChannel('Email', DATAVANTA_CONFIG.email));
  }
  if (waEl) {
    waEl.textContent = DATAVANTA_CONFIG.whatsappDisplay;
    waEl.addEventListener('click', () => copyDirectChannel('WhatsApp', DATAVANTA_CONFIG.whatsappDisplay));
  }
  if (wcEl) {
    wcEl.textContent = DATAVANTA_CONFIG.wechatId;
    wcEl.addEventListener('click', () => copyDirectChannel('WeChat ID', DATAVANTA_CONFIG.wechatId));
  }

  // Custom Other Language Input
  const otherLangInput = document.getElementById('otherLangInput');
  if (otherLangInput) {
    otherLangInput.addEventListener('input', (e) => {
      state.otherLanguageText = e.target.value;
      updateScopeSummary();
    });
  }

  // Clickable Progress Bar Steps
  document.querySelectorAll('[data-jump-step]').forEach((seg) => {
    seg.addEventListener('click', () => {
      state.scopeStep = Number(seg.dataset.jumpStep);
      updateScopeStepUI();
    });
  });

  // Escape closes mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks && navLinks.classList.contains('is-open')) {
      closeMobileMenu();
    }
  });

  // Mobile Menu + Backdrop Scrim
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navBackdrop = document.getElementById('navBackdrop');
  const closeMobileMenu = () => {
    navLinks?.classList.remove('is-open');
    navBackdrop?.classList.remove('is-open');
    menuToggle?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  };
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navBackdrop?.classList.toggle('is-open', open);
      menuToggle.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileMenu));
    navBackdrop?.addEventListener('click', closeMobileMenu);
  }

  // Hero Preview Tabs
  document.querySelectorAll('.preview-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.preview-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      state.previewTab = tab.dataset.preview;
      renderHeroPreview();
    });
  });

  // Portfolio Filters
  document.querySelectorAll('#portfolioFilters .filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#portfolioFilters .filter-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.portfolioFilter = btn.dataset.filter;
      renderPortfolio();
    });
  });

  // Scope Builder Navigation
  const btnPrev = document.getElementById('btnPrevStep');
  const btnNext = document.getElementById('btnNextStep');
  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      if (state.scopeStep > 1) {
        state.scopeStep--;
        updateScopeStepUI();
      }
    });
  }
  if (btnNext) {
    btnNext.addEventListener('click', () => {
      if (state.scopeStep < 4) {
        state.scopeStep++;
        updateScopeStepUI();
      }
    });
  }

  // Scope Handoff Buttons + Proper Validation
  const nameInput = document.getElementById('clientName');
  const emailInput = document.getElementById('clientEmail');
  const errName = document.getElementById('errName');
  const errEmail = document.getElementById('errEmail');

  nameInput?.addEventListener('input', () => {
    nameInput.classList.remove('is-invalid');
    if (errName) errName.textContent = '';
  });
  emailInput?.addEventListener('input', () => {
    emailInput.classList.remove('is-invalid');
    if (errEmail) errEmail.textContent = '';
  });

  document.getElementById('btnSendEmail')?.addEventListener('click', () => {
    let valid = true;
    if (!nameInput.value.trim()) {
      nameInput.classList.add('is-invalid');
      if (errName) errName.textContent = 'Please enter your name.';
      valid = false;
    }
    if (!emailInput.value.trim() || !emailInput.checkValidity()) {
      emailInput.classList.add('is-invalid');
      if (errEmail) errEmail.textContent = 'Please enter a valid work email.';
      valid = false;
    }
    if (!valid) {
      (!nameInput.value.trim() ? nameInput : emailInput).focus();
      showToast('Please check the highlighted fields.');
      return;
    }
    const company = document.getElementById('clientCompany').value.trim() || nameInput.value.trim();
    const subject = encodeURIComponent(`AI Data Project Inquiry — ${company}`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${DATAVANTA_CONFIG.email}?subject=${subject}&body=${body}`;
    showToast('Opening your email app — or click the email on the left to copy.');
  });

  document.getElementById('btnSendWhatsapp')?.addEventListener('click', () => {
    const text = encodeURIComponent(buildBriefText());
    window.open(`https://wa.me/${DATAVANTA_CONFIG.whatsappNumber}?text=${text}`, '_blank', 'noopener');
    showToast('Opening WhatsApp with your project brief.');
  });

  document.getElementById('btnCopyWechat')?.addEventListener('click', async () => {
    const brief = buildBriefText();
    try {
      await navigator.clipboard.writeText(brief);
      showToast(`Brief copied! Add WeChat ID: ${DATAVANTA_CONFIG.wechatId} and paste.`);
    } catch {
      showToast(`WeChat ID: ${DATAVANTA_CONFIG.wechatId} — please copy your brief manually.`);
    }
  });

  // Initial Renders
  renderHeroPreview();
  renderServices();
  renderPortfolio();
  renderLanguages();
  renderProcess();
  renderScopeOptions();
  updateScopeStepUI();
  renderFaq();

  // Subtle Scroll Reveal & Active Nav Link Observer
  initObservers();
});

async function copyDirectChannel(label, value) {
  try {
    await navigator.clipboard.writeText(value);
    showToast(`${label} copied: ${value}`);
  } catch {
    showToast(`${label}: ${value}`);
  }
}

function initObservers() {
  // Accurate Scroll-Spy for Sticky Navigation
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'))
    .filter((a) => a.getAttribute('href') !== '#scope');

  const trackedSections = navLinks
    .map((link) => ({ link, el: document.getElementById(link.getAttribute('href').slice(1)) }))
    .filter((item) => item.el);

  const scopeEl = document.getElementById('scope');

  const updateActiveNav = () => {
    const clearAll = () => {
      navLinks.forEach((l) => {
        l.classList.remove('is-active');
        l.removeAttribute('aria-current');
      });
    };

    // At the Hero top, no nav item should be underlined
    if (window.scrollY < 240) {
      clearAll();
      return;
    }

    // If currently in #scope (CTA section), clear section links cleanly
    if (scopeEl) {
      const sr = scopeEl.getBoundingClientRect();
      if (sr.top <= 160 && sr.bottom > 160) {
        clearAll();
        return;
      }
    }

    let current = null;
    for (const item of trackedSections) {
      const rect = item.el.getBoundingClientRect();
      if (rect.top <= 160 && rect.bottom > 160) {
        current = item.link;
        break;
      }
    }

    clearAll();
    if (current) {
      current.classList.add('is-active');
      current.setAttribute('aria-current', 'location');
    }
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  updateActiveNav();
}
