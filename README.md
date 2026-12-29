# The Hidden Gem

A one-page site for a sports photography and videography service, where visitors browse the work, book a session or send an inquiry.

**Live: [sports-portfolio-six.vercel.app](https://sports-portfolio-six.vercel.app)**

![Next.js 14](https://img.shields.io/badge/Next.js-14-black)
![React 18](https://img.shields.io/badge/React-18-149eca)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)
![Resend](https://img.shields.io/badge/email-Resend-black)

![The Hidden Gem landing screen: the site name and "Sports Photography & Videography" in large type on black, a navigation bar with a Book button, and a Book Your Session button below the tagline](docs/screenshots/home.png)

## What it does

- Full-screen sections for basketball, soccer, track, tennis and swimming that snap into place as you scroll.
- A background video that plays only while its section is on screen, with a mute toggle.
- Booking through an embedded Calendly calendar, in a dialog or on its own `/book` page.
- A contact form that sends a formatted email through [Resend](https://resend.com).
- A slide-out menu on small screens.

## How it is built

Next.js App Router with TypeScript and Tailwind CSS. The dialog, sheet and form controls are shadcn-style components, with the dialog, sheet and label built on Radix UI. Animation uses Motion. There is one server route and no database.

### Decisions worth reading

**Video follows visibility.** Each work section in [`page.tsx`](src/app/page.tsx) watches whether it is in view. The video plays when the section arrives, then pauses and mutes when it leaves, so sound never carries on from a section you have scrolled past. A blocked autoplay is caught instead of raising an error.

**User input is escaped before it reaches the email.** The [contact route](src/app/api/contact/route.ts) checks that all three fields are present, escapes them before building the HTML version, and sends a plain-text version alongside. The API key stays on the server.

**Booking is handed to Calendly.** Availability, time zones and confirmations are already solved there, so [`schedule-dialog.tsx`](src/components/schedule-dialog.tsx) embeds it in an accessible dialog instead of rebuilding it.

## Run it locally

The background video is stored with [Git LFS](https://git-lfs.com). Install it before cloning, or the video file will be a small text pointer that does not play.

```bash
git lfs install
git clone https://github.com/UmaisNisar/the-hidden-gem.git
cd the-hidden-gem
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Next.js 14 needs Node 18.17 or later. Create a `.env.local` file with:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Sends contact form emails. The contact route needs it to load. |

To run your own copy, change the recipient address in `src/app/api/contact/route.ts` and the calendar link in `src/lib/constants.ts`.

## Project layout

```
src/app/page.tsx           the home page and its sections
src/app/book/              standalone booking page
src/app/api/contact/       contact form email route
src/components/            booking dialog and loading skeleton
src/components/ui/         buttons, inputs, dialog, sheet, footer
src/lib/                   site constants and helpers
public/gallery/            photos and video
```

## Status and limitations

- The site is live. There are no automated tests.
- The contact route has no rate limiting or spam protection, and only checks that fields are present.
- The background video is about 64 MB, which is heavy for a home page. It should be compressed or streamed.
- The footer's social icons link to each network's home page, not to real accounts.
- The home page is one large client component. Splitting out the static sections would send less JavaScript.
