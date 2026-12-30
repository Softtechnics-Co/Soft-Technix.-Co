# Marketing Guide — SEO, Local SEO & Meta Ads

This site is now built with SEO and marketing tracking in place. Here's what's
already done, and the steps only you can do (they need your own accounts).

## What's already built in

- **On-page SEO**: every page has a proper title, description, and keywords;
  Open Graph + Twitter Card tags so shared links look good on social media
- **LocalBusiness schema** (`app/layout.js`): tells Google this is a real
  business in Karachi, with address, service area, hours, and pricing range
- **Sitemap + robots.txt**: `app/sitemap.js` and `app/robots.js` — submit the
  sitemap to Google Search Console (step below)
- **Conversion tracking**: once you add your Meta Pixel ID (see below), the
  site automatically fires:
  - `Lead` event when someone submits the Contact form or Quote form
  - `Contact` event when someone clicks the WhatsApp button
  These are what Meta Ads uses to optimize who sees your ads.
- **Follow Us section** on the homepage linking to your Instagram/Facebook

## 1. Local SEO — Google Business Profile (do this first, it's free)

This is the single highest-impact thing for local search ("software house
near me", "web developer Karachi", etc.):

1. Go to https://business.google.com and create a free listing for Soft-Technix
2. Use the exact same name, address area (Karachi), phone, and website URL
   as what's in `app/layout.js` — consistency across the web matters a lot
3. Add your logo, a few project photos, and your services list
4. Verify the listing (Google sends a postcard or does a phone/video
   verification depending on your business type)
5. Ask 3-5 past clients to leave a Google review — this alone moves the
   needle more than almost anything else for local ranking

## 2. Google Search Console (free, do this too)

1. Go to https://search.google.com/search-console
2. Add your property (softtechnix.com)
3. Verify ownership (DNS record or HTML file — Vercel makes DNS easy)
4. Submit your sitemap: `https://www.softtechnix.com/sitemap.xml`
5. Check back in a couple weeks for indexing status and search queries

## 3. Meta Pixel — required before running Facebook/Instagram ads

1. Go to https://business.facebook.com/events_manager
2. Create a Pixel, copy its ID
3. Paste it into `PIXEL_ID` in `components/MetaPixel.js`
4. Once live, use Meta's **Test Events** tool to confirm `PageView`, `Lead`,
   and `Contact` events are firing when you submit the contact form / click
   WhatsApp

## 4. Actually running Meta Ads (Facebook/Instagram) — this part is manual

This needs your own Meta Business account and ad budget — no one can "buy"
ads on your behalf without your account and payment method:

1. Go to https://www.facebook.com/adsmanager
2. Create a campaign with objective **Leads** or **Traffic**
3. Under audience targeting, target Karachi (or wherever your clients are) +
   interests like "small business", "e-commerce", "web design"
4. Use the Pixel's `Lead` event as your optimization goal — Meta will show
   ads to people more likely to submit your contact form
5. Start small (e.g. Rs. 1,000-2,000/day) and scale what performs

## 5. Growing Instagram/Facebook followers organically (free)

No one can ethically "buy" real, engaged followers — purchased followers are
fake accounts and hurt your reach. What actually works:
- Post 2-3 project case studies per week (before/after, screen recordings)
- Use relevant hashtags (#webdevelopmentkarachi #softwarehousepakistan etc.)
- Cross-post your blog articles as carousel posts
- Ask happy clients to tag your page when they launch

## 6. Ongoing content SEO

Every blog post you publish (via `/admin` → Blog tab) is automatically
included in the sitemap and gets its own indexable page — the more real,
useful posts you publish, the more search traffic tends to grow over time.
