# PROGRESS.md — État du projet Pretty Deco

> Dernier commit de référence : Correctif cache 404 images `897454a` (`v10`) → **Lot 2 photos produits + galerie multi-photos + suppression `PT-05` (`v11`, branche `main`)**.

## 1. Idée et objectif du projet
Pretty Deco (`@pretty_deco6`, Sig — Wilaya de Mascara) est une boutique vitrine mobile-first pour créations artisanales personnalisées (توزيعات, coffrets, cadres, soutenance, roses en satin, impressions Pro).
L'objectif est d'offrir un catalogue élégant, rapide et bilingue (AR/FR) qui convertit directement en commandes structurées envoyées sur WhatsApp sans backend ni compte client.

## 2. Ce qui est terminé et fonctionne actuellement
- Catalogue statique de **53 produits** répartis en **10 catégories** (`products.json`, `PT-05` supprimé) avec prix fixes, selon quantité, « à partir de » et sur devis.
- Interface complète **AR (RTL) / FR (LTR)** et **Mode Clair / Mode Sombre** restaurés avant le premier rendu (`index.html` + `localStorage`).
- Recherche dans tiroir escamotable, filtres avancés (catégories, types de prix, fourchette min/max + presets, chips actifs) et tri (défaut, populaires, prix ↑/↓).
- Cartes éditoriales 4:5 avec chargement progressif (`12` produits / clic), pastille galerie multi-photos discrète (12 produits/packs), favoris persistants, partage natif + copie de lien et deep-link `?product=CODE`.
- Modale produit avec **galerie multi-photos interactive** (ratio `4:5`, flèches Préc./Suiv., swipe tactile RTL/LTR, clavier `ArrowLeft`/`ArrowRight`, compteur `1 / N`, miniatures cliquables, fallback SVG propre), variantes, presets de quantité (`20/30/50/100`), nuancier couleurs, note personnalisée, total en direct et commande WhatsApp directe.
- Panier tiroir persistant avec sous-totaux (fixe / estimé / devis), alerte délai < 7 jours sur la date d'événement, champs nom/ville et génération du récapitulatif WhatsApp.
- Footer complet : 3 cartes conditions, FAQ accordéon bilingue (4 questions), hub de contact (WhatsApp, Instagram, Facebook), lien Aide / Signaler un problème, mention confidentialité et signature artisanale.
- Fallbacks SVG gravure dorée 4:5 adaptatifs au thème, PWA installable (`manifest.json` + `sw.js` `v11`) et correctif largeur `input[type="date"]` iOS Safari (`85e00f4`).
- **Phase 3 Lot 1 (`v7`)** : `applyLanguage()` avant fetch, timeout 8s + skeleton + Réessayer, recherche AR/FR tolérante + normalisation `٠-٩`, quantité `1..999`, swap min/max prix, `pushState`/`popstate`, Undo 5s panier, verrou quick-add, anti-double-clic WhatsApp, brouillons `localStorage` et purge auto des IDs invalides.
- **Phase 3 Lot 2 (`v8`)** : `og-image.png` (`1200×630`), balises `og:*`/`twitter:card`, favicons/icônes PWA PNG réelles, `404.html`, `canonical`, `robots.txt`, `sitemap.xml`, lien aide & confidentialité.
- **Phase 4 (`v9`)** : `netlify.toml` (HSTS, CSP stricte par hashes SHA-256 sans `'unsafe-inline'`, `Cache-Control` différencié, blocage `404` forcé des `.md` internes), normalisation stricte panier XSS, optimisation poids `og-image.png` & `icon-512.png`.
- **Lot 1 photos produits (`d2546fd`) + correctif cache HTTP 404 (`v10`, `897454a`)** : 30 fichiers `.webp` initiaux (`600×750`, `< 65 Ko`) + `sw.js` `cache: 'no-cache'` sur miss et mise en cache `200` `image/*` uniquement.
- **Lot 2 complet (`v11`) terminé et vérifié sous Chrome headless (mobile `390×844` + desktop `1280×800`)** :
  - **23/23 nouvelles images `.webp`** téléchargées depuis Pinterest, recadrées `600×750` (ratio `4:5`, `< 65 Ko`, **53 fichiers `.webp`** au total dans `images/`), bords/marges indésirables nettoyés sur `Pt-theme.webp`, `Sr-01.webp`, `Pt-06.webp` et `Xr-04.webp`.
  - **`PT-05` supprimé** (`54` → `53` produits, métadonnées/compteurs `index.html` mis à jour).
  - Réutilisation partagée `images/Fr-05.webp` pour `BZ-01`, `PR-01`, `PR-03` ; `PK-02` corrigé sur `images/Pr-02.webp` ; `DR-03` affiche `images/Dr-03-2.webp` en premier.
  - **12 galeries multi-photos** ajoutées dans `products.json` (`PK-01`, `ST-01`, `PK-02`, `PK-03`, `PK-04`, `DR-02`, `DR-03`, `DR-04`, `DR-06`, `ST-03`, `FR-03`, `GF-01`) + rendu Quiet Luxury (DOM API sûre, zéro `innerHTML`, dark mode, RTL/LTR).
  - Vérification Chrome headless : **53 cartes**, `PT-05` absent, **51/53 `.webp` `200 OK` (`600×750`)**, seuls `DR-05` & `DR-07` en fallback SVG, 12/12 pastilles sans chevauchement, 0 débordement mobile, 0 exception, 0 violation CSP, hash SHA-256 anti-flash inchangé.

