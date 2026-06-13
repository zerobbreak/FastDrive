# Fair-Drive — Onboarding Screens Build Prompt

## Context

You are building the onboarding flow for **Fair-Drive**, a South African mobile-first application that helps vehicle owners manage their automotive finances and maintenance. The app uses **React Native + Expo**, **Expo Router**, **NativeWind (Tailwind)** for styling, and **Prisma + PostgreSQL** for data persistence. Auth is handled by the project's configured auth provider (Clerk or Supabase Auth).

The Home dashboard (already built) greets the user with:
- A dark navy hero card showing their name, vehicle (e.g. "2021 VW Polo TSI"), and licence plate (e.g. "GP 234 JHB").
- An **Automotive Purse** card showing balance in ZAR (e.g. R2,394), a teal progress bar, monthly contribution (R299/mo), and a savings goal (R5,000).
- A **Quick Actions** row.
- A bottom tab bar: Home · Purse · Book · Repairs · Profile.

The onboarding flow is the gate before a user ever reaches that dashboard. It must collect everything needed to populate it on first load.

---

## What Onboarding Must Collect

Onboarding captures the minimum data required to create the user's first vehicle and Automotive Purse. It runs exactly once, immediately after a new user completes sign-up.

### Step 1 — Personal Details
Confirm or collect the user's display name (first name + surname). This is used in the "Welcome back, **Thandi Molefe**" greeting on the Home screen.

Fields:
- `firstName` — string, required
- `lastName` — string, required

### Step 2 — Register a Vehicle
The user registers their primary vehicle. This creates a `Vehicle` record in the database. A vehicle must exist before a Purse, Booking, or Repair record can be created.

Fields:
- `make` — string, required (e.g. "Volkswagen")
- `model` — string, required (e.g. "Polo TSI")
- `year` — integer (4-digit), required (e.g. 2021), must be between 1980 and the current year
- `licencePlate` — string, required, South African format (e.g. "GP 234 JHB" or "WC 123 ABC"), uppercase, validated against the SA plate pattern: `[A-Z]{2,3} \d{3} [A-Z]{2,3}`

### Step 3 — Set Up Your Automotive Purse
The user sets up savings parameters for their vehicle's Automotive Purse. This creates a `Purse` record linked to the vehicle registered in Step 2.

Fields:
- `monthlyContributionCents` — integer (ZAR cents), required. Display as formatted ZAR input (e.g. "R299"). Minimum R50/mo, maximum R10,000/mo.
- `goalCents` — integer (ZAR cents), required. Display as formatted ZAR input (e.g. "R5,000"). Minimum R500, maximum R500,000.
- Goal must be greater than the monthly contribution amount.
- Initial `balanceCents` is set to `0` on creation — the purse starts empty.

---

## Screens to Build

### Screen 0 — Welcome / Splash
A single full-screen welcome that introduces the app before the user begins.

- Fair-Drive logo (shield icon + wordmark, teal on dark navy).
- Tagline: *"Your vehicle. Your money. In control."*
- Brief value proposition: one sentence explaining the Automotive Purse concept.
- Primary CTA: **"Get Started"** → navigates to Step 1.
- Secondary link: **"Sign In"** → navigates to the sign-in screen (for returning users who deep-link here).

### Screen 1 — Personal Details
Collect or confirm the user's name.

- Heading: "What should we call you?"
- Sub-text: "Your name appears on your dashboard."
- Input: First Name (auto-capitalised)
- Input: Last Name (auto-capitalised)
- Progress indicator: Step 1 of 3
- Primary CTA: **"Continue"** — disabled until both fields are non-empty.

### Screen 2 — Register Your Vehicle
Collect vehicle details.

- Heading: "Tell us about your vehicle"
- Sub-text: "We'll link your Automotive Purse to this vehicle."
- Input: Make (e.g. "Volkswagen") — text, auto-capitalised
- Input: Model (e.g. "Polo TSI") — text
- Input: Year — numeric keyboard, 4-digit integer, validated on blur
- Input: Licence Plate — text, uppercase enforced, SA format validated on blur, placeholder "GP 234 JHB"
- Inline validation error messages displayed beneath each field on blur.
- Progress indicator: Step 2 of 3
- Primary CTA: **"Continue"** — disabled until all fields pass validation.
- Back navigation to Step 1.

### Screen 3 — Set Up Your Purse
Collect purse savings parameters.

- Heading: "Set up your Automotive Purse"
- Sub-text: "Save a little each month towards your vehicle costs."
- Input: Monthly Contribution — ZAR currency input (R prefix, numeric keyboard). Placeholder "R299". Min R50, max R10,000.
- Input: Savings Goal — ZAR currency input (R prefix, numeric keyboard). Placeholder "R5,000". Min R500, max R500,000.
- Live preview: a small card (matching the Home screen Purse card style) showing the user's balance (R0.00), their entered contribution, their entered goal, and a teal progress bar at 0%.
- Inline validation: goal must exceed contribution; show inline error if not.
- Progress indicator: Step 3 of 3
- Primary CTA: **"Create My Purse"** — disabled until both values pass validation.
- Back navigation to Step 2.

