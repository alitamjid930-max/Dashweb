# Ali Tamjidfaridi — personal site + admin panel

This package now ships **two things**: the personal website and a private
admin panel (`/admin`) that lets you edit every word on the site from your
browser — no code, no rebuilds. Because the panel saves your edits on the
server, the site needs a small **Node.js host** instead of plain static
hosting (Netlify Drop / GitHub Pages can no longer run it).

## شروع سریع (Quick start — فارسی)

- **پنل مدیریت:** آدرس `https://YOUR-DOMAIN/admin` — رمز پیش‌فرض:
  `ali-admin-2026`. بلافاصله بعد از اولین ورود از کارت **Security** رمز را عوض کنید.
- **اجرای سریع روی سرور لینوکسی (پیشنهادی):** پوشهٔ `server/` را آپلود کنید و
  اجرا کنید: `bash start.sh` (یا `node server.js`). به Node نسخهٔ ۱۸ به بالا نیاز دارد.
- **اجرا از سورس:** پوشهٔ `source/` → `npm install` → `npm run build` → `npm start`.
- **ذخیرهٔ تغییرات:** هرچیزی که در پنل ذخیره می‌شود در `data/store.json` نوشته
  می‌شود و همان لحظه روی سایت زنده می‌شود. از این فایل بکاپ بگیرید.
- **هشدار:** روی هاست‌هایی با دیسک موقت (مثل پلن رایگان Render یا فضای ابری
  ZCode) تغییرات پنل با ری‌استارت کانتینر پاک می‌شوند؛ برای استفادهٔ دائمی روی
  سرور با دیسک پایدار اجرا کنید.

## What's inside

| Folder | Purpose |
| --- | --- |
| `server/` | **Ready-to-run build** (Next.js standalone, Linux x64). Upload it, run it, done. |
| `source/` | Full source code, if you prefer to build yourself or edit `content.js` in an editor. |

## Option A — run the prebuilt server (recommended, Linux hosts)

Works on any Ubuntu/Debian VPS, Render, Railway, Fly.io, or a cPanel
"Node.js app". Requires Node.js 18+ (Node 20/22/24 are fine).

```bash
# upload the server/ folder, then inside it:
bash start.sh            # or: node server.js
```

- Listens on `0.0.0.0`, port `3000` (override with `PORT`).
- Content is stored in `data/store.json` next to the server
  (override the folder with the `DATA_DIR` environment variable).
- The build is compiled for **Linux x64** — it will not run on Windows/macOS
  locally; use Option B there.

Behind nginx (optional):

```nginx
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-Proto $scheme;
}
```

## Option B — build from source (any OS)

```bash
cd source
npm install
npm run build
npm start          # serves on http://localhost:3000
```

On hosts that inject a `PORT` variable, start with
`npx next start -p $PORT` instead of `npm start`.

## Using the admin panel

1. Open `https://your-domain/admin` (there is also a small "admin" link in the
   site footer).
2. Log in with the default password **`ali-admin-2026`**.
3. Immediately open the **Security** card and set your own password
   (minimum 6 characters). Changing the password also signs out old sessions.
4. Edit anything:
   - **Profile** — name, monogram initials, role/tagline, bio.
   - **Connection channels** — label, shown handle, URL. Leave the URL empty
     and tapping the tile shows a reminder toast; an id of `email` makes the
     tile copy the handle to the clipboard. Icons auto-match for
     email / instagram / telegram / whatsapp; anything else gets a link icon.
   - **Brief stories** — add / delete / drag-to-reorder essay cards
     (title, tag, hook line, link URL, reading minutes).
5. Press **save changes** — the live site updates on the next refresh, for
   every visitor.

## Where your edits live

- First run: the site seeds itself from `source/app/content.js`
  (in the prebuilt server: the bundled `data/store.json`).
- After the first save from `/admin`: **`data/store.json` is the single source
  of truth.** `content.js` remains only as the fallback seed.
- Back up `data/store.json` regularly (one small JSON file). To reset the site
  to its defaults, stop the server, delete `data/store.json`, start again.

## Honesty note about temporary hosts

The admin panel is a real server feature: login + saved edits. On hosts whose
disk resets on redeploy/restart (free tiers such as Render free, or ephemeral
cloud sandboxes like ZCode Sites), panel edits survive while the instance
lives but **reset when the instance is recycled**. For a permanent site, host
it on a VPS or any paid plan with persistent disk — or re-enter your edits
after a restart (they are one small save away).

## Tech stack

Next.js 15 (App Router, standalone output) · React 18 · Framer Motion ·
JSON file store (`data/store.json`) · cookie-session admin auth.