## 3. Décisions prises et leurs raisons
- **HTML/CSS/JS Vanilla, zéro dépendance** : légèreté maximale sur réseau mobile 3G/4G, déploiement statique Netlify (`pretty-deco.netlify.app`).
- **Direction artistique « Quiet Luxury » & cartes 4:5** : palette ivoire chaud, lilas aquarelle et or champagne, galerie multi-photos épurée sans surcharge visuelle.
- **Service Worker `v11` Network-First HTML/CSS/JS/JSON + Cache-First images** : mises à jour immédiates et revalidation `no-cache` anti-404 HTTP (`200` `image/*` uniquement).
- **Sécurité galerie** : construction des miniatures exclusivement via DOM API (`createElement`) + `applyImageWithFallback` pour préserver le CSP strict et éviter tout XSS.
- **Gouvernance stricte (`AGENTS.md` + `PROGRESS.md`)** : mémoire persistante entre sessions et audit avant toute retouche.

## 4. Fichiers importants et leur rôle
- `index.html` : structure sémantique, compteurs `53`, markup galerie modale (`#modal-media`, `#modal-gallery-*`), script anti-flash intact (`?v=11`).
- `style.css` : design system Quiet Luxury (clair/sombre), pastille `.card-gallery-pill`, galerie modale 4:5, flèches, compteur et miniatures (`?v=11`).
- `app.js` : i18n AR/FR, recherche/filtres, panier normalisé, `getProductImages()`, `renderModalGallery()`, `setModalGalleryIndex()`, swipe tactile & clavier RTL/LTR (`?v=11`).
- `products.json` : source de données (10 catégories, **53 produits**, 12 champs `images` multi-photos).
- `sw.js` : Service Worker `pretty-deco-v11` (Network-First code/données, Cache-First images `200` `image/*`).
- `images/` : **53 fichiers `.webp`** (`600×750`, `< 65 Ko`, aucun filigrane Pretty Deco).
- `netlify.toml` : en-têtes sécurité HTTP + CSP stricte par hashes SHA-256, `Cache-Control` différencié et blocage `404` forcé des `.md` internes.
- `manifest.json`, `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.ico`, `og-image.png`, `404.html`, `robots.txt`, `sitemap.xml`, `.gitignore`.
- `AGENTS.md` & `PROGRESS.md` : règles permanentes et mémoire d'avancement du projet.

## 5. Problèmes ouverts / points en attente
- **2 images produits encore manquantes** : `DR-05` (`images/Dr-05.webp`) et `DR-07` (`images/Dr-07.webp`) restent sous fallback SVG gravure dorée.
- **3 images avec filigrane tiers central à remplacer manuellement** (non floutées) :
  - `images/Dr-03.webp` (Lot 1, « Dellys Décoration ») — placée en 2ᵉ photo derrière `Dr-03-2.webp`.
  - `images/Cd-01.webp` (`GF-04`, « @nourshopgifts » au centre du coffret).
  - `images/Xr-03.webp` (`BZ-03`, « Décoration Hanin » au centre des cartes).
- **Icônes catégories** `images/brand/*.webp` absentes (fallbacks SVG actifs) et dossier doublon vide `image/brand/`.
- **Lien Facebook à confirmer** : `https://www.facebook.com/prettydeco6` dans `index.html`.
- **Résidus mineurs d'anciennes phases dans `app.js`** : sélecteurs inactifs protégés par `?.`.

## 6. Prochaine étape précise
Remplacer les 3 photos à filigrane central (`Dr-03.webp`, `Cd-01.webp`, `Xr-03.webp`), ajouter `Dr-05.webp` et `Dr-07.webp` pour atteindre 53/53 produits illustrés, déposer les icônes `images/brand/*.webp` (`128×128`, `< 8 Ko`), confirmer l'URL Facebook et tester manuellement la galerie tactile + PWA sur mobile.
