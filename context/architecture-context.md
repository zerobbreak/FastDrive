# Architecture Context — Fair-Drive

## Project Overview

Fair-Drive is a South African mobile-first application that helps vehicle owners manage their automotive finances and maintenance. Users register a vehicle (make, model, year, and licence plate), contribute monthly to a ring-fenced **Automotive Purse** (savings wallet), and book or track vehicle repairs — all within a single app. The product is scoped for the South African market (ZAR currency, GP/WC licence plate format).

---

## Core Features (from UI)

| Feature              | Description                                                                                  |
| -------------------- | -------------------------------------------------------------------------------------------- |
| Dashboard / Home     | Personalised welcome with active vehicle details (make, model, year, licence plate)          |
| Automotive Purse     | Dedicated savings wallet showing balance, monthly contribution amount, and savings goal      |
| Book                 | Booking flow for vehicle servicing or repair appointments                                    |
| Repairs              | History or tracking of repair jobs associated with the user's vehicle                        |
| Profile              | User account management                                                                      |
| Notifications        | Bell icon with unread badge; alerts for reminders, bookings, or purse milestones             |

---

## Stack

| Layer            | Technology                  | Role                                                                      |
| ---------------- | --------------------------- | ------------------------------------------------------------------------- |
| Framework        | React Native / Expo         | Cross-platform mobile UI (iOS + Android) with native feel                 |
| UI               | NativeWind / Tailwind       | Utility-first styling adapted for React Native                            |
| Navigation       | Expo Router / React Navigation | Bottom tab bar (Home, Purse, Book, Repairs, Profile) + stack navigation |
| Auth             | TBD (Clerk / Supabase Auth) | User identity, session management, and route protection                   |
| Database         | Prisma + PostgreSQL          | Relational data: users, vehicles, purse records, bookings, repairs        |
| Storage          | Supabase Storage / Vercel Blob | Profile images and repair-related document uploads                     |
| Payments / Wallet | Stripe / Peach Payments     | Monthly purse contributions and goal tracking (ZAR)                       |
| Background tasks | TBD                         | Scheduled contribution debits, reminder notifications                     |

> **Note:** Stack entries marked TBD should be confirmed and updated once finalised.

---

## System Boundaries

- `app/` — Screen-level components and navigation structure (tab layout, stack screens per feature).
- `components/` — Reusable UI: cards (vehicle card, purse card), action buttons, notification badge, progress bar.
- `lib/` — Shared infrastructure: API client, auth helpers, currency formatters (ZAR), date utilities.
- `api/` — Authenticated server handlers: input validation, ownership checks, purse mutations, booking creation.
- `prisma/` — Database schema and generated client.
- `hooks/` — Custom React hooks: `useVehicle`, `usePurse`, `useBookings`, `useRepairs`.

---

## Data Model (Core Entities)

### User
- `id`, `clerkId` (or auth provider ID), `name`, `email`, `createdAt`

### Vehicle
- `id`, `userId` (owner FK), `make`, `model`, `year`, `licencePlate`, `registeredAt`
- One user may own multiple vehicles; the active vehicle is surfaced on the dashboard.

### Automotive Purse
- `id`, `vehicleId` (FK), `balance` (ZAR cents), `monthlyContribution`, `goal`, `createdAt`
- One purse per vehicle. Balance and goal are displayed as ZAR on the Home screen.

### Booking
- `id`, `userId`, `vehicleId`, `serviceType`, `scheduledAt`, `status` (`pending` | `confirmed` | `cancelled`)

### Repair
- `id`, `userId`, `vehicleId`, `description`, `cost`, `completedAt`, `workshopName`

---

## Auth Model

- Every account is tied to a single authenticated user.
- A user can register one or more vehicles; the dashboard surfaces the primary/active vehicle.
- Only the authenticated owner can read or mutate their own purse, bookings, and repair records.
- Protected routes redirect unauthenticated users to the login/onboarding flow.

---

## Automotive Purse Logic

- The purse balance is displayed in ZAR (e.g. R2,394).
- A monthly contribution amount (e.g. R299/mo) is set by the user and debited on a recurring schedule.
- A savings goal (e.g. R5,000) drives the progress bar shown on the Home screen.
- Progress = `balance / goal`, rendered as a filled green bar.
- Purse tab (`/purse`) provides full transaction history and contribution management.

---

## Navigation Structure (Bottom Tab Bar)

```
Home       → Dashboard: vehicle summary + purse snapshot + quick actions
Purse      → Full Automotive Purse: balance, contributions, transactions, goal editing
Book       → Booking flow: select service type, date/time, workshop
Repairs    → Repair history and job status tracking per vehicle
Profile    → Account details, vehicle management, notification preferences
```

---

## UI Design Tokens (observed)

| Token         | Value                              |
| ------------- | ---------------------------------- |
| Primary bg    | Dark navy (`#0f1f2e` approx.)      |
| Card bg       | White / light grey                 |
| Accent        | Teal / green (`#2dd4bf` approx.)   |
| Font weight   | Bold for key figures (balance, name) |
| Currency      | ZAR (R prefix, comma-separated)    |
| Locale        | South African (GP licence plates)  |

---

## Invariants

1. All monetary values are stored in **ZAR cents** (integers) in the database; formatted to Rand on the client.
2. A vehicle must be registered before a purse, booking, or repair record can be created.
3. Auth and ownership are enforced at every API mutation boundary — users cannot read or modify another user's data.
4. The purse balance is always derived from confirmed contribution transactions, not set directly.
5. Notifications are read-only from the client; they are generated server-side on booking confirmation, contribution processing, or milestone events.