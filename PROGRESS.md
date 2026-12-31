# PROGRESS.md — État du projet Pretty Deco

> Dernier commit de référence : Lot 1 photos produits `d2546fd` → **Correctif cache 404 images (`v10`, branche `main`)**.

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
- Fallbacks SVG gravure dorée 4:5 adaptatifs au thème, PWA installable (`manifest.json` + `sw.js` `v10`) et correctif largeur `input[type="date"]` iOS Safari (`85e00f4`).
- **Phase 3 Lot 1 (`v7`) terminé** : `applyLanguage()` avant fetch, timeout 8s + skeleton + Réessayer, recherche AR/FR tolérante + normalisation `٠-٩`, quantité `1..999`, swap min/max prix, `pushState`/`popstate` sur tous les overlays, Undo 5s panier, verrou quick-add, anti-double-clic WhatsApp, brouillons `localStorage` et purge auto des IDs invalides.
- **Phase 3 Lot 2 (`v8`) terminé et vérifié sous Chrome headless** :
  - Image Open Graph dédiée `og-image.png` (`1200×630`) + balises `og:*` (`ar_DZ` / `fr_DZ`) et `twitter:card` (`summary_large_image`).
  - Favicon & icônes PWA PNG réelles (`favicon.ico` 32×32, `apple-touch-icon.png` 180×180, `icon-192.png`, `icon-512.png`) référencées dans `index.html` et `manifest.json` (`any` + `maskable`).
  - Page `404.html` autonome (Quiet Luxury, AR/RTL & FR/LTR, thème sauvegardé), `canonical`, `robots.txt` et `sitemap.xml`.
  - Footer enrichi : lien discret Aide / Signaler un problème (`#footer-help-wa` pré-rempli AR/FR) et mention confidentialité sobre.
- **Phase 4 (`v9`) terminé et vérifié sous Chrome headless** :
  - `netlify.toml` : en-têtes sécurité (`HSTS`, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, CSP stricte avec hashes SHA-256 exacts sans `'unsafe-inline'` dans `script-src`), règles `Cache-Control` différenciées (`sw.js`, HTML/JSON, `/images/*` 30j, icônes/OG 7j) et blocage HTTP `404` forcé explicite pour `/AGENTS.md`, `/PROGRESS.md`, `/ANTIGRAVITY_GUIDE.md` (+ variantes minuscules).
  - Durcissement `app.js` : normalisation stricte du panier `localStorage` (`qty` `1..999`, `variantIndex`, `colorId`, `note`, déduplication), échappement `escapeHtml(item.qty)` et `escapeHtml(v.price)`, `width`/`height` explicites, `decoding="async"`, `loading="eager"` sur les 2 premières cartes.
  - Optimisations légères : 2 italiques inutilisés retirés de Google Fonts, `sw.js` `v9` (`icon-512.png` retiré du pré-cache + `.catch()` `503` sur images hors-ligne), `og-image.png` compressé à **78 Ko** (-80,5 %), `icon-512.png` à **23,8 Ko** (-80,8 %), `.env` / `.env.*` ajoutés à `.gitignore`.
- **Lot 1 photos produits `.webp` terminé et vérifié sous Chrome headless** : **30/30 images** téléchargées, recadrées au centre **`600×750` (4:5)** et converties en `.webp` (**< 65 Ko** chacune) dans `images/` — **24 images principales** couvrant **25 fiches produits** (`PK-01`/`ST-01` partagent `Fr-01.webp`) + **6 variantes `-2`** (`Dr-02-2`, `Dr-03-2`, `Dr-04-2`, `Dr-06-2`, `Jr-02-2`, `Cr-03-2`). 0 erreur console, 0 violation CSP, 29 fiches restantes sous fallback SVG.
- **Correctif `v10` (cache HTTP 404 sur `/images/*`)** : audit sensible à la casse `git ls-files images/` vs `products.json` = **25/25 conformes** (0 renommage requis, Netlify renvoie déjà `200 OK` sur `Dr-08`..`Cr-03`). Cause réelle : Netlify renvoie `Cache-Control: public, max-age=2592000` même sur les `404` d'images absentes avant déploiement, empoisonnant le cache HTTP navigateur. `sw.js` `v10` contourne ce cache HTTP via `fetch(request, { cache: 'no-cache' })` sur miss `CacheStorage` et ne met en cache que les réponses `status === 200` de type `image/*`.

