/**
 * PRESÉ — Premium Automotive Door Guard
 * Client-side Controller & Validation Architecture
 */

// Brand & Product Configuration
const PRESE_CONFIG = {
  brandName: 'PRESÉ',
  productName: 'PRESÉ Door Guard',
  currency: 'KRW',
  priceFormatted: '₩49,900',
  priceRaw: 49900,
  batchStatus: 'PRE-PRODUCTION • LIMITED FIRST BATCH',
  timelineStatus: 'TO BE CONFIRMED',
  contactEmail: 'contact@prese-official.com',
  instagramUrl: 'https://instagram.com/prese.official',
  supportedCarBrands: [
    'Genesis', 'Mercedes-Benz', 'BMW', 'Audi', 'Volvo', 'Lexus', 
    'Porsche', 'Tesla', 'Land Rover', 'Hyundai', 'Kia', 'Other'
  ]
};

// Bilingual Localization Dictionary (EN & KO)
const I18N = {
  en: {
    statusBadge: 'PRE-PRODUCTION • LIMITED FIRST BATCH',
    headerStatus: 'Prototype Validation',
    navProblem: 'The Problem',
    navDesign: 'Design',
    navDetails: 'Details',
    navConstruction: 'Construction',
    navMaterials: 'Materials',
    navPreorder: 'Pre-Order',
    navFaq: 'FAQ',
    heroEyebrow: 'AUTOMOTIVE ACCESSORIES',
    heroStatement1: 'Preserve the design.',
    heroStatement2: 'Protect your car.',
    heroTagline: 'Protection without compromising design.',
    heroDesc: 'An understated door protector designed to help protect your car without looking like an aftermarket accessory.',
    heroProductLabel: 'PRESÉ Door Guard',
    heroCtaPreorder: 'PRE-ORDER',
    heroCtaDesign: 'DISCOVER THE DESIGN',
    heroPrototypeNote: 'Final material, durability, construction and performance specifications are currently being validated through prototype testing.',
    
    problemEyebrow: 'THE PROBLEM',
    problemTitle: 'Your car deserves better than this.',
    problemSubtitle: 'Most door protectors solve the problem of protection. Few consider the design of the car they\'re protecting.',
    conventionalTitle: 'Conventional Door Protector',
    conventional1: 'Bulky and visually distracting',
    conventional2: 'Generic blue/pink foam sponges',
    conventional3: 'Clearly aftermarket appearance',
    conventional4: 'Disrupts vehicle contour lines',
    preseCardTitle: 'PRESÉ Door Guard',
    prese1: 'Ultra-slim low profile form',
    prese2: 'Automotive synthetic leather finish',
    prese3: 'Seamlessly integrated appearance',
    prese4: 'Follows vehicle character lines',
    coreStatement1: 'Most door protectors solve the problem of protection.',
    coreStatement2: 'Few consider the design of the car they\'re protecting.',

    designEyebrow: 'THE DESIGN',
    designTitle: 'Designed to belong.',
    designDesc: 'Instead of adding another visible accessory to your car, PRESÉ is designed to follow its lines, proportions and character.',

    detailsEyebrow: 'DESIGN PRINCIPLES',
    detailsTitle: 'Considered in every dimension.',
    p1Title: 'LOW-PROFILE FORM',
    p1Desc: 'Designed to minimize visual bulk and maintain the natural silhouette of the vehicle door.',
    p2Title: 'AUTOMOTIVE MATERIALS',
    p2Desc: 'Developed with premium automotive aesthetics in mind, harmonizing with luxury vehicle finishes.',
    p3Title: 'IMPACT ABSORPTION',
    p3Desc: 'A layered construction intended to help absorb everyday parking impacts without distortion.',
    p4Title: 'EVERYDAY REFINEMENT',
    p4Desc: 'Engineered for practical everyday automotive use in demanding parking environments.',
    detailsDisclaimer: '* Final specifications and performance are subject to prototype testing.',

    constructionEyebrow: 'CONSTRUCTION',
    constructionTitle: 'Built from the inside out.',
    constructionDesc: 'The visible surface is only the beginning. PRESÉ is being developed around a layered construction designed to combine premium aesthetics with practical protection.',
    layer1Title: '1. Premium Synthetic Leather',
    layer1Desc: 'Automotive-grade surface with subtle embossed PRESÉ monogram.',
    layer2Title: '2. Soft Cushioning Foam',
    layer2Desc: 'Resilient cushioning layer engineered for everyday door strike impact absorption.',
    layer3Title: '3. Rigid Core Matrix',
    layer3Desc: 'Structural composite core providing contour stability and deflection resistance.',
    layer4Title: '4. Automotive Adhesive',
    layer4Desc: 'Paint-safe, durable automotive-grade mounting bond.',
    constructionDisclaimer: 'Final construction and material specifications are subject to prototype validation.',

    materialsEyebrow: 'FINISHES & TEXTURES',
    materialsTitle: 'Curated automotive palette.',
    mat1Badge: 'CURRENT CONCEPT',
    mat1Title: 'Obsidian Black',
    mat1Desc: 'Understated matte black synthetic leather with debossed script monogram.',
    mat2Badge: 'SECONDARY CONCEPT',
    mat2Title: 'Graphite Grey',
    mat2Desc: 'Monochrome charcoal tone complementing dark metallic vehicle paintwork.',
    mat3Badge: 'FUTURE FINISH',
    mat3Title: 'Taupe / Cognac',
    mat3Desc: 'Warm leather tone inspired by bespoke luxury automotive cabin appointments.',
    materialsNote: 'Final material selection will be based on appearance, durability, weather resistance and long-term automotive use.',

    whyEyebrow: 'PHILOSOPHY',
    whyTitle: 'Why PRESÉ.',
    why1Pillar: 'PROTECT',
    why1Desc: 'Designed to help protect vulnerable door areas against everyday minor dings and door strikes.',
    why2Pillar: 'PRESERVE',
    why2Desc: 'Designed to respect the original lines, reflection curves, and elegance of your vehicle.',
    why3Pillar: 'REFINE',
    why3Desc: 'A premium, tactile design object instead of another disposable, generic accessory.',

    preorderEyebrow: 'VALIDATION & PRE-ORDER',
    preorderTitle: 'Be among the first.',
    preorderDesc: 'PRESÉ is currently in prototype development. We\'re opening a limited first-batch pre-order to validate demand before moving into production.',
    preorderCta: 'RESERVE MY PRESÉ',
    preorderPrice: '₩49,900',
    preorderSet: '/ 1 Set (4 Pieces)',
    timelineHead: 'Expected Production',
    timelineVal: 'TO BE CONFIRMED',
    timelineDesc: 'Production and delivery timing will be confirmed after prototype and manufacturing validation.',
    formHeader: 'Reserve Your Set',
    formBadge: 'NO IMMEDIATE CHARGE',
    labelName: 'Full Name',
    labelEmail: 'Email Address',
    labelPhone: 'Phone Number',
    labelBrand: 'Vehicle Brand',
    labelModel: 'Vehicle Model',
    labelColor: 'Color Finish',
    labelQty: 'Quantity',
    optUpdates: 'I\'d like to receive updates about the first production batch.',
    formDisclaimer: 'No payment is charged today. This is an early pre-production reservation to validate demand and reserve your place in the first batch.',

    faqEyebrow: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle: 'Clarity and transparency.',
    
    finalBrand: 'PRESÉ',
    finalStatement: 'Preserve the design. Protect your car.',
    finalTagline: 'Protection without compromising design.',
    finalCta: 'PRE-ORDER',
    footerStatus: 'PRESÉ is currently in prototype development. Final material, durability, construction and performance specifications are subject to prototype validation.'
  },
  ko: {
    statusBadge: '프리 프로덕션 • 한정 수량 1차 배치',
    headerStatus: '프로토타입 검증 단계',
    navProblem: '문제 정의',
    navDesign: '디자인',
    navDetails: '상세 스펙',
    navConstruction: '내부 구조',
    navMaterials: '소재',
    navPreorder: '사전 예약',
    navFaq: '자주 묻는 질문',
    heroEyebrow: '프리미엄 자동차 액세서리',
    heroStatement1: '차의 디자인을 보존하고,',
    heroStatement2: '당신의 차를 보호합니다.',
    heroTagline: '디자인을 해치지 않는 보호.',
    heroDesc: '차량 고유의 실루엣을 해치지 않으면서 일상의 문콕 충격을 완화하도록 정밀 설계된 언더스테이티드 도어가드.',
    heroProductLabel: 'PRESÉ 도어가드',
    heroCtaPreorder: '사전 예약하기',
    heroCtaDesign: '디자인 살펴보기',
    heroPrototypeNote: '최종 소재, 내구성, 구조 및 성능 규격은 현재 프로토타입 테스트를 통해 철저히 검증 중입니다.',

    problemEyebrow: 'THE PROBLEM',
    problemTitle: '당신의 프리미엄 차량에는 그 이상의 가치가 필요합니다.',
    problemSubtitle: '기존 도어가드는 문콕 보호라는 기능에만 집중했습니다. 하지만 그 차의 디자인까지 고려한 제품은 거의 없었습니다.',
    conventionalTitle: '일반적인 도어가드',
    conventional1: '부피가 크고 시각적으로 거슬림',
    conventional2: '저가 파란색/분홍색 스폰지 형태',
    conventional3: '확연히 이질적인 애프터마켓 느낌',
    conventional4: '차량의 유려한 캐릭터 라인을 훼손',
    preseCardTitle: 'PRESÉ 도어가드',
    prese1: '초슬림 로우 프로파일 형태',
    prese2: '프리미엄 차량용 합성 가죽 마감',
    prese3: '순정 부품처럼 일체화된 외관',
    prese4: '차량의 곡선과 비율을 자연스럽게 계승',
    coreStatement1: '대부분의 도어가드는 보호 기능만을 해결합니다.',
    coreStatement2: '하지만 보호해야 할 자동차의 디자인을 진지하게 고려한 제품은 드뭅니다.',

    designEyebrow: 'THE DESIGN',
    designTitle: '차에 속하도록 디자인되다.',
    designDesc: '차량 외부에 또 하나의 이질적인 물건을 덧붙이는 대신, PRESÉ는 차체의 캐릭터 라인과 비율에 스며들도록 완성되었습니다.',

    detailsEyebrow: 'DESIGN PRINCIPLES',
    detailsTitle: '모든 각도에서 계산된 정밀함.',
    p1Title: '로우 프로파일 형태 (LOW-PROFILE)',
    p1Desc: '시각적 부피감을 최소화하여 도어 고유의 유려한 측면 라인을 온전히 유지합니다.',
    p2Title: '자동차 디자인 기반 소재',
    p2Desc: '프리미엄 자동차 내외장재와 조화를 이루는 고품질 질감과 마감을 연구합니다.',
    p3Title: '충격 흡수 레이어 구조',
    p3Desc: '일상적인 주차 접촉 충격을 효과적으로 완화하도록 다층 구조로 설계되었습니다.',
    p4Title: '일상적인 사용성 검증',
    p4Desc: '국내 주차 환경과 다양한 기후 조건 속에서 신뢰할 수 있는 일상성을 목표로 합니다.',
    detailsDisclaimer: '* 최종 스펙과 성능은 현재 프로토타입 검증을 거쳐 최종 확정됩니다.',

    constructionEyebrow: 'CONSTRUCTION',
    constructionTitle: '안에서부터 설계된 견고함.',
    constructionDesc: '보이는 표면은 시작에 불과합니다. PRESÉ는 감각적인 외형과 실질적인 보호 성능을 결합한 다층 레이어 구조로 개발되고 있습니다.',
    layer1Title: '1. 프리미엄 차량용 합성 가죽',
    layer1Desc: '섬세한 디보싱 PRESÉ 모노그램이 적용된 고급스러운 표면.',
    layer2Title: '2. 소프트 쿠셔닝 폼 레이어',
    layer2Desc: '일상적인 도어 충격을 유연하게 흡수하는 완충층.',
    layer3Title: '3. 고강도 리지드 코어 (TPU/ABS)',
    layer3Desc: '형태 변형을 방지하고 뒤틀림 없는 안정적 지지력을 제공하는 심재.',
    layer4Title: '4. 차량용 특수 점착제',
    layer4Desc: '차량 도장면을 손상시키지 않으면서 안정적인 고정력을 유지.',
    constructionDisclaimer: '최종 내부 구조 및 소재 스펙은 프로토타입 검증 과정에서 조정될 수 있습니다.',

    materialsEyebrow: 'FINISHES & TEXTURES',
    materialsTitle: '정제된 자동차 컬러 팔레트.',
    mat1Badge: '현재 개발 컨셉',
    mat1Title: '옵시디언 블랙 (Obsidian Black)',
    mat1Desc: '깊이 있는 매트 블랙 가죽 질감과 절제된 PRESÉ P 각인.',
    mat2Badge: '2차 컨셉',
    mat2Title: '그라파이트 그레이 (Graphite Grey)',
    mat2Desc: '다크 메탈릭 계열 차량과 세련되게 어우러지는 모던 톤.',
    mat3Badge: '향후 추가 검토',
    mat3Title: '토프 / 코냑 (Taupe / Cognac)',
    mat3Desc: '고급 수입차의 비스포크 브라운 인테리어에서 영감을 얻은 톤.',
    materialsNote: '최종 소재는 외관 완성도, 내구성, 내후성 및 장기 차량 테스트를 종합적으로 평가하여 최종 선정됩니다.',

    whyEyebrow: 'PHILOSOPHY',
    whyTitle: '왜 PRESÉ인가.',
    why1Pillar: '보호 (PROTECT)',
    why1Desc: '문콕에 취약한 도어 엣지를 일상의 충격으로부터 안전하게 보호합니다.',
    why2Pillar: '보존 (PRESERVE)',
    why2Desc: '자동차 디자이너가 의도한 고유의 실루엣과 감성을 훼손하지 않습니다.',
    why3Pillar: '정제 (REFINE)',
    why3Desc: '저렴한 소모품이 아닌, 자동차의 품격을 완성하는 하나의 오브제로 존재합니다.',

    preorderEyebrow: '수요 검증 및 사전 예약',
    preorderTitle: '가장 먼저 경험해 보세요.',
    preorderDesc: 'PRESÉ는 현재 프로토타입 개발 단계에 있습니다. 정식 양산 돌입 전, 수요를 정밀히 검증하기 위해 1차 한정 수량 사전 예약을 진행합니다.',
    preorderCta: 'PRESÉ 사전 예약하기',
    preorderPrice: '₩49,900',
    preorderSet: '/ 1 세트 (4개 구성)',
    timelineHead: '양산 예정 시기',
    timelineVal: '검증 후 확정 안내',
    timelineDesc: '프로토타입 및 양산 공정 검증이 완료된 직후 정확한 생산 일정과 배송 일정을 개별 안내해 드립니다.',
    formHeader: '사전 예약 신청서',
    formBadge: '현재 결제 금액 없음',
    labelName: '성함',
    labelEmail: '이메일 주소',
    labelPhone: '연락처',
    labelBrand: '차량 브랜드',
    labelModel: '차종 (예: G80, 5시리즈, E클래스 등)',
    labelColor: '선호 색상',
    labelQty: '예약 수량',
    optUpdates: '첫 번째 양산 배치 진행 상황 및 출시 소식을 가장 먼저 받아보겠습니다.',
    formDisclaimer: '오늘 결제되는 금액은 일절 없습니다. 본 양식은 수요 검증 및 1차 생산 배치 우선권을 확보하기 위한 사전 예약 의향서입니다.',

    faqEyebrow: '자주 묻는 질문',
    faqTitle: '투명하고 솔직한 안내.',

    finalBrand: 'PRESÉ',
    finalStatement: '차의 디자인을 보존하고, 당신의 차를 보호합니다.',
    finalTagline: '디자인을 해치지 않는 보호.',
    finalCta: '사전 예약하기',
    footerStatus: 'PRESÉ는 현재 프로토타입 개발 단계에 있으며, 최종 소재 및 성능 규격은 정밀 테스트 후 확정됩니다.'
  }
};

