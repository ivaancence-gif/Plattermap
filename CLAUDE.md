# PlatterMap

Recipe discovery app (web + Android) conceptualized by a 7-year-old founder, originally built in Lovable, now developed independently in this repo.

## Live infrastructure (all dedicated to PlatterMap — never mix with other projects)
- **Website**: https://plattermap.app — Vercel account `ivaancence-gif` (team "plattermap"). Domain registered at Hostinger; Hostinger nameservers with `A @ → 76.76.21.21`.
- **Backend**: own Supabase project `wggdvvdlhoqzpxxlhcgn` (us-east-1, org "PlatterMap" under ivaancence@gmail.com). The old Lovable Cloud project (`ohetssiqfzafipmkfmfj`) is abandoned.
- **GitHub**: ivaancence-gif/Plattermap (dev Mac's `gh` CLI is logged in as the owner).

## Architecture notes
- Vite + React + shadcn SPA; PWA enabled; Capacitor 8 wraps it for Android (`android/`, appId `app.plattermap`).
- Recipes live in the Supabase `recipes` table (public-read RLS). `src/hooks/useRecipes.tsx` fetches them with the bundled arrays in `src/data/` as instant/offline placeholder. Recipe images stay bundled, resolved by `image_key` via `recipeImageMap`. Adding recipes = DB insert, no app release.
- User data tables (favorites, meal_plans, shopping_lists, recipe_notes, profiles, user_preferences) all have per-user RLS.
- Edge functions in `supabase/functions/`: **`generate-recipe` and `health-facts` are deployed** and call Google Gemini (secret `GEMINI_API_KEY`, billing-enabled key). `generate-recipe` is for signed-in users only and has no per-user daily cap yet. The Stripe checkout trio and send-notification are NOT deployed.
- Edge functions deploy separately from the site: `npx supabase functions deploy <name> --project-ref wggdvvdlhoqzpxxlhcgn`.
- The app is currently **100% free**: the Pricing page is removed (`/pricing` redirects to `/`), and `useSubscription` reports every user as unlocked. Some dead "Upgrade" UI is still in the code.

## Build & deploy
- Dev Mac has **no Homebrew**: `gh` is at `~/.local/bin/gh`, JDK 21 at `~/dev-tools/jdk-21`, Android SDK at `~/Library/Android/sdk`.
- Web: `npm run build`. Production deploys happen by merging to `main` (see below); `npx vercel --prod --yes` is a fallback only.
- Android: `npm run build && npx cap sync android`, then `cd android && JAVA_HOME=~/dev-tools/jdk-21 ANDROID_HOME=~/Library/Android/sdk ./gradlew assembleDebug` → `android/app/build/outputs/apk/debug/app-debug.apk`.
- Android app ships bundled recipe data, so recipe fixes reach it only with a new build.
- Database changes: write the SQL as a file in `supabase/migrations/` (keep `src/data/` in step), then run it on the live database with `npx supabase db query --remote --file <file>` (project already linked; agent runs need `--yes` after the owner approves, read-only queries use `--read-only`). There is no DB password file on this Mac, and `db push`/`db query` without `--remote` target a local database.

## Product decisions (July 2026, updated December 2026)
- Launch **100% free** on Google Play first ($25 account; Apple later). Add a single paid tier afterwards: "PlatterMap Plus" ~$3.99/mo or $29.99/yr via Google Play Billing (Stripe stays web-only — store policy).
- Payments are deprioritized; PayPal is acceptable when a paid tier comes back.
- Audience: global/US-English first; pricing display should be clean USD (the old ₹886.51 was a converted-currency artifact).
- Marketing may use the kid-founder story: first name only, no face/school/location.

## Roadmap
1. ✅ Capacitor production setup, own backend, domain, recipes in DB
2. ✅ AI edge functions on own Supabase (Gemini)
3. Mobile UX: bottom tab navigation, touch targets, USD pricing, app icons/splash
4. Signed release AAB + Play Console listing (privacy policy is live at plattermap.app/privacy)
5. Launch + Plus tier via Play Billing

## Deploy gotchas
- The Vercel project is git-connected: **push to main = production deploy**. Avoid `vercel --prod` unless needed.
- Vercel blocks deployments if the git commit author email doesn't match the GitHub account. This repo's git config sets `236033305+ivaancence-gif@users.noreply.github.com` — don't commit with a different author.
- support@plattermap.app is a live Hostinger Business Email mailbox (webmail: mail.hostinger.com; MX/SPF/DKIM verified July 2026).

## Working with the owner
- Short messages, not deeply technical: plain language, one step at a time, exact clicks or copy-paste text.
- Prefers Claude to do the work directly where possible; ask before anything that goes live (merging to `main`, live DB changes, publishing).
