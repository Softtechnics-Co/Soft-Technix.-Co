# Soft Technix — Client + Server (alag alag)

```
client/   Next.js 14 website (Vercel par deploy)
server/   Express + MongoDB API (Render / Railway / VPS par deploy)
```
Firebase poori tarah hata di gayi hai (Firestore, Auth, Storage, Functions). Sab kuch ab `server/` se chalta hai.

## 1) Server chalana (local)
```bash
cd server
npm install
cp .env.example .env      # values bharo (neeche dekho)
npm run seed:admin        # admin user banata hai (ADMIN_EMAIL / ADMIN_PASSWORD)
npm start                 # http://localhost:5000
npm test                  # 8 tests (in-memory DB)
```
`.env` ki zaroori values:
| Key | Kya daalna hai |
|---|---|
| `MONGODB_URI` | MongoDB Atlas (free) ya local mongod ka URI |
| `JWT_SECRET` | lamba random string (32+ chars) — `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `CLIENT_URL` | website ka URL (comma se kai: `https://www.softtechnix.com,http://localhost:3000`) |
| `PUBLIC_SERVER_URL` | server ka apna public URL (file download links ke liye) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | admin login (min 8 chars) |
| `SMTP_HOST/PORT/USER/PASS`, `MAIL_FROM` | emails ke liye (Gmail: App Password) |
| `ADMIN_NOTIFY_EMAIL` | naye contact/quote/chat ka alert yahan aayega |
| `CALLMEBOT_PHONE/APIKEY` | (optional) WhatsApp alert |
| `UPLOAD_DIR` | client files ka folder — **persistent disk** par rakho |

## 2) Client chalana (local)
```bash
cd client
npm install
cp .env.example .env.local   # NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev
```
Admin panel: `/admin` — seed wale email/password se login.

## 3) Deploy
* **Server**: Render/Railway/VPS (Node 18+). Uploads disk par save hote hain, isliye *persistent disk* chahiye — Vercel serverless par server **mat** chalao. Start command: `npm start`. Env vars upar wali.
* **Client**: Vercel. Project root = `client/`. Env: `NEXT_PUBLIC_API_URL=https://<server-url>`.
* Server ke `CLIENT_URL` mein Vercel/production domain zaroor daalo, warna CORS block karega.

## Kya badla
* Contact, Quote, Chat, Team, Blog, Case Studies, Portfolio, Pricing, Subscribers, Careers, Reviews (approve flow), FAQs, Settings — sab MongoDB collections mein.
* Admin login + Client portal: server JWT. Client signup = email OTP (5 min), forgot/reset password = email link (`/portal?reset=...`).
* Phone SMS verification (Firebase) hata diya.
* Emails server se jaate hain (EmailJS ki zaroorat nahi): visitor auto-reply, welcome, OTP, reset, project updates.
* "Live" screens (chat, admin panels) polling se update hote hain (chat ~3s, baaki ~8s).
* Security: rate limits, honeypot, input validation, Mongo operator-injection block, collection-wise access rules (`server/src/access.js`).

## Purana Firebase data
Naya MongoDB khali hoga. Purana data chahiye to Firebase Console se export karke `mongoimport` se collections (`posts`, `team`, `caseStudies`, `pricingPlans`, `careers`, `faqs`, `projects`, `testimonials`) mein daal sakte ho — har document ka `_id` = purani doc id.

## Dhyan do
* Server ka real MongoDB par test is sandbox mein nahi ho saka (mongod available nahi tha); logic in-memory driver par 8/8 tests se verify hai. Pehli baar Atlas se connect karke ek contact form submit + admin login zaroor check karo.
* Purane Firebase Auth users (client portal) naye system mein nahi aayenge — clients ko dobara Create Account karna hoga.