// State
let currentLang = 'en';

// Update Language on DOM
function updateLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem('prese_lang', lang);

  // Update active buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Replace text using data-i18n keys
  const dict = I18N[lang];
  if (!dict) return;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Update placeholders
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const modelInput = document.getElementById('carModel');

  if (lang === 'ko') {
    if (nameInput) nameInput.placeholder = '홍길동';
    if (emailInput) emailInput.placeholder = 'example@email.com';
    if (phoneInput) phoneInput.placeholder = '010-1234-5678';
    if (modelInput) modelInput.placeholder = 'G80, E-Class, 520i 등';
  } else {
    if (nameInput) nameInput.placeholder = 'James Miller';
    if (emailInput) emailInput.placeholder = 'james@example.com';
    if (phoneInput) phoneInput.placeholder = '+82 10 1234 5678';
    if (modelInput) modelInput.placeholder = 'E-Class, 5 Series, G80, etc.';
  }
}

// Preorder Form Submission & Intent Validation
function initPreorderForm() {
  const form = document.getElementById('preorderForm');
  const successCard = document.getElementById('successCard');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const carBrand = document.getElementById('carBrand').value;
    const carModel = document.getElementById('carModel').value.trim();
    const color = document.getElementById('colorPref').value;
    const quantity = parseInt(document.getElementById('quantity').value, 10) || 1;
    const receiveUpdates = document.getElementById('receiveUpdates').checked;

    // Validation checks
    if (!name || !email || !phone || !carBrand || !carModel) {
      alert(currentLang === 'ko' ? '모든 필수 항목을 입력해 주세요.' : 'Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert(currentLang === 'ko' ? '올바른 이메일 주소를 입력해 주세요.' : 'Please enter a valid email address.');
      return;
    }

    // Reservation Code Generation (e.g. PRESE-2026-X892)
    const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    const reservationCode = `PRESE-2026-${randomSuffix}`;
    const timestamp = new Date().toISOString();

    // Data Structure (Ready for DB / Webhook / Toss Payments / Stripe)
    const reservationRecord = {
      reservationId: reservationCode,
      createdAt: timestamp,
      customer: {
        name,
        email,
        phone,
        wantsBatchUpdates: receiveUpdates
      },
      vehicle: {
        brand: carBrand,
        model: carModel
      },
      order: {
        item: PRESE_CONFIG.productName,
        colorFinish: color,
        quantity: quantity,
        unitPrice: PRESE_CONFIG.priceRaw,
        totalAmount: PRESE_CONFIG.priceRaw * quantity,
        currency: PRESE_CONFIG.currency,
        status: 'INTENT_RECORDED_NO_PAYMENT_COLLECTED'
      },
      paymentGatewayIntegration: {
        readyForTossPayments: true,
        readyForStripe: true,
        note: 'Payment capture disabled during pre-production demand validation'
      }
    };

    // Save to LocalStorage for persistence & demo verification
    const existing = JSON.parse(localStorage.getItem('prese_preorders') || '[]');
    existing.push(reservationRecord);
    localStorage.setItem('prese_preorders', JSON.stringify(existing));

    console.info('PRESÉ Preorder Intent Logged:', reservationRecord);

    // Update receipt card
    document.getElementById('receiptId').textContent = reservationCode;
    document.getElementById('receiptName').textContent = name;
    document.getElementById('receiptCar').textContent = `${carBrand} ${carModel}`;
    document.getElementById('receiptFinish').textContent = color;
    document.getElementById('receiptQty').textContent = `${quantity} Set (${quantity * 4} Pcs)`;
    document.getElementById('receiptTotal').textContent = `₩${(PRESE_CONFIG.priceRaw * quantity).toLocaleString('ko-KR')} (₩0 charged today)`;

    // Show confirmation card and hide form
    form.style.display = 'none';
    successCard.style.display = 'block';

    // Smooth scroll to confirmation
    successCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

// Accordion Logic
function initAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      items.forEach(other => {
        other.classList.remove('active');
        other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// Navigation & Smooth Scroll
function initNavigation() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');

  // Sticky header background transition
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile menu toggle
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
      });
    });
  }

  // Smooth scroll links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initAccordion();
  initPreorderForm();

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      updateLanguage(e.target.dataset.lang);
    });
  });

  // Restore saved language or default to English
  const savedLang = localStorage.getItem('prese_lang') || 'en';
  updateLanguage(savedLang);
});
