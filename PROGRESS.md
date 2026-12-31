# PROGRESS.md — État du projet Pretty Deco

> Dernier commit de référence : checkpoint gouvernance `9de0631` → **Phase 3 Lot 1 (`v7`, branche `main`)**.

## 1. Idée et objectif du projet
Pretty Deco (`@pretty_deco6`, Sig — Wilaya de Mascara) est une boutique vitrine mobile-first pour créations artisanales personnalisées (توزيعات, coffrets, cadres, soutenance, roses en satin, impressions Pro).
L'objectif est d'offrir un catalogue élégant, rapide et bilingue (AR/FR) qui convertit directement en commandes structurées envoyées sur WhatsApp sans backend ni compte client.

## 2. Ce qui est terminé et fonctionne actuellement
- Catalogue statique de **54 produits** répartis en **10 catégories** (`products.json`) avec prix fixes, selon quantité, « à partir de » et sur devis.
- Interface complète **AR (RTL) / FR (LTR)** et **Mode Clair / Mode Sombre** restaurés avant le premier rendu (`index.html` + `localStorage`).
- Recherche dans tiroir escamotable, filtres avancés (catégories, types de prix, fourchette min/max + presets, chips actifs) et tri (défaut, populaires, prix ↑/↓).
- Cartes éditoriales 4:5 avec chargement progressif (`12` produits / clic), favoris persistants, partage natif + copie de lien et deep-link `?product=CODE`.
- Modale produit avec variantes, presets de quantité (`20/30/50/100`), nuancier couleurs, note personnalisée, total en direct dans pied de page sticky et commande WhatsApp directe.
- Panier tiroir persistant avec sous-totaux (fixe / estimé / devis), alerte délai < 7 jours sur la date d'événement, champs nom/ville et génération du récapitulatif WhatsApp.
- Footer complet : 3 cartes conditions, FAQ accordéon bilingue (4 questions), hub de contact (WhatsApp, Instagram, Facebook) et signature artisanale.
- Fallbacks SVG gravure dorée 4:5 adaptatifs au thème, PWA installable (`manifest.json` + `sw.js` `v7`) et correctif largeur `input[type="date"]` iOS Safari (`85e00f4`).
- **Phase 3 Lot 1 (`v7`) terminé et vérifié sous Chrome headless** :
  - `applyLanguage()` avant `fetch('products.json')`, timeout `AbortController` (8s), skeleton discret et bouton « إعادة المحاولة / Réessayer ».
  - Normalisation chiffres arabes/persans (`٠-٩`, `۰-۹` → `0-9`), recherche tolérante AR (`أ إ آ ٱ`, `ة ه`, `ى ي`, tashkeel, tatweel, singulier/pluriel) & FR (`NFD`), recadrage quantité modale (`1..999`) et inversion min/max prix.
  - Historique `pushState`/`popstate` sur tous les overlays (`product-modal`, `cart-drawer`, `filter-sheet`, `category-sheet`, `search-drawer`) + nettoyage `?product=CODE` au Retour.
  - Toast **Undo 5s** (« تراجع / Annuler ») sur suppression d'article et « إفراغ السلة », verrou quick-add (1100ms, icônes immuables) et anti-double-clic WhatsApp (800ms).
  - Brouillons `localStorage` panier (nettoyés après clic WhatsApp) et note produit, purge auto des `productId` invalides, `maxlength`, compactage espaces, `min` date locale, `.fields-two-col` 1 colonne `<= 380px`, CTA panier vide et état vide recherche catégories.

## 3. Décisions prises et leurs raisons
- **HTML/CSS/JS Vanilla, zéro dépendance** : légèreté maximale sur réseau mobile 3G/4G, déploiement statique gratuit sur Netlify (`pretty-deco.netlify.app`).
- **Direction artistique « Quiet Luxury » & cartes 4:5** : palette ivoire chaud, lilas aquarelle et or champagne, barre supérieure minimaliste et pilule de navigation flottante (4 onglets) pour un rendu boutique premium.
- **Service Worker `v7` Network-First pour HTML/CSS/JS/JSON + Cache-First images** : garantit la prise en compte immédiate des mises à jour déployées tout en gardant un fallback hors-ligne sans mettre en cache les 404.
- **Commande directe WhatsApp sans backend** : adapté aux usages locaux (acompte 50%, personnalisation prénoms/couleurs, retrait Sig/Mascara ou livraison).
- **Gouvernance stricte (`AGENTS.md` + `PROGRESS.md`)** : mémoire persistante entre sessions et audit avant toute retouche.

## 4. Fichiers importants et leur rôle
- `index.html` : structure sémantique, métadonnées PWA/OG, script anti-flash thème/langue, vues catalogue/favoris, modales/tiroirs et footer.
- `style.css` : design system Quiet Luxury (variables clair/sombre), layout responsive RTL/LTR, cartes 4:5, skeleton, toast Undo et polissage mobile `<= 380px` (`?v=7`).
- `app.js` : état applicatif, i18n AR/FR, recherche tolérante, historique Retour, Undo 5s, brouillons, quick-add sécurisé, SVG fallback et WhatsApp (`?v=7`).
- `products.json` : source de données du magasin (métadonnées, 10 catégories, 54 produits, variantes et délais).
- `sw.js` : Service Worker `pretty-deco-v7` (Network-First code/données, Cache-First images valides).
- `manifest.json` & `icon.svg` : manifeste PWA standalone et icône papillon vectorielle.
- `AGENTS.md` & `PROGRESS.md` : règles permanentes et mémoire d'avancement du projet.

## 5. Problèmes ouverts / points en attente
- **Photos produits réelles (`.webp`) manquantes** : `images/` ne contient encore que `images/brand/.gitkeep` (et un dossier vide doublon `image/brand/` existe) ; les fallbacks SVG assurent le rendu en attendant.
- **Lien Facebook à confirmer** : `https://www.facebook.com/prettydeco6` dans `index.html` à valider par la propriétaire.
- **Résidus d'anciennes phases dans `app.js`** : sélecteurs inactifs (`quick-filters`, `brand-logo-img`, `top-whatsapp-btn`, `promo-wa-link`) sans erreur grâce à `?.`, à nettoyer éventuellement plus tard.
- **Lot 2 Phase 3 (Tableau B — non inclus dans Lot 1)** : image Open Graph `1200×630` + balises OG/Twitter, favicons PNG/`favicon.ico` (180/192/512), `404.html`, SEO (`canonical`, `robots.txt`, `sitemap.xml`), mention confidentialité simple, lien Aide WhatsApp et mini-guide 1ʳᵉ visite.

## 6. Prochaine étape précise
**Phase 3 Lot 2 (SEO, OG, Assets & Finitions)** : valider avec l'utilisateur les éléments à intégrer (image OG, favicons PNG, `404.html`, `robots.txt`, `sitemap.xml`, lien d'aide WhatsApp, mention confidentialité) ainsi que le dépôt des vraies photos `.webp`.
