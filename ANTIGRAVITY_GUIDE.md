# Pretty Deco — Technical Reference & Implementation Guide (Antigravity + GitHub)

> **Purpose:** Place this file inside the root of the `pretty-deco/` project folder. Reference it in your Antigravity prompts so every design token, folder path, data schema, test gate, and GitHub deployment step stays 100% consistent.

---

## 1. Brand & Business Context

* **Brand Name:** Pretty Deco (`@pretty_deco6`)
* **Location:** Sig / Oued Taria, Wilaya de Mascara, Algeria
* **Live URL:** `https://pretty-deco.netlify.app`
* **WhatsApp Order Number:** `213696158591` (Display: `+213 6 96 15 85 91`)
* **Languages:** Arabic (`ar`, RTL — default) and French (`fr`, LTR) with live toggle.
* **Business Rules:**
  * Minimum lead time: **7 days** before event date (show a gentle warning if user picks a date < 7 days away).
  * Deposit: **50% deposit (عربون)** required for large orders and quantities.
  * Local pickup in Sig / Mascara or delivery by agreement.

---

## 2. Calibrated Design Tokens (CSS Variables)

Extracted directly from Pretty Deco's printed business card, thank-you card, and watercolor highlight icons. **Light mode is the default**; Dark mode is toggled via the top bar and persisted in `localStorage`.

```css
:root {
  /* Light Mode — Pretty Deco Watercolor Lilac & Champagne Gold */
  --bg-page:        #FAF8FD;
  --bg-surface:     #FFFFFF;
  --bg-wash-soft:   #EFE2F5;
  --bg-wash-mid:    #E5D7EE;
  --bg-wash-deep:   #D3BEE5;

  --text-primary:   #2B0F3F;
  --text-secondary: #5D4A6E;
  --text-muted:     #847196;

  --gold-light:     #DCBE8D;
  --gold-main:      #C9A76E;
  --gold-deep:      #BE9C64;
  --gold-text:      #8B6830; /* High-contrast gold for small text on light bg */

  --accent-primary: #2B0F3F;
  --accent-soft:    #6B3FA0;
  --border-subtle:  rgba(201, 167, 110, 0.28);
  --border-lilac:   rgba(167, 134, 204, 0.28);
  --shadow-card:    0 10px 28px -10px rgba(43, 15, 63, 0.10);
  --banner-grad:    linear-gradient(135deg, #2B0F3F 0%, #572A7A 58%, #8A56AC 100%);
  --whatsapp-green: #16A34A;
}

[data-theme="dark"] {
  /* Dark Mode — Deep Velvet Violet & Champagne Gold */
  --bg-page:        #12091C;
  --bg-surface:     #1C102B;
  --bg-wash-soft:   #26163A;
  --bg-wash-mid:    #321E4B;
  --bg-wash-deep:   #462B66;

  --text-primary:   #FAF8FD;
  --text-secondary: #D8C5E8;
  --text-muted:     #A690BA;

  --gold-light:     #E8CFA2;
  --gold-main:      #DCBE8D;
  --gold-deep:      #C9A76E;
  --gold-text:      #DCBE8D;

  --accent-primary: #C9A76E;
  --accent-soft:    #9B6BCE;
  --border-subtle:  rgba(220, 190, 141, 0.24);
  --border-lilac:   rgba(211, 190, 229, 0.16);
  --shadow-card:    0 14px 32px -12px rgba(0, 0, 0, 0.55);
  --banner-grad:    linear-gradient(135deg, #2B0F3F 0%, #4E2270 60%, #7C44A6 100%);
  --whatsapp-green: #22C55E;
}
```

* **Fonts:** `Cairo` (Arabic & UI) + `Playfair Display` (Luxury brand serif).

---

## 3. Project & Asset Structure

Static site (Vanilla HTML/CSS/JS — zero build step, Continuous Deployment via GitHub → Netlify):

```text
pretty-deco/
├── .gitignore
├── index.html
├── style.css
├── app.js
├── products.json
├── ANTIGRAVITY_GUIDE.md
└── images/
    ├── brand/
    │   ├── logo.webp             # Circular butterfly sticker (fallback & header)
    │   ├── cat-graduation.webp   # Graduation / Soutenance icon
    │   ├── cat-wedding.webp      # Wedding & Henna icon
    │   ├── cat-gifts.webp        # Favors & Gifts icon
    │   ├── cat-frames.webp       # Custom Frames icon
    │   └── cat-flowers.webp      # Satin Roses icon
    ├── PK-01.webp
    ├── DR-01.webp
    ├── FR-01.webp
    └── FR-01-2.webp              # Optional secondary image
```

### Standard `.gitignore` Content

