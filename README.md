# QuickBill – free invoice generator website

Public website + invoice tool. Deploy it on your domain, let anyone create invoices, then connect Google AdSense after Google approves the site.

**Google pe “invoice generator online” ka #1 result guaranteed nahi hota.** Us keyword pe already bade tools rank karte hain. Is project me SEO pages, sitemap, structured data, aur AdSense slots ready hain. Ranking time, Search Console, backlinks, aur real traffic se aati hai.

## 1. Locally chalao

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

- `/` SEO homepage
- `/app` invoice generator (public, no signup)
- `/gst-invoice-generator`, `/free-invoice-generator`, `/invoice-format`, `/how-it-works`
- `/privacy`, `/terms`, `/cookies`, `/about`

## 2. Domain par live website

1. Code GitHub pe push karo.
2. [Vercel](https://vercel.com) pe Import → Root yahi project → Build: `npm run build` → Output: `dist`.
3. Vercel → Settings → **Domains** → apna domain add karo (`invoice.aapkadomain.com` ya naya domain).
4. Domain registrar pe Vercel ke DNS records lagao. HTTPS automatic milta hai.
5. Environment variables set karo, phir **Redeploy**:

| Variable | Example |
| --- | --- |
| `VITE_SITE_URL` | `https://aapkadomain.com` |
| `VITE_CONTACT_EMAIL` | `you@aapkadomain.com` |
| `VITE_ADSENSE_CLIENT` | `ca-pub-xxxxxxxxxxxxxxxx` |
| `VITE_ADSENSE_SLOT_TOP` | Display unit ID |
| `VITE_ADSENSE_SLOT_INARTICLE` | Display unit ID |
| `VITE_ADSENSE_SLOT_APP` | Display unit ID on `/app` |
| `VITE_SEARCH_CONSOLE_VERIFICATION` | Search Console meta token |

Netlify ke liye `netlify.toml` already hai.

Check after deploy:

- `https://aapkadomain.com/` website khulti hai
- `https://aapkadomain.com/app` generator chalata hai
- `https://aapkadomain.com/sitemap.xml`
- `https://aapkadomain.com/robots.txt`
- `https://aapkadomain.com/ads.txt` (AdSense client set ke baad `google.com, pub-…`)

## 3. AdSense (earnings)

Ads tab live honge jab Google site **approve** kare. Wait: kuch din se kuch hafte. Pehle se traffic help karta hai.

1. Site HTTPS par live ho. Privacy, Terms, About pages open hon.
2. [AdSense](https://www.google.com/adsense) pe apna domain add karo.
3. Approval ke baad publisher ID (`ca-pub-…`) env me `VITE_ADSENSE_CLIENT` daalo aur redeploy. Build head me AdSense script + `google-adsense-account` meta lagata hai.
4. AdSense me 3 Display units banao, IDs env me daalo, Auto ads bhi on kar sakte ho.
5. `ads.txt` verify karo: `https://aapkadomain.com/ads.txt`
6. Printed invoice pe ads hide hote hain.

AdSense reject ho sakta hai agar content thin ho, policy pages na hon, ya click bait ho. Original pages isi liye hain. Ads pe khud click mat karo — account ban ho sakta hai.

## 4. Google Search

1. [Search Console](https://search.google.com/search-console) me domain verify karo.
2. Sitemap submit: `https://aapkadomain.com/sitemap.xml`
3. Homepage title: **Free Invoice Generator Online**.
4. Related URLs: GST invoice, free invoice generator, invoice format.
5. Ranking ke liye: fast site, mobile, dusri sites se real links, regular useful pages.

Long-tail (`GST invoice generator free`, `invoice generator UPI`) pe pehle chance zyada hai. Broad `invoice generator online` pe months lag sakte hain. Koi bhi tool #1 rank “code se” nahi de sakta.

## 5. Public use

Account ki zaroorat nahi. Invoices browser local storage me rehte hain. Optional cloud: `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`.
