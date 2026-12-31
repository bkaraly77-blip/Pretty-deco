/* Pretty Deco — Phase 1 Storefront (Vanilla JS, Zero Dependencies) */
(function () {
  'use strict';

  const STORAGE_KEYS = {
    theme: 'prettyDeco_theme',
    lang: 'prettyDeco_lang',
    favs: 'prettyDeco_favs',
    cart: 'prettyDeco_cart',
    cartDraft: 'prettyDeco_cartDraft',
    modalDrafts: 'prettyDeco_modalDrafts',
  };

  const QUICK_ADD_PLUS_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`;
  const QUICK_ADD_CHECK_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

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
      promoCount: (n) => `سيق، ولاية معسكر • ${n} قطعة`,
      promoTitle: 'لمسة فاخرة لمناسباتكم السعيدة',
      promoSubtitle: 'باقات جاهزة، توزيعات راقية، إطارات مخصصة وورد ساتان — تُصمّم بحب حسب طلبكم قبل 7 أيام من الموعد.',
      promoCta: 'اكتشفي الباقات',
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
      resultsCount: (shown, total) => shown === total ? `${total} قطعة` : `${shown} من ${total}`,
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
      loadingCatalog: 'جاري تحميل الكتالوج...',
      retryLoad: 'إعادة المحاولة',
      loadErrorDesc: 'تحقق من اتصال الإنترنت ثم أعد المحاولة دون فقدان سلتك.',
      undoAction: 'تراجع',
      itemRemoved: 'تمت إزالة المنتج من السلة',
      cartRestored: 'تمت استعادة السلة ✓',
      itemRestored: 'تمت استعادة المنتج ✓',
      cartEmptyCta: 'تصفح المنتجات',
      sheetEmptyCategories: 'لا يوجد قسم مطابق لبحثك',
      footerHelpLink: 'مساعدة / بلّغ عن مشكلة',
      footerHelpWaText: 'السلام عليكم Pretty Deco، أحتاج مساعدة أو أود الإبلاغ عن مشكلة في الموقع.',
      footerPrivacy: 'لا نستخدم ملفات تعريف ارتباط إعلانية — تبقى السلة والمفضلة على جهازك فقط، وتُرسل الطلبات مباشرة عبر واتساب.',
      prevPhoto: 'الصورة السابقة',
      nextPhoto: 'الصورة التالية',
      galleryPhotoAlt: (name, idx, total) => `${name} — صورة ${idx} من ${total}`,
    },
    fr: {
      pageTitle: 'Pretty Deco | Déco, dragées et cadeaux personnalisés — Sig, Mascara',
      searchPlaceholder: 'Rechercher par nom ou code (FR-01)...',
      sheetSearchPlaceholder: 'Rechercher une catégorie...',
      filterBtn: 'Filtrer',
      promoLocation: 'Sig, Wilaya de Mascara',
      promoCount: (n) => `SIG, MASCARA • ${n} CRÉATIONS`,
      promoTitle: "L'art d'offrir avec élégance",
      promoSubtitle: 'Packs prêts, dragées élégantes, cadres personnalisés et roses en satin — créés sur mesure avec un délai minimum de 7 jours.',
      promoCta: 'Découvrir les coffrets',
      promoContact: 'Contacter sur WhatsApp',
      allCategories: 'Tous',
      quickAll: 'Tous',
      quickFeatured: 'Populaires',
      quickFixed: 'Prix fixe',
      quickQuantity: 'Sur quantité',
      sortLabel: 'Trier',
      sortDefault: 'Trier',
      sortFeatured: 'Populaires',
      sortPriceAsc: 'Prix ↑',
      sortPriceDesc: 'Prix ↓',
      resultsCount: (shown, total) => shown === total ? `${total} créations` : `${shown} sur ${total}`,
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
      loadingCatalog: 'Chargement du catalogue...',
      retryLoad: 'Réessayer',
      loadErrorDesc: 'Vérifiez votre connexion puis réessayez sans perdre votre panier.',
      undoAction: 'Annuler',
      itemRemoved: 'Article retiré du panier',
      cartRestored: 'Panier restauré ✓',
      itemRestored: 'Article restauré ✓',
      cartEmptyCta: 'Parcourir le catalogue',
      sheetEmptyCategories: 'Aucune catégorie trouvée',
      footerHelpLink: 'Aide / Signaler un problème',
      footerHelpWaText: 'Bonjour Pretty Deco, j’ai besoin d’aide ou je souhaite signaler un problème sur la boutique.',
      footerPrivacy: 'Aucun cookie publicitaire — votre panier et vos favoris restent uniquement sur votre appareil, et les commandes sont envoyées directement via WhatsApp.',
      prevPhoto: 'Photo précédente',
      nextPhoto: 'Photo suivante',
      galleryPhotoAlt: (name, idx, total) => `${name} — photo ${idx} sur ${total}`,
    },
  };

  /* App State */
  const state = {
    store: { ...DEFAULT_STORE },
    categories: [],
    products: [],
    isLoading: true,
    loadFailed: false,
    deepLinkHandled: false,
    historyOverlays: [],
    ignoreNextPopstate: 0,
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
      imageIndex: 0,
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

  function removeStorage(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  }

  /* Normalization & Draft Helpers */
  function normalizeDigits(str) {
    return String(str ?? '')
      .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
      .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06F0));
  }

  function compactWhitespace(str) {
    return String(str ?? '').replace(/\s+/g, ' ').trim();
  }

  function getLocalTodayIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function normalizeSearchText(str) {
    return normalizeDigits(str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/\u0640/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function matchesNormalizedQuery(haystackNorm, queryNorm) {
    if (!queryNorm) return true;
    const tokens = queryNorm.split(' ').filter(Boolean);
    return tokens.every((tok) => {
      if (haystackNorm.includes(tok)) return true;
      if (tok.length >= 4 && tok.endsWith('ه') && haystackNorm.includes(`${tok.slice(0, -1)}ات`)) {
        return true;
      }
      if (tok.length >= 5 && tok.endsWith('ات') && haystackNorm.includes(`${tok.slice(0, -2)}ه`)) {
        return true;
      }
      return false;
    });
  }

  function saveCartDraft() {
    const draft = {
      eventDate: String(state.eventDate || '').slice(0, 10),
      customerName: String(state.customerName || '').slice(0, 60),
      customerCity: String(state.customerCity || '').slice(0, 60),
    };
    if (!draft.eventDate && !draft.customerName && !draft.customerCity) {
      removeStorage(STORAGE_KEYS.cartDraft);
      return;
    }
    writeStorage(STORAGE_KEYS.cartDraft, JSON.stringify(draft));
  }

  function loadCartDraft() {
    const draft = readJsonStorage(STORAGE_KEYS.cartDraft, null);
    if (!draft || typeof draft !== 'object') return;
    state.eventDate = typeof draft.eventDate === 'string' ? draft.eventDate.slice(0, 10) : '';
    state.customerName = typeof draft.customerName === 'string' ? draft.customerName.slice(0, 60) : '';
    state.customerCity = typeof draft.customerCity === 'string' ? draft.customerCity.slice(0, 60) : '';
    const dateInput = document.getElementById('event-date-input');
    const nameInput = document.getElementById('customer-name-input');
    const cityInput = document.getElementById('customer-city-input');
    if (dateInput) dateInput.value = state.eventDate;
    if (nameInput) nameInput.value = state.customerName;
    if (cityInput) cityInput.value = state.customerCity;
  }

  function clearCartDraft() {
    state.eventDate = '';
    state.customerName = '';
    state.customerCity = '';
    removeStorage(STORAGE_KEYS.cartDraft);
    const dateInput = document.getElementById('event-date-input');
    const nameInput = document.getElementById('customer-name-input');
    const cityInput = document.getElementById('customer-city-input');
    if (dateInput) dateInput.value = '';
    if (nameInput) nameInput.value = '';
    if (cityInput) cityInput.value = '';
    checkEventDateWarning();
  }

  function readModalDrafts() {
    const drafts = readJsonStorage(STORAGE_KEYS.modalDrafts, {});
    return drafts && typeof drafts === 'object' && !Array.isArray(drafts) ? drafts : {};
  }

  function getModalNoteDraft(productId) {
    if (!productId) return '';
    const drafts = readModalDrafts();
    return typeof drafts[productId] === 'string' ? drafts[productId].slice(0, 160) : '';
  }

  function saveModalNoteDraft(productId, note) {
    if (!productId) return;
    const drafts = readModalDrafts();
    const clean = String(note ?? '').slice(0, 160);
    if (!clean.trim()) {
      delete drafts[productId];
    } else {
      delete drafts[productId];
      drafts[productId] = clean;
      const keys = Object.keys(drafts);
      while (keys.length > 10) {
        delete drafts[keys.shift()];
      }
    }
    if (Object.keys(drafts).length === 0) {
      removeStorage(STORAGE_KEYS.modalDrafts);
    } else {
      writeStorage(STORAGE_KEYS.modalDrafts, JSON.stringify(drafts));
    }
  }

  function clearModalNoteDraft(productId) {
    if (!productId) return;
    const drafts = readModalDrafts();
    if (!(productId in drafts)) return;
    delete drafts[productId];
    if (Object.keys(drafts).length === 0) {
      removeStorage(STORAGE_KEYS.modalDrafts);
    } else {
      writeStorage(STORAGE_KEYS.modalDrafts, JSON.stringify(drafts));
    }
  }

  function getEffectivePriceBounds() {
    let effMin = state.priceMin;
    let effMax = state.priceMax;
    if (effMin !== null && effMax !== null && effMin > effMax) {
      const tmp = effMin;
      effMin = effMax;
      effMax = tmp;
    }
    return { effMin, effMax };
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

  /* Luxury Fine-Line Gold Engraving 4:5 SVG Fallback Generator */
  function getCategoryVectorPath(kind, gold, goldDeep, accent) {
    const sw = '1.25';
    switch (kind) {
      case 'packs':
        return `
          <rect x="74" y="122" width="92" height="72" rx="4" fill="none" stroke="${gold}" stroke-width="${sw}" stroke-linejoin="round"/>
          <rect x="66" y="102" width="108" height="22" rx="3" fill="none" stroke="${gold}" stroke-width="${sw}" stroke-linejoin="round"/>
          <line x1="120" y1="102" x2="120" y2="194" stroke="${goldDeep}" stroke-width="${sw}"/>
          <line x1="74" y1="158" x2="166" y2="158" stroke="${gold}" stroke-width="0.9" stroke-opacity="0.55"/>
          <path d="M120 102c-16-24-38-20-30-6 5 9 22 7 30 6zm0 0c16-24 38-20 30-6-5 9-22 7-30 6z" fill="none" stroke="${gold}" stroke-width="${sw}" stroke-linejoin="round"/>
          <circle cx="120" cy="102" r="2.2" fill="${accent}" opacity="0.65"/>
        `;
      case 'favors':
        return `
          <path d="M84 128h72l10 56a8 8 0 0 1-8 9H82a8 8 0 0 1-8-9l10-56z" fill="none" stroke="${gold}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M98 128c0-26 44-26 44 0" fill="none" stroke="${goldDeep}" stroke-width="${sw}" stroke-linecap="round"/>
          <path d="M120 144l3.5 7.5 8.5 1-6.2 5.8 1.6 8.2-7.4-4-7.4 4 1.6-8.2-6.2-5.8 8.5-1z" fill="none" stroke="${gold}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M100 108c10 10 30 10 40 0" fill="none" stroke="${gold}" stroke-width="0.9" stroke-dasharray="2 3"/>
        `;
      case 'soutenance':
        return `
          <polygon points="120,96 176,122 120,148 64,122" fill="none" stroke="${gold}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M86 134v28c0 10 15 18 34 18s34-8 34-18v-28" fill="none" stroke="${goldDeep}" stroke-width="${sw}" stroke-linecap="round"/>
          <path d="M168 126v40" stroke="${gold}" stroke-width="${sw}" stroke-linecap="round"/>
          <path d="M164 168l4 10 4-10z" fill="none" stroke="${goldDeep}" stroke-width="1"/>
          <circle cx="120" cy="122" r="2.2" fill="${accent}" opacity="0.6"/>
        `;
      case 'frames':
        return `
          <rect x="74" y="88" width="92" height="114" rx="5" fill="none" stroke="${gold}" stroke-width="${sw}"/>
          <rect x="85" y="99" width="70" height="92" rx="2" fill="none" stroke="${goldDeep}" stroke-width="0.9" stroke-opacity="0.75"/>
          <path d="M128 126a19 19 0 1 0 0 38 15 15 0 1 1 0-38z" fill="none" stroke="${gold}" stroke-width="${sw}"/>
          <path d="M136 128l1.6 3.5 3.8.4-2.8 2.6.8 3.8-3.4-1.9-3.4 1.9.8-3.8-2.8-2.6 3.8-.4z" fill="none" stroke="${goldDeep}" stroke-width="0.9"/>
        `;
      case 'parties':
        return `
          <ellipse cx="102" cy="120" rx="22" ry="28" fill="none" stroke="${gold}" stroke-width="${sw}"/>
          <ellipse cx="144" cy="132" rx="19" ry="24" fill="none" stroke="${goldDeep}" stroke-width="${sw}"/>
          <path d="M102 148c-4 18 6 28 12 44M144 156c-4 14-12 22-18 36" fill="none" stroke="${gold}" stroke-width="1.1" stroke-linecap="round"/>
          <path d="M136 88l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="none" stroke="${gold}" stroke-width="1"/>
          <circle cx="76" cy="158" r="2" fill="${goldDeep}" opacity="0.7"/>
        `;
      case 'gifts':
        return `
          <path d="M120 96c-18 0-28 12-28 26 0 18 16 28 28 28s28-10 28-28c0-14-10-26-28-26z" fill="none" stroke="${gold}" stroke-width="${sw}"/>
          <path d="M120 105c-9 6-11 18-3 26 8 8 17-3 11-14" fill="none" stroke="${goldDeep}" stroke-width="1.1" stroke-linecap="round"/>
          <path d="M120 150v48" stroke="${gold}" stroke-width="${sw}" stroke-linecap="round"/>
          <path d="M120 166c-14-3-24-12-24-21 11 0 21 8 24 21zm0 6c14-3 24-12 24-21-11 0-21 8-24 21z" fill="none" stroke="${goldDeep}" stroke-width="${sw}" stroke-linejoin="round"/>
        `;
      case 'covers':
        return `
          <rect x="80" y="90" width="80" height="106" rx="4" fill="none" stroke="${gold}" stroke-width="${sw}"/>
          <line x1="96" y1="90" x2="96" y2="196" stroke="${goldDeep}" stroke-width="${sw}"/>
          <line x1="108" y1="126" x2="146" y2="126" stroke="${gold}" stroke-width="1" stroke-linecap="round"/>
          <line x1="108" y1="142" x2="140" y2="142" stroke="${gold}" stroke-width="1" stroke-linecap="round" opacity="0.65"/>
          <path d="M134 90v28l6-5 6 5V90" fill="none" stroke="${goldDeep}" stroke-width="${sw}"/>
        `;
      case 'business':
        return `
          <rect x="64" y="108" width="112" height="72" rx="5" fill="none" stroke="${gold}" stroke-width="${sw}"/>
          <rect x="78" y="122" width="32" height="32" rx="2" fill="none" stroke="${goldDeep}" stroke-width="${sw}"/>
          <rect x="87" y="131" width="14" height="14" fill="none" stroke="${gold}" stroke-width="1"/>
          <line x1="122" y1="128" x2="162" y2="128" stroke="${gold}" stroke-width="1.1" stroke-linecap="round"/>
          <line x1="122" y1="142" x2="156" y2="142" stroke="${gold}" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
          <line x1="122" y1="156" x2="144" y2="156" stroke="${gold}" stroke-width="0.9" stroke-linecap="round" opacity="0.5"/>
        `;
      case 'education':
        return `
          <path d="M120 112c-18-10-38-8-52 3v68c14-10 34-12 52-3 18-9 38-7 52 3v-68c-14-11-34-13-52-3z" fill="none" stroke="${gold}" stroke-width="${sw}" stroke-linejoin="round"/>
          <line x1="120" y1="112" x2="120" y2="180" stroke="${goldDeep}" stroke-width="${sw}"/>
          <path d="M120 82l3 6.5 7 .8-5.2 4.8 1.4 7-6.2-3.4-6.2 3.4 1.4-7-5.2-4.8 7-.8z" fill="none" stroke="${goldDeep}" stroke-width="1.1"/>
        `;
      case 'packaging':
        return `
          <path d="M80 120h80l8 74H72l8-74z" fill="none" stroke="${gold}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M100 120c0-24 40-24 40 0" fill="none" stroke="${goldDeep}" stroke-width="${sw}" stroke-linecap="round"/>
          <path d="M120 144l14 14-14 12-14-12z" fill="none" stroke="${gold}" stroke-width="1" stroke-linejoin="round"/>
          <circle cx="120" cy="153" r="2" fill="${goldDeep}" opacity="0.7"/>
        `;
      case 'logo':
      default:
        return `
          <path d="M120 144c-14-30-50-44-60-20-8 18 8 38 32 40-18 6-26 26-16 36 13 13 36-3 44-29 8 26 31 42 44 29 10-10 2-30-16-36 24-2 40-22 32-40-10-24-46-10-60 20z" fill="none" stroke="${gold}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M120 116v74" stroke="${accent}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
          <path d="M120 116c-5-14-14-20-20-18M120 116c5-14 14-20 20-18" fill="none" stroke="${goldDeep}" stroke-width="1.1" stroke-linecap="round"/>
          <circle cx="92" cy="142" r="2.2" fill="none" stroke="${goldDeep}" stroke-width="0.9"/>
          <circle cx="148" cy="142" r="2.2" fill="none" stroke="${goldDeep}" stroke-width="0.9"/>
        `;
    }
  }

  function buildSvgFallbackDataUrl(kind, theme, labelText) {
    const isDark = theme === 'dark';
    const bgStart = isDark ? '#170E22' : '#FCFBF9';
    const bgEnd = isDark ? '#231631' : '#F4EEF8';
    const wash = isDark ? '#322048' : '#E9DDF2';
    const gold = isDark ? '#DFC392' : '#B89356';
    const goldDeep = isDark ? '#ECD5AB' : '#8C6A32';
    const accent = isDark ? '#FAF6F0' : '#261036';

    const iconMarkup = getCategoryVectorPath(kind, gold, goldDeep, accent);
    const isCompact = kind === 'logo';
    const monogramSvg = !isCompact
      ? `<text x="120" y="256" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="14" font-weight="600" fill="${goldDeep}" letter-spacing="4" opacity="0.8">PD</text>`
      : '';
    const safeLabel = (!isCompact && labelText) ? escapeHtml(String(labelText).slice(0, 10)) : '';
    const codeSvg = safeLabel
      ? `<text x="120" y="272" text-anchor="middle" font-family="Plus Jakarta Sans, Tajawal, sans-serif" font-size="8.5" font-weight="500" fill="${gold}" letter-spacing="1.6" opacity="0.72">${safeLabel}</text>`
      : '';

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300" width="240" height="300">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="240" height="300" fill="url(#bg)"/>
      <circle cx="52" cy="64" r="56" fill="${wash}" opacity="0.42"/>
      <circle cx="192" cy="230" r="64" fill="${wash}" opacity="0.38"/>
      <rect x="12" y="12" width="216" height="276" rx="6" fill="none" stroke="${gold}" stroke-opacity="0.28" stroke-width="0.9"/>
      <rect x="18" y="18" width="204" height="264" rx="4" fill="none" stroke="${gold}" stroke-opacity="0.16" stroke-width="0.75"/>
      <circle cx="120" cy="40" r="1.4" fill="${gold}" opacity="0.55"/>
      <line x1="94" y1="40" x2="112" y2="40" stroke="${gold}" stroke-opacity="0.35" stroke-width="0.8"/>
      <line x1="128" y1="40" x2="146" y2="40" stroke="${gold}" stroke-opacity="0.35" stroke-width="0.8"/>
      ${iconMarkup}
      ${monogramSvg}
      ${codeSvg}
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
  function getProductImages(product) {
    if (!product) return [];
    if (Array.isArray(product.images)) {
      const cleaned = product.images.filter((u) => typeof u === 'string' && u.trim().length > 0);
      if (cleaned.length > 0) return cleaned;
    }
    return typeof product.image === 'string' && product.image.trim().length > 0
      ? [product.image]
      : [];
  }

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
    const q = normalizeSearchText(state.search);
    const { effMin, effMax } = getEffectivePriceBounds();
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

    if (effMin !== null || effMax !== null) {
      list = list.filter((p) => {
        if (typeof p.price !== 'number') return false;
        if (effMin !== null && p.price < effMin) return false;
        if (effMax !== null && p.price > effMax) return false;
        return true;
      });
    }

    if (q) {
      list = list.filter((p) => {
        const cat = getCategoryById(p.category);
        const hay = normalizeSearchText([
          p.id,
          p.nameAr,
          p.nameFr,
          p.descAr,
          p.descFr,
          p.badgeAr,
          p.badgeFr,
          p.category,
          cat?.nameAr,
          cat?.nameFr,
        ].filter(Boolean).join(' '));
        return matchesNormalizedQuery(hay, q);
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
    if (promoPill) {
      promoPill.textContent = (state.products.length === 0 && (state.isLoading || state.loadFailed))
        ? dict.promoLocation
        : dict.promoCount(state.products.length);
    }

    const footerHelpWa = document.getElementById('footer-help-wa');
    if (footerHelpWa) {
      footerHelpWa.href = buildWhatsappUrl(dict.footerHelpWaText);
    }

    renderFaq();
    renderAll();

    if (state.modal.productId) {
      updateModalContent();
    }
  }

  /* Toast (with optional Undo action) */
  let toastTimer = null;
  function showToast(message, options = {}) {
    const el = document.getElementById('toast');
    if (!el) return;
    const hasAction = Boolean(options.actionLabel && typeof options.onAction === 'function');
    const duration = typeof options.duration === 'number'
      ? options.duration
      : (hasAction ? 5000 : 2200);

    el.textContent = '';
    const msgSpan = document.createElement('span');
    msgSpan.className = 'toast-msg';
    msgSpan.textContent = message;
    el.appendChild(msgSpan);

    if (hasAction) {
      const actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      actionBtn.id = 'toast-undo-btn';
      actionBtn.className = 'toast-action-btn';
      actionBtn.textContent = options.actionLabel;
      actionBtn.addEventListener('click', () => {
        clearTimeout(toastTimer);
        options.onAction();
      }, { once: true });
      el.appendChild(actionBtn);
    }

    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, duration);
  }

  function restoreCartSnapshot(snapshot, message) {
    state.cart = Array.isArray(snapshot) ? snapshot.map((item) => ({ ...item })) : [];
    writeStorage(STORAGE_KEYS.cart, JSON.stringify(state.cart));
    updateBadgesAndNav();
    renderCart();
    showToast(message);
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

  /* Rendering: Textual Category Tabs */
  function renderCategoriesStrip() {
    const container = document.getElementById('category-pills');
    if (!container) return;

    const allBtn = `
      <button type="button" role="tab" aria-selected="${state.category === 'all' ? 'true' : 'false'}" class="cat-tab ${state.category === 'all' ? 'active' : ''}" data-cat="all">${escapeHtml(t().allCategories)}</button>
    `;

    const catBtns = state.categories.map((cat) => {
      const name = getCategoryName(cat);
      const active = state.category === cat.id;
      return `
        <button type="button" role="tab" aria-selected="${active ? 'true' : 'false'}" class="cat-tab ${active ? 'active' : ''}" data-cat="${escapeHtml(cat.id)}">${escapeHtml(name)}</button>
      `;
    }).join('');

    container.innerHTML = allBtn + catBtns;
  }

  /* Rendering: Category Bottom Sheet List */
  function renderCategorySheetList() {
    const list = document.getElementById('sheet-categories-list');
    if (!list) return;
    const q = normalizeSearchText(state.sheetSearch);

    const rows = [];
    const allCount = state.products.filter((p) => p.available !== false).length;
    const allHay = normalizeSearchText(`${t().allCategories} all الكل tous`);
    if (!q || matchesNormalizedQuery(allHay, q)) {
      rows.push(`
        <button type="button" class="sheet-cat-item ${state.category === 'all' ? 'active' : ''}" data-sheet-cat="all">
          <span class="sheet-cat-thumb">
            <img src="images/brand/logo.webp" alt="${escapeHtml(t().allCategories)}" loading="lazy" decoding="async" data-fb-kind="logo" data-fb-label="">
          </span>
          <span class="sheet-cat-name">${escapeHtml(t().allCategories)}</span>
          <span class="sheet-cat-count">${allCount}</span>
        </button>
      `);
    }

    state.categories.forEach((cat) => {
      const nameAr = cat.nameAr || cat.ar || '';
      const nameFr = cat.nameFr || cat.fr || '';
      const catHay = normalizeSearchText(`${nameAr} ${nameFr} ${cat.id}`);
      if (q && !matchesNormalizedQuery(catHay, q)) {
        return;
      }
      const count = state.products.filter((p) => p.category === cat.id && p.available !== false).length;
      rows.push(`
        <button type="button" class="sheet-cat-item ${state.category === cat.id ? 'active' : ''}" data-sheet-cat="${escapeHtml(cat.id)}">
          <span class="sheet-cat-thumb">
            <img src="${escapeHtml(cat.icon || 'images/brand/logo.webp')}" alt="${escapeHtml(getCategoryName(cat))}" loading="lazy" decoding="async" data-fb-kind="${escapeHtml(cat.id)}" data-fb-label="">
          </span>
          <span class="sheet-cat-name">${escapeHtml(getCategoryName(cat))}</span>
          <span class="sheet-cat-count">${count}</span>
        </button>
      `);
    });

    if (rows.length === 0) {
      list.innerHTML = `<div class="empty-state sheet-empty-state"><p class="empty-desc">${escapeHtml(t().sheetEmptyCategories)}</p></div>`;
      return;
    }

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
    const { effMin, effMax } = getEffectivePriceBounds();
    if (effMin !== null || effMax !== null) {
      const rangeText = effMin !== null && effMax !== null
        ? `${effMin} – ${effMax} ${currency()}`
        : effMin !== null
          ? `≥ ${effMin} ${currency()}`
          : `≤ ${effMax} ${currency()}`;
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

  /* Rendering: Gallery / Magazine 4:5 Product Card */
  function buildProductCardHtml(product, index = 99) {
    const isFav = state.favorites.includes(product.id);
    const name = getProductName(product);
    const badge = getProductBadge(product);
    const priceLabel = getProductPriceLabel(product);
    const imgSrc = getProductImage(product);
    const imgCount = getProductImages(product).length;
    const imgLoading = typeof index === 'number' && index < 2 ? 'eager' : 'lazy';
    const isQuickAdd = product.priceType === 'fixed' && !product.variants;
    const actionLabel = isQuickAdd ? t().addToCart : t().customize;
    const actionIcon = isQuickAdd
      ? QUICK_ADD_PLUS_SVG
      : `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l1.2 13H4.8L6 7z"></path><path d="M9 7a3 3 0 0 1 6 0"></path></svg>`;
    const galleryPillHtml = imgCount > 1
      ? `<span class="card-gallery-pill" aria-hidden="true"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="2"></rect><path d="M7 5V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2"></path></svg><span>${escapeHtml(imgCount)}</span></span>`
      : '';

    return `
      <article class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="card-media" data-action="open-modal" data-id="${escapeHtml(product.id)}">
          <img
            src="${escapeHtml(imgSrc)}"
            alt="${escapeHtml(name)}"
            width="400"
            height="500"
            loading="${imgLoading}"
            decoding="async"
            data-fb-kind="${escapeHtml(product.category)}"
            data-fb-label="${escapeHtml(product.id)}"
          >
          ${badge ? `<span class="card-badge">${escapeHtml(badge)}</span>` : ''}
          ${galleryPillHtml}
          <button
            type="button"
            class="fav-btn ${isFav ? 'is-fav' : ''}"
            data-action="toggle-fav"
            data-id="${escapeHtml(product.id)}"
            aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}"
            aria-pressed="${isFav ? 'true' : 'false'}"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <button
            type="button"
            class="card-quick-btn ${isQuickAdd ? 'cta-add' : 'cta-customize'}"
            data-action="${isQuickAdd ? 'quick-add' : 'open-modal'}"
            data-id="${escapeHtml(product.id)}"
            aria-label="${escapeHtml(actionLabel)}"
            title="${escapeHtml(actionLabel)}"
          >${actionIcon}</button>
        </div>

        <div class="card-body">
          <h3 class="card-title" data-action="open-modal" data-id="${escapeHtml(product.id)}">${escapeHtml(name)}</h3>
          <p class="card-price">${escapeHtml(priceLabel)}</p>
        </div>
      </article>
    `;
  }

  function renderCatalogSkeleton() {
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-search-state');
    const pagination = document.getElementById('pagination');
    const resultsEl = document.getElementById('results-count');
    if (!grid) return;
    grid.setAttribute('aria-busy', 'true');
    if (emptyState) emptyState.classList.add('hidden');
    if (pagination) pagination.innerHTML = '';
    if (resultsEl) resultsEl.textContent = t().loadingCatalog;
    grid.innerHTML = Array.from({ length: 6 }, () => `
      <div class="product-card skeleton-card" aria-hidden="true">
        <div class="skeleton-media"></div>
        <div class="card-body">
          <div class="skeleton-line"></div>
          <div class="skeleton-line short"></div>
        </div>
      </div>
    `).join('');
  }

  function renderCatalogLoadError() {
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-search-state');
    const pagination = document.getElementById('pagination');
    const resultsEl = document.getElementById('results-count');
    if (!grid) return;
    grid.removeAttribute('aria-busy');
    if (emptyState) emptyState.classList.add('hidden');
    if (pagination) pagination.innerHTML = '';
    if (resultsEl) resultsEl.textContent = '';
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <p class="empty-title">${escapeHtml(t().loadError)}</p>
        <p class="empty-desc">${escapeHtml(t().loadErrorDesc)}</p>
        <button type="button" class="btn-primary" id="retry-load-btn">${escapeHtml(t().retryLoad)}</button>
      </div>
    `;
  }

  /* Rendering: Catalog Grid & Progressive Load More */
  function renderCatalog() {
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-search-state');
    const pagination = document.getElementById('pagination');
    if (!grid) return;

    if (state.isLoading) {
      renderCatalogSkeleton();
      return;
    }

    if (state.loadFailed) {
      renderCatalogLoadError();
      return;
    }

    grid.removeAttribute('aria-busy');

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

    grid.innerHTML = itemsToShow.map((p, idx) => buildProductCardHtml(p, idx)).join('');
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
      grid.innerHTML = favProducts.map((p, idx) => buildProductCardHtml(p, idx)).join('');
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
    const cartCount = state.cart.reduce((sum, item) => {
      const q = Number(item?.qty);
      return sum + (Number.isFinite(q) && q > 0 ? Math.min(999, Math.round(q)) : 1);
    }, 0);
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

    const searchDot = document.getElementById('search-dot');
    if (searchDot) {
      searchDot.classList.toggle('hidden', state.search.trim().length === 0);
    }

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
  function openProductModal(productId, options = {}) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;

    state.modal.productId = productId;
    state.modal.variantIndex = 0;
    state.modal.qty = product.priceType === 'quantity' ? 20 : 1;
    state.modal.colorId = 'lilac';
    state.modal.imageIndex = 0;

    const noteInput = document.getElementById('modal-note-input');
    if (noteInput) noteInput.value = getModalNoteDraft(productId);

    updateModalContent();
    openOverlay('product-modal', { productId, fromPopstate: Boolean(options.fromPopstate) });
  }

  function getSelectedUnitPrice(product, variantIndex) {
    if (Array.isArray(product.variants) && product.variants[variantIndex]) {
      return product.variants[variantIndex].price;
    }
    return product.price;
  }

  function renderModalGallery(product) {
    const mediaEl = document.getElementById('modal-media');
    const imgEl = document.getElementById('modal-product-img');
    const prevBtn = document.getElementById('modal-gallery-prev');
    const nextBtn = document.getElementById('modal-gallery-next');
    const counterEl = document.getElementById('modal-gallery-counter');
    const thumbsEl = document.getElementById('modal-gallery-thumbs');
    if (!imgEl) return;

    const images = getProductImages(product);
    const hasGallery = images.length > 1;
    const safeIdx = hasGallery
      ? ((state.modal.imageIndex % images.length) + images.length) % images.length
      : 0;
    state.modal.imageIndex = safeIdx;

    const name = getProductName(product);
    const activeSrc = images[safeIdx] || getProductImage(product);
    applyImageWithFallback(imgEl, activeSrc, product.category, product.id);
    imgEl.alt = hasGallery ? t().galleryPhotoAlt(name, safeIdx + 1, images.length) : name;

    mediaEl?.classList.toggle('has-gallery', hasGallery);
    prevBtn?.classList.toggle('hidden', !hasGallery);
    nextBtn?.classList.toggle('hidden', !hasGallery);
    counterEl?.classList.toggle('hidden', !hasGallery);
    thumbsEl?.classList.toggle('hidden', !hasGallery);

    if (prevBtn) {
      prevBtn.setAttribute('aria-label', t().prevPhoto);
      prevBtn.title = t().prevPhoto;
    }
    if (nextBtn) {
      nextBtn.setAttribute('aria-label', t().nextPhoto);
      nextBtn.title = t().nextPhoto;
    }

    if (!thumbsEl) return;
    thumbsEl.textContent = '';

    if (!hasGallery) {
      if (counterEl) counterEl.textContent = '';
      return;
    }

    if (counterEl) {
      counterEl.textContent = `${safeIdx + 1} / ${images.length}`;
    }

    const frag = document.createDocumentFragment();
    images.forEach((src, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `modal-thumb-btn${i === safeIdx ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', i === safeIdx ? 'true' : 'false');
      btn.setAttribute('aria-label', t().galleryPhotoAlt(name, i + 1, images.length));
      btn.dataset.galleryIndex = String(i);

      const thumbImg = document.createElement('img');
      thumbImg.alt = '';
      thumbImg.width = 48;
      thumbImg.height = 60;
      thumbImg.decoding = 'async';
      applyImageWithFallback(thumbImg, src, product.category, product.id);

      btn.appendChild(thumbImg);
      frag.appendChild(btn);
    });
    thumbsEl.appendChild(frag);
  }

  function setModalGalleryIndex(nextIndex) {
    const product = state.products.find((p) => p.id === state.modal.productId);
    if (!product) return;
    const images = getProductImages(product);
    if (images.length <= 1) return;

    const idx = ((nextIndex % images.length) + images.length) % images.length;
    state.modal.imageIndex = idx;

    const imgEl = document.getElementById('modal-product-img');
    const counterEl = document.getElementById('modal-gallery-counter');
    const thumbsEl = document.getElementById('modal-gallery-thumbs');
    const name = getProductName(product);

    if (imgEl) {
      applyImageWithFallback(imgEl, images[idx], product.category, product.id);
      imgEl.alt = t().galleryPhotoAlt(name, idx + 1, images.length);
    }
    if (counterEl) {
      counterEl.textContent = `${idx + 1} / ${images.length}`;
    }
    if (thumbsEl) {
      const thumbBtns = thumbsEl.querySelectorAll('.modal-thumb-btn');
      thumbBtns.forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        if (active && typeof btn.scrollIntoView === 'function') {
          btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
        }
      });
    }
  }

  function updateModalContent() {
    const product = state.products.find((p) => p.id === state.modal.productId);
    if (!product) return;

    renderModalGallery(product);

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
        return `<button type="button" class="option-chip ${i === state.modal.variantIndex ? 'active' : ''}" data-variant-index="${i}">${escapeHtml(label)} (${escapeHtml(v.price)} ${escapeHtml(currency())})</button>`;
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
      const note = compactWhitespace(document.getElementById('modal-note-input')?.value || '').slice(0, 160);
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

    const cleanQty = Math.min(999, Math.max(1, Math.round(Number(normalizeDigits(qty)) || 1)));
    const cleanNote = compactWhitespace(note).slice(0, 160);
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

      const cleanItemNote = compactWhitespace(item.note).slice(0, 160);
      const metaParts = [`#${product.id}`];
      if (variantLabel) metaParts.push(variantLabel);
      if (item.colorId) metaParts.push(getColorLabel(item.colorId));
      if (cleanItemNote) metaParts.push(cleanItemNote);

      waLines.push(
        `${itemIndex}. #${product.id} — ${name}${variantLabel ? ` (${variantLabel})` : ''} × ${item.qty} — ${linePriceText}${item.colorId ? ` | ${getColorLabel(item.colorId)}` : ''}${cleanItemNote ? ` | ${cleanItemNote}` : ''}`
      );

      return `
        <div class="cart-item" data-cart-key="${escapeHtml(item.key)}">
          <div class="cart-item-img">
            <img src="${escapeHtml(getProductImage(product))}" alt="${escapeHtml(name)}" width="60" height="75" loading="lazy" decoding="async" data-fb-kind="${escapeHtml(product.category)}" data-fb-label="${escapeHtml(product.id)}">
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
                <span>${escapeHtml(item.qty)}</span>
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
    const cleanName = compactWhitespace(state.customerName).slice(0, 60);
    const cleanCity = compactWhitespace(state.customerCity).slice(0, 60);
    if (cleanName) {
      waLines.push(`${t().customerNameLabel}: ${cleanName}`);
    }
    if (cleanCity) {
      waLines.push(`${t().customerCityLabel}: ${cleanCity}`);
    }

    const checkoutBtn = document.getElementById('whatsapp-checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.href = buildWhatsappUrl(waLines.join('\n'));
    }

    checkEventDateWarning();
  }

  /* Overlay History Management (Mobile Back Button) */
  function pushOverlayHistory(id, extra = {}) {
    if (state.historyOverlays[state.historyOverlays.length - 1] === id) return;
    try {
      if (id === 'product-modal' && extra.productId) {
        const url = new URL(window.location.href);
        url.searchParams.set('product', extra.productId);
        window.history.pushState(
          { prettyDecoOverlay: 'product-modal', productId: extra.productId },
          '',
          url.toString()
        );
      } else {
        window.history.pushState({ prettyDecoOverlay: id }, '', window.location.href);
      }
      state.historyOverlays.push(id);
    } catch {
      if (id === 'product-modal' && extra.productId) {
        syncUrlProductParam(extra.productId);
      }
    }
  }

  function removeOverlayFromHistory(id) {
    const idx = state.historyOverlays.lastIndexOf(id);
    if (idx !== -1) state.historyOverlays.splice(idx, 1);
  }

  /* Overlay Management & Focus Handling */
  function openOverlay(id, options = {}) {
    const el = document.getElementById(id);
    if (!el || !el.classList.contains('hidden')) return;
    if (!document.querySelector('.overlay:not(.hidden)')) {
      state.lastFocusedElement = document.activeElement;
    }
    el.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (!options.fromPopstate) {
      pushOverlayHistory(id, options);
    }
    const closeBtn = el.querySelector('.close-btn');
    if (closeBtn && typeof closeBtn.focus === 'function') {
      setTimeout(() => closeBtn.focus({ preventScroll: true }), 40);
    }
  }

  function closeOverlay(id, options = {}) {
    const el = document.getElementById(id);
    if (!el || el.classList.contains('hidden')) return;
    el.classList.add('hidden');
    if (id === 'product-modal') {
      state.modal.productId = null;
    }
    if (!options.fromPopstate) {
      if (state.historyOverlays[state.historyOverlays.length - 1] === id) {
        state.historyOverlays.pop();
        state.ignoreNextPopstate += 1;
        try {
          window.history.back();
        } catch {
          state.ignoreNextPopstate = Math.max(0, state.ignoreNextPopstate - 1);
          if (id === 'product-modal') syncUrlProductParam(null);
        }
      } else {
        removeOverlayFromHistory(id);
        if (id === 'product-modal') syncUrlProductParam(null);
      }
    } else {
      removeOverlayFromHistory(id);
      if (id === 'product-modal') {
        try {
          if (new URL(window.location.href).searchParams.has('product')) {
            syncUrlProductParam(null);
          }
        } catch {
          // Ignore URL errors
        }
      }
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

    // Collapsible Search Drawer toggle
    const searchDrawer = document.getElementById('search-drawer');
    const searchToggleBtn = document.getElementById('search-toggle-btn');
    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear');

    const toggleSearchDrawer = (forceOpen, options = {}) => {
      if (!searchDrawer) return;
      const isOpen = !searchDrawer.classList.contains('hidden');
      const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !isOpen;
      if (shouldOpen === isOpen) return;
      searchDrawer.classList.toggle('hidden', !shouldOpen);
      searchToggleBtn?.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
      if (shouldOpen) {
        if (!options.fromPopstate) pushOverlayHistory('search-drawer');
        setTimeout(() => searchInput?.focus({ preventScroll: true }), 40);
      } else if (!options.fromPopstate) {
        if (state.historyOverlays[state.historyOverlays.length - 1] === 'search-drawer') {
          state.historyOverlays.pop();
          state.ignoreNextPopstate += 1;
          try {
            window.history.back();
          } catch {
            state.ignoreNextPopstate = Math.max(0, state.ignoreNextPopstate - 1);
          }
        } else {
          removeOverlayFromHistory('search-drawer');
        }
      } else {
        removeOverlayFromHistory('search-drawer');
      }
    };

    searchToggleBtn?.addEventListener('click', () => toggleSearchDrawer());
    document.getElementById('search-drawer-close')?.addEventListener('click', () => toggleSearchDrawer(false));
    document.getElementById('drawer-filter-btn')?.addEventListener('click', () => {
      renderFilterSheet();
      openOverlay('filter-sheet');
    });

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

    const sanitizePriceRaw = (raw) => {
      const normalized = normalizeDigits(raw).trim();
      if (!normalized || normalized.startsWith('-')) return '';
      return normalized.replace(/[^\d]/g, '').slice(0, 7);
    };

    const parseBound = (raw) => {
      const cleaned = sanitizePriceRaw(raw);
      if (!cleaned) return null;
      const n = Number(cleaned);
      return Number.isFinite(n) && n >= 0 ? n : null;
    };

    const normalizePriceBoundsOrder = () => {
      if (state.priceMin !== null && state.priceMax !== null && state.priceMin > state.priceMax) {
        const tmp = state.priceMin;
        state.priceMin = state.priceMax;
        state.priceMax = tmp;
        const minEl = document.getElementById('filter-price-min');
        const maxEl = document.getElementById('filter-price-max');
        if (minEl) minEl.value = String(state.priceMin);
        if (maxEl) maxEl.value = String(state.priceMax);
        renderAll();
      }
    };

    const filterMinEl = document.getElementById('filter-price-min');
    const filterMaxEl = document.getElementById('filter-price-max');

    filterMinEl?.addEventListener('input', (e) => {
      const cleaned = sanitizePriceRaw(e.target.value);
      if (e.target.value !== cleaned) e.target.value = cleaned;
      state.priceMin = cleaned === '' ? null : Number(cleaned);
      state.view = 'home';
      state.visibleCount = ITEMS_PER_PAGE;
      updateBadgesAndNav();
      renderFilterSheet();
      renderCatalog();
    });

    filterMaxEl?.addEventListener('input', (e) => {
      const cleaned = sanitizePriceRaw(e.target.value);
      if (e.target.value !== cleaned) e.target.value = cleaned;
      state.priceMax = cleaned === '' ? null : Number(cleaned);
      state.view = 'home';
      state.visibleCount = ITEMS_PER_PAGE;
      updateBadgesAndNav();
      renderFilterSheet();
      renderCatalog();
    });

    [filterMinEl, filterMaxEl].forEach((inputEl) => {
      inputEl?.addEventListener('blur', normalizePriceBoundsOrder);
      inputEl?.addEventListener('change', normalizePriceBoundsOrder);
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
      normalizePriceBoundsOrder();
      closeOverlay('filter-sheet');
    });

    // Category textual tabs
    document.getElementById('category-pills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-tab');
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
        if (e.target.closest('#retry-load-btn')) {
          loadCatalogData();
          return;
        }
        const trigger = e.target.closest('[data-action]');
        if (!trigger) return;
        const action = trigger.dataset.action;
        const id = trigger.dataset.id;
        if (action === 'toggle-fav') {
          e.stopPropagation();
          toggleFavorite(id);
        } else if (action === 'quick-add') {
          e.stopPropagation();
          if (trigger.dataset.adding === '1') return;
          trigger.dataset.adding = '1';
          trigger.disabled = true;
          addToCart(id, 0, 1, 'lilac', '');
          trigger.classList.add('is-added');
          trigger.innerHTML = QUICK_ADD_CHECK_SVG;
          setTimeout(() => {
            trigger.classList.remove('is-added');
            trigger.innerHTML = QUICK_ADD_PLUS_SVG;
            trigger.disabled = false;
            delete trigger.dataset.adding;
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

    // Favorites view & Cart empty state back buttons
    ['fav-back-btn', 'fav-empty-cta'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', () => switchView('home'));
    });

    document.getElementById('cart-empty-cta')?.addEventListener('click', () => {
      closeOverlay('cart-drawer');
      switchView('home');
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

    window.addEventListener('popstate', (e) => {
      if (state.ignoreNextPopstate > 0) {
        state.ignoreNextPopstate -= 1;
        return;
      }
      if (state.historyOverlays.length > 0) {
        const topId = state.historyOverlays.pop();
        if (topId === 'search-drawer') {
          toggleSearchDrawer(false, { fromPopstate: true });
        } else {
          closeOverlay(topId, { fromPopstate: true });
        }
        return;
      }
      if (e.state && e.state.prettyDecoOverlay === 'product-modal' && e.state.productId) {
        openProductModal(e.state.productId, { fromPopstate: true });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const modalEl = document.getElementById('product-modal');
        const activeTag = document.activeElement?.tagName;
        const isFormField = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';
        if (state.modal.productId && modalEl && !modalEl.classList.contains('hidden') && !isFormField) {
          const product = state.products.find((p) => p.id === state.modal.productId);
          if (product && getProductImages(product).length > 1) {
            e.preventDefault();
            const isRtl = state.lang === 'ar';
            const delta = e.key === 'ArrowRight' ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1);
            setModalGalleryIndex(state.modal.imageIndex + delta);
          }
        }
        return;
      }
      if (e.key === 'Escape') {
        if (state.historyOverlays.length > 0) {
          const topId = state.historyOverlays[state.historyOverlays.length - 1];
          if (topId === 'search-drawer') {
            toggleSearchDrawer(false);
          } else {
            closeOverlay(topId);
          }
          return;
        }
        const openOverlayEl = document.querySelector('.overlay:not(.hidden)');
        if (openOverlayEl && openOverlayEl.id) {
          closeOverlay(openOverlayEl.id);
        } else if (searchDrawer && !searchDrawer.classList.contains('hidden')) {
          toggleSearchDrawer(false);
        }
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
    document.getElementById('modal-gallery-prev')?.addEventListener('click', (e) => {
      e.stopPropagation();
      setModalGalleryIndex(state.modal.imageIndex - 1);
    });

    document.getElementById('modal-gallery-next')?.addEventListener('click', (e) => {
      e.stopPropagation();
      setModalGalleryIndex(state.modal.imageIndex + 1);
    });

    document.getElementById('modal-gallery-thumbs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gallery-index]');
      if (!btn) return;
      const idx = Number(btn.dataset.galleryIndex);
      if (Number.isInteger(idx)) setModalGalleryIndex(idx);
    });

    // Touch swipe on modal gallery (RTL/LTR coherent)
    const modalMediaEl = document.getElementById('modal-media');
    if (modalMediaEl) {
      let swipeStartX = 0;
      let swipeStartY = 0;
      let swipeActive = false;
      modalMediaEl.addEventListener('touchstart', (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        swipeStartX = e.touches[0].clientX;
        swipeStartY = e.touches[0].clientY;
        swipeActive = true;
      }, { passive: true });
      modalMediaEl.addEventListener('touchend', (e) => {
        if (!swipeActive || !e.changedTouches || e.changedTouches.length === 0) return;
        swipeActive = false;
        const product = state.products.find((p) => p.id === state.modal.productId);
        if (!product || getProductImages(product).length <= 1) return;
        const dx = e.changedTouches[0].clientX - swipeStartX;
        const dy = e.changedTouches[0].clientY - swipeStartY;
        if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.2) return;
        const isRtl = document.documentElement.dir === 'rtl';
        const delta = isRtl ? (dx > 0 ? 1 : -1) : (dx < 0 ? 1 : -1);
        setModalGalleryIndex(state.modal.imageIndex + delta);
      }, { passive: true });
    }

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

    const syncModalQtyPresets = () => {
      document.querySelectorAll('#modal-qty-presets .option-chip').forEach((el) => {
        el.classList.toggle('active', Number(el.dataset.qty) === state.modal.qty);
      });
    };

    document.getElementById('qty-inc')?.addEventListener('click', () => {
      state.modal.qty = Math.min(999, state.modal.qty + 1);
      const input = document.getElementById('modal-qty-input');
      if (input) input.value = String(state.modal.qty);
      syncModalQtyPresets();
      const product = state.products.find((p) => p.id === state.modal.productId);
      if (product) updateModalPriceAndWhatsapp(product);
    });

    const modalQtyInput = document.getElementById('modal-qty-input');
    modalQtyInput?.addEventListener('input', (e) => {
      const cleaned = normalizeDigits(e.target.value).replace(/[^\d]/g, '').slice(0, 4);
      if (!cleaned) {
        if (e.target.value !== '') e.target.value = '';
        return;
      }
      const val = Math.min(999, Math.max(1, parseInt(cleaned, 10) || 1));
      if (e.target.value !== String(val)) e.target.value = String(val);
      state.modal.qty = val;
      syncModalQtyPresets();
      const product = state.products.find((p) => p.id === state.modal.productId);
      if (product) updateModalPriceAndWhatsapp(product);
    });

    const commitModalQty = () => {
      if (!modalQtyInput) return;
      const cleaned = normalizeDigits(modalQtyInput.value).replace(/[^\d]/g, '');
      const val = cleaned ? Math.min(999, Math.max(1, parseInt(cleaned, 10) || 1)) : 1;
      state.modal.qty = val;
      modalQtyInput.value = String(val);
      syncModalQtyPresets();
      const product = state.products.find((p) => p.id === state.modal.productId);
      if (product) updateModalPriceAndWhatsapp(product);
    };
    modalQtyInput?.addEventListener('blur', commitModalQty);
    modalQtyInput?.addEventListener('change', commitModalQty);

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

    document.getElementById('modal-note-input')?.addEventListener('input', (e) => {
      if (state.modal.productId) {
        saveModalNoteDraft(state.modal.productId, e.target.value.slice(0, 160));
      }
      const product = state.products.find((p) => p.id === state.modal.productId);
      if (product) updateModalPriceAndWhatsapp(product);
    });

    document.getElementById('modal-add-cart-btn')?.addEventListener('click', () => {
      if (!state.modal.productId) return;
      const productId = state.modal.productId;
      const note = compactWhitespace(document.getElementById('modal-note-input')?.value || '').slice(0, 160);
      addToCart(productId, state.modal.variantIndex, state.modal.qty, state.modal.colorId, note);
      clearModalNoteDraft(productId);
      closeOverlay('product-modal');
    });

    // Anti-double-click guard on WhatsApp buttons
    let lastModalWaClick = 0;
    document.getElementById('modal-wa-btn')?.addEventListener('click', (e) => {
      const now = Date.now();
      if (now - lastModalWaClick < 800) {
        e.preventDefault();
        return;
      }
      lastModalWaClick = now;
      if (state.modal.productId) {
        clearModalNoteDraft(state.modal.productId);
      }
    });

    let lastCheckoutWaClick = 0;
    document.getElementById('whatsapp-checkout-btn')?.addEventListener('click', (e) => {
      const now = Date.now();
      if (now - lastCheckoutWaClick < 800) {
        e.preventDefault();
        return;
      }
      lastCheckoutWaClick = now;
      clearCartDraft();
    });

    // Cart Drawer Controls
    document.getElementById('cart-items-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cart-action]');
      if (!btn) return;
      const action = btn.dataset.cartAction;
      const key = btn.dataset.key;
      const idx = state.cart.findIndex((item) => item.key === key);
      if (idx === -1) return;

      let removedSnapshot = null;
      if (action === 'remove') {
        removedSnapshot = state.cart.map((item) => ({ ...item }));
        state.cart.splice(idx, 1);
      } else if (action === 'inc') {
        state.cart[idx].qty = Math.min(999, (state.cart[idx].qty || 1) + 1);
      } else if (action === 'dec') {
        if (state.cart[idx].qty > 1) {
          state.cart[idx].qty -= 1;
        } else {
          removedSnapshot = state.cart.map((item) => ({ ...item }));
          state.cart.splice(idx, 1);
        }
      }

      writeStorage(STORAGE_KEYS.cart, JSON.stringify(state.cart));
      updateBadgesAndNav();
      renderCart();

      if (removedSnapshot) {
        showToast(t().itemRemoved, {
          duration: 5000,
          actionLabel: t().undoAction,
          onAction: () => restoreCartSnapshot(removedSnapshot, t().itemRestored),
        });
      }
    });

    document.getElementById('event-date-input')?.addEventListener('change', (e) => {
      state.eventDate = e.target.value;
      saveCartDraft();
      renderCart();
    });

    document.getElementById('customer-name-input')?.addEventListener('input', (e) => {
      state.customerName = e.target.value.slice(0, 60);
      saveCartDraft();
      renderCart();
    });

    document.getElementById('customer-city-input')?.addEventListener('input', (e) => {
      state.customerCity = e.target.value.slice(0, 60);
      saveCartDraft();
      renderCart();
    });

    document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
      if (state.cart.length === 0) return;
      const snapshot = state.cart.map((item) => ({ ...item }));
      state.cart = [];
      writeStorage(STORAGE_KEYS.cart, JSON.stringify(state.cart));
      updateBadgesAndNav();
      renderCart();
      showToast(t().cartCleared, {
        duration: 5000,
        actionLabel: t().undoAction,
        onAction: () => restoreCartSnapshot(snapshot, t().cartRestored),
      });
    });
  }

  /* Catalog Loader (with 8s AbortController timeout & invalid ID purge) */
  async function loadCatalogData() {
    state.isLoading = true;
    state.loadFailed = false;
    const promoPill = document.getElementById('promo-count-pill');
    if (promoPill && state.products.length === 0) {
      promoPill.textContent = t().promoLocation;
    }
    renderCatalog();

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 8000) : null;

    try {
      const response = await fetch('products.json', {
        cache: 'no-cache',
        signal: controller ? controller.signal : undefined,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();

      if (data.store && typeof data.store === 'object') {
        state.store = { ...DEFAULT_STORE, ...data.store };
      }
      state.categories = Array.isArray(data.categories) ? data.categories : [];
      state.products = Array.isArray(data.products) ? data.products : [];

      // Purge obsolete/invalid product IDs & strictly normalize persisted cart items
      const productMap = new Map(state.products.map((p) => [p.id, p]));
      const validColorIds = new Set(COLOR_OPTIONS.map((c) => c.id));
      const mergedCart = new Map();
      state.cart.forEach((item) => {
        if (!item || typeof item !== 'object' || Array.isArray(item)) return;
        const productId = typeof item.productId === 'string' ? item.productId : '';
        const product = productMap.get(productId);
        if (!product) return;

        const maxVariantIdx = Array.isArray(product.variants) && product.variants.length > 0
          ? product.variants.length - 1
          : 0;
        const rawVarIdx = Number(item.variantIndex);
        const variantIndex = Number.isInteger(rawVarIdx) && rawVarIdx >= 0 && rawVarIdx <= maxVariantIdx
          ? rawVarIdx
          : 0;

        const rawQty = Number(normalizeDigits(item.qty));
        const qty = Number.isFinite(rawQty) && rawQty > 0
          ? Math.min(999, Math.max(1, Math.round(rawQty)))
          : 1;

        const colorId = typeof item.colorId === 'string' && validColorIds.has(item.colorId)
          ? item.colorId
          : 'lilac';
        const note = typeof item.note === 'string' ? compactWhitespace(item.note).slice(0, 160) : '';
        const key = [productId, variantIndex, colorId, note].join('|');

        const existing = mergedCart.get(key);
        if (existing) {
          existing.qty = Math.min(999, existing.qty + qty);
        } else {
          mergedCart.set(key, { key, productId, variantIndex, qty, colorId, note });
        }
      });
      const cleanCart = Array.from(mergedCart.values());
      if (JSON.stringify(cleanCart) !== JSON.stringify(state.cart)) {
        state.cart = cleanCart;
        writeStorage(STORAGE_KEYS.cart, JSON.stringify(state.cart));
      }
      const cleanFavs = state.favorites.filter((id) => typeof id === 'string' && productMap.has(id));
      if (cleanFavs.length !== state.favorites.length) {
        state.favorites = cleanFavs;
        writeStorage(STORAGE_KEYS.favs, JSON.stringify(state.favorites));
      }

      const waBase = buildWhatsappUrl(
        state.lang === 'ar' ? 'السلام عليكم Pretty Deco' : 'Bonjour Pretty Deco'
      );
      const topWa = document.getElementById('top-whatsapp-btn');
      const promoWa = document.getElementById('promo-wa-link');
      const footerHelpWa = document.getElementById('footer-help-wa');
      if (topWa) topWa.href = waBase;
      if (promoWa) promoWa.href = waBase;
      if (footerHelpWa) footerHelpWa.href = buildWhatsappUrl(t().footerHelpWaText);

      state.isLoading = false;
      state.loadFailed = false;
      if (promoPill) promoPill.textContent = t().promoCount(state.products.length);
      renderAll();

      // Deep link support: ?product=FR-01 (run once so Back returns cleanly to catalog)
      if (!state.deepLinkHandled) {
        state.deepLinkHandled = true;
        try {
          const url = new URL(window.location.href);
          const deepCode = url.searchParams.get('product');
          if (deepCode) {
            const match = state.products.find((p) => p.id.toLowerCase() === deepCode.trim().toLowerCase());
            if (match) {
              url.searchParams.delete('product');
              window.history.replaceState(null, '', url.toString());
              openProductModal(match.id);
            }
          }
        } catch {
          // Ignore URL parsing errors
        }
      }
    } catch (err) {
      console.error('Failed to load products.json:', err);
      state.isLoading = false;
      state.loadFailed = true;
      renderCatalog();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  /* Initialization */
  async function init() {
    applyTheme(state.theme);

    const brandLogo = document.getElementById('brand-logo-img');
    applyImageWithFallback(brandLogo, 'images/brand/logo.webp', 'logo', '');

    loadCartDraft();
    const dateInput = document.getElementById('event-date-input');
    if (dateInput) dateInput.min = getLocalTodayIso();

    bindEvents();

    // Apply language BEFORE fetching so error/loading states are always translated
    applyLanguage(state.lang);

    // Register Service Worker for PWA installability & offline cache
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || isLocal)) {
      navigator.serviceWorker.register('./sw.js').catch((swErr) => {
        console.warn('Service Worker registration skipped:', swErr);
      });
    }

    await loadCatalogData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