Ensure `.gitignore` exists in the project root with these rules so heavy drafts and OS files are never pushed to GitHub:

```gitignore
# OS & Editor files
.DS_Store
Thumbs.db
.vscode/
.idea/

# Drafts & Office review files (keep repo lightweight)
*.docx
*.xlsx
*.pdf
~$*

# Logs & temporary files
*.log
tmp/
```

### GitHub → Netlify Deployment Settings

* **Repository:** `pretty-deco` (Private or Public on GitHub)
* **Branch:** `main`
* **Netlify Build Command:** *(leave empty)*
* **Netlify Publish Directory:** `.`

---

## 4. `products.json` Schema

```json
{
  "categories": [
    { "id": "packs", "ar": "باقات جاهزة", "fr": "Packs Prêts", "icon": "images/brand/cat-gifts.webp" },
    { "id": "favors", "ar": "توزيعات", "fr": "Dragées", "icon": "images/brand/cat-wedding.webp" },
    { "id": "soutenance", "ar": "تخرج ومناقشة", "fr": "Soutenance", "icon": "images/brand/cat-graduation.webp" },
    { "id": "frames", "ar": "إطارات", "fr": "Cadres", "icon": "images/brand/cat-frames.webp" },
    { "id": "gifts", "ar": "ورد ساتان وهدايا", "fr": "Fleurs & Cadeaux", "icon": "images/brand/cat-flowers.webp" },
    { "id": "parties", "ar": "ديكور حفلات", "fr": "Déco Fêtes", "icon": "images/brand/cat-gifts.webp" },
    { "id": "covers", "ar": "أغلفة ودفاتر", "fr": "Couvertures", "icon": "images/brand/logo.webp" },
    { "id": "pro", "ar": "مطبوعات Pro وتعليم", "fr": "Pro & Éducatif", "icon": "images/brand/logo.webp" }
  ],
  "products": [
    {
      "code": "FR-01",
      "category": "frames",
      "nameAr": "كادر القمر ليلة الميلاد",
      "nameFr": "Cadre Lune Nuit de Naissance",
      "descAr": "إطار مخصص بشكل القمر في تاريخ ميلادك مع الاسم والعبارة.",
      "descFr": "Cadre personnalisé avec la phase lunaire de votre date et prénom.",
      "price": 2500,
      "priceType": "fixed",
      "leadTimeAr": "5–7 أيام",
      "leadTimeFr": "5–7 jours",
      "badgeAr": "الأكثر طلباً",
      "badgeFr": "Populaire",
      "available": true,
      "featured": true,
      "images": ["images/FR-01.webp"]
    }
  ]
}
```

* `priceType` values:
  * `"fixed"` → Display `{price} دج` / `{price} DA` (included in cart subtotal).
  * `"starting"` → Display `ابتداءً من {price} دج` / `À partir de {price} DA`.
  * `"quantity"` → Display `حسب الكمية` / `Selon quantité` (shows `20 / 30 / 50 / 100` selector in modal; marked as "to be confirmed on WhatsApp" in cart).

---

## 5. App-Like UI Specification (Mobile-First)

1. **Sticky Top Bar:** Brand logo (`Pretty Deco`) + WhatsApp Support button + Light/Dark toggle + Language toggle (`AR/FR`). No login button.
2. **Search & Filter Bar:** Instant search by name or code (`FR-01`) + `تصفية` button opening the Category Bottom Sheet.
3. **Promo Banner:** Gradient card (`--banner-grad`) showing seasonal announcement & total available items.
4. **Category Pills & Quick Sort:** Horizontal category icons (`images/brand/`) + Sort dropdown (`افتراضي`, `الأقل سعراً`, `الأعلى سعراً`, `الأكثر طلباً`) + removable active filter chips (`× إطارات`) with result count.
5. **Product Grid:** **2 columns on mobile** (`3–4` on desktop). Each card displays:
   * `WebP` image with fallback (`images/brand/logo.webp`), heart icon (`❤️`) in corner, status badge, product code (`#FR-01`), title, lead time, price in `DA / دج`, and primary CTA (`أضف للسلة` / `طلب عبر واتساب`).
6. **Product Detail Modal:** Opens on card/image tap — large image preview, quantity chips (`20/30/50/100` for favors), color swatches, custom text/name input, and Add to Cart / Direct WhatsApp button.
7. **Category Bottom Sheet:** Slide-up sheet listing all categories with item counts and an internal search input.
8. **Fixed Bottom Navigation (4 Tabs):**
   * `الرئيسية` (Home)
   * `الأقسام` (Opens Category Bottom Sheet)
   * `السلة` (Cart drawer/view with subtotal, event date picker + 7-day warning, and WhatsApp checkout)
   * `المفضلة` (Favorites view persisted in `localStorage`, with empty state + `عرض كل المنتجات ←` button)
