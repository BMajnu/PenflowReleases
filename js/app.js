/* ==========================================================================
   Penflow AI Word v3.1.18 — Official Website Interactive Controller
   TechZone IT · Continuous Motion Graph Hero & Scroll-Reactive Live UI Stage
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PENFLOW_DATA;
  if (!DATA) return;

  const state = {
    lang: "en",
    shotIdx: 0,
    scanIdx: 0,
    pillar: 0,
    search: "",
    sampleCat: "all",
    sampleSearch: "",
    activeSampleId: null,
    featuresExpanded: false,
    compareExpanded: false,
    billing: "monthly",
    selectedPlanId: "Pro",
    studioLoaded: false,
    studioReady: false,
    studioInteracting: false,
    heroVideoPaused: false
  };

  const SCAN_COMPARE_SAMPLES = [
    {
      id: "english_1st",
      tabEn: "English 1st Paper",
      tabBn: "ইংরেজি ১ম পত্র",
      titleEn: "English 1st Paper — Dakhil Nine Final Exam",
      titleBn: "ইংরেজি প্রথম পত্র — দাখিল নবম বার্ষিক পরীক্ষা",
      metaEn: "Phone Camera Photo → Print-Ready 2-Column Word Paper · Times New Roman & Clean Comprehension/MCQ Tables",
      metaBn: "ফোনের ক্যামেরা ছবি → প্রিন্ট-রেডি ২-কলাম ওয়ার্ড প্রশ্নপত্র · Times New Roman ও নিখুঁত প্যাসেজ/MCQ ফরম্যাটিং",
      scanSrc: "assets/compare/english_1st_scan.webp",
      docSrc: "assets/compare/english_1st_doc.webp"
    },
    {
      id: "bangla_agri",
      tabEn: "Bangla Exam (Class 8)",
      tabBn: "বাংলা প্রশ্ন (৮ম শ্রেণি)",
      titleEn: "Class 8 Agriculture Studies — Bangla Creative & MCQ Sheet",
      titleBn: "অষ্টম শ্রেণি কৃষি শিক্ষা — সৃজনশীল ও বহুনির্বাচনি প্রশ্নপত্র",
      metaEn: "Skewed Phone Photo → Crisp SolaimanLipi Word Document · Borderless (ক)(খ)(গ)(ঘ) MCQ Columns & Proper Headers",
      metaBn: "ফোনে তোলা বাঁকা ছবি → ঝকঝকে SolaimanLipi ওয়ার্ড ডকুমেন্ট · বর্ডারলেস (ক)(খ)(গ)(ঘ) MCQ কলাম ও প্রিন্ট-রেডি হেডার",
      scanSrc: "assets/compare/bangla_agri_scan.webp",
      docSrc: "assets/compare/bangla_agri_doc.webp"
    },
    {
      id: "arabic_2nd",
      tabEn: "Arabic 2nd Paper (RTL)",
      tabBn: "আরবি ২য় পত্র (RTL)",
      titleEn: "Dakhil Class 8 — Arabic 2nd Paper (Right-to-Left)",
      titleBn: "দাখিল অষ্টম শ্রেণি — আরবি দ্বিতীয় পত্র (ডান-থেকে-বাম RTL)",
      metaEn: "Hand-Marked Arabic Sheet → Native Bi-Directional Arabic + Bangla Exam Paper · Crisp Amiri Typography",
      metaBn: "হাতে দাগানো আরবি পৃষ্ঠা → নিখুঁত আরবি (RTL) ও বাংলা মিশ্র প্রশ্নপত্র · স্পষ্ট Amiri ও SolaimanLipi ফন্ট",
      scanSrc: "assets/compare/arabic_2nd_scan.webp",
      docSrc: "assets/compare/arabic_2nd_doc.webp"
    },
    {
      id: "math_9_10",
      tabEn: "Math & OMML (9–10)",
      tabBn: "গণিত ও সমীকরণ (৯ম-১০ম)",
      titleEn: "Class 9–10 Mathematics — Native OMML Equations & Geometry",
      titleBn: "নবম-দশম শ্রেণি গণিত — নেটিভ OMML সমীকরণ ও জ্যামিতি",
      metaEn: "Printed/Handwritten Math Equations → Editable Microsoft Word OMML Formulas (Fractions, Roots, Powers & Angles)",
      metaBn: "গণিতের জটিল সমীকরণ স্ক্যান → সরাসরি এডিটযোগ্য MS Word OMML ফর্মুলা (ভগ্নাংশ, বর্গমূল, ঘাত ও জ্যামিতি)",
      scanSrc: "assets/compare/math_9_10_scan.webp",
      docSrc: "assets/compare/math_9_10_doc.webp"
    },
    {
      id: "arabic_1st",
      tabEn: "Arabic 1st Paper",
      tabBn: "আরবি ১ম পত্র",
      titleEn: "Dakhil Class 9 — Arabic 1st Paper (CamScanner to Word)",
      titleBn: "দাখিল নবম শ্রেণি — আরবি প্রথম পত্র (স্ক্যান থেকে ওয়ার্ড)",
      metaEn: "CamScanner Page → Clean Multi-Section Arabic & Bangla Question Paper · Ready for Instant Printing",
      metaBn: "ক্যামস্ক্যানার ছবি → পরিচ্ছন্ন আরবি ও বাংলা প্রশ্নপত্র · এক ক্লিকেই প্রিন্ট ও .DOCX এক্সপোর্টের উপযোগী",
      scanSrc: "assets/compare/arabic_1st_scan.webp",
      docSrc: "assets/compare/arabic_1st_doc.webp"
    },
    {
      id: "bangla_class3",
      tabEn: "Bangla Junior (Class 3)",
      tabBn: "বাংলা প্রশ্ন (৩য় শ্রেণি)",
      titleEn: "Class 3 Bangla Annual Exam — Clean Dual-Column Layout",
      titleBn: "তৃতীয় শ্রেণি বাংলা বার্ষিক পরীক্ষা — সুন্দর ২-কলাম লেআউট",
      metaEn: "Phone Photo Scan → Organized Bangla Question Sheet with Structured Marks Alignment & Zero Broken Conjuncts",
      metaBn: "ফোনের স্ক্যান ছবি → সুবিন্যস্ত নম্বর বণ্টন ও যুক্তবর্ণে শূন্য ত্রুটিসহ প্রিন্ট-রেডি বাংলা প্রশ্নপত্র",
      scanSrc: "assets/compare/bangla_class3_scan.webp",
      docSrc: "assets/compare/bangla_class3_doc.webp"
    }
  ];

  const LIVE_APP_URL = (DATA.meta && DATA.meta.liveAppUrl) || "app/";

  const I18N = {
    en: {
      navStudio: "Live UI",
      navSamples: "56 Samples",
      navSpeed: "31 MB Speed",
      navFeatures: "Features",
      navCompare: "Compare",
      navPricing: "Pricing",
      navFaq: "FAQ",
      navLiveApp: "Live Web App ↗",
      navDownload: "Download",
      heroPill: "v3.1.18 · Windows PC, Microsoft Store, Android & Web · Opens in < 1s",
      heroTitle: "The <span class=\"text-gradient\">31 MB AI Word Studio</span> Built for Bangla, Arabic &amp; Precision Publishing",
      heroSubtitle: "Turn handwritten exam sheets, phone photos, voice dictation, or simple instructions into print-ready Microsoft Word & PDF documents — with zero 4 GB office bloat.",
      heroPrimaryCta: "Download for PC (Windows · 31 MB)",
      heroMobileCta: "Download for Mobile (Android APK)",
      heroStoreCta: "Get on Microsoft Store ↗",
      campaignBanner: "Launch Offer: Free & Unlimited Pro Unlocked Until January 1, 2027 — PC, Android & Web!",
      footTerms: "Terms & Refund Policy",
      footWhatsapp: "WhatsApp Support ↗",
      heroSecondaryCta: "Try Real Penflow UI Live",
      heroLiveAppCta: "Launch Live Web App ↗",
      heroSamplesCta: "Explore 56 Real Samples ↓",
      heroFullPreviewCta: "Launch Live Web App ↗",
      metaSize: "31 MB Lightweight Footprint",
      metaSpeed: "Instant Launch on Any Laptop",
      metaBridge: "3-Tier Bridge (Flow / Front / Depth) · Your Own AI Keys · 100% Offline AI",
      heroVideoCaption: "Background reel captured from real Penflow AI Word desktop screens",
      heroVideoPause: "Pause Reel",
      heroVideoPlay: "Play Reel",
      chipLeftTitle: "Flawless Bangla & Arabic",
      chipLeftSub: "SolaimanLipi · Times New Roman · RTL",
      chipRightTitle: "31 MB Ultra-Light Studio",
      chipRightSub: "Instant Launch · 34 Human Voices",
      chipMathTitle: "Complex Math & Diagrams",
      chipMathSub: "2-Column CQ/MCQ · Equations · Geometry",
      chipSamplesTitle: "56 Ready Work Samples",
      chipSamplesSub: "Open Any Sample in Full Web View",
      windowBadge: "31 MB · Real Desktop UI",
      shotZoomHint: "Click to Zoom Full Resolution",
      openLiveAppMiniBtn: "Open Live App ↗",
      tryLiveMiniBtn: "Try Interactive UI ↓",
      nextViewBtn: "Next View →",
      kpiInstaller: "Ultra-Light Desktop Footprint",
      kpiFeatures: "Built-In AI & Word Features",
      kpiTemplates: "Ready Master Templates",
      kpiStartup: "Instant Startup Speed",
      kpiScripts: "BN · EN · AR · UR · HI",
      studioEyebrow: "Real Penflow UI · Live In Your Browser",
      studioTitle: "Explore the Real <span class=\"text-gradient\">Penflow AI Word Studio</span> Live",
      studioSubtitle: "This is the genuine Penflow AI Word v3.1.18 Studio running live in your browser. Explore the 2-column Bangla Higher Math paper right here, or launch the dedicated Live Web App (/app/) to sign in with Google or your own API key and generate real documents online. 3-Tier Browser Bridge & offline Ollama run in the 31 MB Windows Desktop App.",
      liveBarTitle: "Penflow AI Word v3.1.18 — Live Web Studio (/app/)",
      liveStatusIdle: "Ready to Launch Live UI",
      liveStatusLoading: "Loading Real Penflow UI…",
      liveStatusReady: "Live Interactive · Full API-Key Studio in /app/",
      liveOpenFull: "Open Live App (Sign In & API Key) ↗",
      liveCoverBadge: "Genuine Penflow v3.1.18 Web Studio · Live API Key & Interactive Preview",
      liveCoverTitle: "Launch the Real Penflow Studio Right Here",
      liveCoverDesc: "Edit the real Bangla Higher Math exam paper live, switch Light & Dark themes, and test every ribbon tab — or open the dedicated Live Web App (/app/) to sign in and run real AI generation with your own Gemini, OpenAI, Claude, or DeepSeek API key.",
      liveLaunchBtn: "Start Live Interactive Preview",
      liveOpenTabBtn: "Launch Full Live App (/app/) ↗",
      liveBootText: "Loading genuine Penflow AI Word v3.1.18 interface…",
      liveShieldPrompt: "Click inside to interact with Penflow · Scroll freely past otherwise",
      liveInteractEnter: "Interact With UI",
      liveInteractExit: "Resume Page Scroll (Esc)",
      liveTip1: "Real Word Ribbon, Rulers, Styles & Higher Math Canvas",
      liveTip2: "Sign In & Generate Live With Your Own API Key in /app/",
      liveTip3: "3-Tier Browser Bridge & Offline Ollama Require 31 MB Windows App",
      samplesEyebrow: "56 Real Codebase Templates · Complex Math & Full Web View",
      samplesTitle: "Complex Math Solutions & All <span class=\"text-gradient\">56 Real Work Samples</span>",
      samplesSubtitle: "Every sample below comes directly from the Penflow AI Word codebase — including 2-column Higher Math exam papers, physics derivations, OMR grids, research theses, and Bangladesh government & business documents. Click any card to open it live in Full Web View.",
      mathSpotlightTag: "COMPLEX MATH & SCIENTIFIC DOCUMENTS",
      mathSpotlightTitle: "Featured Mathematical & Academic Problem-Solving Renders",
      samplesOpenLiveApp: "Open Live Web App (/app/) ↗",
      allSamplesTag: "COMPLETE 56 WORK SAMPLES LIBRARY",
      allSamplesTitle: "Browse All 56 Real Document Types — Click Any Card for Full Web View",
      sampleModalNewTab: "Open in New Tab ↗",
      sampleModalEditLive: "Sign In & Edit in Live App ↗",
      sampleModalLoading: "Loading live Penflow document template in Full Web View…",
      lightEyebrow: "31 MB Ultra-Light Footprint · Zero Bloat",
      lightTitle: "Complete Power in <span class=\"text-gradient\">Just 31 MB</span> — Built for Real Speed",
      lightSubtitle: "Stop waiting on 4 GB office installations that drag down your PC. Penflow installs in seconds, opens almost instantaneously, and glides smoothly through 100-page documents even on modest 4 GB RAM laptops.",
      fpTag: "SIZE & SPEED COMPARISON",
      fpHeading: "Over 125x Lighter Than Legacy Office Suites",
      fpStatLabel: "Penflow AI Word Footprint",
      spotEyebrow: "Crafted for Real Publishing",
      spotTitle: "Why Teachers, Writers & Offices Switch to <span class=\"text-gradient\">Penflow</span>",
      spotSubtitle: "Every painful bottleneck of daily Bangla, Arabic, and exam publishing solved directly inside one lightweight desktop studio.",
      bento1Tag: "BANGLA · ENGLISH · ARABIC TYPOGRAPHY",
      bento1Title: "Zero Broken Bangla Letters & Dual-Script Perfection",
      bento1Desc: "Every new document automatically pairs SolaimanLipi for Bangla and Times New Roman for English — with crisp right-to-left Arabic and one-click borderless (ক)(খ)(গ)(ঘ) MCQ columns that open cleanly in Microsoft Word.",
      bento2Tag: "SMART .PFD VAULT · FOLDER PREVIEW",
      bento2Title: "Encrypted Smart Files & Instant Folder Preview",
      bento2Desc: "Keep your Word pages, source scans, and AI chat inside one encrypted .pfd project file. Click any .pfd file up to 256 MB in Windows File Explorer to preview pages immediately without opening the app.",
      bento3Tag: "SPLIT COMPARE · AI SCAN · WIRELESS QR",
      bento3Title: "Scan From Phone Camera & Proofread Side-by-Side",
      bento3Desc: "Real camera photos and handwritten exam pages scanned from phones on the left — converted into print-ready Microsoft Word documents by Penflow AI Word on the right. Switch across 6 real Bangla, English, Arabic & Math samples or click any page to inspect full-size.",
      scanLeftBadge: "ORIGINAL CAMERA SCAN",
      scanRightBadge: "PENFLOW FORMATTED WORD PAGE",
      scanZoomHint: "Click to zoom",
      scanTryLiveBtn: "Try Live Web Studio ↗",
      bento4Tag: "FREE AI FREEDOM · MULTI-PROVIDER POOL",
      bento4Title: "3-Tier Bridge, Your Own Keys, or 100% Offline AI",
      bento4Desc: "Never get locked into $30/month AI paywalls. Run Penflow's 3-tier AI Bridge (Flow / Front / Depth) with multi-account rotation, plug in your own ChatGPT/Claude/DeepSeek/Groq keys, or switch to completely offline Ollama for confidential exam papers.",
      bento4Spec1K: "Bridge Mode",
      bento4Spec1V: "Flow / Front / Depth",
      bento4Spec2K: "Thinking Levels",
      bento4Spec3K: "Offline Privacy",
      featEyebrow: "Complete Capability Directory",
      featTitle: "All <span class=\"text-gradient\">36 Everyday Features</span>, Zero Fluff",
      featSubtitle: "Everything included in Penflow AI Word v3.1.18 — filter by category or search in English or Bangla.",
      cmpEyebrow: "Transparent 18-Point Comparison",
      cmpTitle: "How Penflow Compares Across <span class=\"text-gradient\">18 Real Tasks</span>",
      cmpSubtitle: "Side-by-side comparison against Microsoft Word, Google Docs, and LibreOffice / WPS Office.",
      thCapability: "Capability",
      tourEyebrow: "Built-In 15-Step Human-Voiced Live Tour",
      tourTitle: "Master the Entire Studio in <span class=\"text-gradient\">15 Guided Steps</span>",
      tourSubtitle: "Penflow v3.1.18 includes a redesigned 15-step interactive bilingual walkthrough with 34 natural human Bangla & English voices so any teacher, typist, or team learns in minutes.",
      priceEyebrow: "Transparent Local Pricing",
      priceTitle: "Simple BDT Plans, <span class=\"text-gradient\">15% Off Yearly</span>",
      priceSubtitle: "Use the full desktop Word editor, 3-tier Browser Bridge, your own AI keys, and offline Ollama freely — or unlock Penflow Cloud daily token quotas (30K / 100K / Unlimited), diagram studio, and priority speed with bKash, Nagad, Rocket, Upay, or Bank transfer.",
      billMonthly: "Monthly",
      billYearly: "Yearly",
      billSave: "Save 15%",
      gwTitle: "Verified Local Payment Methods in Bangladesh",
      gwSub: "Merchant: TechZone IT (01796072129) · Dutch Bangla Bank LTD · Bangla QR",
      faqEyebrow: "Frequently Asked Questions",
      faqTitle: "Everything You Need to <span class=\"text-gradient\">Get Started</span>",
      ctaTitle: "Upgrade Your Document Workflow to <span class=\"text-gradient\">31 MB Effortless Speed</span>",
      ctaSubtitle: "Install in seconds, explore the live studio right now, or launch your next exam paper, book, or report with zero office bloat.",
      footerDesc: "Ultra-light 31 MB AI word processor and document studio built by TechZone IT for effortless Bangla, English, and Arabic publishing.",
      footProd: "Product",
      footRes: "Resources",
      footReleases: "PC Windows Installer",
      footAndroidApk: "Android Mobile APK",
      footPrivacy: "Privacy Policy",
      footContact: "TechZone IT Contact",
      footAddress: "Station Road, Aditmari, Lalmonirhat, Bangladesh",
      footRight: "31 MB Ultra-Light Studio · Built in Bangladesh",
      modalTitle: "Download & Activate Penflow AI Word",
      modalDlBtn: "Download for PC (Windows · 31 MB)",
      modalDlAndroidBtn: "Download for Mobile (Android APK)",
      modalPayNote: "After sending your plan amount, submit the Transaction ID inside Penflow AI Word → Profile → Subscription & Upgrade, or contact TechZone IT at 01796072129 / 01717444557."
    },
    bn: {
      navStudio: "লাইভ UI",
      navSamples: "৫৬টি স্যাম্পল",
      navSpeed: "৩১ MB গতি",
      navFeatures: "ফিচারসমূহ",
      navCompare: "তুলনা",
      navPricing: "মূল্য",
      navFaq: "প্রশ্নোত্তর",
      navLiveApp: "লাইভ ওয়েব অ্যাপ ↗",
      navDownload: "ডাউনলোড",
      heroPill: "v3.1.18 · উইন্ডোজ পিসি, Microsoft Store, Android ও ওয়েব · ১ সেকেন্ডে চালু",
      heroTitle: "মাত্র <span class=\"text-gradient\">৩১ MB হালকা AI ওয়ার্ড স্টুডিও</span> — বাংলা, আরবি ও নিখুঁত প্রকাশনায়",
      heroSubtitle: "হাতের লেখা প্রশ্নপত্র, ফোনের ছবি, ভয়েস টাইপিং বা সাধারণ নির্দেশ থেকে প্রিন্ট-রেডি MS Word ও PDF তৈরি করুন — কোনো ৪ GB ভারী অফিস ঝামেলা ছাড়াই।",
      heroPrimaryCta: "পিসির জন্য ডাউনলোড (Windows · ৩১ MB)",
      heroMobileCta: "মোবাইলের জন্য ডাউনলোড (Android APK)",
      heroStoreCta: "Microsoft Store থেকে নিন ↗",
      campaignBanner: "লঞ্চ অফার: ১ জানুয়ারি ২০২৭ পর্যন্ত সম্পূর্ণ ফ্রি ও আনলিমিটেড প্রো — পিসি, অ্যান্ড্রয়েড ও ওয়েব!",
      footTerms: "ব্যবহারের শর্তাবলি ও রিফান্ড",
      footWhatsapp: "WhatsApp সাপোর্ট ↗",
      heroSecondaryCta: "আসল Penflow UI লাইভ দেখুন",
      heroLiveAppCta: "লাইভ ওয়েব অ্যাপ চালু করুন ↗",
      heroSamplesCta: "৫৬টি আসল স্যাম্পল দেখুন ↓",
      heroFullPreviewCta: "লাইভ ওয়েব অ্যাপ চালু করুন ↗",
      metaSize: "মাত্র ৩১ MB হালকা ফাইল",
      metaSpeed: "যেকোনো ল্যাপটপে মুহূর্তেই চালু",
      metaBridge: "৩-স্তরের ব্রিজ (Flow / Front / Depth) · নিজের AI Key · ১০০% অফলাইন AI",
      heroVideoCaption: "ব্যাকগ্রাউন্ড ভিডিওটি আসল Penflow AI Word ডেস্কটপ স্ক্রিন থেকে তৈরি",
      heroVideoPause: "ভিডিও থামান",
      heroVideoPlay: "ভিডিও চালান",
      chipLeftTitle: "১০০% নিখুঁত বাংলা ও আরবি",
      chipLeftSub: "SolaimanLipi · Times New Roman · আরবি RTL",
      chipRightTitle: "মাত্র ৩১ MB হালকা স্টুডিও",
      chipRightSub: "মুহূর্তেই চালু · ৩৪টি মানবিক ভয়েস",
      chipMathTitle: "জটিল গণিত ও জ্যামিতি চিত্র",
      chipMathSub: "২-কলাম CQ/MCQ · সমীকরণ · ডায়াগ্রাম",
      chipSamplesTitle: "৫৬টি আসল কাজের স্যাম্পল",
      chipSamplesSub: "যেকোনো স্যাম্পল ফুল ওয়েব ভিউতে দেখুন",
      windowBadge: "৩১ MB · আসল ডেস্কটপ UI",
      shotZoomHint: "বড় করে দেখতে ক্লিক করুন",
      openLiveAppMiniBtn: "লাইভ অ্যাপ খুলুন ↗",
      tryLiveMiniBtn: "লাইভ UI চালিয়ে দেখুন ↓",
      nextViewBtn: "পরবর্তী স্ক্রিন →",
      kpiInstaller: "অতি-হালকা ডেস্কটপ সাইজ",
      kpiFeatures: "বিল্ট-ইন AI ও ওয়ার্ড ফিচার",
      kpiTemplates: "রেডিমেড মাস্টার টেমপ্লেট",
      kpiStartup: "মুহূর্তেই চালু হওয়ার গতি",
      kpiScripts: "বাংলা · ইংরেজি · আরবি · উর্দু · হিন্দি",
      studioEyebrow: "আসল Penflow ইন্টারফেস · সরাসরি ব্রাউজারে",
      studioTitle: "লাইভ চালিয়ে দেখুন <span class=\"text-gradient\">আসল Penflow AI Word স্টুডিও</span>",
      studioSubtitle: "এটি আসল Penflow AI Word v3.1.18 স্টুডিও যা সরাসরি আপনার ব্রাউজারে চলছে। এখানেই ২-কলাম উচ্চতর গণিত প্রশ্নপত্র দেখুন অথবা আলাদা লাইভ ওয়েব অ্যাপ (/app/)-এ Google বা নিজের API Key দিয়ে লগইন করে সরাসরি AI ডকুমেন্ট তৈরি করুন। ৩-স্তরের ব্রাউজার ব্রিজ ও অফলাইন Ollama ৩১ MB উইন্ডোজ ডেস্কটপ অ্যাপে কাজ করে।",
      liveBarTitle: "Penflow AI Word v3.1.18 — লাইভ ওয়েব স্টুডিও (/app/)",
      liveStatusIdle: "লাইভ UI চালুর জন্য প্রস্তুত",
      liveStatusLoading: "আসল Penflow UI লোড হচ্ছে…",
      liveStatusReady: "লাইভ ইন্টারেক্টিভ · /app/-এ API Key স্টুডিও",
      liveOpenFull: "লাইভ অ্যাপ (লগইন ও API Key) ↗",
      liveCoverBadge: "আসল Penflow v3.1.18 ওয়েব স্টুডিও · লাইভ API Key ও প্রিভিউ",
      liveCoverTitle: "এখানেই আসল Penflow স্টুডিও চালু করুন",
      liveCoverDesc: "সরাসরি ২-কলাম বাংলা উচ্চতর গণিত প্রশ্নপত্র এডিট করুন, লাইট/ডার্ক থিম বদলান — অথবা আলাদা লাইভ ওয়েব অ্যাপ (/app/)-এ লগইন করে নিজের Gemini, OpenAI, Claude বা DeepSeek API Key দিয়ে আসল AI ডকুমেন্ট তৈরি করুন।",
      liveLaunchBtn: "লাইভ ইন্টারেক্টিভ প্রিভিউ চালু করুন",
      liveOpenTabBtn: "পূর্ণাঙ্গ লাইভ অ্যাপ খুলুন (/app/) ↗",
      liveBootText: "আসল Penflow AI Word v3.1.18 ইন্টারফেস লোড হচ্ছে…",
      liveShieldPrompt: "Penflow ব্যবহার করতে ভেতরে ক্লিক করুন · নইলে পেজ স্বাভাবিকভাবে স্ক্রল হবে",
      liveInteractEnter: "UI ব্যবহার করুন",
      liveInteractExit: "পেজ স্ক্রলে ফিরুন (Esc)",
      liveTip1: "আসল ওয়ার্ড রিবন, রুলার, স্টাইল ও উচ্চতর গণিত ক্যানভাস",
      liveTip2: "/app/-এ লগইন ও নিজের API Key দিয়ে লাইভ AI জেনারেশন",
      liveTip3: "৩-স্তরের ব্রাউজার ব্রিজ ও অফলাইন Ollama-এর জন্য ৩১ MB উইন্ডোজ অ্যাপ",
      samplesEyebrow: "কোডবেজের ৫৬টি আসল টেমপ্লেট · জটিল গণিত ও ফুল ওয়েব ভিউ",
      samplesTitle: "জটিল গাণিতিক সমাধান ও <span class=\"text-gradient\">৫৬টি আসল কাজের স্যাম্পল</span>",
      samplesSubtitle: "নিচের প্রতিটি স্যাম্পল সরাসরি আমাদের Penflow AI Word কোডবেজ থেকে নেওয়া — ২-কলাম উচ্চতর গণিত প্রশ্নপত্র, পদার্থবিজ্ঞান সমাধান, OMR শিট, গবেষণা প্রবন্ধ, সরকারি চিঠি ও ব্যবসায়িক দলিলসহ ৫৬টি টেমপ্লেট। যেকোনো কার্ডে ক্লিক করলেই ফুল ওয়েব ভিউতে সরাসরি খুলবে।",
      mathSpotlightTag: "জটিল গণিত ও বৈজ্ঞানিক ডকুমেন্ট",
      mathSpotlightTitle: "বিশেষ গাণিতিক ও একাডেমিক সমস্যা সমাধানের নমুনা",
      samplesOpenLiveApp: "লাইভ ওয়েব অ্যাপ (/app/) ↗",
      allSamplesTag: "সম্পূর্ণ ৫৬টি কাজের স্যাম্পল লাইব্রেরি",
      allSamplesTitle: "৫৬টি আসল ডকুমেন্ট স্যাম্পল দেখুন — ফুল ওয়েব ভিউতে খুলতে ক্লিক করুন",
      sampleModalNewTab: "নতুন ট্যাবে খুলুন ↗",
      sampleModalEditLive: "লগইন করে লাইভ অ্যাপে এডিট ↗",
      sampleModalLoading: "ফুল ওয়েব ভিউতে আসল Penflow ডকুমেন্ট টেমপ্লেট লোড হচ্ছে…",
      lightEyebrow: "মাত্র ৩১ MB হালকা · কোনো ভারী ঝামেলা নেই",
      lightTitle: "সব ক্ষমতা মাত্র <span class=\"text-gradient\">৩১ MB হালকা অ্যাপে</span> — বাস্তব গতির জন্য তৈরি",
      lightSubtitle: "৪ GB ভারী অফিস ইনস্টলের অপেক্ষা আর নয়। Penflow কয়েক সেকেন্ডে ইনস্টল হয়, চোখের পলকে চালু হয় এবং সাধারণ ৪ GB RAM ল্যাপটপেও ১০০ পেজের ফাইল মাখনের মতো চলে।",
      fpTag: "সাইজ ও গতির তুলনা",
      fpHeading: "প্রচলিত ভারী অফিস সফটওয়্যারের চেয়ে ১২৫ গুণের বেশি হালকা",
      fpStatLabel: "Penflow AI Word সাইজ",
      spotEyebrow: "বাস্তব কাজের জন্য নিখুঁতভাবে তৈরি",
      spotTitle: "শিক্ষক, লেখক ও অফিসগুলো কেন <span class=\"text-gradient\">Penflow</span> বেছে নিচ্ছেন",
      spotSubtitle: "প্রতিদিনের বাংলা, আরবি এবং প্রশ্নপত্র তৈরির প্রতিটি ঝামেলার সমাধান এক হালকা ডেস্কটপ স্টুডিওতে।",
      bento1Tag: "বাংলা · ইংরেজি · আরবি টাইপোগ্রাফি",
      bento1Title: "১০০% নিখুঁত বাংলা যুক্তাক্ষর ও ডুয়াল-স্ক্রিপ্ট ফন্ট",
      bento1Desc: "প্রতিটি নতুন ডকুমেন্টে বাংলা SolaimanLipi ও ইংরেজি Times New Roman স্বয়ংক্রিয়ভাবে সেট থাকে — সাথে নিখুঁত আরবি এবং এক ক্লিকে বর্ডারলেস (ক)(খ)(গ)(ঘ) MCQ সাব-কলাম যা MS Word-এও হুবহু খোলে।",
      bento2Tag: "সুরক্ষিত .pfd ভল্ট · ফোল্ডার প্রিভিউ",
      bento2Title: "এনক্রিপ্টেড স্মার্ট ফাইল ও ফোল্ডার থেকেই লাইভ প্রিভিউ",
      bento2Desc: "ডকুমেন্ট, AI চ্যাট ও স্ক্যান করা ছবি একটি সুরক্ষিত .pfd ফাইলে রাখুন। Windows Explorer-এ ২৫৬ MB পর্যন্ত ফাইলে ক্লিক করলেই অ্যাপ না খুলেই লাইভ প্রিভিউ দেখা যায়।",
      bento3Tag: "স্প্লিট কম্পেয়ার · AI স্ক্যান · ওয়্যারলেস QR",
      bento3Title: "ফোন ক্যামেরায় স্ক্যান ও পাশাপাশি প্রুফরিডিং",
      bento3Desc: "বাম পাশে ফোনে তোলা আসল স্ক্যান বা প্রশ্নপত্রের ছবি — আর ডান পাশে Penflow AI Word-এ তৈরি প্রিন্ট-রেডি MS Word ডকুমেন্ট। নিচে বাংলা, ইংরেজি, আরবি ও গণিতের ৬টি আসল স্যাম্পল পাশাপাশি দেখুন বা যেকোনো ছবিতে ক্লিক করে বড় করে দেখুন।",
      scanLeftBadge: "আসল ক্যামেরা স্ক্যান",
      scanRightBadge: "Penflow ফরম্যাটেড ওয়ার্ড পৃষ্ঠা",
      scanZoomHint: "বড় করে দেখুন",
      scanTryLiveBtn: "লাইভ ওয়েব স্টুডিও চালু করুন ↗",
      bento4Tag: "ফ্রি AI স্বাধীনতা · মাল্টি-প্রোভাইডার পুল",
      bento4Title: "৩-স্তরের ব্রিজ, নিজের Key অথবা ১০০% অফলাইন AI",
      bento4Desc: "মাসে $৩০ পেইড AI ওয়ালে আটকে থাকবেন না। Flow/Front/Depth ৩-স্তরের ব্রাউজার ব্রিজ চালান, ChatGPT/Claude/DeepSeek-এর নিজের Key বসান অথবা গোপনীয় প্রশ্নপত্রের জন্য সম্পূর্ণ অফলাইন Ollama ব্যবহার করুন।",
      bento4Spec1K: "ব্রিজ মোড",
      bento4Spec1V: "Flow / Front / Depth",
      bento4Spec2K: "থিংকিং লেভেল",
      bento4Spec3K: "অফলাইন প্রাইভেসি",
      featEyebrow: "সম্পূর্ণ ফিচার ডিরেক্টরি",
      featTitle: "এক নজরে <span class=\"text-gradient\">৩৬টি কার্যকরী ফিচার</span>",
      featSubtitle: "Penflow AI Word v3.1.18-এর সব সুবিধা — ক্যাটাগরি বেছে নিন অথবা বাংলা/ইংরেজিতে খুঁজুন।",
      cmpEyebrow: "স্বচ্ছ ১৮-পয়েন্ট তুলনা",
      cmpTitle: "বাস্তব <span class=\"text-gradient\">১৮টি কাজে</span> অন্যদের তুলনায় Penflow",
      cmpSubtitle: "Microsoft Word, Google Docs এবং LibreOffice / WPS Office-এর সাথে সরাসরি তুলনা।",
      thCapability: "সুবিধা / ফিচার",
      tourEyebrow: "বিল্ট-ইন ১৫-ধাপের মানবিক ভয়েস ট্যুর",
      tourTitle: "মাত্র <span class=\"text-gradient\">১৫টি সহজ ধাপে</span> পুরো স্টুডিও শিখুন",
      tourSubtitle: "Penflow v3.1.18-এ রয়েছে ৩৪টি স্বাভাবিক মানবিক বাংলা ও ইংরেজি ভয়েস নির্দেশনাসহ ১৫-ধাপের ইন্টারেক্টিভ গাইড — শিক্ষক, কম্পোজার বা যেকোনো টিম কয়েক মিনিটেই শিখে ফেলবে।",
      priceEyebrow: "সহজ ও সাশ্রয়ী দেশি মূল্য",
      priceTitle: "টাকায় সহজ প্ল্যান, <span class=\"text-gradient\">বাৎসরিক ১৫% ছাড়</span>",
      priceSubtitle: "মূল ওয়ার্ড এডিটর, ৩-স্তরের ব্রাউজার ব্রিজ, নিজের AI Key এবং অফলাইন Ollama সম্পূর্ণ ফ্রি — আর Penflow Cloud দৈনিক টোকেন কোটা (30K / 100K / Unlimited) নিতে বিকাশ, নগদ, রকেট, উপায় বা ব্যাংকে সহজ পেমেন্ট।",
      billMonthly: "মাসিক",
      billYearly: "বাৎসরিক",
      billSave: "১৫% সাশ্রয়",
      gwTitle: "বাংলাদেশের ভেরিফায়েড পেমেন্ট মাধ্যম",
      gwSub: "মার্চেন্ট: টেকজোন আইটি (01796072129) · ডাচ-বাংলা ব্যাংক · বাংলা QR",
      faqEyebrow: "সাধারণ প্রশ্নোত্তর",
      faqTitle: "শুরু করার আগে <span class=\"text-gradient\">জেনে নিন সবকিছু</span>",
      ctaTitle: "ডকুমেন্টের কাজে আনুন <span class=\"text-gradient\">৩১ MB হালকা গতি</span>",
      ctaSubtitle: "কয়েক সেকেন্ডে ইনস্টল করুন, এখনই লাইভ স্টুডিও চালিয়ে দেখুন অথবা ভারী অফিস ছাড়াই প্রশ্নপত্র, বই ও রিপোর্ট তৈরি করুন।",
      footerDesc: "বাংলা, ইংরেজি ও আরবি প্রকাশনার জন্য টেকজোন আইটি নির্মিত মাত্র ৩১ MB হালকা AI ওয়ার্ড প্রসেসর ও ডকুমেন্ট স্টুডিও।",
      footProd: "প্রোডাক্ট",
      footRes: "রিসোর্স",
      footReleases: "পিসি উইন্ডোজ ইনস্টলার",
      footAndroidApk: "অ্যান্ড্রয়েড মোবাইল APK",
      footPrivacy: "গোপনীয়তা নীতি",
      footContact: "টেকজোন আইটি যোগাযোগ",
      footAddress: "স্টেশন রোড, আদিতমারী, লালমনিরহাট, বাংলাদেশ",
      footRight: "৩১ MB হালকা স্টুডিও · বাংলাদেশে তৈরি",
      modalTitle: "Penflow AI Word ডাউনলোড ও অ্যাক্টিভেশন",
      modalDlBtn: "পিসি ডাউনলোড (Windows · ৩১ MB)",
      modalDlAndroidBtn: "মোবাইল ডাউনলোড (Android APK)",
      modalPayNote: "প্ল্যানের টাকা পাঠানোর পর Penflow AI Word → Profile → Subscription & Upgrade-এ ট্রানজেকশন আইডি দিন অথবা টেকজোন আইটিতে কল করুন: 01796072129 / 01717444557।"
    }
  };

  const $ = id => document.getElementById(id);
  const pick = (en, bn) => (state.lang === "bn" ? bn : en);
  const formatBdt = n => "৳" + Number(n).toLocaleString("en-US");

  function applyStaticI18n() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    const searchEl = $("featureSearch");
    if (searchEl) {
      searchEl.placeholder = pick("Search features (Scan, MCQ, PDF, Ollama...)", "ফিচার খুঁজুন (স্ক্যান, MCQ, PDF, ভয়েস...)");
    }
    const sampleSearchEl = $("sampleSearch");
    if (sampleSearchEl) {
      sampleSearchEl.placeholder = pick("Search 56 samples (Math, OMR, CV, Memo, Invoice...)", "৫৬টি স্যাম্পল খুঁজুন (গণিত, OMR, সিভি, নোটিশ, ইনভয়েস...)");
    }
    document.querySelectorAll(".lang-btn").forEach(btn => {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    updateLiveStudioChrome();
    updateHeroVideoButton();
  }

  function updateHeroVideoButton() {
    const btn = $("heroVideoToggle");
    if (!btn) return;
    const dict = I18N[state.lang];
    btn.textContent = state.heroVideoPaused ? dict.heroVideoPlay : dict.heroVideoPause;
    btn.setAttribute("aria-pressed", String(state.heroVideoPaused));
  }

  /* 1. Screenshot Gallery & Lightbox */
  function renderScreenshots() {
    const tabs = $("shotTabs");
    const img = $("shotImg");
    const title = $("shotTitle");
    const desc = $("shotDesc");
    if (!tabs || !img) return;

    tabs.innerHTML = DATA.screenshots.map((s, idx) => `
      <button type="button" class="shot-tab ${idx === state.shotIdx ? "active" : ""}" role="tab" aria-selected="${idx === state.shotIdx}" data-shot="${idx}">
        ${pick(s.tabEn, s.tabBn)}
      </button>
    `).join("");

    const cur = DATA.screenshots[state.shotIdx];
    img.style.opacity = "0.35";
    setTimeout(() => {
      img.src = cur.src;
      img.alt = pick(cur.titleEn, cur.titleBn);
      img.style.opacity = "1";
    }, 90);
    title.textContent = pick(cur.titleEn, cur.titleBn);
    desc.textContent = pick(cur.descEn, cur.descBn);

    tabs.querySelectorAll(".shot-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        state.shotIdx = Number(btn.getAttribute("data-shot"));
        renderScreenshots();
      });
    });
  }

  /* 2. Provider & Capability Marquee */
  function renderMarquee() {
    const track = $("providerMarquee");
    if (!track) return;
    const pills = DATA.providers.map(p => `
      <span class="provider-pill"><span class="provider-dot" style="background:${p.color};box-shadow:0 0 8px ${p.color};"></span>${p.name}</span>
    `).join("");
    track.innerHTML = pills + pills;
  }

  /* 3. Scroll-Reactive Live Penflow UI Stage */
  function updateLiveStudioChrome() {
    const dict = I18N[state.lang];
    const statusEl = $("liveStudioStatus");
    const interactBtn = $("liveInteractBtn");
    const frame = $("liveStageFrame");
    const shield = $("liveScrollShield");

    if (statusEl) {
      if (state.studioReady) {
        statusEl.textContent = dict.liveStatusReady;
        statusEl.classList.add("ready");
      } else if (state.studioLoaded) {
        statusEl.textContent = dict.liveStatusLoading;
        statusEl.classList.remove("ready");
      } else {
        statusEl.textContent = dict.liveStatusIdle;
        statusEl.classList.remove("ready");
      }
    }
    if (interactBtn) {
      if (state.studioReady) {
        interactBtn.style.display = "inline-flex";
        interactBtn.textContent = state.studioInteracting ? dict.liveInteractExit : dict.liveInteractEnter;
      } else {
        interactBtn.style.display = "none";
      }
    }
    if (frame) frame.classList.toggle("interacting", state.studioInteracting);
    if (shield && state.studioReady) {
      shield.hidden = state.studioInteracting;
    }
  }

  function setStudioInteraction(active) {
    if (!state.studioReady) return;
    state.studioInteracting = Boolean(active);
    updateLiveStudioChrome();
    if (state.studioInteracting) {
      const iframe = $("liveStudioIframe");
      if (iframe && iframe.contentWindow) {
        try { iframe.contentWindow.focus(); } catch (_) {}
      }
    }
  }

  function bootLiveStudio(autoEngage) {
    const iframe = $("liveStudioIframe");
    const bootProgress = $("liveBootProgress");
    const launchBtn = $("launchLiveStudioBtn");
    if (!iframe) return;

    if (state.studioReady) {
      if (autoEngage) setStudioInteraction(true);
      return;
    }
    if (!state.studioLoaded) {
      state.studioLoaded = true;
      if (bootProgress) bootProgress.hidden = false;
      if (launchBtn) launchBtn.disabled = true;
      updateLiveStudioChrome();
      const src = iframe.getAttribute("data-src") || (LIVE_APP_URL + "?preview=1&template=question-paper");
      iframe.setAttribute("src", src);
    }
    if (autoEngage) {
      state.studioInteracting = true;
    }
  }

  function markLiveStudioReady() {
    if (state.studioReady) return;
    state.studioReady = true;
    const cover = $("liveStudioCover");
    if (cover) cover.classList.add("hidden");
    updateLiveStudioChrome();
  }

  function initLiveStudioStage() {
    const scene = $("liveStageScene");
    const frame = $("liveStageFrame");
    const iframe = $("liveStudioIframe");
    const launchBtn = $("launchLiveStudioBtn");
    const shield = $("liveScrollShield");
    const interactBtn = $("liveInteractBtn");

    if (launchBtn) {
      launchBtn.addEventListener("click", () => bootLiveStudio(true));
    }
    if (shield) {
      shield.addEventListener("click", () => setStudioInteraction(true));
    }
    if (interactBtn) {
      interactBtn.addEventListener("click", () => setStudioInteraction(!state.studioInteracting));
    }

    window.addEventListener("message", ev => {
      if (!ev || !ev.data || typeof ev.data !== "object") return;
      if (ev.data.type === "penflow-studio-ready") {
        const sampleFrame = $("sampleWebViewIframe");
        if (sampleFrame && ev.source === sampleFrame.contentWindow) {
          const loader = $("sampleWebViewLoader");
          if (loader) loader.classList.add("hidden");
        } else {
          markLiveStudioReady();
        }
      }
    });

    if (iframe) {
      iframe.addEventListener("load", () => {
        if (state.studioLoaded && !state.studioReady) {
          setTimeout(markLiveStudioReady, 1800);
        }
      });
    }

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && state.studioInteracting) {
        setStudioInteraction(false);
      }
    });

    // Click-to-Launch ONLY (no IntersectionObserver auto-boot):
    // Prevents Googlebot from indexing WebGPU/WASM errors on the homepage AND prevents
    // silent 28 MB WASM background downloads on mobile data while scrolling!

    // Scroll-reactive 3D stage perspective flattening smoothly into full focus
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (scene && frame && !reduced) {
      let rafId = 0;
      const updateStageTransform = () => {
        rafId = 0;
        const rect = scene.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const raw = (vh - rect.top) / (vh * 0.78);
        const progress = Math.max(0, Math.min(1, raw));
        const ease = 1 - Math.pow(1 - progress, 3);
        const rotX = (1 - ease) * 7.5;
        const scale = 0.94 + ease * 0.06;
        const lift = (1 - ease) * 26;
        frame.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      };
      const schedule = () => {
        if (!rafId) rafId = requestAnimationFrame(updateStageTransform);
      };
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      updateStageTransform();
    }
  }

  /* 4. 31 MB Footprint Bars & Workflow Cards */
  function renderFootprintAndWorkflows() {
    const barsEl = $("footprintBars");
    const wfEl = $("workflowCardsGrid");

    if (barsEl && DATA.footprintBars) {
      barsEl.innerHTML = DATA.footprintBars.map(bar => `
        <div class="fp-row ${bar.highlight ? "highlight" : ""}">
          <div class="fp-row-top">
            <span class="fp-row-name">${pick(bar.nameEn, bar.nameBn)}</span>
            <span class="fp-row-size">${pick(bar.sizeLabelEn, bar.sizeLabelBn)}</span>
          </div>
          <div class="fp-track">
            <div class="fp-fill" style="width:${bar.widthPct}%;"></div>
          </div>
          <p class="fp-note">${pick(bar.noteEn, bar.noteBn)}</p>
        </div>
      `).join("");
    }

    if (wfEl && DATA.workflows) {
      wfEl.innerHTML = DATA.workflows.map(w => {
        const tagCls = w.accent === "cyan" ? "" : w.accent;
        return `
          <article class="workflow-card">
            <span class="card-tag ${tagCls}">${pick(w.tagEn, w.tagBn)}</span>
            <h3>${pick(w.titleEn, w.titleBn)}</h3>
            <p>${pick(w.descEn, w.descBn)}</p>
          </article>
        `;
      }).join("");
    }
  }

  /* 5. 36 Features Explorer */
  function renderFeatures() {
    const tabsEl = $("pillarTabs");
    const gridEl = $("featuresGrid");
    const toggleBtn = $("toggleFeaturesBtn");
    if (!tabsEl || !gridEl) return;

    tabsEl.innerHTML = DATA.pillars.map(p => `
      <button type="button" class="pillar-btn ${p.id === state.pillar ? "active" : ""}" data-pillar="${p.id}">${pick(p.en, p.bn)}</button>
    `).join("");
    tabsEl.querySelectorAll(".pillar-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.pillar = Number(btn.getAttribute("data-pillar"));
        state.featuresExpanded = state.pillar !== 0;
        renderFeatures();
      });
    });

    const q = state.search.trim().toLowerCase();
    const filtered = DATA.features.filter(f => {
      if (state.pillar !== 0 && f.p !== state.pillar) return false;
      if (!q) return true;
      return (f.te + " " + f.tb + " " + f.de + " " + f.db).toLowerCase().includes(q);
    });

    const limit = (state.featuresExpanded || q || state.pillar !== 0) ? filtered.length : 12;
    const visible = filtered.slice(0, limit);

    if (visible.length === 0) {
      gridEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--text-secondary);">${pick("No matching features found. Try another keyword.", "কোনো ফিচার পাওয়া যায়নি। অন্য শব্দ লিখে খুঁজুন।")}</div>`;
    } else {
      gridEl.innerHTML = visible.map(f => {
        const pillarMeta = DATA.pillars.find(p => p.id === f.p) || DATA.pillars[1];
        const tagCls = pillarMeta.accent === "cyan" ? "" : pillarMeta.accent;
        return `
          <article class="feature-item">
            <span class="card-tag ${tagCls}">${pick(pillarMeta.tagEn, pillarMeta.tagBn)}</span>
            <h4>${pick(f.te, f.tb)}</h4>
            <p>${pick(f.de, f.db)}</p>
          </article>
        `;
      }).join("");
    }

    if (filtered.length > 12 && !q && state.pillar === 0) {
      toggleBtn.style.display = "inline-flex";
      toggleBtn.textContent = state.featuresExpanded
        ? pick("Show Fewer Features", "সংক্ষিপ্ত তালিকা দেখুন")
        : pick(`Show All ${filtered.length} Features`, `সব ${filtered.length}টি ফিচার দেখুন`);
    } else {
      toggleBtn.style.display = "none";
    }
  }

  /* 6. 18-Row Comparison Table */
  function scoreBadge(score) {
    if (score === "Full") return `<span class="score-badge full">✓ ${pick("Full", "সম্পূর্ণ")}</span>`;
    if (score === "Partial") return `<span class="score-badge partial">◐ ${pick("Partial", "আংশিক")}</span>`;
    return `<span class="score-badge none">✕ ${pick("None", "নেই")}</span>`;
  }

  function renderCompare() {
    const tbody = $("compareTableBody");
    const btn = $("toggleCompareBtn");
    if (!tbody) return;
    const rows = state.compareExpanded ? DATA.compare : DATA.compare.slice(0, 9);
    tbody.innerHTML = rows.map(r => `
      <tr>
        <td>${pick(r.fe, r.fb)}</td>
        <td class="col-pf">${scoreBadge(r.pfs)}<div>${pick(r.pfe, r.pfb)}</div></td>
        <td>${scoreBadge(r.ws)}<div>${pick(r.we, r.wb)}</div></td>
        <td>${scoreBadge(r.ds)}<div>${pick(r.de, r.db)}</div></td>
        <td>${scoreBadge(r.os)}<div>${pick(r.oe, r.ob)}</div></td>
      </tr>
    `).join("");
    if (btn) {
      btn.textContent = state.compareExpanded
        ? pick("Show Fewer Rows", "সংক্ষিপ্ত তালিকা দেখুন")
        : pick(`Show All ${DATA.compare.length} Comparison Rows`, `সব ${DATA.compare.length}টি তুলনা দেখুন`);
    }
  }

  /* 7. 15-Step Guided Tour */
  function renderSteps() {
    const grid = $("stepsGrid");
    if (!grid) return;
    grid.innerHTML = DATA.steps.map(s => `
      <article class="step-card">
        <div class="step-num">STEP ${s.num}</div>
        <h4>${pick(s.te, s.tb)}</h4>
        <p>${pick(s.se, s.sb)}</p>
      </article>
    `).join("");
  }

  /* 8. Pricing & Payment Gateways */
  function renderPricing() {
    const grid = $("pricingGrid");
    const gwEl = $("gatewayPills");
    if (grid) {
      const yearly = state.billing === "yearly";
      grid.innerHTML = DATA.plans.map(plan => {
        const price = yearly ? formatBdt(plan.yearlyBdt) : formatBdt(plan.monthlyBdt);
        const period = yearly ? pick("/ year", "/ বছর") : pick("/ month", "/ মাস");
        const items = pick(plan.featuresEn, plan.featuresBn);
        const cls = plan.popular ? "popular" : (plan.accent === "amber" ? "accent-amber" : plan.accent === "emerald" ? "accent-emerald" : "");
        return `
          <article class="plan-card ${cls}">
            ${plan.popular ? `<span class="popular-ribbon">${pick("MOST POPULAR", "সবচেয়ে জনপ্রিয়")}</span>` : ""}
            <h3 class="plan-name">${pick(plan.nameEn, plan.nameBn)}</h3>
            <p class="plan-tagline">${pick(plan.taglineEn, plan.taglineBn)}</p>
            <div class="plan-price-row">
              <span class="plan-price">${price}</span>
              <span class="plan-period">${period}</span>
            </div>
            <div class="plan-savings">${yearly ? pick(plan.savingsEn, plan.savingsBn) : pick("Billed monthly · BDT", "মাসিক পেমেন্ট · টাকা")}</div>
            <ul class="plan-list">${items.map(it => `<li>${it}</li>`).join("")}</ul>
            <button type="button" class="btn ${plan.popular ? "btn-primary" : "btn-secondary"}" data-choose-plan="${plan.id}">
              ${pick(`Choose ${plan.nameEn}`, `${plan.nameBn} প্ল্যান নিন`)}
            </button>
          </article>
        `;
      }).join("");

      grid.querySelectorAll("[data-choose-plan]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.selectedPlanId = btn.getAttribute("data-choose-plan");
          openModal("download");
        });
      });
    }
    if (gwEl) {
      gwEl.innerHTML = DATA.gateways.map(g => `
        <span class="gateway-pill">
          <span class="provider-dot" style="background:${g.color};"></span>
          <span>${pick(g.nameEn, g.nameBn)}</span>
        </span>
      `).join("");
    }
  }

  /* 9. FAQ Accordion */
  function renderFaq() {
    const list = $("faqList");
    if (!list) return;
    list.innerHTML = DATA.faq.map((item, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0}">
          <span>${pick(item.qe, item.qb)}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
        <div class="faq-a">${pick(item.ae, item.ab)}</div>
      </div>
    `).join("");

    list.querySelectorAll(".faq-q").forEach(btn => {
      btn.addEventListener("click", () => {
        const parent = btn.closest(".faq-item");
        const open = parent.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
      });
    });
  }

  /* 10. Download & Payment Modal + Lightbox */
  function renderModalContent() {
    const plan = DATA.plans.find(p => p.id === state.selectedPlanId) || DATA.plans[1];
    const yearly = state.billing === "yearly";
    const price = yearly ? formatBdt(plan.yearlyBdt) + pick(" / year", " / বছর") : formatBdt(plan.monthlyBdt) + pick(" / month", " / মাস");
    const badge = $("modalSelectedPlanBadge");
    const sub = $("modalSubtitle");
    const payGrid = $("modalPayGrid");

    if (badge) badge.textContent = `${pick(plan.nameEn, plan.nameBn)} · ${price}`;
    if (sub) {
      sub.textContent = pick(
        "Download the official Penflow AI Word v3.1.18 app for Windows PC (31 MB) or Android Mobile (APK) below. To activate Penflow Cloud daily token quotas, send your plan fee to any verified TechZone IT account:",
        "নিচ থেকে অফিসিয়াল Penflow AI Word v3.1.18 অ্যাপ — পিসি (Windows · ৩১ MB) অথবা মোবাইল (Android APK) ডাউনলোড করুন। Penflow Cloud দৈনিক টোকেন সাবস্ক্রিপশন অ্যাক্টিভেট করতে টেকজোন আইটির ভেরিফায়েড অ্যাকাউন্টে ফি পাঠান:"
      );
    }
    if (payGrid) {
      payGrid.innerHTML = DATA.gateways.map(g => `
        <div class="pay-card">
          <div class="pay-card-head">
            <strong style="display:inline-flex;align-items:center;gap:7px;font-size:0.9rem;"><span class="provider-dot" style="background:${g.color};"></span>${pick(g.nameEn, g.nameBn)}</strong>
            ${/^\d+$/.test(g.account) ? `<button type="button" class="copy-btn" data-copy="${g.account}">${pick("Copy", "কপি")}</button>` : ""}
          </div>
          <div style="font-family:var(--font-mono);font-size:0.9rem;font-weight:700;color:#fff;margin-bottom:3px;">${g.account}</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);">${pick(g.typeEn, g.typeBn)} · ${g.holder}</div>
        </div>
      `).join("");
      payGrid.querySelectorAll(".copy-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const val = btn.getAttribute("data-copy");
          if (navigator.clipboard) navigator.clipboard.writeText(val).catch(() => {});
          const orig = btn.textContent;
          btn.textContent = pick("Copied!", "কপি হয়েছে!");
          setTimeout(() => { btn.textContent = orig; }, 1400);
        });
      });
    }
  }

  function openLightboxImage(src, alt) {
    const img = $("lightboxImg");
    const modal = $("lightboxModal");
    if (!img || !modal) return;
    img.src = src;
    img.alt = alt || "";
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function renderScanCompareShowcase() {
    const tabs = $("scanSampleTabs");
    const srcImg = $("scanSourceImg");
    const docImg = $("scanOutputImg");
    const titleEl = $("scanSampleTitle");
    const metaEl = $("scanSampleMeta");
    const counterEl = $("scanCounter");
    if (!tabs || !srcImg || !docImg) return;

    const total = SCAN_COMPARE_SAMPLES.length;
    state.scanIdx = ((state.scanIdx % total) + total) % total;
    const cur = SCAN_COMPARE_SAMPLES[state.scanIdx];

    tabs.innerHTML = SCAN_COMPARE_SAMPLES.map((s, idx) => `
      <button type="button" class="scan-sample-tab ${idx === state.scanIdx ? "active" : ""}" role="tab" aria-selected="${idx === state.scanIdx}" data-scan-idx="${idx}">
        ${pick(s.tabEn, s.tabBn)}
      </button>
    `).join("");

    srcImg.style.opacity = "0.4";
    docImg.style.opacity = "0.4";
    setTimeout(() => {
      srcImg.src = cur.scanSrc;
      srcImg.alt = pick(cur.titleEn + " — Original Camera Scan", cur.titleBn + " — আসল ক্যামেরা স্ক্যান");
      docImg.src = cur.docSrc;
      docImg.alt = pick(cur.titleEn + " — Penflow Formatted Word Page", cur.titleBn + " — Penflow ফরম্যাটেড ওয়ার্ড পৃষ্ঠা");
      srcImg.style.opacity = "1";
      docImg.style.opacity = "1";
    }, 70);

    if (titleEl) titleEl.textContent = pick(cur.titleEn, cur.titleBn);
    if (metaEl) metaEl.textContent = pick(cur.metaEn, cur.metaBn);
    if (counterEl) counterEl.textContent = `${state.scanIdx + 1} / ${total}`;

    tabs.querySelectorAll(".scan-sample-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        state.scanIdx = Number(btn.getAttribute("data-scan-idx"));
        renderScanCompareShowcase();
      });
    });
  }

  function openModal(type) {
    if (type === "download") {
      renderModalContent();
      $("downloadModal").classList.add("open");
    } else if (type === "lightbox") {
      const cur = DATA.screenshots[state.shotIdx];
      $("lightboxImg").src = cur.src;
      $("lightboxImg").alt = pick(cur.titleEn, cur.titleBn);
      $("lightboxModal").classList.add("open");
    }
    document.body.style.overflow = "hidden";
  }

  /* 10b. Complex Math & 56 Real Work Samples Showcase + Full Web View */
  const SAMPLE_CATEGORIES = [
    { id: "all", en: "All 56 Samples", bn: "সব ৫৬টি স্যাম্পল" },
    { id: "math", en: "Math & Diagrams", bn: "গণিত ও ডায়াগ্রাম" },
    { id: "Exam & Question Papers", en: "Exam & Question Papers", bn: "পরীক্ষা ও প্রশ্নপত্র" },
    { id: "Academic & Research", en: "Academic & Research", bn: "একাডেমিক ও গবেষণা" },
    { id: "Office & Govt (BD)", en: "Office & Govt (BD)", bn: "অফিস ও সরকারি (বাংলাদেশ)" },
    { id: "Business, Finance & Legal", en: "Business, Finance & Legal", bn: "ব্যবসা, অর্থ ও আইন" },
    { id: "Personal & Career", en: "Personal & Career", bn: "ব্যক্তিগত ও ক্যারিয়ার" }
  ];

  function openSampleWebView(sampleId) {
    const samples = window.PENFLOW_SAMPLES || [];
    const mathItems = window.PENFLOW_MATH_SHOWCASE || [];
    const sample = samples.find(s => s.id === sampleId) || mathItems.find(s => s.id === sampleId);
    const modal = $("sampleWebViewModal");
    const iframe = $("sampleWebViewIframe");
    const loader = $("sampleWebViewLoader");
    if (!modal || !iframe) return;

    state.activeSampleId = sampleId;
    const previewUrl = LIVE_APP_URL + "?preview=1&template=" + encodeURIComponent(sampleId);
    const liveUrl = LIVE_APP_URL + "?template=" + encodeURIComponent(sampleId);

    if ($("sampleModalBadge")) $("sampleModalBadge").textContent = (sample && sample.badge) || "DOC";
    if ($("sampleModalTitle")) $("sampleModalTitle").textContent = sample ? pick(sample.titleEn, sample.titleBn) : sampleId;
    if ($("sampleModalDesc")) $("sampleModalDesc").textContent = sample ? (sample.descBn ? pick(sample.descEn, sample.descBn) : (pick(sample.categoryEn || "", sample.categoryBn || "") + (sample.descEn ? " · " + sample.descEn : ""))) : "";
    if ($("sampleModalDirectLink")) $("sampleModalDirectLink").href = previewUrl;
    if ($("sampleModalLiveAppLink")) $("sampleModalLiveAppLink").href = liveUrl;

    if (loader) loader.classList.remove("hidden");
    iframe.onload = () => {
      setTimeout(() => {
        if (loader && state.activeSampleId === sampleId) loader.classList.add("hidden");
      }, 1600);
    };
    iframe.src = previewUrl;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function renderSamples() {
    const mathGrid = $("mathShowcaseGrid");
    const tabsEl = $("sampleCategoryTabs");
    const gridEl = $("samplesGrid");
    const countEl = $("sampleCountBadge");
    const samples = window.PENFLOW_SAMPLES || [];
    const mathItems = window.PENFLOW_MATH_SHOWCASE || [];

    if (mathGrid && mathItems.length) {
      mathGrid.innerHTML = mathItems.map(item => {
        const directHref = LIVE_APP_URL + "?preview=1&template=" + encodeURIComponent(item.id);
        return `
          <article class="math-card">
            <div class="math-card-top">
              <span class="card-tag">${pick(item.badge, item.badgeBn)}</span>
              <span class="sample-math-tag">∑ ${pick("Real Codebase Render", "কোডবেজ রেন্ডার")}</span>
            </div>
            <h4>${pick(item.titleEn, item.titleBn)}</h4>
            <p>${pick(item.descEn, item.descBn)}</p>
            <div class="math-formula-pill">${item.formulaPreview}</div>
            <div class="math-card-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-sample="${item.id}">${pick("Open Full Web View", "ফুল ওয়েব ভিউতে দেখুন")}</button>
              <a href="${directHref}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${pick("Open in New Tab ↗", "নতুন ট্যাবে খুলুন ↗")}</a>
            </div>
          </article>
        `;
      }).join("");
    }

    if (tabsEl) {
      tabsEl.innerHTML = SAMPLE_CATEGORIES.map(cat => `
        <button type="button" class="pillar-btn ${cat.id === state.sampleCat ? "active" : ""}" role="tab" aria-selected="${cat.id === state.sampleCat}" data-sample-cat="${cat.id}">${pick(cat.en, cat.bn)}</button>
      `).join("");
      tabsEl.querySelectorAll("[data-sample-cat]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.sampleCat = btn.getAttribute("data-sample-cat") || "all";
          renderSamples();
        });
      });
    }

    if (gridEl && samples.length) {
      const q = state.sampleSearch.trim().toLowerCase();
      const filtered = samples.filter(s => {
        const catOk =
          state.sampleCat === "all" ||
          (state.sampleCat === "math" ? Boolean(s.hasMath) : s.categoryEn === state.sampleCat);
        if (!catOk) return false;
        if (!q) return true;
        const hay = `${s.id} ${s.titleEn} ${s.titleBn} ${s.descEn} ${s.categoryEn} ${s.categoryBn} ${s.badge}`.toLowerCase();
        return hay.includes(q);
      });

      if (countEl) {
        countEl.textContent = pick(`${filtered.length} / ${samples.length} Samples`, `${filtered.length} / ${samples.length} স্যাম্পল`);
      }

      if (!filtered.length) {
        gridEl.innerHTML = `<div class="samples-empty">${pick("No matching document sample found. Try another keyword or switch to All 56 Samples.", "কোনো মিল পাওয়া যায়নি। অন্য শব্দ লিখুন অথবা 'সব ৫৬টি স্যাম্পল' নির্বাচন করুন।")}</div>`;
      } else {
        gridEl.innerHTML = filtered.map(s => `
          <button type="button" class="sample-card" data-open-sample="${s.id}" title="${pick("Click to open in Full Web View", "ফুল ওয়েব ভিউতে খুলতে ক্লিক করুন")}">
            <div class="sample-card-head">
              <span class="sample-badge-pill">${s.badge}</span>
              ${s.hasMath ? `<span class="sample-math-tag">∑ ${pick("Math", "গণিত")}</span>` : ""}
            </div>
            <h4 class="sample-card-title">${pick(s.titleEn, s.titleBn)}</h4>
            <p class="sample-card-desc">${s.descEn}</p>
            <div class="sample-card-foot">
              <span class="sample-card-cat">${pick(s.categoryEn, s.categoryBn)}</span>
              <span class="sample-card-cta">${pick("Full Web View ↗", "ফুল ভিউ ↗")}</span>
            </div>
          </button>
        `).join("");
      }

      document.querySelectorAll("[data-open-sample]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-open-sample");
          if (id) openSampleWebView(id);
        });
      });
    }
  }

  function closeModals() {
    document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
    const sampleFrame = $("sampleWebViewIframe");
    if (sampleFrame && sampleFrame.src && sampleFrame.src !== "about:blank") {
      sampleFrame.src = "about:blank";
    }
    state.activeSampleId = null;
    document.body.style.overflow = "";
  }

  /* 11. Continuous Hero Motion Graph Canvas */
  function initHeroMotionGraph() {
    const canvas = $("heroMotionCanvas");
    if (!canvas) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mx = 0.5, my = 0.4, tx = 0.5, ty = 0.4, t = 0;

    const ribbons = [
      { amp: 46, freq: 0.0023, speed: 0.015, yRatio: 0.28, color: "rgba(34, 211, 238, 0.24)", width: 2.0, phase: 0.0 },
      { amp: 58, freq: 0.0018, speed: 0.011, yRatio: 0.36, color: "rgba(99, 102, 241, 0.24)", width: 2.2, phase: 1.7 },
      { amp: 38, freq: 0.0031, speed: 0.018, yRatio: 0.44, color: "rgba(168, 85, 247, 0.18)", width: 1.6, phase: 3.1 },
      { amp: 30, freq: 0.0026, speed: 0.013, yRatio: 0.22, color: "rgba(56, 189, 248, 0.16)", width: 1.4, phase: 4.5 }
    ];

    const nodes = Array.from({ length: 18 }, (_, i) => ({
      ribbonIdx: i % ribbons.length,
      u: (i + 0.5) / 18,
      speed: 0.00055 + (i % 4) * 0.00022,
      r: 2.0 + (i % 3) * 0.9
    }));

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", e => {
      tx = e.clientX / Math.max(1, window.innerWidth);
      ty = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    function waveY(rb, x, time) {
      const parallax = (mx - 0.5) * 42 + (my - 0.5) * 24;
      return h * rb.yRatio
        + Math.sin(x * rb.freq + time * rb.speed * 60 + rb.phase) * rb.amp
        + Math.cos(x * rb.freq * 0.55 - time * rb.speed * 35 + rb.phase) * (rb.amp * 0.45)
        + parallax * 0.25;
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      t += 0.016;
      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;

      // Continuous harmonic motion ribbons with soft luminous fill
      for (const rb of ribbons) {
        ctx.beginPath();
        const step = Math.max(16, Math.round(w / 72));
        for (let x = -step; x <= w + step; x += step) {
          const y = waveY(rb, x, t);
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = rb.color;
        ctx.lineWidth = rb.width;
        ctx.stroke();
      }

      // Kinetic glowing pulse nodes riding along the live motion graph
      for (const n of nodes) {
        n.u = (n.u + n.speed) % 1;
        const x = n.u * w;
        const rb = ribbons[n.ribbonIdx];
        const y = waveY(rb, x, t);

        const glow = ctx.createRadialGradient(x, y, 0, x, y, n.r * 5.2);
        glow.addColorStop(0, "rgba(103, 232, 249, 0.72)");
        glow.addColorStop(0.45, "rgba(99, 102, 241, 0.22)");
        glow.addColorStop(1, "rgba(34, 211, 238, 0)");
        ctx.beginPath();
        ctx.arc(x, y, n.r * 5.2, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "#e0f2fe";
        ctx.fill();
      }

      if (!reduced) requestAnimationFrame(draw);
    }
    draw();
  }

  /* 12. Scroll Progress, Navbar, Reveals, Spotlight & Counters */
  function initInteractions() {
    const progress = $("scrollProgress");
    const navWrap = $("navbarWrap");

    const onScroll = () => {
      const top = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progress) progress.style.width = ((top / max) * 100).toFixed(2) + "%";
      if (navWrap) navWrap.classList.toggle("scrolled", top > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const revObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(el => revObserver.observe(el));

    document.querySelectorAll(".spotlight-card").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });

    const countObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.getAttribute("data-count"));
        if (!target) return;
        const start = performance.now();
        const dur = 950;
        const tick = now => {
          const p = Math.min(1, (now - start) / dur);
          const ease = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * ease));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        countObserver.unobserve(el);
      });
    }, { threshold: 0.4 });
    document.querySelectorAll("[data-count]").forEach(el => countObserver.observe(el));
  }

  function renderAll() {
    applyStaticI18n();
    renderScreenshots();
    renderScanCompareShowcase();
    renderSamples();
    renderFootprintAndWorkflows();
    renderFeatures();
    renderCompare();
    renderSteps();
    renderPricing();
    renderFaq();
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-lang");
        if (next && next !== state.lang) {
          state.lang = next;
          renderAll();
        }
      });
    });

    const videoToggle = $("heroVideoToggle");
    const bgVideo = $("heroBgVideo");
    if (videoToggle && bgVideo) {
      videoToggle.addEventListener("click", () => {
        if (bgVideo.paused) {
          bgVideo.play().catch(() => {});
          state.heroVideoPaused = false;
        } else {
          bgVideo.pause();
          state.heroVideoPaused = true;
        }
        updateHeroVideoButton();
      });
    }

    const nextBtn = $("shotNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.shotIdx = (state.shotIdx + 1) % DATA.screenshots.length;
        renderScreenshots();
      });
    }
    const shotViewport = $("shotViewport");
    if (shotViewport) shotViewport.addEventListener("click", () => openModal("lightbox"));

    const scanPrev = $("scanPrevBtn");
    const scanNext = $("scanNextBtn");
    if (scanPrev) {
      scanPrev.addEventListener("click", () => {
        state.scanIdx = (state.scanIdx - 1 + SCAN_COMPARE_SAMPLES.length) % SCAN_COMPARE_SAMPLES.length;
        renderScanCompareShowcase();
      });
    }
    if (scanNext) {
      scanNext.addEventListener("click", () => {
        state.scanIdx = (state.scanIdx + 1) % SCAN_COMPARE_SAMPLES.length;
        renderScanCompareShowcase();
      });
    }
    const bindZoomFrame = (frameId, imgId) => {
      const fr = $(frameId);
      if (!fr) return;
      const openFn = () => {
        const im = $(imgId);
        if (im && im.src) openLightboxImage(im.src, im.alt);
      };
      fr.addEventListener("click", openFn);
      fr.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFn();
        }
      });
    };
    bindZoomFrame("scanSourceFrame", "scanSourceImg");
    bindZoomFrame("scanOutputFrame", "scanOutputImg");

    const searchEl = $("featureSearch");
    if (searchEl) {
      searchEl.addEventListener("input", e => {
        state.search = e.target.value;
        renderFeatures();
      });
    }
    const sampleSearchEl = $("sampleSearch");
    if (sampleSearchEl) {
      sampleSearchEl.addEventListener("input", e => {
        state.sampleSearch = e.target.value;
        renderSamples();
      });
    }
    const toggleFeat = $("toggleFeaturesBtn");
    if (toggleFeat) {
      toggleFeat.addEventListener("click", () => {
        state.featuresExpanded = !state.featuresExpanded;
        renderFeatures();
      });
    }
    const toggleCmp = $("toggleCompareBtn");
    if (toggleCmp) {
      toggleCmp.addEventListener("click", () => {
        state.compareExpanded = !state.compareExpanded;
        renderCompare();
      });
    }

    document.querySelectorAll(".billing-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        state.billing = btn.getAttribute("data-cycle") || "monthly";
        document.querySelectorAll(".billing-opt").forEach(b => b.classList.toggle("active", b === btn));
        renderPricing();
      });
    });

    const dlBase = `${DATA.meta.repoUrl}/releases/latest/download/`;
    const winUrl = dlBase + (DATA.meta.installerFile || "Penflow-AI-Word-Setup-3.1.18.exe");
    const apkUrl = dlBase + (DATA.meta.androidApkFile || "Penflow-AI-Word-v3.1.18-android-release.apk");
    const trackPenflowEvent = (eventName, params) => {
      try {
        if (typeof window.gtag === "function") window.gtag("event", eventName, params || {});
        if (typeof window.fbq === "function") {
          const fbEvent = /download|store/i.test(eventName) ? "Lead" : "ViewContent";
          window.fbq("track", fbEvent, Object.assign({ content_name: eventName }, params || {}));
        }
        if (typeof window.clarity === "function") window.clarity("set", "last_action", eventName);
      } catch (_) {}
    };
    window.__penflowTrack = trackPenflowEvent;
    document.querySelectorAll("[data-download-target]").forEach(el => {
      const target = el.getAttribute("data-download-target");
      el.setAttribute("href", target === "android" ? apkUrl : winUrl);
      el.addEventListener("click", () => {
        trackPenflowEvent(target === "android" ? "android_apk_download" : "windows_exe_download", {
          version: DATA.meta.version,
          platform: target || "windows"
        });
      });
    });
    document.querySelectorAll("[data-track-event]").forEach(el => {
      el.addEventListener("click", () => {
        trackPenflowEvent(el.getAttribute("data-track-event"), { version: DATA.meta.version });
      });
    });

    document.querySelectorAll("[data-open-modal]").forEach(btn => {
      btn.addEventListener("click", () => openModal(btn.getAttribute("data-open-modal")));
    });
    document.querySelectorAll("[data-close-modal]").forEach(btn => btn.addEventListener("click", closeModals));
    document.querySelectorAll(".modal-backdrop").forEach(bg => {
      bg.addEventListener("click", e => { if (e.target === bg) closeModals(); });
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeModals(); });

    const menuBtn = $("mobileMenuBtn");
    const drawer = $("mobileDrawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
        drawer.setAttribute("aria-hidden", String(!open));
      });
      drawer.querySelectorAll("a, button").forEach(el => {
        el.addEventListener("click", () => {
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    try {
      const urlLang = new URLSearchParams(window.location.search).get("lang");
      const defaultLang = window.__PENFLOW_DEFAULT_LANG__ || "";
      if ((urlLang && urlLang.toLowerCase().startsWith("bn")) || defaultLang === "bn") {
        state.lang = "bn";
        document.documentElement.lang = "bn";
        document.querySelectorAll(".lang-btn").forEach(b => {
          const active = b.getAttribute("data-lang") === "bn";
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
      }
    } catch (_) {}
    // Lazy-start hero background reel ONLY on desktop (>= 900px) after first paint so mobile & LCP stay fast
    try {
      const bgVideo = $("heroBgVideo");
      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (bgVideo && !reduced && window.innerWidth >= 900) {
        const startReel = () => {
          if (!state.heroVideoPaused && bgVideo.readyState === 0) {
            bgVideo.preload = "metadata";
            bgVideo.play().catch(() => {});
          }
        };
        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(startReel, { timeout: 2200 });
        } else {
          setTimeout(startReel, 1400);
        }
      }
    } catch (_) {}
    renderMarquee();
    renderAll();
    bindEvents();
    initHeroMotionGraph();
    initLiveStudioStage();
    initInteractions();
  });
})();
