# Webb AI — webbai.co.uk

A static website for a UK AI consultancy aimed at small and medium-sized
businesses. Plain HTML, CSS and JavaScript — no build step, no frameworks.

---

## 1. Files

```
webbai-site/
├── index.html            Home — hero, three cards, "sound familiar", CTA
├── services.html         The four services in detail
├── pricing.html          Three tiers + the four-step process
├── about.html            Positioning and beliefs
├── faq.html              Ten common questions
├── contact.html          Enquiry form
├── privacy.html          UK GDPR privacy notice (draft)
├── 404.html              Custom not-found page
├── contact-handler.php   Emails the form to you (Linux hosting w/ PHP)
├── .htaccess             HTTPS, redirects, caching, security headers
├── robots.txt
├── sitemap.xml
├── tools/
│   └── contrast-check.py Re-checks the palette against WCAG 2.2
└── assets/
    ├── css/styles.css    All styling
    ├── js/main.js        Mobile menu, form validation, year stamp
    └── img/favicon.svg
```

Nav: **Home · Services · Pricing · About · FAQ · Contact**

Layout structure (narrow 896px column, bordered cards, nav shape) follows
`C:\Users\Jack\Act_Two\Personal Site`. The colour scheme does not — see below.

---

## 2. Colour scheme

Light, high-contrast, and built around how eyes actually read long-form text.

| Token | Hex | Used for |
|---|---|---|
| `--white` | `#ffffff` | Page background |
| `--surface` | `#f5f6f8` | Cards, footer, alternating sections |
| `--hero` | `#f3f1fb` | Hero band — a hint of violet, nothing more |
| `--border` | `#dfe2e8` | Decorative hairlines |
| `--border-input` | `#7c8494` | Form control borders |
| `--heading` | `#14161a` | Headings |
| `--text` | `#3d434d` | Body copy |
| `--muted` | `#5e6572` | Small print only |
| `--accent` | `#6d28d9` | Links, primary buttons, focus rings |
| `--accent-hover` | `#5b21b6` | Hover states |
| `--accent-soft` | `#ede9fe` | Chips and badges |

The reasoning behind it:

- **Body text is neutral grey, never coloured.** Coloured body copy is the single
  biggest legibility cost in the previous version — saturated text fatigues the
  eye over paragraphs. Colour now appears only on links, buttons and small
  accents, where it carries meaning.
- **Near-black rather than pure black** (`#14161a`), and near-white surfaces
  alongside white. Maximum-contrast pure black on pure white produces noticeable
  glare on bright screens; backing off slightly keeps AAA contrast without it.
- **Text sits at AAA, not just AA.** Body copy is 9.96:1 against the page and
  headings are 18.11:1, comfortably past the 7:1 AAA threshold (WCAG SC 1.4.6).
  Only genuinely small print drops to AA.
- **The violet is dark enough to be text.** `#6d28d9` gives 7.10:1 on white, so
  the same colour works as link text, as a button background under white
  labels, and as a focus ring. Lighter, more saturated violets fail as text.
- **Colour is never the only signal** (SC 1.4.1). Links are underlined, the
  active nav item is underlined and bolded, form errors carry text plus a
  thicker border.
- **Focus is obvious**: a 3px accent ring with a 2px offset, at 7:1 against every
  background it can land on (SC 2.4.11).
- **Line length is capped at 66 characters** and line height is 1.65 — the
  measure matters as much as contrast for reading comfort (SC 1.4.12).

**Verify it yourself** after any colour change:

```powershell
cd C:\Users\Jack\webbai-site
python tools/contrast-check.py
```

All 21 pairs currently pass; 11 of them at AAA.

---

## 3. Preview it

Links and asset paths are **relative**, so you can double-click `index.html` and
it renders properly. (`404.html` is the exception and uses absolute paths on
purpose — a 404 can be served from any URL depth.)

Closer to production:

```powershell
cd C:\Users\Jack\webbai-site
python -m http.server 8080
```

---

## 4. Before you publish — the edit list

| Where | What to change |
|---|---|
| `assets/img/` | Add `og-image.png` (1200×630) or link previews show no image |
| `contact-handler.php` | cPanel route only: `$from` needs a real mailbox on the domain |

**Currently hidden, to restore later:**

- **Privacy notice.** `privacy.html` still exists but nothing links to it, it's
  `noindex`, and it's disallowed in `robots.txt`. It is still reachable by typing
  the URL. To bring it back: fill the `[bracketed]` fields, re-add the footer
  link and the link in the contact form's consent label, and remove the
  `robots.txt` disallow. **Note:** the contact form collects personal data, and
  UK GDPR Article 13 expects a privacy notice at the point of collection — this
  should go back before you promote the site widely.
- **Prices.** Removed from `pricing.html`; the tiers, inclusions and timescales
  remain. A comment in the file shows where the figures go, and the `.price`,
  `.from` and `.per` styles are still in the CSS. The page h1 is now "How we
  work" while the nav item still reads "Pricing" — rename either if you want
  them aligned.
- **LinkedIn** and the **"Registered in England & Wales"** line are removed from
  all footers.

`about.html` is done. Email (`jack@webbai.co.uk`) and phone (`+44 7495 753952`)
are set throughout — but **the mailbox itself has to exist**, and that's bought
separately from web hosting (GoDaddy email, Microsoft 365, Google Workspace).

Email (`jack@webbai.co.uk`) and phone (`+44 7495 753952`) are set throughout.

No testimonials or client logos anywhere — deliberate. Add real ones when you
have them.

---

## 5. Going live

Two routes. The domain stays at GoDaddy either way — only the DNS records differ.