9. **Pagination & Footer:** 12 items per page (`1 / 2 / 3`), ordering conditions (7-day lead time, 50% deposit), FAQ accordion, and `@pretty_deco6` social links.

---

## 6. Sequential Prompts for Antigravity (With Integrated Test & Git Push)

> **Golden Rule:** Never push broken code. Every prompt below enforces a local **Test Gate** before running `git add`, `git commit`, and `git push origin main`.

### Prompt 1 — Architecture, Palette, `.gitignore` & `products.json`

> Read `ANTIGRAVITY_GUIDE.md` in this folder.
>
> 1. Create `.gitignore` using the exact rules in Section 3.
> 2. Create the static storefront project (`index.html`, `style.css`, `app.js`, `products.json`) for **Pretty Deco**.
> 3. Apply the exact Light (default) and Dark CSS variables from Section 2, the mobile-first app-like layout from Section 5 (sticky top bar, search bar, promo banner, horizontal category icons from `images/brand/`, 2-column mobile product grid, and 4-tab fixed bottom nav), and populate `products.json` using the schema in Section 4.
>
> **Mandatory Test & Git Push Gate:**
>
> * Validate `products.json` syntax (must be valid JSON with zero errors).
> * Launch a local preview and test on `360px` and `390px` mobile viewports: verify 2-column grid alignment, Light/Dark theme toggle, zero console errors, and `images/brand/logo.webp` fallback when product images are missing.
> * Fix any issues and re-test until 0 errors remain.
> * Only after all checks pass, run: `git status` → `git add .` → `git commit -m "Pretty Deco: Stage 1 - Architecture, calibrated palette & products.json"` → `git push origin main`
> * Report test results and the pushed commit hash.

---

### Prompt 2 — Interactive Features, Favorites, Modal & Smart WhatsApp Cart

> Using `ANTIGRAVITY_GUIDE.md`, implement full interactivity in `app.js` with Arabic (RTL) and French (LTR) support:
>
> 1. Instant search by name/code, sort dropdown (default, price low-to-high, price high-to-low, popular), removable filter chips (`×`), and 12-per-page pagination.
> 2. Category Bottom Sheet with live item counts and internal search.
> 3. Favorites (`❤️`) saved in `localStorage` with an empty-state view and CTA button (`عرض كل المنتجات ←`).
> 4. Product Detail Modal with image zoom, quantity selector (`20/30/50/100` for `quantity` items), color picker, and custom note field.
> 5. Smart Cart calculating the estimated subtotal for `fixed` items while separating `quantity` items, including an event date input with a gentle warning if < 7 days away, and generating a clean WhatsApp order message to `https://wa.me/213696158591`.
>
> **Mandatory Test & Git Push Gate:**
>
> * Run a local preview and test every interactive flow: search, sort, category sheet, adding/removing favorites, opening product modal, selecting a date < 7 days (confirm warning appears), adding both `fixed` and `quantity` items to cart, and verifying the generated `wa.me/213696158591` URL.
> * Verify AR (RTL) and FR (LTR) switching with zero console errors.
> * Fix any issues and re-test until 0 errors remain.
> * Only after all checks pass, run: `git status` → `git add .` → `git commit -m "Pretty Deco: Stage 2 - Interactive catalog, favorites & smart WhatsApp cart"` → `git push origin main`
> * Report test results and the pushed commit hash.

---

### Prompt 3 — Mobile Polish, SEO & Final Production Push

> Audit the Pretty Deco storefront on `360px` and `390px` viewports in both Arabic (RTL) and French (LTR):
>
> 1. Fix any horizontal overflow and ensure bottom padding prevents the fixed bottom nav from covering pagination or footer links.
> 2. Verify `loading="lazy"` and `images/brand/logo.webp` fallbacks on all product images.
> 3. Add Open Graph meta tags for `https://pretty-deco.netlify.app` and confirm `localStorage` persistence for theme, favorites, and cart.
>
> **Mandatory Test & Git Push Gate:**
>
> * Run a full regression test on mobile (`360px`/`390px`) and desktop: confirm 0 console errors, 0 broken images, smooth RTL/LTR switching, and valid `.gitignore` (no `.docx`/`.xlsx` tracked).
> * Fix any remaining issues and re-test.
> * Only after all checks pass, run: `git status` → `git add .` → `git commit -m "Pretty Deco: Stage 3 - Mobile polish, SEO & Netlify production release"` → `git push origin main`
> * Report final test summary and confirm the commit is live on `main` for Netlify auto-deployment.