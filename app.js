/* Pretty Deco — Phase 1 Storefront (Vanilla JS, Zero Dependencies) */
(function () {
  'use strict';

  const STORAGE_KEYS = {
    theme: 'prettyDeco_theme',
    lang: 'prettyDeco_lang',
    favs: 'prettyDeco_favs',
    cart: 'prettyDeco_cart',
  };

  const ITEMS_PER_PAGE = 12;

  const DEFAULT_STORE = {
    name: 'Pretty Deco',
    handle: '@pretty_deco6',
    locationAr: 'سيق، ولاية معسكر',
    locationFr: 'Sig, Wilaya de Mascara',
    whatsapp: '213696158591',
    website: 'https://pretty-deco.netlify.app',
    currencyAr: 'دج',
    currencyFr: 'DA',
  };

  const COLOR_OPTIONS = [
    { id: 'lilac', hex: '#D3BEE5', ar: 'ليلاس ناعم', fr: 'Lilas doux' },
    { id: 'gold', hex: '#C9A76E', ar: 'ذهبي شامبانيا', fr: 'Or champagne' },
    { id: 'white', hex: '#FAF8FD', ar: 'أبيض لؤلؤي', fr: 'Blanc nacré' },
    { id: 'rose', hex: '#E6B2C6', ar: 'وردي بودرة', fr: 'Rose poudré' },
    { id: 'plum', hex: '#2B0F3F', ar: 'أرجواني ملكي', fr: 'Prune royal' },
    { id: 'custom', hex: 'linear-gradient(135deg,#C9A76E,#D3BEE5)', ar: 'لون مخصص', fr: 'Couleur au choix' },
  ];

  const I18N = {
    ar: {
      pageTitle: 'Pretty Deco | ديكور، توزيعات وهدايا مخصصة — سيق، معسكر',
      searchPlaceholder: 'ابحث بالاسم أو الكود (FR-01)...',
      sheetSearchPlaceholder: 'ابحث عن قسم...',
      filterBtn: 'تصفية',
      promoLocation: 'سيق، ولاية معسكر',
      promoCount: (n) => `${n} منتجاً متوفراً`,
      promoTitle: 'لمسة فاخرة لمناسباتكم السعيدة',
      promoSubtitle: 'باقات جاهزة، توزيعات راقية، إطارات مخصصة وورد ساتان — تُصمّم بحب حسب طلبكم قبل 7 أيام من الموعد.',
      promoCta: 'تصفح الباقات الجاهزة',
      promoContact: 'تواصل عبر واتساب',
      allCategories: 'الكل',
      quickAll: 'الكل',
      quickFeatured: 'الأكثر طلباً',
      quickFixed: 'سعر ثابت',
      quickQuantity: 'حسب الكمية',
      sortLabel: 'الترتيب',
      sortDefault: 'افتراضي',
      sortFeatured: 'الأكثر طلباً',
      sortPriceAsc: 'الأقل سعراً',
      sortPriceDesc: 'الأعلى سعراً',
      resultsCount: (shown, total) => shown === total ? `${total} منتج` : `عرض ${shown} من ${total}`,
      emptySearchTitle: 'لا توجد نتائج مطابقة',
      emptySearchDesc: 'جرّب البحث بكلمة أخرى أو إعادة ضبط الفلاتر لعرض جميع المنتجات.',
      resetFilters: 'عرض كل المنتجات',
      favTitle: 'المفضلة',
      favCount: (n) => n === 1 ? 'منتج واحد محفوظ' : `${n} منتجات محفوظة`,
      backToAll: 'عرض كل المنتجات ←',
      favEmptyTitle: 'قائمة المفضلة فارغة',
      favEmptyDesc: 'اضغط على أيقونة القلب لحفظ التصاميم التي أعجبتك والرجوع إليها بسهولة.',
      addToCart: 'أضف للسلة',
      orderWhatsapp: 'طلب مباشر عبر واتساب',
      orderWhatsappShort: 'واتساب',
      addedShort: 'تمت الإضافة ✓',
      loadMoreBtn: (shown, total) => `عرض المزيد (${shown} / ${total})`,
      allShownLabel: (total) => `تم عرض جميع المنتجات (${total} / ${total})`,
      contactTitle: 'تواصل معنا',
      contactHours: 'الرد والطلبات يومياً عبر واتساب وإنستغرام',
      contactLocation: 'سيق، ولاية معسكر — الجزائر',
      artisanQuote: 'كل قطعة تُصمَّم بحب وعناية لتليق بأجمل لحظاتكم ✨',
      totalLabel: 'الإجمالي',
      sendOrderWhatsapp: 'إرسال الطلب عبر واتساب',
      customize: 'اختر التفاصيل',
      categoriesTitle: 'الأقسام',
      cartTitle: 'سلة الطلبات',
      cartEmptyTitle: 'السلة فارغة حالياً',
      cartEmptyDesc: 'أضف منتجاتك المفضلة وأرسل الطلب مباشرة عبر واتساب.',
      subtotalFixed: 'مجموع المنتجات بسعر ثابت',
      subtotalEstimated: 'تقدير منتجات الكمية / ابتداءً من',
      quoteItemsLabel: 'منتجات حسب الطلب',
      depositNote: 'ملاحظة: يُطلب عربون 50% للطلبيات الكبيرة والكميات، والسعر النهائي يُؤكَّد عبر واتساب.',
      eventDateLabel: 'تاريخ المناسبة',
      dateWarningText: 'الموعد أقل من 7 أيام. يُرجى تأكيد الإمكانية فوراً عبر واتساب.',
      customerNameLabel: 'الاسم الكامل',
      customerCityLabel: 'البلدية / الولاية',
      namePlaceholder: 'الاسم',
      cityPlaceholder: 'سيق، معسكر',
      clearCart: 'إفراغ السلة',
      variantLabel: 'الاختيار',
      qtyLabel: 'الكمية',
      colorLabel: 'اللون المفضّل',
      noteLabel: 'الاسم أو العبارة المطلوبة (اختياري)',
      notePlaceholder: 'مثال: اسم المولود، تاريخ المناسبة...',
      navHome: 'الرئيسية',
      navCategories: 'الأقسام',
      navCart: 'السلة',
      navFavorites: 'المفضلة',
      cond1Title: 'مهلة التحضير',
      cond1Desc: 'يُرجى الطلب قبل 7 أيام على الأقل من تاريخ المناسبة.',
      cond2Title: 'العربون (50%)',
      cond2Desc: 'يُطلب عربون 50% لتأكيد الطلبيات الكبيرة والكميات.',
      cond3Title: 'الاستلام والتوصيل',
      cond3Desc: 'الاستلام من سيق / معسكر أو التوصيل بالاتفاق.',
      faqTitle: 'الأسئلة الشائعة',
      footerLocation: 'سيق، ولاية معسكر • @pretty_deco6',
      langSwitchLabel: 'FR',
      prevPage: 'السابق',
      nextPage: 'التالي',
      quoteText: 'حسب الطلب',
      estPrefix: 'تقديري:',
      addedToCart: 'تمت الإضافة إلى السلة ✓',
      addedToFav: 'أُضيف إلى المفضلة ♥',
      removedFromFav: 'أُزيل من المفضلة',
      cartCleared: 'تم إفراغ السلة',
      advancedFiltersTitle: 'تصفية متقدمة',
      filterCategoryLabel: 'القسم',
      filterPriceTypeLabel: 'نوع السعر',
      filterPriceRangeLabel: 'نطاق السعر (دج)',
      priceMinLabel: 'الحد الأدنى',
      priceMaxLabel: 'الحد الأقصى',
      priceTypeFixed: 'سعر ثابت',
      priceTypeStarting: 'ابتداءً من',
      priceTypeQuantity: 'حسب الكمية',
      priceTypeQuote: 'حسب الطلب',
      applyFiltersCount: (n) => n === 1 ? 'عرض منتج واحد' : `عرض ${n} منتجاً`,
      resetAllFilters: 'إعادة ضبط',
      shareProduct: 'مشاركة المنتج',
      linkCopied: 'تم نسخ رابط المنتج ✓',
      shareText: (name, code) => `اكتشف ${name} (#${code}) لدى Pretty Deco:`,
      backToTopLabel: 'العودة إلى الأعلى',
      filtersResetToast: 'تمت إعادة ضبط الفلاتر',
      waOrderHeader: 'طلبية جديدة عبر المتجر الإلكتروني',
      waUrgentWarning: '⚠️ تنبيه: موعد المناسبة أقل من 7 أيام، يُرجى تأكيد الإمكانية.',
      waGrandEstimate: 'التقدير الإجمالي (قبل التأكيد)',
      faqs: [
        {
          q: 'كم تستغرق مدة تحضير الطلبية؟',
          a: 'تتراوح المدة عادة بين 3 و7 أيام حسب المنتج والكمية. يُنصح بالحجز قبل 7 أيام على الأقل من موعد المناسبة.',
        },
        {
          q: 'هل يُطلب عربون لتأكيد الطلب؟',
          a: 'نعم، يُطلب عربون 50% لتأكيد الطلبيات الكبيرة والكميات، ويُتفق على التفاصيل مباشرة عبر واتساب.',
        },
        {
          q: 'كيف يتم الاستلام أو التوصيل؟',
          a: 'يتوفر الاستلام المحلي في سيق / ولاية معسكر، كما يمكن ترتيب التوصيل بالاتفاق حسب الولاية.',
        },
        {
          q: 'هل يمكن تخصيص الألوان والأسماء؟',
          a: 'بالتأكيد! كل التصاميم قابلة للتخصيص بالأسماء، التواريخ، العبارات والألوان التي تناسب مناسبتكم.',
        },
      ],
      loadError: 'تعذّر تحميل بيانات المنتجات. يُرجى تحديث الصفحة.',
    },
    fr: {
      pageTitle: 'Pretty Deco | Déco, dragées et cadeaux personnalisés — Sig, Mascara',
      searchPlaceholder: 'Rechercher par nom ou code (FR-01)...',
      sheetSearchPlaceholder: 'Rechercher une catégorie...',
      filterBtn: 'Filtrer',
      promoLocation: 'Sig, Wilaya de Mascara',
      promoCount: (n) => `${n} produits disponibles`,
      promoTitle: 'Une touche raffinée pour vos événements',
      promoSubtitle: 'Packs prêts, dragées élégantes, cadres personnalisés et roses en satin — créés sur mesure avec un délai minimum de 7 jours.',
      promoCta: 'Voir les Packs Prêts',
      promoContact: 'Contacter sur WhatsApp',
      allCategories: 'Tous',
      quickAll: 'Tous',
      quickFeatured: 'Populaires',
      quickFixed: 'Prix fixe',
      quickQuantity: 'Sur quantité',
      sortLabel: 'Trier',
      sortDefault: 'Par défaut',
      sortFeatured: 'Populaires',
      sortPriceAsc: 'Prix croissant',
      sortPriceDesc: 'Prix décroissant',
      resultsCount: (shown, total) => shown === total ? `${total} produits` : `${shown} sur ${total}`,
      emptySearchTitle: 'Aucun résultat trouvé',
      emptySearchDesc: 'Essayez un autre mot-clé ou réinitialisez les filtres pour afficher tous les produits.',
      resetFilters: 'Voir tous les produits',
      favTitle: 'Favoris',
      favCount: (n) => n === 1 ? '1 produit enregistré' : `${n} produits enregistrés`,
      backToAll: 'Voir tous les produits →',
      favEmptyTitle: 'Votre liste de favoris est vide',
      favEmptyDesc: 'Appuyez sur le cœur pour sauvegarder vos créations préférées et les retrouver facilement.',
      addToCart: 'Ajouter au panier',
      orderWhatsapp: 'Commander sur WhatsApp',
      orderWhatsappShort: 'WhatsApp',
      addedShort: 'Ajouté ✓',
      loadMoreBtn: (shown, total) => `Charger plus (${shown} / ${total})`,
      allShownLabel: (total) => `Tous les produits affichés (${total} / ${total})`,
      contactTitle: 'Contactez-nous',
      contactHours: 'Commandes et réponses tous les jours sur WhatsApp & Instagram',
      contactLocation: 'Sig, Wilaya de Mascara — Algérie',
      artisanQuote: 'Chaque création est réalisée à la main avec soin pour sublimer vos plus beaux moments ✨',
      totalLabel: 'Total',
      sendOrderWhatsapp: 'Envoyer la commande sur WhatsApp',
      customize: 'Personnaliser',
      categoriesTitle: 'Catégories',
      cartTitle: 'Mon Panier',
      cartEmptyTitle: 'Votre panier est vide',
      cartEmptyDesc: 'Ajoutez vos articles et envoyez votre commande directement sur WhatsApp.',
      subtotalFixed: 'Sous-total (prix fixe)',
      subtotalEstimated: 'Estimation (quantité / dès)',
      quoteItemsLabel: 'Articles sur devis',
      depositNote: 'Note : un acompte de 50% est demandé pour les grandes commandes. Le tarif final est confirmé sur WhatsApp.',
      eventDateLabel: "Date de l'événement",
      dateWarningText: "Délai inférieur à 7 jours. Merci de confirmer la disponibilité rapidement sur WhatsApp.",
      customerNameLabel: 'Nom complet',
      customerCityLabel: 'Ville / Wilaya',
      namePlaceholder: 'Votre nom',
      cityPlaceholder: 'Sig, Mascara',
      clearCart: 'Vider le panier',
      variantLabel: 'Option',
      qtyLabel: 'Quantité',
      colorLabel: 'Couleur préférée',
      noteLabel: 'Prénom ou texte à inscrire (optionnel)',
      notePlaceholder: 'Ex : prénom du bébé, date, message...',
      navHome: 'Accueil',
      navCategories: 'Catégories',
      navCart: 'Panier',
      navFavorites: 'Favoris',
      cond1Title: 'Délai de préparation',
      cond1Desc: "Merci de commander au moins 7 jours avant la date de l'événement.",
      cond2Title: 'Acompte (50%)',
      cond2Desc: 'Un acompte de 50% est requis pour valider les grandes commandes.',
      cond3Title: 'Retrait & Livraison',
      cond3Desc: 'Retrait local à Sig / Mascara ou livraison selon accord.',
      faqTitle: 'Questions fréquentes',
      footerLocation: 'Sig, Wilaya de Mascara • @pretty_deco6',
      langSwitchLabel: 'عربي',
      prevPage: 'Préc.',
      nextPage: 'Suiv.',
      quoteText: 'Sur devis',
      estPrefix: 'Estim. :',
      addedToCart: 'Ajouté au panier ✓',
      addedToFav: 'Ajouté aux favoris ♥',
      removedFromFav: 'Retiré des favoris',
      cartCleared: 'Panier vidé',
      advancedFiltersTitle: 'Filtres avancés',
      filterCategoryLabel: 'Catégorie',
      filterPriceTypeLabel: 'Type de prix',
      filterPriceRangeLabel: 'Fourchette de prix (DA)',
      priceMinLabel: 'Prix min',
      priceMaxLabel: 'Prix max',
      priceTypeFixed: 'Prix fixe',
      priceTypeStarting: 'À partir de',
      priceTypeQuantity: 'Selon quantité',
      priceTypeQuote: 'Sur devis',
      applyFiltersCount: (n) => n === 1 ? 'Afficher 1 produit' : `Afficher ${n} produits`,
      resetAllFilters: 'Réinitialiser',
      shareProduct: 'Partager le produit',
      linkCopied: 'Lien du produit copié ✓',
      shareText: (name, code) => `Découvrez ${name} (#${code}) chez Pretty Deco :`,
      backToTopLabel: 'Retour en haut',
      filtersResetToast: 'Filtres réinitialisés',
      waOrderHeader: 'Nouvelle commande depuis la boutique en ligne',
      waUrgentWarning: '⚠️ Attention : délai inférieur à 7 jours, merci de confirmer la disponibilité.',
      waGrandEstimate: 'Total estimé (à confirmer)',
      faqs: [
        {
          q: 'Quel est le délai de préparation ?',
          a: "Selon le produit et la quantité, comptez 3 à 7 jours. Nous recommandons de réserver au moins 7 jours avant votre événement.",
        },
        {
          q: 'Un acompte est-il demandé ?',
          a: 'Oui, un acompte de 50% confirme les grandes commandes et quantités. Les modalités sont convenues sur WhatsApp.',
        },
        {
          q: 'Comment récupérer ma commande ?',
          a: 'Retrait local à Sig / Wilaya de Mascara ou livraison selon accord.',
        },
        {
          q: 'Puis-je personnaliser les couleurs et prénoms ?',
          a: 'Bien sûr ! Chaque création peut être personnalisée avec vos prénoms, dates, textes et palette de couleurs.',
        },
      ],
      loadError: 'Impossible de charger le catalogue. Veuillez rafraîchir la page.',
    },
  };

  /* App State */
  const state = {
    store: { ...DEFAULT_STORE },
    categories: [],
    products: [],
    lang: readStorage(STORAGE_KEYS.lang, 'ar') === 'fr' ? 'fr' : 'ar',
    theme: readStorage(STORAGE_KEYS.theme, 'light') === 'dark' ? 'dark' : 'light',
    view: 'home', // 'home' | 'favorites'
    category: 'all',
    featuredOnly: false,
    priceTypes: [], // subset of ['fixed', 'starting', 'quantity', 'quote']
    priceMin: null,
    priceMax: null,
    sort: 'default',
    search: '',
    sheetSearch: '',
    visibleCount: ITEMS_PER_PAGE,
    favorites: readJsonStorage(STORAGE_KEYS.favs, []),
    cart: readJsonStorage(STORAGE_KEYS.cart, []),
    eventDate: '',
    customerName: '',
    customerCity: '',
    lastFocusedElement: null,
    modal: {
      productId: null,
      variantIndex: 0,
      qty: 1,
      colorId: 'lilac',
    },
  };

  if (!Array.isArray(state.favorites)) state.favorites = [];
  if (!Array.isArray(state.cart)) state.cart = [];

  /* Safe Storage Helpers */
  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore quota/privacy errors
    }
  }

  function readJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t() {
    return I18N[state.lang];
  }

  function currency() {
    return state.lang === 'ar' ? state.store.currencyAr : state.store.currencyFr;
  }

  /* Elegant Watercolor Lilac & Gold SVG Fallback Generator */
  function getCategoryVectorPath(kind, gold, goldDeep, accent) {
    switch (kind) {
      case 'packs':
        return `
          <rect x="64" y="62" width="72" height="52" rx="6" fill="none" stroke="${gold}" stroke-width="4" stroke-linejoin="round"/>
          <rect x="58" y="48" width="84" height="16" rx="4" fill="none" stroke="${gold}" stroke-width="4" stroke-linejoin="round"/>
          <line x1="100" y1="48" x2="100" y2="114" stroke="${goldDeep}" stroke-width="3.5"/>
          <path d="M100 48c-12-20-30-16-24-4 4 8 18 6 24 4zm0 0c12-20 30-16 24-4-4 8-18 6-24 4z" fill="none" stroke="${gold}" stroke-width="3.5" stroke-linejoin="round"/>
          <circle cx="100" cy="48" r="3" fill="${accent}"/>
        `;
      case 'favors':
        return `
          <path d="M72 68h56l8 42a8 8 0 0 1-8 9H72a8 8 0 0 1-8-9l8-42z" fill="none" stroke="${gold}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M84 68c0-18 32-18 32 0" fill="none" stroke="${goldDeep}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M100 80l4 8 9 1-6.5 6 1.5 9-8-4.5-8 4.5 1.5-9L87 89l9-1 4-8z" fill="${gold}" opacity="0.85"/>
          <path d="M84 54l16 14 16-14" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/>
        `;
      case 'soutenance':
        return `
          <polygon points="100,44 146,66 100,88 54,66" fill="none" stroke="${gold}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M72 76v22c0 8 12.5 15 28 15s28-7 28-15V76" fill="none" stroke="${goldDeep}" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M140 70v32" stroke="${gold}" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="140" cy="106" r="4.5" fill="${accent}"/>
        `;
      case 'frames':
        return `
          <rect x="62" y="42" width="76" height="76" rx="8" fill="none" stroke="${gold}" stroke-width="4"/>
          <rect x="72" y="52" width="56" height="56" rx="4" fill="none" stroke="${goldDeep}" stroke-width="2.2" stroke-dasharray="4 3"/>
          <path d="M107 66a15 15 0 1 0 0 28 12 12 0 1 1 0-28z" fill="${gold}" opacity="0.9"/>
          <circle cx="114" cy="72" r="2.2" fill="${accent}"/>
        `;
      case 'parties':
        return `
          <ellipse cx="86" cy="64" rx="16" ry="20" fill="none" stroke="${gold}" stroke-width="3.6"/>
          <ellipse cx="118" cy="72" rx="14" ry="18" fill="none" stroke="${goldDeep}" stroke-width="3.6"/>
          <path d="M86 84c-2 12 4 20 8 30M118 90c-2 10-8 16-12 24" fill="none" stroke="${gold}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M110 42l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${accent}" opacity="0.75"/>
          <circle cx="64" cy="88" r="2.5" fill="${gold}"/>
        `;
      case 'gifts':
        return `
          <path d="M100 50c-12 0-20 8-20 18 0 12 12 20 20 20s20-8 20-20c0-10-8-18-20-18z" fill="none" stroke="${gold}" stroke-width="3.8"/>
          <path d="M100 56c-6 4-8 12-2 18 6 6 12-2 8-10" fill="none" stroke="${goldDeep}" stroke-width="3" stroke-linecap="round"/>
          <path d="M100 88v28" stroke="${gold}" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M100 102c-10-2-18-10-18-16 8 0 16 6 18 16zm0 4c10-2 18-10 18-16-8 0-16 6-18 16z" fill="none" stroke="${goldDeep}" stroke-width="3" stroke-linejoin="round"/>
        `;
      case 'covers':
        return `
          <rect x="68" y="42" width="64" height="76" rx="6" fill="none" stroke="${gold}" stroke-width="4"/>
          <line x1="82" y1="42" x2="82" y2="118" stroke="${goldDeep}" stroke-width="3"/>
          <line x1="94" y1="66" x2="120" y2="66" stroke="${gold}" stroke-width="3" stroke-linecap="round"/>
          <line x1="94" y1="78" x2="116" y2="78" stroke="${gold}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
          <path d="M112 42v20l5-4 5 4V42" fill="${accent}" opacity="0.75"/>
        `;
      case 'business':
        return `
          <rect x="52" y="52" width="96" height="58" rx="7" fill="none" stroke="${gold}" stroke-width="4"/>
          <rect x="66" y="66" width="24" height="24" rx="3" fill="none" stroke="${goldDeep}" stroke-width="3"/>
          <rect x="73" y="73" width="10" height="10" fill="${accent}" opacity="0.75"/>
          <line x1="102" y1="70" x2="134" y2="70" stroke="${gold}" stroke-width="3" stroke-linecap="round"/>
          <line x1="102" y1="82" x2="128" y2="82" stroke="${gold}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
          <line x1="102" y1="94" x2="120" y2="94" stroke="${gold}" stroke-width="2.6" stroke-linecap="round" opacity="0.5"/>
        `;
      case 'education':
        return `
          <path d="M100 54c-14-8-30-6-40 2v52c10-8 26-10 40-2 14-8 30-6 40 2V56c-10-8-26-10-40-2z" fill="none" stroke="${gold}" stroke-width="3.8" stroke-linejoin="round"/>
          <line x1="100" y1="54" x2="100" y2="106" stroke="${goldDeep}" stroke-width="3"/>
          <path d="M100 32l2.5 5.5 6 .5-4.5 4 1.3 6-5.3-3-5.3 3 1.3-6-4.5-4 6-.5z" fill="${accent}" opacity="0.78"/>
        `;
      case 'packaging':
        return `
          <path d="M68 62h64l6 52H62l6-52z" fill="none" stroke="${gold}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M84 62c0-18 32-18 32 0" fill="none" stroke="${goldDeep}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M100 84l14 14-14 10-14-10z" fill="none" stroke="${accent}" stroke-width="2.6" stroke-linejoin="round" opacity="0.8"/>
          <circle cx="100" cy="91" r="2.2" fill="${gold}"/>
        `;
      case 'logo':
      default:
        return `
          <path d="M100 72c-10-22-38-34-46-16-6 14 6 28 24 30-14 5-20 20-12 28 10 10 28-2 34-22 6 20 24 32 34 22 8-8 2-23-12-28 18-2 30-16 24-30-8-18-36-6-46 16z" fill="${gold}" fill-opacity="0.25" stroke="${gold}" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M100 54v52" stroke="${accent}" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M100 54c-4-10-10-14-15-13M100 54c4-10 10-14 15-13" fill="none" stroke="${goldDeep}" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="78" cy="70" r="3" fill="${goldDeep}" opacity="0.7"/>
          <circle cx="122" cy="70" r="3" fill="${goldDeep}" opacity="0.7"/>
        `;
    }
  }

  function buildSvgFallbackDataUrl(kind, theme, labelText) {
    const isDark = theme === 'dark';
    const bgStart = isDark ? '#26163A' : '#F4EBF9';
    const bgEnd = isDark ? '#321E4B' : '#E5D7EE';
    const wash = isDark ? '#462B66' : '#D3BEE5';
    const gold = isDark ? '#DCBE8D' : '#C9A76E';
    const goldDeep = isDark ? '#E8CFA2' : '#8B6830';
    const accent = isDark ? '#FAF8FD' : '#2B0F3F';
    const textCol = isDark ? '#E8CFA2' : '#8B6830';

    const iconMarkup = getCategoryVectorPath(kind, gold, goldDeep, accent);
    const safeLabel = labelText ? escapeHtml(String(labelText).slice(0, 14)) : '';
    const isCompact = kind === 'logo';
    const labelSvg = (!isCompact && safeLabel)
      ? `<text x="100" y="136" text-anchor="middle" font-family="Cairo, Arial, sans-serif" font-size="11" font-weight="700" fill="${textCol}" letter-spacing="0.6">${safeLabel}</text>`
      : '';

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150" width="200" height="150">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="200" height="150" fill="url(#bg)"/>
      <circle cx="38" cy="30" r="36" fill="${wash}" opacity="0.5"/>
      <circle cx="170" cy="126" r="42" fill="${wash}" opacity="0.45"/>
      <rect x="8" y="8" width="184" height="134" rx="12" fill="none" stroke="${gold}" stroke-opacity="0.32" stroke-width="1.5"/>
      ${iconMarkup}
      ${labelSvg}
    </svg>`;

    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function applyImageWithFallback(imgEl, src, kind, labelText) {
    if (!imgEl) return;
    delete imgEl.dataset.fallbackKind;
    if (labelText) imgEl.dataset.fallbackLabel = labelText;

    const triggerFallback = () => {
      imgEl.onerror = null;
      imgEl.dataset.fallbackKind = kind || 'logo';
      if (labelText) imgEl.dataset.fallbackLabel = labelText;
      imgEl.src = buildSvgFallbackDataUrl(kind || 'logo', state.theme, imgEl.dataset.fallbackLabel || '');
    };

    if (!src) {
      triggerFallback();
      return;
    }

    imgEl.onerror = triggerFallback;
    imgEl.src = src;

    if (imgEl.complete && imgEl.naturalWidth === 0) {
      triggerFallback();
    }
  }

  function refreshFallbackImages() {
    document.querySelectorAll('img[data-fallback-kind]').forEach((img) => {
      const kind = img.dataset.fallbackKind || 'logo';
      const label = img.dataset.fallbackLabel || '';
      img.src = buildSvgFallbackDataUrl(kind, state.theme, label);
    });
  }

  function attachInlineImgFallbacks(container) {
    container.querySelectorAll('img[data-fb-kind]').forEach((img) => {
      const kind = img.dataset.fbKind || 'logo';
      const label = img.dataset.fbLabel || '';
      const activate = () => {
        img.onerror = null;
        img.dataset.fallbackKind = kind;
        img.dataset.fallbackLabel = label;
        img.src = buildSvgFallbackDataUrl(kind, state.theme, label);
      };
      img.addEventListener('error', activate, { once: true });
      if (img.complete && img.naturalWidth === 0) {
        activate();
      }
    });
  }

  /* Product Helpers */
  function getProductImage(product) {
    if (!product) return '';
    return product.image || (Array.isArray(product.images) ? product.images[0] : '') || '';
  }

  function getProductName(product) {
    return state.lang === 'ar' ? product.nameAr : product.nameFr;
  }

  function getProductDesc(product) {
    return state.lang === 'ar' ? product.descAr : product.descFr;
  }

  function getProductLead(product) {
    return state.lang === 'ar' ? product.leadTimeAr : product.leadTimeFr;
  }

  function getProductBadge(product) {
    return state.lang === 'ar' ? product.badgeAr : product.badgeFr;
  }

  function getProductPriceLabel(product) {
    if (state.lang === 'ar' && product.priceLabelAr) return product.priceLabelAr;
    if (state.lang === 'fr' && product.priceLabelFr) return product.priceLabelFr;
    if (product.price === null || product.price === undefined) return t().quoteText;
    if (product.priceType === 'starting') {
      return state.lang === 'ar'
        ? `ابتداءً من ${product.price} ${currency()}`
        : `À partir de ${product.price} ${currency()}`;
    }
    return `${product.price} ${currency()}`;
  }

  function getCategoryName(cat) {
    if (!cat) return '';
    return state.lang === 'ar' ? (cat.nameAr || cat.ar || '') : (cat.nameFr || cat.fr || '');
  }

  function getCategoryById(id) {
    return state.categories.find((c) => c.id === id) || null;
  }

  function getColorLabel(colorId) {
    const found = COLOR_OPTIONS.find((c) => c.id === colorId) || COLOR_OPTIONS[0];
    return state.lang === 'ar' ? found.ar : found.fr;
  }

  function formatMoney(amount) {
    return `${Math.round(amount).toLocaleString('fr-FR')} ${currency()}`;
  }

  function getPriceTypeLabel(priceType) {
    const map = {
      fixed: t().priceTypeFixed,
      starting: t().priceTypeStarting,
      quantity: t().priceTypeQuantity,
      quote: t().priceTypeQuote,
    };
    return map[priceType] || priceType;
  }

  function getActiveAdvancedFilterCount() {
    let count = 0;
    if (state.category !== 'all') count += 1;
    count += state.priceTypes.length;
    if (state.priceMin !== null || state.priceMax !== null) count += 1;
    return count;
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = state.products.filter((p) => p.available !== false);

    if (state.category !== 'all') {
      list = list.filter((p) => p.category === state.category);
    }

    if (state.featuredOnly) {
      list = list.filter((p) => p.featured === true);
    }

    if (state.priceTypes.length > 0) {
      list = list.filter((p) => state.priceTypes.includes(p.priceType));
    }

    if (state.priceMin !== null || state.priceMax !== null) {
      list = list.filter((p) => {
        if (typeof p.price !== 'number') return false;
        if (state.priceMin !== null && p.price < state.priceMin) return false;
        if (state.priceMax !== null && p.price > state.priceMax) return false;
        return true;
      });
    }

    if (q) {
      list = list.filter((p) => {
        const hay = [p.id, p.nameAr, p.nameFr, p.descAr, p.descFr, p.category]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      });
    }

    const sorted = [...list];
    if (state.sort === 'featured') {
      sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    } else if (state.sort === 'price-asc') {
      sorted.sort((a, b) => {
        const pa = typeof a.price === 'number' ? a.price : Number.POSITIVE_INFINITY;
        const pb = typeof b.price === 'number' ? b.price : Number.POSITIVE_INFINITY;
        return pa - pb;
      });
    } else if (state.sort === 'price-desc') {
      sorted.sort((a, b) => {
        const pa = typeof a.price === 'number' ? a.price : Number.NEGATIVE_INFINITY;
        const pb = typeof b.price === 'number' ? b.price : Number.NEGATIVE_INFINITY;
        return pb - pa;
      });
    }

    return sorted;
  }

  /* UI Translations & Theme */
  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    if (state.theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    writeStorage(STORAGE_KEYS.theme, state.theme);
    refreshFallbackImages();
  }

  function applyLanguage(lang) {
    state.lang = lang === 'fr' ? 'fr' : 'ar';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t().pageTitle;
    writeStorage(STORAGE_KEYS.lang, state.lang);

    const dict = t();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });

    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.placeholder = dict.searchPlaceholder;
    const sheetSearch = document.getElementById('sheet-search-input');
    if (sheetSearch) sheetSearch.placeholder = dict.sheetSearchPlaceholder;
    const noteInput = document.getElementById('modal-note-input');
    if (noteInput) noteInput.placeholder = dict.notePlaceholder;
    const nameInput = document.getElementById('customer-name-input');
    if (nameInput) nameInput.placeholder = dict.namePlaceholder;
    const cityInput = document.getElementById('customer-city-input');
    if (cityInput) cityInput.placeholder = dict.cityPlaceholder;
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    if (scrollTopBtn) {
      scrollTopBtn.setAttribute('aria-label', dict.backToTopLabel);
      scrollTopBtn.title = dict.backToTopLabel;
    }
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) langToggle.textContent = dict.langSwitchLabel;

    const promoPill = document.getElementById('promo-count-pill');
    if (promoPill) promoPill.textContent = dict.promoCount(state.products.length);

    renderFaq();
    renderAll();

    if (state.modal.productId) {
      updateModalContent();
    }
  }

  /* Toast */
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, 2200);
  }

  /* Rendering: FAQ */
  function renderFaq() {
    const list = document.getElementById('faq-list');
    if (!list) return;
    list.innerHTML = t().faqs.map((item) => `
      <details class="faq-item">
        <summary>${escapeHtml(item.q)}</summary>
        <p class="faq-answer">${escapeHtml(item.a)}</p>
      </details>
    `).join('');
  }

  /* Rendering: Horizontal Category Pills */
  function renderCategoriesStrip() {
    const container = document.getElementById('category-pills');
    if (!container) return;

    const allBtn = `
      <button type="button" class="cat-pill ${state.category === 'all' ? 'active' : ''}" data-cat="all">
        <span class="cat-avatar">
          <img src="images/brand/logo.webp" alt="${escapeHtml(t().allCategories)}" data-fb-kind="logo" data-fb-label="">
        </span>
        <span class="cat-label">${escapeHtml(t().allCategories)}</span>
      </button>
    `;

    const catBtns = state.categories.map((cat) => {
      const name = getCategoryName(cat);
      return `
        <button type="button" class="cat-pill ${state.category === cat.id ? 'active' : ''}" data-cat="${escapeHtml(cat.id)}">
          <span class="cat-avatar">
            <img src="${escapeHtml(cat.icon || 'images/brand/logo.webp')}" alt="${escapeHtml(name)}" data-fb-kind="${escapeHtml(cat.id)}" data-fb-label="">
          </span>
          <span class="cat-label">${escapeHtml(name)}</span>
        </button>
      `;
    }).join('');

    container.innerHTML = allBtn + catBtns;
    attachInlineImgFallbacks(container);
  }

  /* Rendering: Category Bottom Sheet List */
  function renderCategorySheetList() {
    const list = document.getElementById('sheet-categories-list');
    if (!list) return;
    const q = state.sheetSearch.trim().toLowerCase();

    const rows = [];
    const allCount = state.products.filter((p) => p.available !== false).length;
    if (!q || t().allCategories.toLowerCase().includes(q) || 'all'.includes(q)) {
      rows.push(`
        <button type="button" class="sheet-cat-item ${state.category === 'all' ? 'active' : ''}" data-sheet-cat="all">
          <span class="sheet-cat-thumb">
            <img src="images/brand/logo.webp" alt="${escapeHtml(t().allCategories)}" data-fb-kind="logo" data-fb-label="">
          </span>
          <span class="sheet-cat-name">${escapeHtml(t().allCategories)}</span>
          <span class="sheet-cat-count">${allCount}</span>
        </button>
      `);
    }

    state.categories.forEach((cat) => {
      const nameAr = cat.nameAr || cat.ar || '';
      const nameFr = cat.nameFr || cat.fr || '';
      if (q && !nameAr.toLowerCase().includes(q) && !nameFr.toLowerCase().includes(q) && !cat.id.toLowerCase().includes(q)) {
        return;
      }
      const count = state.products.filter((p) => p.category === cat.id && p.available !== false).length;
      rows.push(`
        <button type="button" class="sheet-cat-item ${state.category === cat.id ? 'active' : ''}" data-sheet-cat="${escapeHtml(cat.id)}">
          <span class="sheet-cat-thumb">
            <img src="${escapeHtml(cat.icon || 'images/brand/logo.webp')}" alt="${escapeHtml(getCategoryName(cat))}" data-fb-kind="${escapeHtml(cat.id)}" data-fb-label="">
          </span>
          <span class="sheet-cat-name">${escapeHtml(getCategoryName(cat))}</span>
          <span class="sheet-cat-count">${count}</span>
        </button>
      `);
    });

    list.innerHTML = rows.join('');
    attachInlineImgFallbacks(list);
  }

  /* Rendering: Advanced Filter Bottom Sheet */
  function renderFilterSheet() {
    const catWrap = document.getElementById('filter-categories');
    const typeWrap = document.getElementById('filter-price-types');
    const minInput = document.getElementById('filter-price-min');
    const maxInput = document.getElementById('filter-price-max');
    const liveCountEl = document.getElementById('filter-live-count');

    if (catWrap) {
      const allChip = `<button type="button" class="option-chip ${state.category === 'all' ? 'active' : ''}" data-filter-cat="all">${escapeHtml(t().allCategories)}</button>`;
      const catChips = state.categories.map((cat) =>
        `<button type="button" class="option-chip ${state.category === cat.id ? 'active' : ''}" data-filter-cat="${escapeHtml(cat.id)}">${escapeHtml(getCategoryName(cat))}</button>`
      ).join('');
      catWrap.innerHTML = allChip + catChips;
    }

    if (typeWrap) {
      const types = ['fixed', 'starting', 'quantity', 'quote'];
      typeWrap.innerHTML = types.map((type) =>
        `<button type="button" class="option-chip ${state.priceTypes.includes(type) ? 'active' : ''}" data-filter-type="${type}">${escapeHtml(getPriceTypeLabel(type))}</button>`
      ).join('');
    }

    if (minInput && document.activeElement !== minInput) {
      minInput.value = state.priceMin !== null ? String(state.priceMin) : '';
    }
    if (maxInput && document.activeElement !== maxInput) {
      maxInput.value = state.priceMax !== null ? String(state.priceMax) : '';
    }

    document.querySelectorAll('#price-presets .option-chip').forEach((btn) => {
      const pMin = btn.dataset.min === '' ? null : Number(btn.dataset.min);
      const pMax = btn.dataset.max === '' ? null : Number(btn.dataset.max);
      btn.classList.toggle('active', state.priceMin === pMin && state.priceMax === pMax);
    });

    if (liveCountEl) {
      const matched = getFilteredProducts().length;
      liveCountEl.textContent = t().applyFiltersCount(matched);
    }
  }

  /* Rendering: Active Filter Chips */
  function renderActiveChips(filteredCount, totalCount) {
    const chipsContainer = document.getElementById('active-filters');
    const resultsEl = document.getElementById('results-count');
    if (resultsEl) {
      resultsEl.textContent = t().resultsCount(filteredCount, totalCount);
    }
    if (!chipsContainer) return;

    const chips = [];
    if (state.category !== 'all') {
      const cat = getCategoryById(state.category);
      chips.push(`
        <span class="active-chip">
          <span>${escapeHtml(getCategoryName(cat) || state.category)}</span>
          <button type="button" data-clear-filter="category" aria-label="Remove category filter">×</button>
        </span>
      `);
    }
    if (state.featuredOnly) {
      chips.push(`
        <span class="active-chip">
          <span>${escapeHtml(t().quickFeatured)}</span>
          <button type="button" data-clear-filter="featured" aria-label="Remove featured filter">×</button>
        </span>
      `);
    }
    state.priceTypes.forEach((pt) => {
      chips.push(`
        <span class="active-chip">
          <span>${escapeHtml(getPriceTypeLabel(pt))}</span>
          <button type="button" data-clear-filter="priceType" data-clear-value="${escapeHtml(pt)}" aria-label="Remove price type filter">×</button>
        </span>
      `);
    });
    if (state.priceMin !== null || state.priceMax !== null) {
      const rangeText = state.priceMin !== null && state.priceMax !== null
        ? `${state.priceMin} – ${state.priceMax} ${currency()}`
        : state.priceMin !== null
          ? `≥ ${state.priceMin} ${currency()}`
          : `≤ ${state.priceMax} ${currency()}`;
      chips.push(`
        <span class="active-chip">
          <span>${escapeHtml(rangeText)}</span>
          <button type="button" data-clear-filter="priceRange" aria-label="Remove price range filter">×</button>
        </span>
      `);
    }
    if (state.search.trim()) {
      chips.push(`
        <span class="active-chip">
          <span>"${escapeHtml(state.search.trim())}"</span>
          <button type="button" data-clear-filter="search" aria-label="Clear search filter">×</button>
        </span>
      `);
    }
    chipsContainer.innerHTML = chips.join('');
  }

  /* Rendering: Single Product Card */
  function buildProductCardHtml(product) {
    const isFav = state.favorites.includes(product.id);
    const name = getProductName(product);
    const badge = getProductBadge(product);
    const lead = getProductLead(product);
    const priceLabel = getProductPriceLabel(product);
    const imgSrc = getProductImage(product);
    const isQuickAdd = product.priceType === 'fixed' && !product.variants;
    const ctaText = isQuickAdd ? t().addToCart : t().customize;
    const ctaIcon = isQuickAdd
      ? `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`
      : `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>`;

    return `
      <article class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="card-media" data-action="open-modal" data-id="${escapeHtml(product.id)}">
          <img
            src="${escapeHtml(imgSrc)}"
            alt="${escapeHtml(name)}"
            loading="lazy"
            decoding="async"
            data-fb-kind="${escapeHtml(product.category)}"
            data-fb-label="${escapeHtml(product.id)}"
          >
          ${badge ? `<span class="card-badge">${escapeHtml(badge)}</span>` : ''}
          <button
            type="button"
            class="fav-btn ${isFav ? 'is-fav' : ''}"
            data-action="toggle-fav"
            data-id="${escapeHtml(product.id)}"
            aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}"
            aria-pressed="${isFav ? 'true' : 'false'}"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>

        <div class="card-body">
          <div class="card-meta-row">
            <span class="product-code">#${escapeHtml(product.id)}</span>
            ${lead ? `<span class="card-lead"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>${escapeHtml(lead)}</span>` : ''}
          </div>
          <h3 class="card-title" data-action="open-modal" data-id="${escapeHtml(product.id)}">${escapeHtml(name)}</h3>
          <p class="card-price">${escapeHtml(priceLabel)}</p>
          <button
            type="button"
            class="card-cta ${isQuickAdd ? 'cta-add' : 'cta-customize'}"
            data-action="${isQuickAdd ? 'quick-add' : 'open-modal'}"
            data-id="${escapeHtml(product.id)}"
          >${ctaIcon}<span>${escapeHtml(ctaText)}</span></button>
        </div>
      </article>
    `;
  }

  /* Rendering: Catalog Grid & Progressive Load More */
  function renderCatalog() {
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-search-state');
    const pagination = document.getElementById('pagination');
    if (!grid) return;

    const totalAvailable = state.products.filter((p) => p.available !== false).length;
    const filtered = getFilteredProducts();

    renderActiveChips(filtered.length, totalAvailable);

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      if (pagination) pagination.innerHTML = '';
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');
    const shownCount = Math.min(filtered.length, state.visibleCount);
    const itemsToShow = filtered.slice(0, shownCount);

    grid.innerHTML = itemsToShow.map(buildProductCardHtml).join('');
    attachInlineImgFallbacks(grid);

    if (pagination) {
      const pct = Math.round((shownCount / filtered.length) * 100);
      const hasMore = shownCount < filtered.length;
      pagination.innerHTML = `
        <div class="load-more-track" aria-hidden="true">
          <div class="load-more-fill" style="width:${pct}%"></div>
        </div>
        ${hasMore
          ? `<button type="button" class="load-more-btn" id="load-more-btn">${escapeHtml(t().loadMoreBtn(shownCount, filtered.length))}</button>`
          : `<p class="load-more-status">${escapeHtml(t().allShownLabel(filtered.length))}</p>`
        }
      `;
    }
  }

  /* Rendering: Favorites View */
  function renderFavoritesView() {
    const grid = document.getElementById('favorites-grid');
    const emptyState = document.getElementById('favorites-empty');
    const subtitle = document.getElementById('fav-subtitle');
    if (!grid) return;

    const favProducts = state.favorites
      .map((id) => state.products.find((p) => p.id === id))
      .filter(Boolean);

    if (subtitle) subtitle.textContent = t().favCount(favProducts.length);

    if (favProducts.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
    } else {
      if (emptyState) emptyState.classList.add('hidden');
      grid.innerHTML = favProducts.map(buildProductCardHtml).join('');
      attachInlineImgFallbacks(grid);
    }
  }

  /* Rendering: Badges & Quick Filter States */
  function updateBadgesAndNav() {
    const favBadge = document.getElementById('fav-badge');
    const favCount = state.favorites.length;
    if (favBadge) {
      favBadge.textContent = String(favCount);
      favBadge.classList.toggle('hidden', favCount === 0);
    }

    const cartBadge = document.getElementById('cart-badge');
    const cartCount = state.cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    if (cartBadge) {
      cartBadge.textContent = cartCount > 99 ? '99+' : String(cartCount);
      cartBadge.classList.toggle('hidden', cartCount === 0);
    }

    document.getElementById('nav-home')?.classList.toggle('active', state.view === 'home');
    document.getElementById('nav-favorites')?.classList.toggle('active', state.view === 'favorites');

    document.getElementById('catalog-view')?.classList.toggle('hidden', state.view !== 'home');
    document.getElementById('favorites-view')?.classList.toggle('hidden', state.view !== 'favorites');

    // Auto-hide promo banner when browsing search/category/filter results
    const hasActiveQuery =
      state.category !== 'all' ||
      state.search.trim().length > 0 ||
      state.featuredOnly ||
      state.priceTypes.length > 0 ||
      state.priceMin !== null ||
      state.priceMax !== null;
    document.getElementById('promo-banner')?.classList.toggle('hidden', state.view !== 'home' || hasActiveQuery);

    const filterCountBadge = document.getElementById('filter-count-badge');
    const advFilterCount = getActiveAdvancedFilterCount();
    if (filterCountBadge) {
      filterCountBadge.textContent = String(advFilterCount);
      filterCountBadge.classList.toggle('hidden', advFilterCount === 0);
    }

    const activeQuick = state.featuredOnly
      ? 'featured'
      : state.priceTypes.length === 1 && state.priceTypes[0] === 'fixed'
        ? 'fixed'
        : state.priceTypes.length === 2 && state.priceTypes.includes('quantity') && state.priceTypes.includes('quote')
          ? 'quantity'
          : state.priceTypes.length === 0 && !state.featuredOnly
            ? 'all'
            : '';

    document.querySelectorAll('#quick-filters .qfilter-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.quick === activeQuick);
    });

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = state.sort;
  }

  function renderAll() {
    updateBadgesAndNav();
    renderCategoriesStrip();
    renderCategorySheetList();
    renderFilterSheet();
    renderCatalog();
    renderFavoritesView();
    renderCart();
  }

  /* Favorites Logic */
  function toggleFavorite(productId) {
    const idx = state.favorites.indexOf(productId);
    if (idx === -1) {
      state.favorites.push(productId);
      showToast(t().addedToFav);
    } else {
      state.favorites.splice(idx, 1);
      showToast(t().removedFromFav);
    }
    writeStorage(STORAGE_KEYS.favs, JSON.stringify(state.favorites));
    updateBadgesAndNav();
    renderCatalog();
    renderFavoritesView();
    if (state.modal.productId === productId) {
      updateModalFavButton(productId);
    }
  }

  function updateModalFavButton(productId) {
    const btn = document.getElementById('modal-fav-btn');
    if (!btn) return;
    const isFav = state.favorites.includes(productId);
    btn.classList.toggle('is-fav', isFav);
    btn.setAttribute('aria-pressed', isFav ? 'true' : 'false');
  }

  /* Product Deep Linking & Sharing */
  function getProductShareUrl(productId) {
    try {
      const url = new URL(window.location.href);
      url.search = '';
      url.hash = '';
      url.searchParams.set('product', productId);
      return url.toString();
    } catch {
      return `${DEFAULT_STORE.website}/?product=${encodeURIComponent(productId)}`;
    }
  }

  function syncUrlProductParam(productId) {
    try {
      const url = new URL(window.location.href);
      if (productId) {
        url.searchParams.set('product', productId);
      } else {
        url.searchParams.delete('product');
      }
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore history API restrictions
    }
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  async function shareCurrentProduct() {
    const product = state.products.find((p) => p.id === state.modal.productId);
    if (!product) return;
    const shareUrl = getProductShareUrl(product.id);
    const shareTitle = `${getProductName(product)} — ${state.store.name}`;
    const shareMessage = t().shareText(getProductName(product), product.id);

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: shareTitle, text: shareMessage, url: shareUrl });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        // Fallback to clipboard
      }
    }

    await copyTextToClipboard(shareUrl);
    showToast(t().linkCopied);
  }

  /* Product Detail Modal */
  function openProductModal(productId) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;

    state.modal.productId = productId;
    state.modal.variantIndex = 0;
    state.modal.qty = product.priceType === 'quantity' ? 20 : 1;
    state.modal.colorId = 'lilac';

    const noteInput = document.getElementById('modal-note-input');
    if (noteInput) noteInput.value = '';

    updateModalContent();
    syncUrlProductParam(productId);
    openOverlay('product-modal');
  }

  function getSelectedUnitPrice(product, variantIndex) {
    if (Array.isArray(product.variants) && product.variants[variantIndex]) {
      return product.variants[variantIndex].price;
    }
    return product.price;
  }

  function updateModalContent() {
    const product = state.products.find((p) => p.id === state.modal.productId);
    if (!product) return;

    const imgEl = document.getElementById('modal-product-img');
    applyImageWithFallback(imgEl, getProductImage(product), product.category, product.id);
    imgEl.alt = getProductName(product);

    const badgeEl = document.getElementById('modal-product-badge');
    const badgeText = getProductBadge(product);
    if (badgeEl) {
      badgeEl.textContent = badgeText || '';
      badgeEl.classList.toggle('hidden', !badgeText);
    }

    document.getElementById('modal-product-code').textContent = `#${product.id}`;
    document.getElementById('modal-product-lead').textContent = getProductLead(product) || '';
    document.getElementById('modal-product-title').textContent = getProductName(product);
    document.getElementById('modal-product-desc').textContent = getProductDesc(product) || '';
    updateModalFavButton(product.id);

    // Variants
    const varGroup = document.getElementById('modal-variants-group');
    const varContainer = document.getElementById('modal-variants');
    if (Array.isArray(product.variants) && product.variants.length > 0) {
      varGroup.classList.remove('hidden');
      varContainer.innerHTML = product.variants.map((v, i) => {
        const label = state.lang === 'ar' ? v.labelAr : v.labelFr;
        return `<button type="button" class="option-chip ${i === state.modal.variantIndex ? 'active' : ''}" data-variant-index="${i}">${escapeHtml(label)} (${v.price} ${escapeHtml(currency())})</button>`;
      }).join('');
    } else {
      varGroup.classList.add('hidden');
      varContainer.innerHTML = '';
    }

    // Quantity presets
    const presets = document.getElementById('modal-qty-presets');
    if (presets) {
      const showPresets = product.priceType === 'quantity' || product.priceType === 'quote';
      presets.classList.toggle('hidden', !showPresets);
      presets.querySelectorAll('.option-chip').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.qty) === state.modal.qty);
      });
    }

    const qtyInput = document.getElementById('modal-qty-input');
    if (qtyInput) qtyInput.value = String(state.modal.qty);

    // Colors
    const colorsEl = document.getElementById('modal-colors');
    const colorNameEl = document.getElementById('selected-color-name');
    if (colorNameEl) colorNameEl.textContent = getColorLabel(state.modal.colorId);
    if (colorsEl) {
      colorsEl.innerHTML = COLOR_OPTIONS.map((c) => `
        <button
          type="button"
          class="swatch-btn ${c.id === state.modal.colorId ? 'active' : ''}"
          data-color-id="${c.id}"
          style="background:${c.hex}"
          title="${escapeHtml(state.lang === 'ar' ? c.ar : c.fr)}"
          aria-label="${escapeHtml(state.lang === 'ar' ? c.ar : c.fr)}"
        ></button>
      `).join('');
    }

    updateModalPriceAndWhatsapp(product);
  }

  function updateModalPriceAndWhatsapp(product) {
    const unitPrice = getSelectedUnitPrice(product, state.modal.variantIndex);
    const hasVariant = Array.isArray(product.variants) && Boolean(product.variants[state.modal.variantIndex]);
    const priceEl = document.getElementById('modal-product-price');
    if (priceEl) {
      if (hasVariant) {
        const v = product.variants[state.modal.variantIndex];
        priceEl.textContent = `${v.price} ${currency()}${product.priceType === 'quantity' ? ' / ' + (state.lang === 'ar' ? 'قطعة' : 'pièce') : ''}`;
      } else {
        priceEl.textContent = getProductPriceLabel(product);
      }
    }

    // Sticky footer live total calculation
    const breakdownEl = document.getElementById('modal-total-breakdown');
    const liveTotalEl = document.getElementById('modal-live-total');
    if (breakdownEl && liveTotalEl) {
      if (typeof unitPrice === 'number') {
        const prefix = (!hasVariant && product.priceType === 'starting')
          ? (state.lang === 'ar' ? 'ابتداءً من ' : 'Dès ')
          : '';
        breakdownEl.textContent = `${prefix}${formatMoney(unitPrice)} × ${state.modal.qty}`;
        liveTotalEl.textContent = formatMoney(unitPrice * state.modal.qty);
      } else {
        breakdownEl.textContent = `${t().qtyLabel}: ${state.modal.qty}`;
        liveTotalEl.textContent = t().quoteText;
      }
      liveTotalEl.classList.remove('is-pulsing');
      void liveTotalEl.offsetWidth;
      liveTotalEl.classList.add('is-pulsing');
    }

    const waBtn = document.getElementById('modal-wa-btn');
    if (waBtn) {
      const note = (document.getElementById('modal-note-input')?.value || '').trim();
      const variant = hasVariant ? product.variants[state.modal.variantIndex] : null;
      const lines = state.lang === 'ar'
        ? [
            `السلام عليكم ${state.store.name} ✨ أرغب في طلب:`,
            `• #${product.id} — ${product.nameAr}`,
            variant ? `• الاختيار: ${variant.labelAr}` : '',
            `• الكمية: ${state.modal.qty}`,
            `• اللون: ${getColorLabel(state.modal.colorId)}`,
            typeof unitPrice === 'number'
              ? `• ${t().totalLabel}: ${formatMoney(unitPrice * state.modal.qty)}`
              : '• السعر: حسب الكمية / الطلب',
            note ? `• ملاحظة: ${note}` : '',
          ]
        : [
            `Bonjour ${state.store.name} ✨ Je souhaite commander :`,
            `• #${product.id} — ${product.nameFr}`,
            variant ? `• Option : ${variant.labelFr}` : '',
            `• Quantité : ${state.modal.qty}`,
            `• Couleur : ${getColorLabel(state.modal.colorId)}`,
            typeof unitPrice === 'number'
              ? `• ${t().totalLabel} : ${formatMoney(unitPrice * state.modal.qty)}`
              : '• Prix : sur devis',
            note ? `• Note : ${note}` : '',
          ];
      waBtn.href = buildWhatsappUrl(lines.filter(Boolean).join('\n'));
    }
  }

  /* Cart Logic */
  function addToCart(productId, variantIndex, qty, colorId, note) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;

    const cleanQty = Math.max(1, Number(qty) || 1);
    const cleanNote = String(note || '').trim();
    const key = [productId, variantIndex ?? 0, colorId || 'lilac', cleanNote].join('|');

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += cleanQty;
    } else {
      state.cart.push({
        key,
        productId,
        variantIndex: Number(variantIndex) || 0,
        qty: cleanQty,
        colorId: colorId || 'lilac',
        note: cleanNote,
      });
    }

    writeStorage(STORAGE_KEYS.cart, JSON.stringify(state.cart));
    updateBadgesAndNav();
    const cartBadge = document.getElementById('cart-badge');
    if (cartBadge) {
      cartBadge.classList.remove('is-popping');
      void cartBadge.offsetWidth;
      cartBadge.classList.add('is-popping');
    }
    renderCart();
    showToast(t().addedToCart);
  }

  function buildWhatsappUrl(text) {
    const phone = String(state.store.whatsapp || DEFAULT_STORE.whatsapp).replace(/\D/g, '');
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }

  function checkEventDateWarning() {
    const warningEl = document.getElementById('date-warning');
    if (!warningEl) return;
    if (!state.eventDate) {
      warningEl.classList.add('hidden');
      return;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${state.eventDate}T00:00:00`);
    const diffDays = Math.ceil((chosen.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    warningEl.classList.toggle('hidden', diffDays >= 7);
  }

  function renderCart() {
    const listEl = document.getElementById('cart-items-list');
    const emptyEl = document.getElementById('cart-empty-state');
    const checkoutEl = document.getElementById('cart-checkout-section');
    const footerEl = document.getElementById('cart-footer');
    if (!listEl) return;

    if (state.cart.length === 0) {
      listEl.innerHTML = '';
      emptyEl?.classList.remove('hidden');
      checkoutEl?.classList.add('hidden');
      footerEl?.classList.add('hidden');
      return;
    }

    emptyEl?.classList.add('hidden');
    checkoutEl?.classList.remove('hidden');
    footerEl?.classList.remove('hidden');

    let fixedTotal = 0;
    let estTotal = 0;
    let hasEst = false;
    let quoteCount = 0;

    const waLines = state.lang === 'ar'
      ? [`السلام عليكم ${state.store.name} (${state.store.handle}) ✨`, t().waOrderHeader, '────────────────']
      : [`Bonjour ${state.store.name} (${state.store.handle}) ✨`, t().waOrderHeader, '────────────────'];

    let itemIndex = 0;
    listEl.innerHTML = state.cart.map((item) => {
      const product = state.products.find((p) => p.id === item.productId);
      if (!product) return '';
      itemIndex += 1;

      const name = getProductName(product);
      const variant = Array.isArray(product.variants) ? product.variants[item.variantIndex] : null;
      const variantLabel = variant ? (state.lang === 'ar' ? variant.labelAr : variant.labelFr) : '';
      const unitPrice = getSelectedUnitPrice(product, item.variantIndex);

      let linePriceText = t().quoteText;
      if (typeof unitPrice === 'number') {
        const lineSum = unitPrice * item.qty;
        if (product.priceType === 'fixed') {
          fixedTotal += lineSum;
          linePriceText = formatMoney(lineSum);
        } else {
          hasEst = true;
          estTotal += lineSum;
          linePriceText = `${t().estPrefix} ${formatMoney(lineSum)}`;
        }
      } else {
        quoteCount += 1;
      }

      const metaParts = [`#${product.id}`];
      if (variantLabel) metaParts.push(variantLabel);
      if (item.colorId) metaParts.push(getColorLabel(item.colorId));
      if (item.note) metaParts.push(item.note);

      waLines.push(
        `${itemIndex}. #${product.id} — ${name}${variantLabel ? ` (${variantLabel})` : ''} × ${item.qty} — ${linePriceText}${item.colorId ? ` | ${getColorLabel(item.colorId)}` : ''}${item.note ? ` | ${item.note}` : ''}`
      );

      return `
        <div class="cart-item" data-cart-key="${escapeHtml(item.key)}">
          <div class="cart-item-img">
            <img src="${escapeHtml(getProductImage(product))}" alt="${escapeHtml(name)}" data-fb-kind="${escapeHtml(product.category)}" data-fb-label="${escapeHtml(product.id)}">
          </div>
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h4 class="cart-item-title">${escapeHtml(name)}</h4>
              <button type="button" class="cart-remove-btn" data-cart-action="remove" data-key="${escapeHtml(item.key)}" aria-label="Remove">×</button>
            </div>
            <div class="cart-item-meta">${escapeHtml(metaParts.join(' • '))}</div>
            <div class="cart-item-bottom">
              <div class="mini-stepper">
                <button type="button" data-cart-action="dec" data-key="${escapeHtml(item.key)}" aria-label="Decrease">−</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-action="inc" data-key="${escapeHtml(item.key)}" aria-label="Increase">+</button>
              </div>
              <span class="cart-item-price">${escapeHtml(linePriceText)}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    attachInlineImgFallbacks(listEl);

    document.getElementById('cart-fixed-total').textContent = formatMoney(fixedTotal);
    const estRow = document.getElementById('cart-est-row');
    estRow?.classList.toggle('hidden', !hasEst);
    if (hasEst) {
      document.getElementById('cart-est-total').textContent = formatMoney(estTotal);
    }

    const quoteRow = document.getElementById('cart-quote-row');
    quoteRow?.classList.toggle('hidden', quoteCount === 0);
    if (quoteCount > 0) {
      document.getElementById('cart-quote-count').textContent = String(quoteCount);
    }

    waLines.push('────────────────');
    if (fixedTotal > 0) {
      waLines.push(`${t().subtotalFixed}: ${formatMoney(fixedTotal)}`);
    }
    if (hasEst) {
      waLines.push(`${t().subtotalEstimated}: ${formatMoney(estTotal)}`);
    }
    if (fixedTotal > 0 && hasEst) {
      waLines.push(`${t().waGrandEstimate}: ${formatMoney(fixedTotal + estTotal)}`);
    }
    if (quoteCount > 0) {
      waLines.push(`${t().quoteItemsLabel}: ${quoteCount}`);
    }
    if (state.eventDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(`${state.eventDate}T00:00:00`);
      const diffDays = Math.ceil((chosen.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      waLines.push(`${t().eventDateLabel}: ${state.eventDate}`);
      if (diffDays < 7) {
        waLines.push(t().waUrgentWarning);
      }
    }
    if (state.customerName.trim()) {
      waLines.push(`${t().customerNameLabel}: ${state.customerName.trim()}`);
    }
    if (state.customerCity.trim()) {
      waLines.push(`${t().customerCityLabel}: ${state.customerCity.trim()}`);
    }

    const checkoutBtn = document.getElementById('whatsapp-checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.href = buildWhatsappUrl(waLines.join('\n'));
    }

    checkEventDateWarning();
  }

  /* Overlay Management & Focus Handling */
  function openOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!document.querySelector('.overlay:not(.hidden)')) {
      state.lastFocusedElement = document.activeElement;
    }
    el.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const closeBtn = el.querySelector('.close-btn');
    if (closeBtn && typeof closeBtn.focus === 'function') {
      setTimeout(() => closeBtn.focus({ preventScroll: true }), 40);
    }
  }

  function closeOverlay(id) {
    const el = document.getElementById(id);
    if (!el || el.classList.contains('hidden')) return;
    el.classList.add('hidden');
    if (id === 'product-modal') {
      state.modal.productId = null;
      syncUrlProductParam(null);
    }
    const anyOpen = document.querySelector('.overlay:not(.hidden)');
    if (!anyOpen) {
      document.body.style.overflow = '';
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
        state.lastFocusedElement.focus({ preventScroll: true });
      }
      state.lastFocusedElement = null;
    }
  }

  function switchView(view) {
    state.view = view === 'favorites' ? 'favorites' : 'home';
    updateBadgesAndNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* Event Bindings */
  function bindEvents() {
    // Brand home button
    document.getElementById('brand-home-btn')?.addEventListener('click', () => {
      switchView('home');
    });

    // Theme toggle
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Language toggle
    document.getElementById('lang-toggle')?.addEventListener('click', () => {
      applyLanguage(state.lang === 'ar' ? 'fr' : 'ar');
    });

    // Promo Packs CTA
    document.getElementById('promo-packs-btn')?.addEventListener('click', () => {
      state.view = 'home';
      state.category = 'packs';
      state.visibleCount = ITEMS_PER_PAGE;
      renderAll();
      document.getElementById('catalog-view')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Instant Search
    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear');
    searchInput?.addEventListener('input', (e) => {
      state.search = e.target.value;
      state.visibleCount = ITEMS_PER_PAGE;
      if (state.view !== 'home') state.view = 'home';
      searchClear?.classList.toggle('hidden', !state.search);
      updateBadgesAndNav();
      renderCatalog();
    });

    searchClear?.addEventListener('click', () => {
      state.search = '';
      state.visibleCount = ITEMS_PER_PAGE;
      if (searchInput) searchInput.value = '';
      searchClear.classList.add('hidden');
      updateBadgesAndNav();
      renderCatalog();
      searchInput?.focus();
    });

    // Filter button opens Advanced Filter Bottom Sheet
    document.getElementById('open-filters-btn')?.addEventListener('click', () => {
      renderFilterSheet();
      openOverlay('filter-sheet');
    });

    // Advanced Filter Sheet interactions
    document.getElementById('filter-categories')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter-cat]');
      if (!btn) return;
      state.category = btn.dataset.filterCat || 'all';
      state.view = 'home';
      state.visibleCount = ITEMS_PER_PAGE;
      renderAll();
    });

    document.getElementById('filter-price-types')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter-type]');
      if (!btn) return;
      const type = btn.dataset.filterType;
      const idx = state.priceTypes.indexOf(type);
      if (idx === -1) state.priceTypes.push(type);
      else state.priceTypes.splice(idx, 1);
      state.view = 'home';
      state.visibleCount = ITEMS_PER_PAGE;
      renderAll();
    });

    const parseBound = (raw) => {
      if (raw === '' || raw === null || raw === undefined) return null;
      const n = Number(raw);
      return Number.isFinite(n) && n >= 0 ? n : null;
    };

    document.getElementById('filter-price-min')?.addEventListener('input', (e) => {
      state.priceMin = parseBound(e.target.value);
      state.view = 'home';
      state.visibleCount = ITEMS_PER_PAGE;
      updateBadgesAndNav();
      renderFilterSheet();
      renderCatalog();
    });

    document.getElementById('filter-price-max')?.addEventListener('input', (e) => {
      state.priceMax = parseBound(e.target.value);
      state.view = 'home';
      state.visibleCount = ITEMS_PER_PAGE;
      updateBadgesAndNav();
      renderFilterSheet();
      renderCatalog();
    });

    document.getElementById('price-presets')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-min]');
      if (!btn) return;
      const nextMin = parseBound(btn.dataset.min);
      const nextMax = parseBound(btn.dataset.max);
      if (state.priceMin === nextMin && state.priceMax === nextMax) {
        state.priceMin = null;
        state.priceMax = null;
      } else {
        state.priceMin = nextMin;
        state.priceMax = nextMax;
      }
      const minEl = document.getElementById('filter-price-min');
      const maxEl = document.getElementById('filter-price-max');
      if (minEl) minEl.value = state.priceMin !== null ? String(state.priceMin) : '';
      if (maxEl) maxEl.value = state.priceMax !== null ? String(state.priceMax) : '';
      state.view = 'home';
      state.visibleCount = ITEMS_PER_PAGE;
      renderAll();
    });

    document.getElementById('filter-reset-btn')?.addEventListener('click', () => {
      state.category = 'all';
      state.featuredOnly = false;
      state.priceTypes = [];
      state.priceMin = null;
      state.priceMax = null;
      state.visibleCount = ITEMS_PER_PAGE;
      const minEl = document.getElementById('filter-price-min');
      const maxEl = document.getElementById('filter-price-max');
      if (minEl) minEl.value = '';
      if (maxEl) maxEl.value = '';
      renderAll();
      showToast(t().filtersResetToast);
    });

    document.getElementById('filter-apply-btn')?.addEventListener('click', () => {
      closeOverlay('filter-sheet');
    });

    // Category horizontal pills
    document.getElementById('category-pills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-pill');
      if (!btn) return;
      state.category = btn.dataset.cat || 'all';
      state.view = 'home';
      state.visibleCount = ITEMS_PER_PAGE;
      renderAll();
    });

    // Sheet search & category selection
    document.getElementById('sheet-search-input')?.addEventListener('input', (e) => {
      state.sheetSearch = e.target.value;
      renderCategorySheetList();
    });

    document.getElementById('sheet-categories-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sheet-cat]');
      if (!btn) return;
      state.category = btn.dataset.sheetCat || 'all';
      state.view = 'home';
      state.visibleCount = ITEMS_PER_PAGE;
      closeOverlay('category-sheet');
      renderAll();
    });

    // Quick filters
    document.getElementById('quick-filters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.qfilter-chip');
      if (!btn) return;
      const q = btn.dataset.quick || 'all';
      if (q === 'all') {
        state.featuredOnly = false;
        state.priceTypes = [];
      } else if (q === 'featured') {
        state.featuredOnly = true;
        state.priceTypes = [];
      } else if (q === 'fixed') {
        state.featuredOnly = false;
        state.priceTypes = ['fixed'];
      } else if (q === 'quantity') {
        state.featuredOnly = false;
        state.priceTypes = ['quantity', 'quote'];
      }
      state.visibleCount = ITEMS_PER_PAGE;
      renderAll();
    });

    // Sort select
    document.getElementById('sort-select')?.addEventListener('change', (e) => {
      state.sort = e.target.value || 'default';
      state.visibleCount = ITEMS_PER_PAGE;
      renderCatalog();
    });

    // Active filter chip removal
    document.getElementById('active-filters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-clear-filter]');
      if (!btn) return;
      const type = btn.dataset.clearFilter;
      if (type === 'category') state.category = 'all';
      if (type === 'featured') state.featuredOnly = false;
      if (type === 'priceType') {
        const val = btn.dataset.clearValue;
        state.priceTypes = state.priceTypes.filter((pt) => pt !== val);
      }
      if (type === 'priceRange') {
        state.priceMin = null;
        state.priceMax = null;
      }
      if (type === 'search') {
        state.search = '';
        if (searchInput) searchInput.value = '';
        searchClear?.classList.add('hidden');
      }
      state.visibleCount = ITEMS_PER_PAGE;
      renderAll();
    });

    // Reset filters
    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      state.category = 'all';
      state.featuredOnly = false;
      state.priceTypes = [];
      state.priceMin = null;
      state.priceMax = null;
      state.search = '';
      state.sort = 'default';
      state.visibleCount = ITEMS_PER_PAGE;
      if (searchInput) searchInput.value = '';
      searchClear?.classList.add('hidden');
      renderAll();
    });

    // Product Grid & Favorites Grid delegated actions
    ['product-grid', 'favorites-grid'].forEach((gridId) => {
      document.getElementById(gridId)?.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-action]');
        if (!trigger) return;
        const action = trigger.dataset.action;
        const id = trigger.dataset.id;
        if (action === 'toggle-fav') {
          e.stopPropagation();
          toggleFavorite(id);
        } else if (action === 'quick-add') {
          e.stopPropagation();
          addToCart(id, 0, 1, 'lilac', '');
          const labelSpan = trigger.querySelector('span');
          const prevText = labelSpan ? labelSpan.textContent : '';
          trigger.classList.add('is-added');
          if (labelSpan) labelSpan.textContent = t().addedShort;
          setTimeout(() => {
            trigger.classList.remove('is-added');
            if (labelSpan) labelSpan.textContent = prevText;
          }, 1100);
        } else if (action === 'open-modal') {
          openProductModal(id);
        }
      });
    });

    // Progressive Load More
    document.getElementById('pagination')?.addEventListener('click', (e) => {
      const btn = e.target.closest('#load-more-btn');
      if (!btn) return;
      state.visibleCount += ITEMS_PER_PAGE;
      renderCatalog();
    });

    // Favorites view back buttons
    ['fav-back-btn', 'fav-empty-cta'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', () => switchView('home'));
    });

    // Bottom Navigation Tabs
    document.getElementById('nav-home')?.addEventListener('click', () => switchView('home'));
    document.getElementById('nav-categories')?.addEventListener('click', () => {
      renderCategorySheetList();
      openOverlay('category-sheet');
    });
    document.getElementById('nav-cart')?.addEventListener('click', () => {
      renderCart();
      openOverlay('cart-drawer');
    });
    document.getElementById('nav-favorites')?.addEventListener('click', () => switchView('favorites'));

    // Close overlays via backdrop or close buttons
    document.addEventListener('click', (e) => {
      const closeTarget = e.target.closest('[data-close]');
      if (closeTarget) {
        closeOverlay(closeTarget.dataset.close);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['product-modal', 'category-sheet', 'filter-sheet', 'cart-drawer'].forEach(closeOverlay);
      }
    });

    // Floating Back-to-Top Button
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    if (scrollTopBtn) {
      window.addEventListener('scroll', () => {
        scrollTopBtn.classList.toggle('is-visible', window.scrollY > 360);
      }, { passive: true });
      scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Modal controls
    document.getElementById('modal-share-btn')?.addEventListener('click', () => {
      shareCurrentProduct();
    });

    document.getElementById('modal-fav-btn')?.addEventListener('click', () => {
      if (state.modal.productId) toggleFavorite(state.modal.productId);
    });

    document.getElementById('modal-variants')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-variant-index]');
      if (!btn) return;
      state.modal.variantIndex = Number(btn.dataset.variantIndex) || 0;
      document.querySelectorAll('#modal-variants .option-chip').forEach((el, idx) => {
        el.classList.toggle('active', idx === state.modal.variantIndex);
      });
      const product = state.products.find((p) => p.id === state.modal.productId);
      if (product) updateModalPriceAndWhatsapp(product);
    });

    document.getElementById('modal-qty-presets')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qty]');
      if (!btn) return;
      state.modal.qty = Number(btn.dataset.qty) || 1;
      const input = document.getElementById('modal-qty-input');
      if (input) input.value = String(state.modal.qty);
      document.querySelectorAll('#modal-qty-presets .option-chip').forEach((el) => {
        el.classList.toggle('active', Number(el.dataset.qty) === state.modal.qty);
      });
      const product = state.products.find((p) => p.id === state.modal.productId);
      if (product) updateModalPriceAndWhatsapp(product);
    });

    document.getElementById('qty-dec')?.addEventListener('click', () => {
      state.modal.qty = Math.max(1, state.modal.qty - 1);
      const input = document.getElementById('modal-qty-input');
      if (input) input.value = String(state.modal.qty);
      document.querySelectorAll('#modal-qty-presets .option-chip').forEach((el) => {
        el.classList.toggle('active', Number(el.dataset.qty) === state.modal.qty);
      });
      const product = state.products.find((p) => p.id === state.modal.productId);
      if (product) updateModalPriceAndWhatsapp(product);
    });

    document.getElementById('qty-inc')?.addEventListener('click', () => {
      state.modal.qty = Math.min(1000, state.modal.qty + 1);
      const input = document.getElementById('modal-qty-input');
      if (input) input.value = String(state.modal.qty);
      document.querySelectorAll('#modal-qty-presets .option-chip').forEach((el) => {
        el.classList.toggle('active', Number(el.dataset.qty) === state.modal.qty);
      });
      const product = state.products.find((p) => p.id === state.modal.productId);
      if (product) updateModalPriceAndWhatsapp(product);
    });

    document.getElementById('modal-qty-input')?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      if (!Number.isNaN(val) && val >= 1) {
        state.modal.qty = Math.min(1000, val);
        const product = state.products.find((p) => p.id === state.modal.productId);
        if (product) updateModalPriceAndWhatsapp(product);
      }
    });

    document.getElementById('modal-colors')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-color-id]');
      if (!btn) return;
      state.modal.colorId = btn.dataset.colorId || 'lilac';
      document.querySelectorAll('#modal-colors .swatch-btn').forEach((el) => {
        el.classList.toggle('active', el.dataset.colorId === state.modal.colorId);
      });
      const label = document.getElementById('selected-color-name');
      if (label) label.textContent = getColorLabel(state.modal.colorId);
      const product = state.products.find((p) => p.id === state.modal.productId);
      if (product) updateModalPriceAndWhatsapp(product);
    });

    document.getElementById('modal-note-input')?.addEventListener('input', () => {
      const product = state.products.find((p) => p.id === state.modal.productId);
      if (product) updateModalPriceAndWhatsapp(product);
    });

    document.getElementById('modal-add-cart-btn')?.addEventListener('click', () => {
      if (!state.modal.productId) return;
      const note = document.getElementById('modal-note-input')?.value || '';
      addToCart(state.modal.productId, state.modal.variantIndex, state.modal.qty, state.modal.colorId, note);
      closeOverlay('product-modal');
    });

    // Cart Drawer Controls
    document.getElementById('cart-items-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cart-action]');
      if (!btn) return;
      const action = btn.dataset.cartAction;
      const key = btn.dataset.key;
      const idx = state.cart.findIndex((item) => item.key === key);
      if (idx === -1) return;

      if (action === 'remove') {
        state.cart.splice(idx, 1);
      } else if (action === 'inc') {
        state.cart[idx].qty += 1;
      } else if (action === 'dec') {
        if (state.cart[idx].qty > 1) {
          state.cart[idx].qty -= 1;
        } else {
          state.cart.splice(idx, 1);
        }
      }

      writeStorage(STORAGE_KEYS.cart, JSON.stringify(state.cart));
      updateBadgesAndNav();
      renderCart();
    });

    document.getElementById('event-date-input')?.addEventListener('change', (e) => {
      state.eventDate = e.target.value;
      renderCart();
    });

    document.getElementById('customer-name-input')?.addEventListener('input', (e) => {
      state.customerName = e.target.value;
      renderCart();
    });

    document.getElementById('customer-city-input')?.addEventListener('input', (e) => {
      state.customerCity = e.target.value;
      renderCart();
    });

    document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
      state.cart = [];
      writeStorage(STORAGE_KEYS.cart, JSON.stringify(state.cart));
      updateBadgesAndNav();
      renderCart();
      showToast(t().cartCleared);
    });
  }

  /* Initialization */
  async function init() {
    applyTheme(state.theme);

    const brandLogo = document.getElementById('brand-logo-img');
    applyImageWithFallback(brandLogo, 'images/brand/logo.webp', 'logo', '');

    bindEvents();

    try {
      const response = await fetch('products.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();

      if (data.store && typeof data.store === 'object') {
        state.store = { ...DEFAULT_STORE, ...data.store };
      }
      state.categories = Array.isArray(data.categories) ? data.categories : [];
      state.products = Array.isArray(data.products) ? data.products : [];

      const waBase = buildWhatsappUrl(
        state.lang === 'ar' ? 'السلام عليكم Pretty Deco' : 'Bonjour Pretty Deco'
      );
      const topWa = document.getElementById('top-whatsapp-btn');
      const promoWa = document.getElementById('promo-wa-link');
      if (topWa) topWa.href = waBase;
      if (promoWa) promoWa.href = waBase;

      applyLanguage(state.lang);

      // Deep link support: ?product=FR-01
      try {
        const params = new URLSearchParams(window.location.search);
        const deepCode = params.get('product');
        if (deepCode) {
          const match = state.products.find((p) => p.id.toLowerCase() === deepCode.trim().toLowerCase());
          if (match) {
            openProductModal(match.id);
          }
        }
      } catch {
        // Ignore URL parsing errors
      }

      // Register Service Worker for PWA installability & offline cache
      const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || isLocal)) {
        navigator.serviceWorker.register('./sw.js').catch((swErr) => {
          console.warn('Service Worker registration skipped:', swErr);
        });
      }
    } catch (err) {
      console.error('Failed to load products.json:', err);
      const grid = document.getElementById('product-grid');
      if (grid) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><p class="empty-title">${escapeHtml(t().loadError)}</p></div>`;
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