## 3. Décisions prises et leurs raisons
- **HTML/CSS/JS Vanilla, zéro dépendance** : légèreté maximale sur réseau mobile 3G/4G, déploiement statique gratuit sur Netlify (`pretty-deco.netlify.app`).
- **Direction artistique « Quiet Luxury » & cartes 4:5** : palette ivoire chaud, lilas aquarelle et or champagne, barre supérieure minimaliste et pilule de navigation flottante (4 onglets) pour un rendu boutique premium.
- **Service Worker `v10` Network-First pour HTML/CSS/JS/JSON + Cache-First images** : garantit la prise en compte immédiate des mises à jour déployées, contourne les anciens `404` en cache HTTP (`cache: 'no-cache'`) et ne stocke que les réponses `200` `image/*` avec fallback hors-ligne propre (`503`).
- **Commande directe WhatsApp sans backend** : adapté aux usages locaux (acompte 50%, personnalisation prénoms/couleurs, retrait Sig/Mascara ou livraison).
- **Gouvernance stricte (`AGENTS.md` + `PROGRESS.md`)** : mémoire persistante entre sessions et audit avant toute retouche.

## 4. Fichiers importants et leur rôle
- `index.html` : structure sémantique, `canonical`, Open Graph/Twitter, favicons complets, script anti-flash, vues catalogue/favoris, modales/tiroirs et footer (`?v=10`).
- `style.css` : design system Quiet Luxury (variables clair/sombre), layout responsive RTL/LTR, cartes 4:5, skeleton, toast Undo et footer aide/confidentialité (`?v=10`).
- `app.js` : état applicatif, i18n AR/FR, recherche tolérante, historique Retour, Undo 5s, brouillons, panier normalisé anti-XSS, images `eager`/`lazy` + dimensions, SVG fallback et liens WhatsApp (`?v=10`).
- `products.json` : source de données du magasin (métadonnées, 10 catégories, 54 produits, variantes et délais).
- `sw.js` : Service Worker `pretty-deco-v10` (Network-First code/données, Cache-First images `200` `image/*` avec revalidation `no-cache` anti-404 HTTP, `.catch()` `503` hors-ligne, `icon-512.png` exclu du pré-cache).
- `netlify.toml` : en-têtes sécurité HTTP + CSP stricte par hashes SHA-256, `Cache-Control` différencié et blocage `404` forcé explicite des fichiers `.md` internes.
- `manifest.json`, `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.ico`, `og-image.png` : identité PWA & aperçus sociaux optimisés.
- `404.html`, `robots.txt`, `sitemap.xml`, `.gitignore` : page d'erreur Netlify, SEO de base et exclusions (dont `.env` / `.env.*`).
- `AGENTS.md` & `PROGRESS.md` : règles permanentes et mémoire d'avancement du projet.

## 5. Problèmes ouverts / points en attente
- **Photos produits réelles (`.webp`) restantes** : 24/53 images principales uniques sont en place (25/54 produits couverts + 6 variantes `-2`) ; les **29 produits restants** et les icônes `images/brand/*.webp` utilisent encore les fallbacks SVG en attendant le lot suivant (un dossier vide doublon `image/brand/` existe aussi).
- **Lien Facebook à confirmer** : `https://www.facebook.com/prettydeco6` dans `index.html` à valider par la propriétaire.
- **Résidus d'anciennes phases dans `app.js`** : sélecteurs inactifs (`quick-filters`, `brand-logo-img`, `top-whatsapp-btn`, `promo-wa-link`) sans erreur grâce à `?.`, à nettoyer éventuellement plus tard.
- **Éléments optionnels restants (Tableau B)** : mini-guide 1ʳᵉ visite, statistiques sans cookies, page maintenance saisonnière et Deploy Previews / branche `staging` sur Netlify.

## 6. Prochaine étape précise
**Lot 2 photos produits `.webp`** : déposer les 29 photos principales restantes (`600×750` px, ratio 4:5, `< 65 Ko`) dans `images/` et les icônes catégories (`128×128` px, `< 8 Ko`) dans `images/brand/`, remplacer éventuellement `Dr-03.webp` (filigrane Pinterest visible), confirmer l'URL Facebook et vérifier l'aperçu WhatsApp/Instagram + l'installation PWA mobile.
