# Echelon — SaaS Landing Page Template

A modern, animated marketing website for a SaaS product, built with **React 19, TypeScript, Vite 7, Tailwind CSS 4, GSAP and Lenis**.

**Live demo:** [echelon-kdevs.netlify.app](https://echelon-kdevs.netlify.app/)

**Pages:** Home · About · Features · Pricing · Contact · Privacy Policy · Terms · 404

**Highlights**

- **All website text in one file**: [`src/content/siteContent.ts`](src/content/siteContent.ts)
- Animated hero, scroll-driven "How it works" steps, logo and testimonial marquees
- Pricing with a monthly/yearly toggle, a "Most popular" plan and expandable feature lists
- "Watch Demo" popup: plays your video, or shows a screenshot tour
- Contact form with validation. It carries over the plan chosen on the Pricing page and can be connected to Formspree or any JSON endpoint
- Newsletter signup, FAQ tabs, team grid, legal pages and a custom 404 page
- SEO: per-page titles and descriptions, social sharing tags, `sitemap.xml`, `robots.txt`
- Accessible: semantic headings, keyboard focus styles, a skip link, screen-reader labels, and support for the reduced-motion setting
- Fast: WebP images, lazy-loaded pages and images (about 1.5 MB total build)
- Fully responsive, from 320 px phones to large desktops

---

## 1. Quick start

You need **Node.js 20 or newer** ([download](https://nodejs.org)).

```bash
npm install       # install dependencies (once)
npm run dev       # start the site at http://localhost:5173
```

| Command           | What it does                                     |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Local development server with instant reload     |
| `npm run build`   | Production build into the `dist/` folder         |
| `npm run preview` | Preview the production build locally             |
| `npm run lint`    | Check the code for problems                      |

---

## 2. Editing the website content (no coding needed)

Open **`src/content/siteContent.ts`**. Every heading, paragraph, button label, link, price, FAQ, testimonial, team member and contact detail is in this one object, grouped by section:

| Section in the file | Where it appears                                    |
| ------------------- | --------------------------------------------------- |
| `brand`             | Logo and company name (navbar, footer, banner)      |
| `settings`          | Button links, demo video, form endpoints, domain    |
| `seo`               | Browser tab titles and Google descriptions per page |
| `contact`           | Email, phone, office and reply time                 |
| `navbar`            | Menu links and the "Get in touch" button            |
| `hero`              | Top of the home page                                |
| `demo`              | "Watch Demo" popup (screenshot tour)                |
| `logos`             | Scrolling customer logo strip                       |
| `featuresGrid`      | The 6 feature cards on the home page                |
| `howItWorks`        | The 4 "How it works" steps                          |
| `pricing`           | Plans, prices, yearly discount, feature lists       |
| `testimonials`      | Customer quotes                                     |
| `faqs`              | FAQ tabs and questions                              |
| `cta`               | The closing "Join Now" banner                       |
| `footer`            | Newsletter, footer links, copyright, credit         |
| `about`, `team`     | About page                                          |
| `featuresPage`      | Features page                                       |
| `pricingPage`       | Pricing page banner                                 |
| `contactPage`       | Contact page and all contact-form text              |
| `legal`             | Privacy Policy and Terms pages                      |
| `notFound`          | 404 page                                            |

**Rules of thumb**

- Only change the text **inside the quotes**. Keep commas and brackets.
- `**word**` makes a word bold/highlighted (hero description).
- `{name}`, `{plan}`, `{year}`, `{amount}`, `{count}`, `{path}` are filled in automatically. Keep them.
- Lists in `[ ... ]` can grow or shrink: copy one `{ ... }` item to add another.
- Save the file, and the browser updates instantly while `npm run dev` is running.

### Changing prices

In `pricing.plans`, edit `monthlyPrice`. Yearly prices are calculated from `pricing.yearlyDiscount` (`0.2` = 20% off). Feature rows live in `pricing.features`:

```ts
// Wording that changes per plan (keys are the plan ids):
{ text: { starter: "Up to 3 team members", team: "Up to 15 team members", growth: "Unlimited team members" } },
// A yes/no feature, included only in the listed plans:
{ name: "Priority support", plans: ["growth"] },
```

Set `highlight: true` on the plan to mark as "Most popular", and `color: "purple"` or `"lime"` to choose its card color.

### Changing images

1. Put the new image in `src/assets/` (WebP or JPG recommended, under ~200 KB).
2. Import it in `src/assets/index.ts` (copy an existing line).
3. Use it in `siteContent.ts` (for example the `hero.desktopImage` value).

Team members without a photo show their initials. Leave `image: ""` until you have one.

---

## 3. Settings to change before launch

All in the `settings` section of `siteContent.ts`:

| Setting               | What to set                                                                    |
| --------------------- | ------------------------------------------------------------------------------ |
| `siteUrl`             | Your live address, e.g. `https://www.yourproduct.com` (no trailing slash)      |
| `signupUrl`           | Your app's sign-up page. Pricing buttons add `?plan=starter` (or team/growth)  |
| `getStartedUrl`       | Where "Get Started" and "Join Now" go (default: the Pricing page)              |
| `demoVideoUrl`        | A YouTube/Vimeo **embed** URL or an `.mp4` link. Empty shows the screenshot tour |
| `contactFormEndpoint` | Where contact messages are sent (see below). Empty means demo mode             |
| `newsletterEndpoint`  | Where newsletter signups are sent. Empty means demo mode                       |

The demo is set up for `https://echelon-kdevs.netlify.app`. When you move to your own domain, also replace that address in **`index.html`**, **`public/robots.txt`** and **`public/sitemap.xml`**, and replace `public/og-image.jpg` (1200×630) and `public/favicon.png` with your own.

### Receiving contact form messages

The form sends JSON (`name, email, company, teamSize, plan, message`) to any endpoint. The easiest option is **[Formspree](https://formspree.io)** (free tier):

1. Create a form on Formspree and copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. Paste it into `settings.contactFormEndpoint`.

The newsletter form works the same way with `settings.newsletterEndpoint` (Formspree, Mailchimp via a form service, ConvertKit, etc.). While an endpoint is empty, the form only shows a thank-you message, which is handy for demos.

---

## 4. Changing colors and fonts

Brand colors and fonts are defined once in [`src/index.css`](src/index.css) under `@theme`:

```css
--color-primary-500: #7A2EFF;   /* purple */
--color-secondary-400: #DBFF5D; /* lime */
--font-heading: 'Cabinet Grotesk', sans-serif;
--font-text: 'Satoshi', sans-serif;
```

Change the hex values to rebrand the whole site.

---

## 5. Deploying

Run `npm run build` and upload the `dist/` folder to any static host.

- **Vercel**: import the project. `vercel.json` is included, so refreshing on any page works.
- **Netlify** (used for the [live demo](https://echelon-kdevs.netlify.app/)): build command `npm run build`, publish directory `dist`. `public/_redirects` is included.
- **Other hosts** (Apache, Nginx, cPanel, S3): configure the host to serve `index.html` for unknown paths. Otherwise refreshing `/pricing` shows the host's own 404 page.

---

## 6. Project structure

```
src/
├─ content/siteContent.ts   ← ALL website text, links, prices and images
├─ assets/                  ← images, logos and fonts (index.ts lists them)
├─ components/
│  ├─ atom/                 ← buttons, nav links, small cards
│  ├─ molecules/            ← section headings, pricing card, contact form, demo popup…
│  └─ sections/             ← full page sections (Hero, Pricing, FAQs, Footer…)
├─ _root/pages/             ← one file per page
├─ app/                     ← routes and the shared page layout
├─ utils/                   ← helpers (link handling, page titles/SEO)
└─ index.css                ← colors, fonts, global styles
public/                     ← favicon, og-image, robots.txt, sitemap.xml
```

---

## 7. Credits and licenses

- **Fonts:** [Satoshi](https://www.fontshare.com/fonts/satoshi) and [Cabinet Grotesk](https://www.fontshare.com/fonts/cabinet-grotesk) by Indian Type Foundry, under the Fontshare Free Font EULA (free for personal and commercial use). License files are in `src/assets/fonts/*/License/`.
- **Testimonial photos** load from [Unsplash](https://unsplash.com/license) (free to use). Replace them with your customers' photos in `siteContent.ts`.
- **Icons:** [react-icons](https://react-icons.github.io/react-icons/) (Feather, Font Awesome, BoxIcons).
- **Libraries:** React, React Router, GSAP, Lenis, Tailwind CSS. All are free for commercial use.
- Placeholder names, companies, stats and logos are sample content. Replace them with your own before launch.
