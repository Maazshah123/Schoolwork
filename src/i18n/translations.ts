export type Lang = "en" | "ar";

type Dict = {
  brand: string; tagline: string;
  nav: { home: string; setup: string; play: string; dashboard: string; languages: string };
  startDemo: string;
  home: { pill: string; title1: string; title2: string; title3: string; title4: string; desc: string; ctaPrimary: string; ctaSecondary: string; chips: string[] };
  setup: { title: string; sub: string; cards: { t: string; d: string }[] };
  play: {
    kicker: string;
    title: string;
    sub: string;
    childSetup: string;
    childSetupBlurb: string;
    childName: string;
    age: string;
    dialect: string;
    land: string;
    knownLetters: string;
    buddies: string[];
    preview: string;
    starting: string;
    focus: string;
    letterLabel: string;
    recommended: string;
    step2: string;
    reading: string;
    writing: string;
    target: string;
    practiceOneByOne: string;
    letterProgress: string;
    traceConfidenceTitle: string;
    traceConfidenceHint: string;
    clear: string;
    check: string;
    eraser: string;
    colors: string;
    hearSound: string;
  };
  dashboard: { kicker: string; title: string; sub: string; reading: string; writing: string; mastery: string; streak: string; recognition: string; tracing: string; readiness: string; latest: string; latestText: string; currentChild: string; currentChildText: string; lastPlayed: string; sessionMode: string; sessionCount: string; action: string; actionText: string; why: string; whyList: string[] };
  languages: { kicker: string; title: string; ui: string; dialects: string; backend: string; uiList: string[]; dialectList: string[] };
  footer: string;
};

