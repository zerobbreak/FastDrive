# Code Standards — Fair-Drive

## General

- Keep modules small and single-purpose.
- Fix root causes — do not layer workarounds.
- Do not mix unrelated concerns in one component, screen, or hook.
- Respect the system boundaries defined in `architecture-context.md`.
- All South African locale concerns (ZAR formatting, licence plate patterns) are handled in dedicated utility functions — never inline.

---

## TypeScript

- Strict mode is required throughout the project.
- Avoid `any`; use explicit interfaces or narrowly scoped types.
- Validate unknown external input (API responses, route params, form data) at system boundaries before trusting it.
- Use `interface` for object contracts and shared data shapes.
- Monetary values are always typed as `number` (integer cents) in data layer types; a separate display type carries the formatted string.

```ts
// ✅ Correct
interface Purse {
  id: string;
  vehicleId: string;
  balanceCents: number;       // always cents
  monthlyContributionCents: number;
  goalCents: number;
}

// ❌ Incorrect
const purse: any = await fetchPurse();
```

---

## React Native / Expo

- Use **function components** exclusively — no class components.
- Keep screen components thin: fetch data via hooks, render via sub-components.
- Side effects belong in `useEffect` or custom hooks, not inline in JSX.
- Do not perform API calls or business logic directly inside a screen file — delegate to a hook in `hooks/`.
- Avoid anonymous inline components defined inside `map()` or render functions; extract them.
- All screens must handle loading, error, and empty states explicitly — never assume data is present.

```tsx
// ✅ Correct
export default function HomeScreen() {
  const { vehicle, isLoading, error } = useVehicle();
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorState message={error.message} />;
  return <VehicleCard vehicle={vehicle} />;
}

// ❌ Incorrect — logic and fetch inside screen
export default function HomeScreen() {
  const [vehicle, setVehicle] = useState(null);
  useEffect(() => { fetch('/api/vehicle').then(...) }, []);
  return <Text>{vehicle?.make}</Text>;
}
```

---

## Expo Router / Navigation

- File-based routing via Expo Router is the single source of navigation truth.
- Tab screens live under `app/(tabs)/`; stack screens are nested within their feature group.
- Do not use `navigation.navigate()` with string literals — use typed `router.push()` from `expo-router`.
- Protected screens check auth state at the layout level, not inside individual screens.
- Pass only primitive route params (IDs, slugs) — never pass full objects through navigation.

```ts
// ✅ Correct
router.push(`/repairs/${repairId}`);

// ❌ Incorrect
navigation.navigate('RepairDetail', { repair: fullRepairObject });
```

---

## Styling (NativeWind / Tailwind)

- Use design token class names derived from the project's Tailwind config — no raw hex values or inline `style` objects for colours.
- Reference the colour scale established in `tailwind.config.ts`: `bg-navy`, `text-brand`, `bg-card`, `text-muted`, etc.
- Maintain the spacing and radius scale consistently:
  - `rounded-xl` for small UI elements (badges, chips)
  - `rounded-2xl` for cards (vehicle card, purse card)
  - `rounded-3xl` for modal sheets and bottom drawers
- The accent colour (teal/green) is used exclusively for progress indicators, active tab state, and primary CTAs — not decoratively.
- Dark navy background (`bg-navy`) applies to the header and hero areas only; card surfaces use `bg-card` (white/light grey).
- Do not use `style={{ color: '#...' }}` or `style={{ backgroundColor: '#...' }}` — always use a token class.

```tsx
// ✅ Correct
<View className="bg-card rounded-2xl p-4">
  <Text className="text-copy-primary font-bold text-2xl">R2,394</Text>
</View>

// ❌ Incorrect
<View style={{ backgroundColor: '#ffffff', borderRadius: 16, padding: 16 }}>
  <Text style={{ color: '#0f1f2e', fontWeight: 'bold', fontSize: 24 }}>R2,394</Text>
</View>
```

