<!-- Hero: desktop screenshot of the landing page -->
<p align="center">
  <img src="public/screenshots/readme-landing.png" width="100%" alt="SplitPals landing page" />
</p>

<!-- App screens (mobile) -->
<p align="center">
  <img src="public/screenshots/readme-dashboard.png" width="19%" alt="Dashboard" />
  <img src="public/screenshots/readme-new-bill.png" width="19%" alt="New bill: scan or manual entry" />
  <img src="public/screenshots/readme-review-photo.png" width="19%" alt="Reviewing a receipt photo" />
  <img src="public/screenshots/readme-assign-items.png" width="19%" alt="Assigning items, including shared ones" />
  <img src="public/screenshots/readme-receipt.png" width="19%" alt="Final receipt with payment status" />
</p>

# SplitPals: Bill Splitting for Barkadas

**Split bills, one tap away.** Snap the receipt, assign who ordered what, and send everyone their share.

---

## ✅ What it does

- **Core feature:** scans a photo of a receipt and pulls out the items and prices, ready to assign
- Splits a bill per person, including items shared by several people
- Turns the bill into a thermal-receipt image you can share whole or per person
- Tracks who has paid, with settled and unsettled filters and a total unpaid amount
- Saves friends as contacts for the next bill
- Signs in with Google
- Installs to the phone's home screen as a PWA

---

## 💡 Why I built it

My friends and I used to hang out a lot, over coffee or a McDo lunch, and most of the time only one person paid. Asking for the money later felt awkward. Sometimes they forgot and never paid, and even when they did want to, they couldn't remember how much they owed.

That's why I built SplitPals: to keep track of how much they owe me, and to ask for repayment by just sending a digital receipt. No more drama, no more awkward moments.

**Why a corgi?** We often see dogs as companions: always with you, guarding you, making you feel safe. I wanted the mascot to give that same sense of security, that someone is keeping watch over what you lent and you can get it back.

I built SplitPals on my own, focusing on:
- Designing a mobile-first interface around the corgi mascot and Filipino context
- Building the app with Next.js App Router
- Setting up Supabase for sign-in, the database, and row-level security
- Adding receipt scanning with the Claude API

---

## 🛠 Tech used

<div align="left">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" height="40" alt="nextjs logo" />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" height="40" alt="react logo" />
  <img width="12" />
  <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" height="40" alt="tailwindcss logo" />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" height="40" alt="supabase logo" />
  <img width="12" />
  <img src="https://cdn.simpleicons.org/framer/0055FF" height="40" alt="framer motion logo" />
  <img width="12" />
  <img src="https://cdn.simpleicons.org/claude/D97757" height="40" alt="claude logo" />
  <img width="12" />
  <img src="https://cdn.simpleicons.org/vercel/000000/ffffff" height="40" alt="vercel logo" />
</div>

---

## 🧩 Challenges solved

- Splitting shared items under row-level security: each item needs an owner for the access policy to pass, so it is saved under the first person, while a separate `item_shares` table records everyone splitting it
- Limiting scans without race conditions: a single Postgres function checks and increments the count in one step
- Handling inconsistent AI output: Markdown code fences are stripped before parsing, and parse failures show a clear message
- Avoiding half-saved scanned bills: if any step of saving fails, the app deletes what it already inserted
- Sharing clean receipt images: separate hidden copies are captured, so buttons stay out of the image and the screen doesn't flash

---

<a href="https://splitpals-ph.vercel.app" target="_blank"> <img src="https://img.shields.io/static/v1?message=Live%20App&logo=vercel&label=&color=F97316&logoColor=white&labelColor=&style=for-the-badge" height="40" alt="SplitPals live app" /> </a>
