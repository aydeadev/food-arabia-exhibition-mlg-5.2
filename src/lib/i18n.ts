/**
 * Food Arabia Exhibition — Internationalization (i18n)
 * Trilingual: English (en), French (fr), Arabic (ar)
 *
 * This provides UI string translations. Content-heavy data (sectors, news,
 * speakers) remains in English for the pre-launch state; the i18n system
 * covers navigation, CTAs, section headings, and form labels — the strings
 * users see most frequently.
 */

export type Language = "en" | "fr" | "ar";

export const translations = {
  en: {
    // Header
    "nav.visit": "Visit",
    "nav.exhibit": "Exhibit",
    "nav.programme": "Programme",
    "nav.exhibitors": "Exhibitors",
    "nav.sectors": "Sectors",
    "nav.news": "News",
    "nav.about": "About",
    "header.bookStand": "Book a Stand",
    "header.register": "Register to Visit",
    "header.startsIn": "Starts in",
    "header.exhibition2026": "EXHIBITION 2026",
    "header.menu": "Menu",
    "header.event": "Event",
    "header.close": "Close",
    "header.contact": "Contact",

    // Hero
    "hero.eyebrow": "International Food, Beverage, Processing & Packaging Exhibition",
    "hero.title1": "Food Arabia",
    "hero.title2": "Exhibition",
    "hero.support": "Connecting global suppliers, manufacturers, buyers, and decision-makers across the food value chain.",
    "hero.registerVisit": "Register to Visit",
    "hero.bookStand": "Book a Stand",
    "hero.downloadBrochure": "Download Brochure",
    "hero.scroll": "Scroll",

    // Facts rail
    "facts.date": "Date",
    "facts.venue": "Venue",
    "facts.hours": "Opening Hours",
    "facts.access": "Access",
    "facts.city": "City",

    // Proof stats
    "proof.eyebrow": "Expected at the 2026 edition",
    "proof.title": "A focused trade audience and international exhibition floor",
    "proof.body": "Figures below represent the organiser's targets for the inaugural edition and will be verified against actual attendance after the event.",
    "proof.visitors": "Expected Trade Visitors",
    "proof.exhibitors": "Expected Exhibitors",
    "proof.countries": "Countries Represented",
    "proof.speakers": "Conference Speakers",
    "proof.note": "All figures shown are pre-event targets. Verified post-show data will be published in the post-show report.",

    // Market opportunity
    "market.eyebrow": "Market Opportunity",
    "market.title": "Where global food business meets regional opportunity",
    "market.cta": "Explore Exhibiting",

    // Journey split
    "journey.eyebrow": "Choose your path",
    "journey.title": "Two ways to take part in Food Arabia",
    "journey.body": "Whether you are sourcing products and suppliers or showcasing your brand to a regional trade audience, Food Arabia is built around your goal.",
    "journey.forVisitors": "Visitors",
    "journey.forExhibitors": "Exhibitors",
    "journey.visitors.body": "Discover thousands of products, meet hundreds of international exhibitors, and access the latest food-industry innovations — all in three focused trade days.",
    "journey.exhibitors.body": "Put your products in front of qualified trade buyers, distributors, and procurement teams from across MENA and beyond. Choose your stand, your sector zone, and your pavilion.",
    "journey.register": "Register to Visit",
    "journey.bookStand": "Book a Stand",
    "journey.sourceProducts": "What you can source",

    // Sectors
    "sectors.eyebrow": "Industry Sectors",
    "sectors.title": "The complete food value chain, organised",
    "sectors.description": "Eight grouped categories spanning food products, beverages, ingredients, processing, packaging, and cold chain — covering every segment of the industry.",
    "sectors.browseDirectory": "Browse exhibitor directory",
    "sectors.exhibitInSector": "Exhibit in your sector",

    // Experiences
    "experiences.eyebrow": "Event Experiences",
    "experiences.title": "More than an exhibition floor",
    "experiences.registerAttend": "Register to attend",

    // Programme
    "programme.eyebrow": "Conference Programme",
    "programme.title": "Ten themes shaping the future of food",
    "programme.viewFull": "View full programme",
    "programme.getUpdates": "Get programme updates",

    // Final CTA
    "finalCta.eyebrow": "Join the inaugural edition",
    "finalCta.title": "Take your place at Food Arabia",
    "finalCta.body": "Join the inaugural edition of the region's new international food, beverage, processing, and packaging exhibition.",

    // Footer
    "footer.quickLinks": "Quick Links",
    "footer.practicalInfo": "Practical Info",
    "footer.stayConnected": "Stay Connected",
    "footer.newsletterDesc": "Get event updates, programme announcements, and exhibitor news.",
    "footer.subscribe": "Subscribe to updates",
    "footer.subscribed": "Thank you. You're subscribed.",
    "footer.yourEmail": "Your email",
    "footer.admin": "Admin",
    "footer.copyright": "Food Arabia Organising Committee",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Use",
    "footer.cookies": "Cookie Preferences",
    "footer.accessibility": "Accessibility",

    // Common
    "common.cancel": "Cancel",
    "common.close": "Close",
    "common.done": "Done",
    "common.submit": "Submit",
    "common.required": "Required",
  },
  fr: {
    // Header
    "nav.visit": "Visiter",
    "nav.exhibit": "Exposer",
    "nav.programme": "Programme",
    "nav.exhibitors": "Exposants",
    "nav.sectors": "Secteurs",
    "nav.news": "Actualités",
    "nav.about": "À propos",
    "header.bookStand": "Réserver un stand",
    "header.register": "S'inscrire pour visiter",
    "header.startsIn": "Commence dans",
    "header.exhibition2026": "EXPOSITION 2026",
    "header.menu": "Menu",
    "header.event": "Événement",
    "header.close": "Fermer",
    "header.contact": "Contact",

    // Hero
    "hero.eyebrow": "Exposition internationale de l'alimentation, des boissons, du traitement et de l'emballage",
    "hero.title1": "Food Arabia",
    "hero.title2": "Exposition",
    "hero.support": "Connecter les fournisseurs mondiaux, les fabricants, les acheteurs et les décideurs de l'industrie agroalimentaire.",
    "hero.registerVisit": "S'inscrire pour visiter",
    "hero.bookStand": "Réserver un stand",
    "hero.downloadBrochure": "Télécharger la brochure",
    "hero.scroll": "Défiler",

    // Facts rail
    "facts.date": "Date",
    "facts.venue": "Lieu",
    "facts.hours": "Heures d'ouverture",
    "facts.access": "Accès",
    "facts.city": "Ville",

    // Proof stats
    "proof.eyebrow": "Attendu à l'édition 2026",
    "proof.title": "Un public commercial qualifié et un plateau d'exposition international",
    "proof.body": "Les chiffres ci-dessous représentent les objectifs de l'organisateur pour l'édition inaugurale et seront vérifiés par rapport à la fréquentation réelle après l'événement.",
    "proof.visitors": "Visiteurs professionnels attendus",
    "proof.exhibitors": "Exposants attendus",
    "proof.countries": "Pays représentés",
    "proof.speakers": "Conférenciers",
    "proof.note": "Tous les chiffres présentés sont des objectifs pré-événement. Les données vérifiées post-salon seront publiées dans le rapport post-salon.",

    // Market opportunity
    "market.eyebrow": "Opportunité de marché",
    "market.title": "Où l'entreprise alimentaire mondiale rencontre l'opportunité régionale",
    "market.cta": "Explorer l'exposition",

    // Journey split
    "journey.eyebrow": "Choisissez votre parcours",
    "journey.title": "Deux façons de participer à Food Arabia",
    "journey.body": "Que vous recherchiez des produits et des fournisseurs ou que vous présentiez votre marque à un public commercial régional, Food Arabia est conçu autour de votre objectif.",
    "journey.forVisitors": "Visiteurs",
    "journey.forExhibitors": "Exposants",
    "journey.visitors.body": "Découvrez des milliers de produits, rencontrez des centaines d'exposants internationaux et accédez aux dernières innovations de l'industrie alimentaire — le tout en trois jours commerciaux ciblés.",
    "journey.exhibitors.body": "Présentez vos produits à des acheteurs qualifiés, des distributeurs et des équipes d'achat de toute la région MENA et au-delà. Choisissez votre stand, votre zone sectorielle et votre pavillon.",
    "journey.register": "S'inscrire pour visiter",
    "journey.bookStand": "Réserver un stand",
    "journey.sourceProducts": "Ce que vous pouvez trouver",

    // Sectors
    "sectors.eyebrow": "Secteurs de l'industrie",
    "sectors.title": "La chaîne de valeur alimentaire complète, organisée",
    "sectors.description": "Huit catégories regroupant les produits alimentaires, les boissons, les ingrédients, le traitement, l'emballage et la chaîne du froid — couvrant tous les segments de l'industrie.",
    "sectors.browseDirectory": "Parcourir l'annuaire des exposants",
    "sectors.exhibitInSector": "Exposer dans votre secteur",

    // Experiences
    "experiences.eyebrow": "Expériences de l'événement",
    "experiences.title": "Plus qu'un plateau d'exposition",
    "experiences.registerAttend": "S'inscrire pour participer",

    // Programme
    "programme.eyebrow": "Programme de la conférence",
    "programme.title": "Dix thèmes qui façonnent l'avenir de l'alimentation",
    "programme.viewFull": "Voir le programme complet",
    "programme.getUpdates": "Recevoir les mises à jour du programme",

    // Final CTA
    "finalCta.eyebrow": "Rejoignez l'édition inaugurale",
    "finalCta.title": "Prenez votre place à Food Arabia",
    "finalCta.body": "Rejoignez l'édition inaugurale de la nouvelle exposition internationale de l'alimentation, des boissons, du traitement et de l'emballage de la région.",

    // Footer
    "footer.quickLinks": "Liens rapides",
    "footer.practicalInfo": "Informations pratiques",
    "footer.stayConnected": "Restez connecté",
    "footer.newsletterDesc": "Recevez les mises à jour de l'événement, les annonces du programme et les actualités des exposants.",
    "footer.subscribe": "S'abonner aux mises à jour",
    "footer.subscribed": "Merci. Vous êtes abonné.",
    "footer.yourEmail": "Votre email",
    "footer.admin": "Admin",
    "footer.copyright": "Comité d'organisation de Food Arabia",
    "footer.privacy": "Politique de confidentialité",
    "footer.terms": "Conditions d'utilisation",
    "footer.cookies": "Préférences de cookies",
    "footer.accessibility": "Accessibilité",

    // Common
    "common.cancel": "Annuler",
    "common.close": "Fermer",
    "common.done": "Terminé",
    "common.submit": "Envoyer",
    "common.required": "Requis",
  },
  ar: {
    // Header
    "nav.visit": "زيارة",
    "nav.exhibit": "عرض",
    "nav.programme": "البرنامج",
    "nav.exhibitors": "العارضون",
    "nav.sectors": "القطاعات",
    "nav.news": "الأخبار",
    "nav.about": "حول",
    "header.bookStand": "احجز جناحًا",
    "header.register": "سجل للزيارة",
    "header.startsIn": "يبدأ خلال",
    "header.exhibition2026": "المعرض 2026",
    "header.menu": "القائمة",
    "header.event": "الحدث",
    "header.close": "إغلاق",
    "header.contact": "اتصل",

    // Hero
    "hero.eyebrow": "المعرض الدولي للأغذية والمشروبات والمعالجة والتعبئة والتغليف",
    "hero.title1": "فود العربية",
    "hero.title2": "المعرض",
    "hero.support": "ربط الموردين العالميين والمصنعين والمشترين وصناع القرار عبر سلسلة القيمة الغذائية.",
    "hero.registerVisit": "سجل للزيارة",
    "hero.bookStand": "احجز جناحًا",
    "hero.downloadBrochure": "تحميل الكتيب",
    "hero.scroll": "تمرير",

    // Facts rail
    "facts.date": "التاريخ",
    "facts.venue": "المكان",
    "facts.hours": "ساعات العمل",
    "facts.access": "الدخول",
    "facts.city": "المدينة",

    // Proof stats
    "proof.eyebrow": "متوقع في نسخة 2026",
    "proof.title": "جمهور تجاري مركز وقاعة عرض دولية",
    "proof.body": "الأرقام أدناه تمثل أهداف المنظم للنسخة الافتتاحية وسيتم التحقق منها مقابل الحضور الفعلي بعد الحدث.",
    "proof.visitors": "الزوار التجاريون المتوقعون",
    "proof.exhibitors": "العارضون المتوقعون",
    "proof.countries": "الدول الممثلة",
    "proof.speakers": "متحدثو المؤتمر",
    "proof.note": "جميع الأرقام المعروضة هي أهداف ما قبل الحدث. سيتم نشر البيانات الموثقة بعد المعرض في التقرير بعد العرض.",

    // Market opportunity
    "market.eyebrow": "فرصة السوق",
    "market.title": "حيث يلتقي قطاع الأعمال الغذائية العالمي بالفرصة الإقليمية",
    "market.cta": "استكشاف العرض",

    // Journey split
    "journey.eyebrow": "اختر مسارك",
    "journey.title": "طريقتان للمشاركة في فود العربية",
    "journey.body": "سواء كنت تبحث عن منتجات وموردين أو تعرض علامتك التجارية أمام جمهور تجاري إقليمي، تم بناء فود العربية حول هدفك.",
    "journey.forVisitors": "الزوار",
    "journey.forExhibitors": "العارضون",
    "journey.visitors.body": "اكتشف آلاف المنتجات، والتقِ بمئات العارضين الدوليين، واطلع على أحدث ابتكارات صناعة الأغذية — كل ذلك في ثلاثة أيام تجارية مركزة.",
    "journey.exhibitors.body": "اعرض منتجاتك أمام مشترين مؤهلين وموزعين وفرق مشتريات من جميع أنحاء منطقة الشرق الأوسط وشمال أفريقيا وما بعدها. اختر جناحك ومنطقة قطاعك وسرادقك.",
    "journey.register": "سجل للزيارة",
    "journey.bookStand": "احجز جناحًا",
    "journey.sourceProducts": "ما يمكنك العثور عليه",

    // Sectors
    "sectors.eyebrow": "قطاعات الصناعة",
    "sectors.title": "سلسلة القيمة الغذائية الكاملة، منظمة",
    "sectors.description": "ثماني فئات مجمعة تغطي المنتجات الغذائية والمشروبات والمكونات والمعالجة والتعبئة والتغليف وسلسلة التبريد — تغطي كل قطاعات الصناعة.",
    "sectors.browseDirectory": "تصفح دليل العارضين",
    "sectors.exhibitInSector": "اعرض في قطاعك",

    // Experiences
    "experiences.eyebrow": "تجارب الحدث",
    "experiences.title": "أكثر من قاعة عرض",
    "experiences.registerAttend": "سجل للحضور",

    // Programme
    "programme.eyebrow": "برنامج المؤتمر",
    "programme.title": "عشرة مواضيع تشكل مستقبل الغذاء",
    "programme.viewFull": "عرض البرنامج الكامل",
    "programme.getUpdates": "الحصول على تحديثات البرنامج",

    // Final CTA
    "finalCta.eyebrow": "انضم إلى النسخة الافتتاحية",
    "finalCta.title": "خذ مكانك في فود العربية",
    "finalCta.body": "انضم إلى النسخة الافتتاحية من معرض الأغذية والمشروبات والمعالجة والتغليف الدولي الجديد في المنطقة.",

    // Footer
    "footer.quickLinks": "روابط سريعة",
    "footer.practicalInfo": "معلومات عملية",
    "footer.stayConnected": "ابق على اتصال",
    "footer.newsletterDesc": "احصل على تحديثات الحدث وإعلانات البرنامج وأخبار العارضين.",
    "footer.subscribe": "اشترك في التحديثات",
    "footer.subscribed": "شكرًا. أنت مشترك الآن.",
    "footer.yourEmail": "بريدك الإلكتروني",
    "footer.admin": "الإدارة",
    "footer.copyright": "لجنة تنظيم فود العربية",
    "footer.privacy": "سياسة الخصوصية",
    "footer.terms": "شروط الاستخدام",
    "footer.cookies": "تفضيلات ملفات تعريف الارتباط",
    "footer.accessibility": "إمكانية الوصول",

    // Common
    "common.cancel": "إلغاء",
    "common.close": "إغلاق",
    "common.done": "تم",
    "common.submit": "إرسال",
    "common.required": "مطلوب",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;