---

## Hooks

- One hook per domain concern: `useVehicle`, `usePurse`, `useBookings`, `useRepairs`, `useNotifications`.
- Hooks return `{ data, isLoading, error }` consistently — screens destructure only what they need.
- Hooks own their own data-fetching, caching, and error handling — screens do not call `fetch()` or Prisma directly.
- Mutation hooks return `{ mutate, isPending, error }`.
- Do not share mutable state between unrelated hooks via module-level variables.

---

## API Layer

- Validate and parse all request input before any logic runs.
- Enforce auth and ownership checks before any mutation — a user may only mutate their own vehicles, purse, bookings, and repairs.
- Return consistent, predictable response shapes across all endpoints.
- Keep route handlers thin — push complexity into `lib/` modules.
- Long-running work (scheduled contribution debits, notification dispatch) belongs in background tasks, not in request handlers.

```ts
// ✅ Correct shape
{ data: Purse, error: null }
{ data: null, error: { message: string, code: string } }

// ❌ Inconsistent — avoid
{ purse: Purse }          // non-standard key
{ success: true, purse }  // mixed success flag + data
```

---

## Data and Storage

- All monetary values are stored as **integer cents** in PostgreSQL — never as floats or formatted strings.
- Format ZAR for display using the shared `formatZAR(cents: number): string` utility in `lib/currency.ts` — never format inline.
- Project metadata, vehicle records, purse records, bookings, and repairs belong in PostgreSQL via Prisma.
- File uploads (profile images, repair documents) belong in Supabase Storage / Vercel Blob; Prisma stores only the URL reference.
- Do not store large binary content or formatted display strings directly in the database.
- A vehicle record must exist before a purse, booking, or repair record referencing it can be created — enforce this at the API layer, not just in the UI.

```ts
// ✅ Correct
formatZAR(purse.balanceCents) // → "R2,394"

// ❌ Incorrect
`R${(purse.balance / 100).toFixed(2)}` // inline, not reusable, not locale-safe
```

---

## Prisma

- All database access goes through the shared Prisma client instance in `lib/prisma.ts` — never instantiate `PrismaClient` elsewhere.
- Use Prisma's `select` to fetch only the fields a query needs — avoid over-fetching entire records.
- Wrap multi-step mutations in a Prisma transaction to preserve data integrity.
- Never expose raw Prisma model types to the UI layer — map to domain interfaces at the API boundary.

---

## Notifications

- Notifications are generated server-side only — the client never writes notification records directly.
- Trigger notification creation as a side effect of the relevant server action (booking confirmed, contribution processed, goal reached).
- The client reads notifications via the `useNotifications` hook and marks them as read through a dedicated API endpoint.

---

## File Organisation

```
app/
  (tabs)/           ← tab screens: index, purse, book, repairs, profile
  vehicle/          ← vehicle registration and detail stack screens
  auth/             ← sign-in, sign-up, onboarding screens
components/
  ui/               ← primitive components: Button, Card, Badge, ProgressBar
  vehicle/          ← VehicleCard, LicencePlateBadge
  purse/            ← PurseCard, PurseProgressBar, ContributionRow
  booking/          ← BookingForm, BookingStatusChip
  repairs/          ← RepairCard, RepairHistoryList
hooks/              ← useVehicle, usePurse, useBookings, useRepairs, useNotifications
lib/
  prisma.ts         ← shared Prisma client instance
  currency.ts       ← formatZAR, parseCents
  auth.ts           ← auth helpers and session utilities
  validators.ts     ← input validation schemas (Zod)
api/                ← route handlers; thin, auth-gated, single-responsibility
prisma/
  schema.prisma     ← source of truth for all data models
```

- Name files after the responsibility they contain, not the technology.
- Co-locate a component's styles, types, and sub-components in the same file unless the file exceeds ~150 lines, at which point split by concern.