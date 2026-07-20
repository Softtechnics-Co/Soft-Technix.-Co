# Softtechnix — Setup Guide

Run `npm install && npm run dev` first. Everything below is optional but
needed to make each feature fully live.

## 1. Firebase Admin Login (important — do this first)

The admin dashboard (`/admin`) now uses real Firebase Authentication instead
of a hardcoded password.

1. Go to [Firebase Console](https://console.firebase.google.com) → your project (`softtechnix-1cce1`)
2. **Authentication** → **Sign-in method** → enable **Email/Password**
3. **Authentication** → **Users** → **Add user** → enter your admin email + password
4. Log in at `/admin` with that email/password

## 2. Firestore Security Rules (important — do this too)

Right now your Firestore database has no rules file deployed, which usually
means it's either fully open or in default test mode. Deploy the included
`firestore.rules`:

**Before deploying**, open `firestore.rules` and replace
`REPLACE_WITH_YOUR_ADMIN_EMAIL@example.com` with the real email you used to
create your admin account in step 1. This matters because the Client Portal
(section 10 below) uses the same Firebase Auth system — without this, any
client who signs up could edit or delete other clients' project data.

```bash
npm install -g firebase-tools   # if you don't have it
firebase login
firebase init firestore         # select your existing project, keep the default file paths
firebase deploy --only firestore:rules
```

This locks down who can read/write each collection (contacts, testimonials,
posts, projects, chats, newsletter list) so only your signed-in admin account
can manage them, while forms/chat still work for visitors.

## 3. Auto-reply Email (EmailJS — free)

Contact form auto-reply is wired up but inactive until configured.

1. Create a free account at [emailjs.com](https://www.emailjs.com)
2. Add an Email Service (e.g. connect your Gmail) → copy the **Service ID**
3. Create an Email Template with an auto-reply message → copy the **Template ID**
4. Account → General → copy your **Public Key**
5. Fill all three into `lib/emailjs.js`

## 4. Book a Call (Calendly — free)

1. Create a free account at [calendly.com](https://calendly.com)
2. Set up an event type (e.g. "Intro Call")
3. Copy your event link and paste it into `CALENDLY_URL` in `components/BookCall.js`

## 5. Accept Online Deposits (Stripe Payment Links — optional)

1. Create a Stripe account, go to **Payment Links** → create one per package
2. Paste each link into the matching plan's `stripeLink` field in `lib/pricing.js`
3. Leave as `null` for any plan you don't want online payment for

## 6. Analytics (optional)

- Google Analytics: get a Measurement ID from analytics.google.com, paste into `components/Analytics.js`
- Meta Pixel: get a Pixel ID from Facebook Events Manager, paste into `components/MetaPixel.js`

## 7. Video Intro (optional)

Upload an intro/demo video to YouTube, copy its video ID (the part after
`v=` in the URL), paste into `YOUTUBE_ID` in `components/VideoIntroModal.js`.

## 8. Sending the Newsletter (needs a separate email tool)

This site collects subscriber emails into Firestore and lets you export them
as CSV from `/admin` → Subscribers. Actually sending a newsletter to that
list needs a bulk email tool — import the CSV into something like Mailchimp,
Brevo, or Resend.

## 9. Language & Currency Toggles

- The language toggle (EN/اردو) in the header currently translates navigation,
  the hero section, and key buttons. To translate more page content, add more
  keys to the dictionary in `components/LanguageProvider.js` and use `t('your_key')`
  in the relevant component — same pattern already used in `Header.js` and `Hero.js`.
- The currency toggle (PKR/USD) on the Pricing page uses a fixed exchange rate
  in `components/CurrencyProvider.js` — update `PKR_TO_USD` periodically, or
  wire it to a live FX API if you want it always accurate.

## 10. Client Portal

Clients can create their own login at `/portal` and see their project status.
To link a project to a client:

1. Go to `/admin` → **Clients** tab
2. Enter the client's email (must match exactly what they sign up with),
   project name, status, and progress %
3. The client logs into `/portal` with that same email and sees it automatically

## 11. Content now editable from the Admin Panel

These now have their own Admin tab, and merge with the defaults already in
the code — you don't have to touch code to add more of any of these:

- **Portfolio** — add/delete projects
- **FAQ** — add/delete questions
- **Team** — add/delete team members
- **Case Studies** — add/delete
- **Pricing** — add extra packages (the original 4 stay in `lib/pricing.js`)
- **Blog**, **Testimonials** — already covered

## 12. Optional: Real Email + WhatsApp Alerts When Admin is Offline

The in-app browser notification for new chat messages, quote requests, and
contact messages only works while `/admin` is open in a tab. For real alerts
even when it's closed, see `functions/index.js` — it's a ready-to-deploy
Firebase Cloud Function with full setup steps in its comments. This is a
separate deployment from the Next.js app (`firebase deploy --only functions`).

It sends two kinds of alerts, independently of each other:

**Email** (needs your Gmail app password):
```
firebase functions:config:set gmail.user="you@gmail.com" gmail.pass="app-password" admin.email="you@gmail.com"
```

**WhatsApp** (free, via CallMeBot — no signup fee):
1. Save `+34 644 59 71 67` in your phone as "CallMeBot"
2. WhatsApp that number: `I allow callmebot to send me messages`
3. You'll get an apikey back in a reply message
4. Run:
```
firebase functions:config:set callmebot.phone="923151133634" callmebot.apikey="YOUR_APIKEY"
```

Then deploy: `firebase deploy --only functions`

If you skip either config, that channel is just silently skipped — the other
still works.

### New admin panel features (already in the code)
- **Contacts tab** — view/delete ContactForm submissions (previously only emailed, not visible in `/admin`)
- **Unread badges + sound** — Quote Requests and Contacts tabs show a red count badge and play a sound + browser notification on new items; click an item (or "Mark all read") to clear it
- **Quote status tracker** — each quote request has a Pending / In Progress / Completed dropdown; marking one "Completed" automatically emails the client asking for a testimonial (uses the same EmailJS setup as section 3)
- **Newsletter welcome email** — subscribing now also sends an instant confirmation email (same EmailJS setup)
- **AI Marketing page** (`/ai-marketing`) — new service page with its own pricing packages and FAQs, editable the same way as other pages via `lib/pricing.js` and the FAQ admin panel

## 13. Phone Number Verification (real SMS — needs Blaze plan)

Signup now sends a real SMS code to verify the client's phone number, using
Firebase Phone Authentication.

**Important: this needs the Blaze (pay-as-you-go) Firebase plan**, unlike
everything else in this project. Phone Auth SMS isn't available on the free
Spark plan. Cost is small per SMS (check current pricing for Pakistan on
firebase.google.com/pricing), and Firebase gives a free monthly quota on
Blaze before charges kick in.

Setup:
1. Firebase Console → upgrade to the **Blaze** plan (Settings → Usage and billing)
2. **Authentication** → **Sign-in method** → enable **Phone**
3. That's it — the code in `components/ClientPortal.js` handles the rest
   (invisible reCAPTCHA + SMS code entry)

If you don't want to enable billing right now, phone stays optional: leaving
the phone field blank during signup skips this step entirely, and existing
users can also tap "Skip for now" on the verification prompt.

## What still needs a developer/backend (not included)

- **JazzCash / Easypaisa** integration needs a merchant account and signed
  server-side requests — this can't be safely wired up without your real
  merchant credentials, but Stripe Payment Links (section 5) work today.
- **Actually sending** a newsletter to your subscriber list needs a bulk
  email tool (Mailchimp, Brevo, Resend) — this site only collects the list
  and lets you export it as CSV.
- Full content translation to Urdu — only navigation, hero, and a few
  buttons are translated today (see section 9).