| | Route A: GoDaddy cPanel | Route B: Netlify (free) |
|---|---|---|
| Cost | ~£7–11/mo | £0 |
| Contact form | `contact-handler.php` as built | Netlify Forms, or Formspree |
| HTTPS | Run AutoSSL yourself | Automatic |
| Deploys | Re-upload by hand | Drag-and-drop, or auto from Git |
| Config file | `.htaccess` | `_headers` |

**Route B is faster to get live and costs nothing**, and a static site gains
nothing from a PHP host. Pick Route A if you already pay for GoDaddy hosting.

### Route B — Netlify

1. Sign up at netlify.com (free tier, no card).
2. **Add new site** → **Deploy manually** → drag the `webbai-site` **folder**
   onto the drop zone. It's live on a `random-name.netlify.app` URL in seconds.
3. Check it over on that temporary URL first.
4. **Domain management** → **Add a domain** → `webbai.co.uk`.
5. Netlify shows you the DNS records to create. In GoDaddy: **My Products** →
   domain → **DNS** → add the `A` record for `@` and the `CNAME` for `www`
   exactly as Netlify lists them. Delete GoDaddy's default parking records for
   `@` and `www` first, or they'll conflict.
6. Wait for DNS (usually minutes, up to a few hours). Netlify issues the HTTPS
   certificate automatically once it resolves.
7. Delete `contact-handler.php` — it won't run — and wire the form up per
   section 6.

To update later: drag the folder onto the same site again, or connect a Git repo
so a push deploys it.

### Route A — GoDaddy Web Hosting (cPanel — Linux)

The option that supports the PHP contact form.

1. **My Products** → your hosting plan → **Manage** → **cPanel Admin**.
2. **File Manager** → `public_html`.
3. Delete GoDaddy's placeholder `index.html` / "coming soon" file if present.
4. Zip the **contents** of `webbai-site` (not the folder itself), upload the zip
   into `public_html`, then right-click → **Extract**.
   - File Manager hides dotfiles. **Settings** (top right) → tick **Show Hidden
     Files** to confirm `.htaccess` extracted.
   - `tools/` is developer-only; no harm in uploading it, but you can skip it.
5. **Email Accounts** → create `website@webbai.co.uk` (the `$from` address; it
   never needs to receive mail).
6. **Domains** → **DNS** → confirm the `A` record for `@` points at your hosting
   IP. GoDaddy usually wires this up automatically when domain and hosting are on
   the same account.
7. **SSL/TLS Status** → run **AutoSSL** so HTTPS works *before* the `.htaccess`
   redirect starts forcing it.

### GoDaddy **Website Builder** only

Website Builder can't host custom HTML. Either upgrade to a Web Hosting (cPanel)
plan, or host the files free on Netlify / Cloudflare Pages / GitHub Pages and
point GoDaddy's DNS there. If you go the latter route, delete
`contact-handler.php` and use the form service in section 6.

### GoDaddy **Windows** hosting

`.htaccess` is ignored (IIS uses `web.config`) and PHP may not be available.
Simplest fix is to switch the plan to Linux; otherwise delete `.htaccess` and
`contact-handler.php` and use a hosted form service.

---

## 6. Contact form options

**Currently live: Route B — Netlify Forms.** The site is hosted on Netlify,
which serves static files only, so PHP never runs there. `contact.html` carries
`name="contact"`, `data-netlify="true"`, `netlify-honeypot="website"`, a hidden
`form-name` field, and `action="/contact.html?sent=1"` so the existing success
banner still shows. The hidden `website` field is the spam trap, so nothing else
changed.

Two things must be switched on in the Netlify dashboard or submissions go
nowhere. Netlify now calls sites **projects**, and the two settings live on
different pages:

1. **Form detection** — open the project's **Forms** page and click
   **Enable form detection**. It is a button on the Forms page itself, not a
   settings sub-page. Netlify only scans for forms *from the next deploy
   onwards*, so redeploy after enabling it.
2. **Email notification** — **Project configuration → Notifications →
   Emails and webhooks → Form submission notifications** → add a notification
   to `jack@webbai.co.uk`. Without this, submissions are captured silently and
   only appear on the Forms page.

Free tier covers 100 submissions a month.

`_redirects` sends `/contact-handler.php` back to `/contact.html` and 404s
`README.md`, `.htaccess` and `tools/`, which a drag-and-drop deploy would
otherwise serve as downloadable files.

**Route A — PHP (`contact-handler.php`)**: only if you move to Linux/cPanel
hosting. Honeypot for bots, server-side validation, header-injection protection.
Point the form's `action` back at `contact-handler.php`, drop the Netlify
attributes and the hidden `form-name` field, and create `website@webbai.co.uk`
in cPanel first, or GoDaddy's mail server drops the message as spoofed.

**Either route — Formspree** also works: point `action` at
`https://formspree.io/f/YOUR_ID`. Basin, Web3Forms and Formsubmit use the same
pattern.

Whichever you pick, **send yourself a test message once live** and check the
spam folder on the first one.

---

## 7. Notes

- **Inter loads from Google Fonts.** To remove that third-party request:
  download the Inter woff2 files into `assets/fonts/`, add `@font-face` rules at
  the top of `styles.css`, delete the three `fonts.googleapis.com` /
  `fonts.gstatic.com` tags from each page's `<head>`, and drop the "Fonts and
  third-party requests" section from `privacy.html`. The stylesheet already
  falls back to system fonts.
- **Cache busting**: `.htaccess` caches CSS/JS for a year. After editing either,
  bump the version in the tags: `assets/css/styles.css?v=2`.
- **SEO**: per-page titles and descriptions, canonical URLs, Open Graph tags,
  `ProfessionalService` structured data on the homepage. Submit `sitemap.xml` in
  Google Search Console, and set up a free Google Business Profile — it carries a
  lot of weight for "AI consultant near me" style searches.
