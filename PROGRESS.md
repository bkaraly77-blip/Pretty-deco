# PROGRESS.md — État du projet Pretty Deco

> Dernier commit de référence : Lot 2 photos produits `7d35d91` (`v11`) → **Lot final `v12` : 53/53 produits illustrés + visuels officiels Pretty Deco + correctif cadrage modale desktop (branche `main`)**.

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
- Fallbacks SVG gravure dorée 4:5 adaptatifs au thème, PWA installable (`manifest.json` + `sw.js` `v12`) et correctif largeur `input[type="date"]` iOS Safari (`85e00f4`).
- **Phase 3 Lot 1 (`v7`)** : `applyLanguage()` avant fetch, timeout 8s + skeleton + Réessayer, recherche AR/FR tolérante + normalisation `٠-٩`, quantité `1..999`, swap min/max prix, `pushState`/`popstate`, Undo 5s panier, verrou quick-add, anti-double-clic WhatsApp, brouillons `localStorage` et purge auto des IDs invalides.
- **Phase 3 Lot 2 (`v8`)** : `og-image.png` (`1200×630`), balises `og:*`/`twitter:card`, favicons/icônes PWA PNG réelles, `404.html`, `canonical`, `robots.txt`, `sitemap.xml`, lien aide & confidentialité.
- **Phase 4 (`v9`)** : `netlify.toml` (HSTS, CSP stricte par hashes SHA-256 sans `'unsafe-inline'`, `Cache-Control` différencié, blocage `404` forcé des `.md` internes), normalisation stricte panier XSS, optimisation poids `og-image.png` & `icon-512.png`.
- **Lot 1 photos produits (`d2546fd`) + correctif cache HTTP 404 (`v10`, `897454a`)** : 30 fichiers `.webp` initiaux (`600×750`, `< 65 Ko`) + `sw.js` `cache: 'no-cache'` sur miss et mise en cache `200` `image/*` uniquement.
- **Lot 2 complet (`v11`, `7d35d91`)** : 23 nouvelles images `.webp`, suppression de `PT-05` (`54` → `53` produits) et 12 premières galeries multi-photos.
- **Lot final (`v12`) terminé et vérifié sous Chrome headless (mobile `390×844` + desktop `1280×800`)** :
  - **58 fichiers `.webp` au total dans `images/`** (`600×750`, `< 65 Ko`) : ajout de `Dr-05.webp` (28,7 Ko), `Dr-07.webp` (41,6 Ko), `Dr-07-2.webp` (56,9 Ko), `Dr-02-3.webp` (59,6 Ko) et remplacement par les **3 visuels imprimés officiels Pretty Deco** centrés sur fond Quiet Luxury `#FAF6F2` sans aucun rognage : `Fr-05.webp` (31,2 Ko, carte de visite + QR, remplace l'ancienne image tiers), `Pt-02.webp` (33,2 Ko, carte de remerciement bilingue + QR), `Pt-03.webp` (32,5 Ko, sticker rond).
  - **Bannière Open Graph `og-image.png`** mise à jour (`1200×630`, PNG-8 indexé, **88,3 Ko < 120 Ko**).
  - **`products.json` mis à jour** : `PR-03` → `images/Pt-03.webp`, `PK-05` (3 photos), `BZ-01` (2 photos), `DR-02` (3 photos), `DR-07` (2 photos) → **15 galeries multi-photos** actives.
  - **Correctif cadrage modale produit (`style.css`)** : `object-fit: contain` avec `aspect-ratio: 4 / 5` et `max-height` maîtrisée sur fond `--bg-wash-soft` (clair/sombre) pour afficher l'intégralité des photos sans rognage haut/bas.
  - **Cache `v12`** (`sw.js` `pretty-deco-v12`, `?v=12` dans `sw.js` et `index.html`), hash SHA-256 anti-flash intact dans `netlify.toml`.
  - **Vérification Chrome headless (`100 % PASS`)** : **53 / 53 produits** chargés en `200 OK` (`600×750`, **0 fallback SVG**, **0 erreur 404**, **0 erreur console**, **0 violation CSP**), modales `PK-02`, `PK-05`, `PR-03`, `DR-05` et `DR-07` affichées entières (`ratio 0.80`, `object-fit: contain`, galeries fonctionnelles), mode sombre `rgb(35, 22, 49)` OK, 0 débordement horizontal mobile `390×844`.

## 3. Décisions prises et leurs raisons
- **HTML/CSS/JS Vanilla, zéro dépendance** : légèreté maximale sur réseau mobile 3G/4G, déploiement statique Netlify (`pretty-deco.netlify.app`).
- **Direction artistique « Quiet Luxury » & cartes 4:5** : palette ivoire chaud, lilas aquarelle et or champagne, galerie multi-photos épurée sans surcharge visuelle.
- **Service Worker `v12` Network-First HTML/CSS/JS/JSON + Cache-First images** : mises à jour immédiates et revalidation `no-cache` anti-404 HTTP (`200` `image/*` uniquement).
- **Sécurité galerie** : construction des miniatures exclusivement via DOM API (`createElement`) + `applyImageWithFallback` pour préserver le CSP strict et éviter tout XSS.
- **Gouvernance stricte (`AGENTS.md` + `PROGRESS.md`)** : mémoire persistante entre sessions et audit avant toute retouche.

## 4. Fichiers importants et leur rôle
- `index.html` : structure sémantique, compteurs `53`, markup galerie modale (`#modal-media`, `#modal-gallery-*`), script anti-flash intact (`?v=12`).
- `style.css` : design system Quiet Luxury (clair/sombre), pastille `.card-gallery-pill`, modale `object-fit: contain` `4:5` (sans rognage desktop/mobile), flèches, compteur et miniatures (`?v=12`).
- `app.js` : i18n AR/FR, recherche/filtres, panier normalisé, `getProductImages()`, `renderModalGallery()`, `setModalGalleryIndex()`, swipe tactile & clavier RTL/LTR (`?v=12`).
- `products.json` : source de données (10 catégories, **53 produits**, **15 champs `images` multi-photos**).
- `sw.js` : Service Worker `pretty-deco-v12` (Network-First code/données, Cache-First images `200` `image/*`).
- `images/` : **58 fichiers `.webp`** (`600×750`, `< 65 Ko`, **53/53 produits couverts**, visuels officiels Pretty Deco pour `Fr-05`, `Pt-02`, `Pt-03`).
- `netlify.toml` : en-têtes sécurité HTTP + CSP stricte par hashes SHA-256, `Cache-Control` différencié et blocage `404` forcé des `.md` internes.
- `manifest.json`, `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.ico`, `og-image.png`, `404.html`, `robots.txt`, `sitemap.xml`, `.gitignore`.
- `AGENTS.md` & `PROGRESS.md` : règles permanentes et mémoire d'avancement du projet.

## 5. Problèmes ouverts / points en attente
- **Chevauchement mineur observé en RTL sur la modale galerie** : `#modal-gallery-counter` (`dir="ltr"`, `inset-inline-end: 10px`) se place à droite en RTL et chevauche `.modal-badge` (`inset-inline-start: 10px`) — non modifié pour respecter le périmètre strict `v12`, à corriger rapidement si souhaité (ex. `left: 10px` / `right: auto` en RTL ou retirer `dir="ltr"` / ajuster la position).
- **3 images avec filigrane tiers central à remplacer manuellement** (non floutées) :
  - `images/Dr-03.webp` (Lot 1, « Dellys Décoration ») — placée en 2ᵉ photo derrière `Dr-03-2.webp`.
  - `images/Cd-01.webp` (`GF-04`, « @nourshopgifts » au centre du coffret).
  - `images/Xr-03.webp` (`BZ-03`, « Décoration Hanin » au centre des cartes).
- **Icônes catégories** `images/brand/*.webp` absentes (fallbacks SVG actifs) et dossier doublon vide `image/brand/`.
- **Lien Facebook à confirmer** : `https://www.facebook.com/prettydeco6` dans `index.html`.
- **Résidus mineurs d'anciennes phases dans `app.js`** : sélecteurs inactifs protégés par `?.`.

## 6. Prochaine étape précise
Corriger si souhaité le chevauchement mineur `.modal-gallery-counter` / `.modal-badge` en mode RTL, remplacer les 3 photos à filigrane central (`Dr-03.webp`, `Cd-01.webp`, `Xr-03.webp`), déposer les icônes `images/brand/*.webp` (`128×128`, `< 8 Ko`), confirmer l'URL Facebook et tester manuellement la galerie tactile + PWA + partage Open Graph sur mobile.
