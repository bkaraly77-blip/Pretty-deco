# PROGRESS.md — État du projet Pretty Deco

> Dernier commit de référence : Phase 3 Lot 1 `2fda504` (`v7`) → **Phase 3 Lot 2 (`v8`, branche `main`)**.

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
- Fallbacks SVG gravure dorée 4:5 adaptatifs au thème, PWA installable (`manifest.json` + `sw.js` `v8`) et correctif largeur `input[type="date"]` iOS Safari (`85e00f4`).
- **Phase 3 Lot 1 (`v7`) terminé** : `applyLanguage()` avant fetch, timeout 8s + skeleton + Réessayer, recherche AR/FR tolérante + normalisation `٠-٩`, quantité `1..999`, swap min/max prix, `pushState`/`popstate` sur tous les overlays, Undo 5s panier, verrou quick-add, anti-double-clic WhatsApp, brouillons `localStorage` et purge auto des IDs invalides.
- **Phase 3 Lot 2 (`v8`) terminé et vérifié sous Chrome headless** :
  - Image Open Graph dédiée `og-image.png` (`1200×630`) + balises `og:*` (`ar_DZ` / `fr_DZ`) et `twitter:card` (`summary_large_image`).
  - Favicon & icônes PWA PNG réelles (`favicon.ico` 32×32, `apple-touch-icon.png` 180×180, `icon-192.png`, `icon-512.png`) référencées dans `index.html` et `manifest.json` (`any` + `maskable`).
  - Page `404.html` autonome (Quiet Luxury, AR/RTL & FR/LTR, thème sauvegardé), `canonical`, `robots.txt` et `sitemap.xml`.
  - Footer enrichi : lien discret Aide / Signaler un problème (`#footer-help-wa` pré-rempli AR/FR) et mention confidentialité sobre.

## 3. Décisions prises et leurs raisons
- **HTML/CSS/JS Vanilla, zéro dépendance** : légèreté maximale sur réseau mobile 3G/4G, déploiement statique gratuit sur Netlify (`pretty-deco.netlify.app`).
- **Direction artistique « Quiet Luxury » & cartes 4:5** : palette ivoire chaud, lilas aquarelle et or champagne, barre supérieure minimaliste et pilule de navigation flottante (4 onglets) pour un rendu boutique premium.
- **Service Worker `v8` Network-First pour HTML/CSS/JS/JSON + Cache-First images** : garantit la prise en compte immédiate des mises à jour déployées tout en gardant un fallback hors-ligne sans mettre en cache les 404.
- **Commande directe WhatsApp sans backend** : adapté aux usages locaux (acompte 50%, personnalisation prénoms/couleurs, retrait Sig/Mascara ou livraison).
- **Gouvernance stricte (`AGENTS.md` + `PROGRESS.md`)** : mémoire persistante entre sessions et audit avant toute retouche.

## 4. Fichiers importants et leur rôle
- `index.html` : structure sémantique, `canonical`, Open Graph/Twitter, favicons complets, script anti-flash, vues catalogue/favoris, modales/tiroirs et footer (`?v=8`).
- `style.css` : design system Quiet Luxury (variables clair/sombre), layout responsive RTL/LTR, cartes 4:5, skeleton, toast Undo et footer aide/confidentialité (`?v=8`).
- `app.js` : état applicatif, i18n AR/FR, recherche tolérante, historique Retour, Undo 5s, brouillons, quick-add sécurisé, SVG fallback et liens WhatsApp (`?v=8`).
- `products.json` : source de données du magasin (métadonnées, 10 catégories, 54 produits, variantes et délais).
- `sw.js` : Service Worker `pretty-deco-v8` (Network-First code/données, Cache-First images/icônes valides).
- `manifest.json`, `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.ico`, `og-image.png` : identité PWA & aperçus sociaux.
- `404.html`, `robots.txt`, `sitemap.xml` : page d'erreur Netlify et SEO de base.
- `AGENTS.md` & `PROGRESS.md` : règles permanentes et mémoire d'avancement du projet.

## 5. Problèmes ouverts / points en attente
- **Photos produits réelles (`.webp`) manquantes** : `images/` ne contient encore que `images/brand/.gitkeep` (et un dossier vide doublon `image/brand/` existe) ; les fallbacks SVG assurent le rendu en attendant.
- **Lien Facebook à confirmer** : `https://www.facebook.com/prettydeco6` dans `index.html` à valider par la propriétaire.
- **Résidus d'anciennes phases dans `app.js`** : sélecteurs inactifs (`quick-filters`, `brand-logo-img`, `top-whatsapp-btn`, `promo-wa-link`) sans erreur grâce à `?.`, à nettoyer éventuellement plus tard.
- **Éléments optionnels restants (Tableau B)** : mini-guide 1ʳᵉ visite, statistiques sans cookies, page maintenance saisonnière et Deploy Previews / branche `staging` sur Netlify.

## 6. Prochaine étape précise
**Contenu réel & mise en production finale** : déposer les vraies photos produits `.webp` dans `images/`, confirmer l'URL Facebook, vérifier en conditions réelles l'aperçu WhatsApp/Instagram et l'installation PWA mobile.
