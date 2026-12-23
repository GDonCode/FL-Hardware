# FL Home & Hardware: production build brief

Start-of-session document for building the real app. Read it fully, then follow "First 60 minutes" at the bottom. Items marked **PROPOSED** are recommendations to confirm with the user before locking them in. Everything else is already decided.

---

## 0. Paste-in opener (use as the first message of the new session)

> Read `docs/PRODUCTION_BUILD_BRIEF.md` in full, then the prototype in this repo (`js/app.js`, `js/data.js`, `js/staff.js`). Your job this session is Phase 0: build the **prepped production base** described in section 9, then stop and report. Do not start Phase 1 features until I confirm the base. Ask me before anything that spends money, publishes, or contacts the client.

---

## 1. Mission

Build and launch a **native iOS and Android app** for FL Home & Hardware (Negril, Westmoreland, Jamaica), live in the Apple App Store and Google Play, with a staff mobile view, backed by the client's **SiteGround WordPress/WooCommerce** site.

- **Hard deadline:** latest launch **January 31, 2027**. Planner start was December 21, 2026. Store review can take days, so **submit by about January 24**.
- **Business reality:** FL has a **storage and service yard only: no walk-in shop.** Customers order, rent, book repairs and request projects in the app; goods are delivered or collected from the yard by arrangement. Yard hours: Monday to Saturday, 9 am to 5 pm, closed Sundays. Never write "store", "shop visit" or "walk in" in user-facing copy: use "yard collection" and "service yard".
- **People:** the user is a solo freelancer (the Supplier) building this alone with you. The client is the business owner. The client reviews builds and supplies content. The user does the thinking and approvals; you do the building.

## 2. What was already agreed (contract summary)

| Term | Setting |
| --- | --- |
| Build fee | US$3,000, one payment, due on signing |
| Free fix window | Launch to February 28, 2027, absorbed by the build fee |
| Monthly support | J$80,000/month from March 1, 2027 (OS/store updates, security patches, monitoring) |
| Launch marketing | Three creative ads included; extra J$4,000 per graphic, J$8,000 per video |
| Client pays | Only language-model usage beyond setup, under a monthly spend cap |
| Included content | Product photography, copywriting, legal drafting, admin training, runbook |
| Not promised in the contract text | A public website, POS sync, SMS, biometrics. Do not build these. Raise any request for them as a change request |

Tell the user, once and early, that the contract no longer says who pays for hosting, Supabase, Apple/Google accounts, domain or gateway fees. That decision is theirs and it affects which accounts you can create.

## 3. The reference: the existing prototype

The repo is a vanilla HTML/CSS/JS clickable prototype. It defines screens, flows, wording and seed data. **Where the prototype and this brief differ, this brief wins.** It is not production code: do not extend it, port from it.

| File | What it holds |
| --- | --- |
| `js/app.js` | Customer app. Screens in `SC.*`, actions in `A.*`, assistant rules in `aiThink`, companion in `buddy*` |
| `js/data.js` | Categories, ~51 products, rentals, permits (`FL.permits`), delivery zones, projects, stages, seed data |
| `js/staff.js` | Staff/admin views: orders, repairs, rentals, ID verifications, Turnkey projects, permits |
| `js/credits.js` | Credits system |
| `css/app.css` | Brand styling, hero scene, print styles |
| `img/` | Product and brand images. Many are placeholders from open-licence sources: **replace with FL's own photography before launch** |

Screens to reproduce (`SC.*`): home, auth, shop, category, search, product, cart, checkout, delivery, confirm, orders, order, repairs, rentals, rental, verify, turnkey, project, quote, permits, permit, notifs, account.

**Brand:** red #F80208, blue #016BC0, black #141412, charcoal #2D2D2C, deep red #D10007, mist #F4F4F2. Montserrat ExtraBold for headings, Manrope for body. Dark mode required.