export const t: Record<Lang, Dict> = {
  en: {
    brand: "Alphabet Magic World",
    tagline: "Playful Arabic Adventures",
    nav: { home: "Home", setup: "Setup", play: "Play", dashboard: "Dashboard", languages: "Languages" },
    startDemo: "Start Demo",
    home: {
      pill: "Joyful learning for little explorers",
      title1: "Arabic letters",
      title2: "become",
      title3: "colorful cartoon",
      title4: "adventures",
      desc: "Alphabet Magic World helps children read, listen, trace, and grow with playful lands, cheerful characters, and a learning system that adapts to every child.",
      ctaPrimary: "Play the lesson",
      ctaSecondary: "See language support",
      chips: ["Kid-friendly design", "Arabic letters & sounds", "MSA / Egyptian / Gulf", "Parent & teacher dashboard"],
    },
    setup: {
      title: "Magical Worlds",
      sub: "Pick a world your child loves — each one shapes the lessons.",
      cards: [
        { t: "Magic Classroom", d: "Friendly teacher, big letter cards, gentle voice." },
        { t: "Outdoor Letter Play", d: "Letters in meadows, butterflies and giggles." },
        { t: "Story Corner", d: "Cozy reading nook with plush friends." },
        { t: "Happy Progress", d: "Stars, balloons and confetti for every win." },
      ],
    },
    play: {
      kicker: "Play",
      title: "Build a child profile, shape the first lesson path",
      sub: "Pick a name, age, world buddy and learning dialect. The system updates the lesson path, visual identity and recommendations.",
      childSetup: "Child setup",
      childSetupBlurb:
        "Everything is designed to be simple, colourful and clear for families and teachers.",
      childName: "Child name",
      age: "Age",
      dialect: "Learning dialect",
      land: "Magic land",
      knownLetters: "Known letters at baseline",
      buddies: ["Falcon", "Moon Cat", "Star Turtle", "Desert Fox"],
      preview: "This preview changes with every profile choice so the child journey feels personal.",
      starting: "Starting confidence",
      focus: "Focus Arabic letter",
      letterLabel: "Arabic letter",
      recommended: "Recommended mode",
      step2: "Step 2 — Choose an island",
      reading: "Reading Island",
      writing: "Writing Island",
      target: "Target Arabic letter",
      practiceOneByOne:
        "Trace each Arabic letter in order. Lift your finger between strokes to draw the nuqta (dot) or a second part of the same letter — for example ج or ب.",
      letterProgress: "Arabic letter {n} of {t}",
      traceConfidenceTitle: "Trace confidence",
      traceConfidenceHint: "A soft estimate of how closely your tracing follows the guide. Keep practising — every try helps!",
      clear: "Clear board",
      check: "Check trace",
      eraser: "Eraser",
      colors: "Colors",
      hearSound: "Play sound",
    },
    dashboard: {
      kicker: "Dashboard",
      title: "Live learning insights",
      sub: "Scores, streaks, and recommendations update as the child plays.",
      reading: "Reading score",
      writing: "Writing score",
      mastery: "Overall mastery",
      streak: "Daily streak",
      recognition: "Letter recognition",
      tracing: "Tracing confidence",
      readiness: "Return readiness",
      latest: "Latest event",
      latestText: "Writing revision suggested for letter ج.",
      currentChild: "Current child",
      currentChildText: "Layan in Jungle world with Desert Fox.",
      lastPlayed: "Last played letter",
      sessionMode: "Session mode",
      sessionCount: "Session count",
      action: "Recommended action",
      actionText: "Repeat reading cards for the target letter",
      why: "Why children like this flow",
      whyList: ["Big buttons and simple choices", "Colorful, playful visual style", "Cheerful sounds for every win"],
    },
    languages: {
      kicker: "Languages",
      title: "Built for Arabic, designed for everyone",
      ui: "UI languages",
      dialects: "Learning dialects",
      backend: "Backend-ready payload (FastAPI) — coming soon",
      uiList: ["English", "العربية"],
      dialectList: ["MSA", "Egyptian", "Gulf"],
    },
    footer: "© Alphabet Magic World — Crafted with love for little learners.",
  },
  ar: {
    brand: "Alphabet Magic World",
    tagline: "مغامرات عربية مرحة",
    nav: { home: "الرئيسية", setup: "الإعداد", play: "اللعب", dashboard: "لوحة التقدم", languages: "اللغات" },
    startDemo: "ابدأ التجربة",
    home: {
      pill: "تعلّم مرح للمستكشفين الصغار",
      title1: "حروف العربية",
      title2: "تصبح",
      title3: "مغامرات كرتونية",
      title4: "ملوّنة",
      desc: "يساعد عالم الحروف السحرية الأطفال على القراءة والاستماع والتتبع والتقدم من خلال عوالم مرحة وشخصيات محببة ونظام تعلم يتكيف مع كل طفل.",
      ctaPrimary: "ابدأ الدرس",
      ctaSecondary: "عرض دعم اللغات",
      chips: ["تصميم ملائم للأطفال", "حروف وأصوات عربية", "فصحى / مصري / خليجي", "لوحة لأولياء الأمور والمعلمين"],
    },
    setup: {
      title: "عوالم سحرية",
      sub: "اختر عالماً يحبه طفلك — كل عالم يشكّل الدروس بطريقته.",
      cards: [
        { t: "الفصل السحري", d: "معلمة ودودة، بطاقات حروف كبيرة، صوت لطيف." },
        { t: "اللعب في الهواء الطلق", d: "حروف في المروج وفراشات وضحكات." },
        { t: "ركن القصة", d: "ركن قراءة دافئ مع أصدقاء من القماش." },
        { t: "تقدم سعيد", d: "نجوم وبالونات واحتفال مع كل إنجاز." },
      ],
    },
    play: {
      kicker: "اللعب",
      title: "أنشئ ملف الطفل وشكّل أول مساراً تعليمياً",
      sub: "اختر الاسم والعمر والرفيق واللهجة؛ يتجدّد المسار والهوية والتوصيات تلقائياً.",
      childSetup: "إعداد الطفل",
      childSetupBlurb: "كل شيء مبسّط وواضح وألوانه هادئة ليناسب الأهل والمعلّمين.",
      childName: "اسم الطفل",
      age: "العمر",
      dialect: "لهجة التعلّم",
      land: "العالم السحري",
      knownLetters: "عدد الحروف المعروفة مبدئياً",
      buddies: ["الصقر", "قطّ القمر", "سلحفاة النجوم", "ثعلب الصحراء"],
      preview: "تتجدّد هذه المعاينة مع كل خيار لتبدو الرحلة خاصّة بطفلك.",
      starting: "ثقة البداية",
      focus: "الحرف المستهدف",
      letterLabel: "الحرف",
      recommended: "الوضع المقترح",
      step2: "الخطوة الثانية — اختر جزيرة",
      reading: "جزيرة القراءة",
      writing: "جزيرة الكتابة",
      target: "الحرف المستهدف",
      practiceOneByOne: "تتبّع الحروف واحداً تلو الآخر. ارفع إصبعك بين السكتين لتضيف النقطة أو جزءاً ثانياً من الحرف.",
      letterProgress: "الحرف {n} من {t}",
      traceConfidenceTitle: "درجة التتبّع",
      traceConfidenceHint: "تقدير لطيف لمدى قرب خطّك من الشكل المرشد. واصِل التمرين — كل محاولة تُحدث فرقاً!",
      clear: "مسح اللوحة",
      check: "تحقّق من التتبّع",
      eraser: "الممحاة",
      colors: "الألوان",
      hearSound: "تشغيل الصوت",
    },
    dashboard: {
      kicker: "اللوحة",
      title: "متابعة فورية للتعلم",
      sub: "تتحدث الدرجات والسلاسل والتوصيات أثناء لعب الطفل.",
      reading: "درجة القراءة",
      writing: "درجة الكتابة",
      mastery: "الإتقان الكلي",
      streak: "السلسلة اليومية",
      recognition: "تمييز الحروف",
      tracing: "ثقة التتبع",
      readiness: "جاهزية العودة",
      latest: "آخر حدث",
      latestText: "اقتُرحت مراجعة كتابة لحرف ج.",
      currentChild: "الطفل الحالي",
      currentChildText: "ليان في عالم الغابة مع ثعلب الصحراء.",
      lastPlayed: "آخر حرف",
      sessionMode: "وضع الجلسة",
      sessionCount: "عدد الجلسات",
      action: "إجراء مقترح",
      actionText: "كرّر بطاقات القراءة للحرف المستهدف",
      why: "لماذا يحب الأطفال هذا التدفق",
      whyList: ["أزرار كبيرة وخيارات بسيطة", "أسلوب بصري ملوّن ومرح", "أصوات مبهجة مع كل إنجاز"],
    },
    languages: {
      kicker: "اللغات",
      title: "مصمم للعربية، يناسب الجميع",
      ui: "لغات الواجهة",
      dialects: "لهجات التعلم",
      backend: "حمولة جاهزة للخادم (FastAPI) — قريباً",
      uiList: ["الإنجليزية", "العربية"],
      dialectList: ["الفصحى", "المصرية", "الخليجية"],
    },
    footer: "© Alphabet Magic World — صُنع بحب للمتعلمين الصغار.",
  },
};
