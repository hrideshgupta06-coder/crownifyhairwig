# Crownify Hair Wig Studio

Website for Crownify Hair Wig Studio, a men's non-surgical hair replacement studio in Pratap Nagar, Jaipur.

**Live site:** https://crownifywig.com

It is a static, multi-page website built with Next.js, TypeScript and Tailwind CSS. There is no server code or database.

> **Every push to `main` deploys to the live site.** Use a pull request to run the checks without deploying.

## Set up

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. For step-by-step help and common problems, see the [local setup guide](docs/LOCAL_SETUP.md).

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site while you edit it |
| `npm run build` | Creates the finished site in `out/` |
| `npm run preview` | Serves `out/` at http://localhost:4173 |
| `npm run check` | Checks `out/` for broken links, missing images and wrong contact details |
| `npm run typecheck` | Checks the TypeScript code |
| `npm run lint` | Checks code quality |

The build downloads the fonts from Google, so it needs an internet connection. Visitors get the fonts from our own domain.

## Edit the content

All text, links, image paths, SEO details and legal text are in `data/`. You should not need to open any other folder to change content.

| File | Contains |
| --- | --- |
| `site.ts` | Name, phone, email, address, opening hours, map links |
| `home.ts` | Home page, About, Why Choose Us, reviews, contact and footer text |
| `services.ts`, `products.ts`, `team.ts` | Service, product and team cards |
| `gallery.ts` | Before/after sliders, showcase and studio photos |
| `process.ts`, `faqs.ts`, `areas.ts` | Steps, questions and areas served |
| `booking.ts` | Booking page labels, error messages, time slots and the WhatsApp message |
| `social.ts` | Social icons in the footer. Replace the default Instagram, Facebook and YouTube addresses with your own |
| `navigation.ts` | Header, mobile and footer links, and redirects from old `/#section` links |
| `seo.ts` | Title, description and address of every main page |
| `consent.ts` | Cookie banner and preferences |
| `ui.ts` | Button labels for screen readers and the 404 page |
| `legal/` | The four legal pages, including their SEO details |

Good to know:

- Longer text supports `**gold bold**`, `__white bold__` and `[links](/privacy-policy/)`.
- Put new photos in `public/images/`, then add the path, a description (`alt`) and the real width and height in the data file.
- Some details also appear inside sentences, such as the phone number in the `seo.ts` descriptions and opening hours in `faqs.ts` and `booking.ts`. Search `data/` for the old value when something changes.

## Settings in the env file

These can be set without touching the code. Copy `.env.example` to `.env.local` and fill in what you need. **A value in the env file wins; an empty one uses the data file.**

| Setting | Used for | Fallback |
| --- | --- | --- |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID, such as `G-ABC123XYZ9` | Analytics is off |
| `NEXT_PUBLIC_PHONE` | Phone number and Call buttons | `data/site.ts` |
| `NEXT_PUBLIC_WHATSAPP` | Number that receives bookings | `data/site.ts` |
| `NEXT_PUBLIC_EMAIL` | Email address | `data/site.ts` |
| `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_YOUTUBE_URL` | Footer icons | `data/social.ts` (for now, each platform's home page) |

- `.env.local` works only on your computer. **For the live site**, add the same names in GitHub under **Settings → Secrets and variables → Actions → Variables**, then run the workflow again.
- These values are public on the website. Never put passwords here.
- Settings are read when the site is built, so rebuild after a change.
- If you change the fallback phone or email in `data/site.ts`, update the matching values at the top of `scripts/check-site.mjs`.

## Google Analytics

Analytics starts only when `NEXT_PUBLIC_GA_ID` is set **and** the visitor allows it. Setting the ID also adds an Analytics choice to the cookie banner and updates the Privacy and Cookie Policies. Visitors who chose before are asked again.

Besides page views, it records these events, without names or phone numbers:

| Event | When |
| --- | --- |
| `booking_whatsapp_opened` | A valid booking form opens WhatsApp (includes the service) |
| `whatsapp_click`, `phone_click`, `email_click` | A contact button is used |

Page views when moving between pages rely on **Enhanced measurement**, which is on by default in Google Analytics.

## Change the design

Colours, fonts and spacing are CSS variables at the top of `app/globals.css`.

```text
app/         Pages, global styles, sitemap and robots.txt
components/  Header, footer, page sections, booking, cookie consent, shared parts
data/        All content
lib/         Small helpers: metadata, structured data, message links, phone check
public/      Images
reference/   The original index.html, kept for comparison and not deployed
scripts/     Pre-deploy checks and local preview
```

## How booking works

Every "Book" button opens `/book-appointment/`. Buttons on a service or product add its `slug`, for example `?service=hair-bonding`, so it is already selected.

1. The visitor enters their name, mobile number, service, date and time slot.
2. **Send Message on WhatsApp** checks the details and opens WhatsApp with a structured message to the studio.
3. They press send in WhatsApp.

The website does not store or send bookings. If the visitor does not press send in WhatsApp, the studio receives nothing. The message template is `whatsappBooking` in `data/booking.ts`.

## Add a page

1. Add its title, description and address to `pages` in `data/seo.ts`. This also adds it to the sitemap.
2. Create `app/<address>/page.tsx`, using `app/team/page.tsx` as an example.
3. Link to it from `data/navigation.ts`.

## Cookie consent

Google Analytics (when set up) and Google Maps are optional, and each loads only after the visitor allows it. The choice is saved in the visitor's browser and can be changed from **Cookie Settings** in the footer.

Before adding anything else, such as advertising, add a category to `data/consent.ts`, load it only when that category is allowed, and update the Privacy and Cookie Policies.

## Deployment

The site is hosted on AWS EC2 with Nginx. `.github/workflows/deploy.yml` handles deployment:

| Trigger | Checks and build | Deploys |
| --- | --- | --- |
| Pull request to `main` | Yes | No |
| Push to `main` | Yes | Yes |
| **Run workflow** button, on `main` | Yes | Yes |

It builds the site, uploads `out/`, backs up the current site on the server, replaces the files and runs a health check. If the health check fails, it restores the backup. The five newest backups are kept in `~/site-backups/`.

Set these under **Settings → Secrets and variables → Actions**:

| Secret | Value |
| --- | --- |
| `EC2_HOST` | Server IP address or hostname |
| `EC2_USER` | SSH user, for example `ec2-user` |
| `EC2_SSH_KEY` | Full contents of the `.pem` private key, including the BEGIN and END lines |

Never commit the key itself.

### Nginx

The Nginx configuration is on the server, not in this repository. For the custom 404 page, the `crownifywig.com` server block needs:

```nginx
error_page 404 /404.html;
```

### Restoring an older version

```bash
git revert <commit>
git push origin main
```

## Before going live

Search `data/` for `[TODO` to find missing details. The legal pages are drafts: have a lawyer review them, then set `isDraft` to `false` in `data/legal/common.ts`.