**Prices and restricted goods are placeholders.** Only zinc (J$5,000/sheet) is sourced; other building products carry a +10% estimate. All real prices, rental rates, deposits, late fees, operator rates, haul charges and delivery fees come from the client. Restricted-goods wording is hedged: the client must verify it against current Jamaica Customs and Trade Board lists before launch.

## 4. Feature scope (18 deliverables)

1. iOS app live in the App Store. 2. Android app live in Google Play.
3. Customer screens across four departments: **Building, Tools (rent or buy), Household, Hotelier**.
4. Card payments through a Jamaican-supported gateway, with receipts and refunds (**gateway approval is a client dependency**).
5. Checkout with Negril-based delivery zones/fees and yard collection.
6. Rentals: availability calendar, deposits, late fees; **operator add-on and low-loader haul pricing** for Backhoe, Mini Excavator and Skid Steer. Check: Backhoe for 3 days must total **J$279,000** in the prototype's logic.
7. ID verification before renting.
8. Repairs: photo intake and job stages.
9. Turnkey projects: intake, itemised quote from a bill of materials per project type, stage tracking, blueprint visual.
10. Restricted-items quote flow with permit upload and approval status.
11. Push and email notifications on every status change. **No SMS.**
12. FL Assistant: voice and text, language-model backed, with a monthly spend cap and a basic-mode fallback (port the prototype's rule-based `aiThink` as the fallback).
13. Printing and sharing of cart, checkout summary, order and project quote via the phone's share/print sheets.
14. Account lifecycle: sign up, login, password reset, **in-app account deletion** (store requirement). **No biometric login.**
15. Staff mobile view plus WordPress admin. Staff update stock manually: **no POS, no stock sync.**
16. Store listings and privacy disclosures. 17. Production content. 18. Handover, admin training, runbook, launch ads.

## 5. ID verification, retention and privacy (do not deviate)

Customers must be verified before renting. Documents: photo ID (front, and back where it applies), selfie holding the ID, proof of address dated within 3 months, and an operator licence when they bring their own operator for machinery.

| Rule | Setting |
| --- | --- |
| Storage | Supabase **private** bucket; only the owning customer and authorised staff can open files, through short-lived signed URLs |
| WordPress keeps | Status, ID type, last four digits, approval date. **No images** |
| Validity | 6 months from approval, then re-verify (prototype: `verifyState()` returns `expired` after 183 days) |
| Delete after rental | **7 days after the tool/machine is returned** (staff examine it first) |
| Manual hold | Authorised staff can stop automatic deletion for damage/theft cases |
| Never rented | Delete 30 days after upload |
| Account deletion | Delete immediately |
| Execution | Scheduled job, not manual |
| Backups | Supabase backups cover the **database only, not Storage files**. ID photos are not backed up: a lost file means re-upload. Database rows can persist in backups up to 7 days after deletion |

The client is the data controller and must get legal advice on retention and Jamaica's data-protection duties. Show the customer what is kept, for how long and why, at the upload step.

**Hard rules:** never log or commit ID images, tokens or keys; never put an LLM or Supabase service key in the app binary; staff roles must be tested so non-staff cannot see ID documents.

## 6. Architecture (PROPOSED: confirm before locking)

```
 Mobile app (React Native + Expo, TypeScript)  ──HTTPS──►  WordPress/WooCommerce on SiteGround
   customer + staff modes, one codebase                      • WooCommerce REST (products, cart, orders)
        │                                                    • custom plugin "fl-app-api" (rentals, repairs,
        │                                                      projects, permits, ID status, staff roles)
        │                                                    • token login (JWT or app passwords)
        ├──signed URLs──►  Supabase (private Storage + Edge Functions + scheduled deletion)
        └──────────────►  Edge Function /assistant ──► language-model provider (key server-side, spend cap)
   Push: Firebase Cloud Messaging + APNs.  Email: transactional provider via WordPress.
```

Why Expo/React Native: the prototype is JavaScript, EAS Build can produce iOS builds without a Mac, and one codebase serves both stores. The contract allows React Native or Flutter; confirm with the user, then record the decision in `docs/DECISIONS.md`.

Rules for the stack:
- **Secrets stay server-side.** The app holds only public config.
- **WordPress is the system of record** for catalogue, orders, rentals, repairs, projects and permits. Supabase holds ID files only.
- **Supabase auth bridge:** the app asks an Edge Function for a signed upload/view URL by presenting its WordPress token; the function verifies the token with WordPress and checks the role. Confirm current Supabase Storage and scheduled-function docs before writing this; do not rely on memory.
- **Payments:** physical goods, rentals and services may use an external gateway under store rules. Do not assume which Jamaican gateway: ask the user which one the client applied to, and build against its test mode.
- **Offline/poor signal:** the yard serves Negril: handle slow networks gracefully (cached catalogue, clear retry states).
- **Accessibility:** large text, contrast, screen-reader labels. The companion robot and voice are optional enhancements, never the only way to do something.

## 7. Suggested repository layout (PROPOSED)

```
fl-app/
  app/                 React Native (Expo) app: customer + staff modes
  wp-plugin/fl-app-api/ custom WordPress plugin (REST routes, post types, roles)
  supabase/            migrations, edge functions, scheduled deletion
  docs/                DECISIONS.md, RUNBOOK.md, API.md, STORE_CHECKLIST.md
  prototype/           frozen copy of the clickable prototype (reference only)
  .github/workflows/   CI: lint, type-check, tests, EAS build trigger
  CLAUDE.md            standing instructions for every session (see section 10)
```

Start a **new repo** for the production app (ask the user to create it) and copy the prototype into `prototype/` for reference, rather than building inside this prototype repo.

## 8. Timeline (aligned with the user's launch planner)

| Week | Dates | Focus |
| --- | --- | --- |
| 0 | Dec 21 to 27 | **Prepped base** (this session), accounts started, gateway applied |
| 1 | Dec 28 to Jan 3 | Core shop: catalogue, cart, checkout, orders, payments (test), print/share |
| 3 | Jan 4 to 10 | Rentals, ID verification and deletion job, repairs, turnkey, restricted quotes |
| 4 | Jan 11 to 17 | Assistant, push/email, staff view, full catalogue load; feature freeze ~Jan 17 |
| 5 | Jan 18 to 24 | Beta (TestFlight, Google testing), fixes, store submission |
| 6 | Jan 25 to 31 | Review, resubmit if needed, live payments, launch, training, handover |

Dates are compressed; the planner artifact the user keeps is the day-by-day source. If the plan slips, say so early and name what moves.

## 9. Phase 0 deliverable: the "prepped production base"

Stop and report when **all** of these work. This is the only thing this session builds.

- [ ] New repo created (by the user), `CLAUDE.md` and `docs/DECISIONS.md` written, prototype copied to `prototype/`.
- [ ] Framework confirmed with the user and recorded.
- [ ] Expo (or chosen) app boots on an iOS simulator/device and Android emulator/device.
- [ ] TypeScript strict, ESLint, Prettier, Jest, a smoke test, and CI running on every push.
- [ ] Environment config: `.env.example`, separate dev/staging/production profiles, no secrets in git (`.gitignore` checked).
- [ ] Design tokens from the prototype (colours, type, spacing, radius), light and dark themes.
- [ ] Base components: Button, Card, Input, Tabs, List row, Price pill, Badge, Skeleton, empty/error states.
- [ ] Navigation shell: bottom tabs (Home, Shop, Rentals, Repairs, Account), stack screens, back behaviour. Screens are stubs.
- [ ] API client with typed errors, auth token storage in secure storage, and a mocked WordPress API so UI work can proceed without a live back end.
- [ ] Login/sign-up/logout against a **staging WordPress** if the user has provided one; otherwise against the mock.
- [ ] EAS (or equivalent) configured to produce a test build for each platform. Mark any step needing the client's Apple or Google account as BLOCKED and list it.
- [ ] `docs/BLOCKERS.md` listing every account, key and decision still needed from the client or the user, each with an owner and a "needed by" date.

## 10. Working agreements for every session

1. **Read first, then act.** Start each session by reading `CLAUDE.md`, `docs/DECISIONS.md`, `docs/BLOCKERS.md`, and the latest commits.
2. **Always say the next step.** End every reply with the single next action and what you need from the user. The user must never have to ask what comes next.
3. **Small, verified steps.** Build one thing, run it, test it, commit it. Report what passed and what you could not verify (for example real-device behaviour, real payments, real push).
4. **Git:** work on a feature branch; small commits with clear messages; push often; open pull requests only when asked; never force-push; never commit secrets, ID images or `.env` files.
5. **Ask before** anything that spends money, publishes to a store, emails or messages the client, deletes data, or changes a contract term.
6. **Do not invent facts.** Prices, rates, hours, permit rules, legal text and gateway details come from the client or a cited source. Mark unknowns as placeholders and add them to `docs/BLOCKERS.md`.
7. **Keep memory current.** When a decision is made, write it to `docs/DECISIONS.md` in one line with the date and the reason.
8. **Privacy:** treat client and customer details as private; use test data only; never paste personal data into external services.
9. **Honest status.** If something is broken, skipped, or only mocked, say so plainly.

## 11. Definition of done for the whole project

Accepted when both apps are approved and live in the stores and each journey passes on **real devices**:

- Order to delivery or yard collection.
- Rental request to return, including operator add-on and haul pricing.
- ID submission to approval, 6-month expiry, and the automatic deletion rules.
- Repair request to completion.
- Turnkey project request to quote; restricted-item quote request to approval.
- Test payments settle and refund correctly; then one real small payment and refund after the switch to live.
- Push and email arrive on both platforms.
- Staff can update stock, orders, rentals, IDs and projects from their phones.
- No crash-blocking defects at submission. Staff training done, runbook handed over, client acceptance in writing.

## 12. Store compliance checklist (re-check current policies at submission)

- **Apple:** privacy policy URL, privacy labels, in-app account deletion, camera/microphone/speech permission wording, a working reviewer demo account, no web-wrapper rejection risk (native UI).
- **Google:** Data Safety form, current target API level, any closed-testing requirement for new personal accounts, organisation verification if required.
- **Both:** listing text, icon, all screenshot sizes, support contact, privacy policy and account-deletion page on the client's domain, restricted-goods wording that does not promote prohibited items.

## 13. Open questions and blockers (as of 2026-12-23)

- [ ] Which framework: React Native/Expo (recommended) or Flutter?
- [ ] Which payment gateway did the client apply to, and has the application started?
- [ ] Have Apple Developer, Google Play, SiteGround, Supabase Pro, Firebase, domain and email accounts been created, by whom, and who pays? (The contract does not say.)
- [ ] Staging WordPress/WooCommerce available with admin access?
- [ ] Real product list, prices, rental rates, deposits, late fees, operator and haul rates, turnkey labour rates, delivery fees: from the client.
- [ ] Support hours cap and response time (contract says "to be agreed").
- [ ] Which language-model provider, and the monthly spend cap amount.
- [ ] Legal drafts (privacy policy, terms, rental agreement) reviewed by the client's adviser.
- [ ] Product photography schedule.
- [ ] Who at the client approves IDs and quotes day to day?

## 14. First 60 minutes (do these in order)

1. Read this brief and skim the prototype files listed in section 3.
2. Ask the user the questions in section 13 that block Phase 0 (framework, repo, staging back end). Ask them together, not one at a time.
3. Scaffold the base per section 9, committing after each checkbox.
4. Write `CLAUDE.md` (copy section 10, add the repo's run/test commands) and `docs/DECISIONS.md`, `docs/BLOCKERS.md`.
5. Run lint, type-check and tests; run the app on a simulator; report exactly what ran and what could not.
6. End with: what is done, what is blocked, and the single next step.
