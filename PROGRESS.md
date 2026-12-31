# PROGRESS.md — État du projet Pretty Deco

> Dernier commit de référence : `85e00f4` (version cache `v6`, branche `main`).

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
- Fallbacks SVG gravure dorée 4:5 adaptatifs au thème, PWA installable (`manifest.json` + `sw.js` `v6`) et correctif largeur `input[type="date"]` iOS Safari (`85e00f4`).

## 3. Décisions prises et leurs raisons
- **HTML/CSS/JS Vanilla, zéro dépendance** : légèreté maximale sur réseau mobile 3G/4G, déploiement statique gratuit sur Netlify (`pretty-deco.netlify.app`).
- **Direction artistique « Quiet Luxury » & cartes 4:5** : palette ivoire chaud, lilas aquarelle et or champagne, barre supérieure minimaliste et pilule de navigation flottante (4 onglets) pour un rendu boutique premium.
- **Service Worker `v6` Network-First pour HTML/CSS/JS/JSON + Cache-First images** : garantit la prise en compte immédiate des mises à jour déployées tout en gardant un fallback hors-ligne sans mettre en cache les 404.
- **Commande directe WhatsApp sans backend** : adapté aux usages locaux (acompte 50%, personnalisation prénoms/couleurs, retrait Sig/Mascara ou livraison).
- **Gouvernance stricte (`AGENTS.md` + `PROGRESS.md`)** : mémoire persistante entre sessions et audit avant toute retouche.

## 4. Fichiers importants et leur rôle
- `index.html` : structure sémantique, métadonnées PWA/OG, script anti-flash thème/langue, vues catalogue/favoris, modales/tiroirs et footer.
- `style.css` : design system Quiet Luxury (variables clair/sombre), layout responsive RTL/LTR, cartes 4:5, overlays sticky et correctifs iOS (`?v=6`).
- `app.js` : état applicatif, dictionnaire i18n AR/FR, générateur SVG fallback, filtres/tri, modale produit, panier, deep-linking et formatage WhatsApp (`?v=6`).
- `products.json` : source de données du magasin (métadonnées, 10 catégories, 54 produits, variantes et délais).
- `sw.js` : Service Worker `pretty-deco-v6` (Network-First code/données, Cache-First images valides).
- `manifest.json` & `icon.svg` : manifeste PWA standalone et icône papillon vectorielle.
- `AGENTS.md` & `PROGRESS.md` : règles permanentes et mémoire d'avancement du projet.

## 5. Problèmes ouverts / points en attente
- **Photos produits réelles (`.webp`) manquantes** : `images/` ne contient encore que `images/brand/.gitkeep` (et un dossier vide doublon `image/brand/` existe) ; les fallbacks SVG assurent le rendu en attendant.
- **Lien Facebook à confirmer** : `https://www.facebook.com/prettydeco6` dans `index.html` à valider par la propriétaire.
- **Résidus d'anciennes phases dans `app.js`** : sélecteurs inactifs (`quick-filters`, `brand-logo-img`, `top-whatsapp-btn`, `promo-wa-link`) sans erreur grâce à `?.`, à nettoyer éventuellement plus tard.
- **Correctifs issus de l'Audit Qualité Phase 3** : en attente de validation utilisateur avant toute implémentation.

## 6. Prochaine étape précise
**Audit Qualité Phase 3** : soumettre le rapport complet (Tableau A — 10 cas utilisateur pressé ; Tableau B — 30 points de complétude) à validation de l'utilisateur, puis planifier et implémenter uniquement les améliorations approuvées.