### Screen 4 — All Set
Confirmation screen shown after data is submitted successfully.

- Fair-Drive shield icon, animated (scale in or fade in).
- Heading: "You're all set, [firstName]!"
- Summary of what was created:
  - Vehicle: "[Year] [Make] [Model] · [Licence Plate]"
  - Purse: "R[goal] goal · R[contribution]/mo"
- Primary CTA: **"Go to Dashboard"** → navigates to `app/(tabs)/index` (Home screen) and clears the onboarding stack.

---

## Behaviour and Flow

- Onboarding screens live under `app/onboarding/` and use a stack navigator with no back gesture on Screen 0 and Screen 4.
- The layout file (`app/onboarding/_layout.tsx`) hides the tab bar for all onboarding screens.
- On app launch, the root layout checks: if the user is authenticated AND has no `Vehicle` record → redirect to `app/onboarding/index`. If not authenticated → redirect to `app/auth/sign-in`.
- All three steps' data is held in local component state (or a lightweight `useOnboarding` context) until **"Create My Purse"** is tapped, at which point a single API call submits everything atomically.
- On submission, the API route must: (1) upsert the user record, (2) create the Vehicle record, (3) create the Purse record with `balanceCents: 0`, all within a Prisma transaction. If any step fails, the whole transaction rolls back.
- After successful submission, navigate to Screen 4. If submission fails, remain on Screen 3, surface an inline error banner, and allow retry.
- The **"Create My Purse"** button shows a loading spinner while the API call is in flight; it is disabled during submission.

---

## Styling Requirements

Follow all rules in `code-standards.md` and the design tokens in `architecture-context.md`.

- Background: `bg-navy` (dark navy, `#0f1f2e` approx.) for Screen 0 and Screen 4. White (`bg-white`) for Steps 1–3 to signal a form context.
- Accent / brand colour: teal (`text-brand`, `bg-brand`, approx. `#2dd4bf`) for the progress indicator dots, active input borders, and primary CTA buttons.
- Progress indicator: three dots or a segmented bar at the top of Steps 1–3. Active step uses `bg-brand`; inactive steps use `bg-muted`.
- Input fields: `rounded-xl`, border `border-surface-border`, focus border `border-brand`, label above the field in `text-muted text-sm`.
- Primary CTA button: `bg-brand`, `text-navy`, `rounded-2xl`, full width, bold label, height 52px. Disabled state: `opacity-40`.
- The live purse preview card on Screen 3 must match the Home screen Purse card exactly: white `bg-card`, `rounded-2xl`, teal progress bar, ZAR balance in large bold text.
- Do not use raw hex values or inline `style` colour objects — use token class names only.
- All monetary display values must use `formatZAR(cents)` from `lib/currency.ts`.

---

## Validation Rules (Summary)

| Field                    | Rule                                                                 |
| ------------------------ | -------------------------------------------------------------------- |
| firstName, lastName      | Non-empty, trimmed, max 50 characters each                           |
| make, model              | Non-empty, trimmed, max 50 characters each                           |
| year                     | Integer, 1980 ≤ year ≤ current year                                  |
| licencePlate             | Uppercase, matches `/^[A-Z]{2,3} \d{3} [A-Z]{2,3}$/`               |
| monthlyContributionCents | Integer cents, 5000 ≤ value ≤ 1,000,000 (R50–R10,000)               |
| goalCents                | Integer cents, 50000 ≤ value ≤ 50,000,000 (R500–R500,000)           |
| goalCents vs contribution| goalCents must be strictly greater than monthlyContributionCents     |

All validation schemas are defined in `lib/validators.ts` using Zod and shared between the client and the API route.

---

## Files to Create

```
app/
  onboarding/
    _layout.tsx          ← Stack layout, hides tab bar, disables back gesture on step 0 and step 4
    index.tsx            ← Screen 0: Welcome
    personal.tsx         ← Screen 1: Personal Details
    vehicle.tsx          ← Screen 2: Register Vehicle
    purse.tsx            ← Screen 3: Set Up Purse
    complete.tsx         ← Screen 4: All Set

components/
  onboarding/
    OnboardingProgress.tsx   ← Step progress indicator (dots or segmented bar)
    PursePreviewCard.tsx     ← Live purse preview used on Screen 3, reuses purse card styles

hooks/
  useOnboarding.ts       ← Shared state context for steps 1–3 data + submit handler

lib/
  validators.ts          ← Zod schemas: personalSchema, vehicleSchema, purseSchema (add if not present)

api/
  onboarding/
    route.ts             ← POST handler: validates input, runs Prisma transaction (user upsert + vehicle + purse)
```