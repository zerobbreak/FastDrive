# UI Context

## Theme

Premium financial dashboard with vehicle ownership management.

The interface combines:

* Deep navy surfaces
* Soft teal accents
* Warm off-white typography
* High-contrast financial cards
* Rounded mobile-first layouts

The UI should feel:

* Trustworthy
* Financial
* Automotive
* Premium
* Human-centered

The existing design system uses dark surfaces and cyan accents. 

---

## Color System

### Primary Brand Colors

| Role            | Variable            | Value     |
| --------------- | ------------------- | --------- |
| Primary Navy    | `--brand-primary`   | `#1C2740` |
| Secondary Navy  | `--brand-secondary` | `#24334F` |
| Deep Surface    | `--surface-dark`    | `#202B43` |
| Card Background | `--surface-card`    | `#FFFFFF` |
| Page Background | `--bg-page`         | `#F5F6F8` |

---

### Accent Colors

| Role        | Variable             | Value     |
| ----------- | -------------------- | --------- |
| Teal Accent | `--accent-primary`   | `#76D8C5` |
| Teal Dark   | `--accent-secondary` | `#4D9E93` |
| Success     | `--state-success`    | `#34D399` |
| Warning     | `--state-warning`    | `#FBBF24` |
| Error       | `--state-error`      | `#EF4444` |

The existing context already defines success, warning and accent concepts that can be retained. 

---

Here's an updated **Typography** section that includes a premium Google Fonts pairing aligned with the automotive-finance theme.

---

# Typography

The typography should reinforce:

* Financial trust
* Modern banking UX
* Automotive sophistication
* Mobile-first readability
* Premium digital product quality

## Font Stack

### Primary Display Font — Manrope

Use for:

* Customer names
* Wallet balances
* Vehicle titles
* Section headings
* Dashboard hero content

Google Font:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

Why:

* Modern fintech aesthetic
* Excellent readability
* Premium rounded geometry
* Works exceptionally well with large financial figures

CSS:

```css
--font-display: "Manrope", sans-serif;
```

### Secondary UI Font — Inter

Use for:

* Navigation labels
* Form fields
* Registration numbers
* Contributions
* Supporting information
* Tables and financial metadata

Google Font:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

CSS:

```css
--font-body: "Inter", sans-serif;
```

Why:

* Industry standard for fintech dashboards
* Excellent legibility on mobile
* Clean numerical rendering
* Familiar banking-app feel

---

## Typography Scale

### Hero Greeting

Used for:

```text
Good Morning,
Thandi Molefe
```

```css
font-family: var(--font-display);
font-size: 32px;
font-weight: 800;
line-height: 1.1;
letter-spacing: -0.04em;
color: #FFFFFF;
```

---

### Dashboard Headings

Used for:

```text
My Wallet
My Vehicles
Maintenance Goals
```

```css
font-family: var(--font-display);
font-size: 24px;
font-weight: 700;
letter-spacing: -0.03em;
color: var(--brand-primary);
```

---

### Vehicle Titles

Used for:

```text
Toyota Hilux
VW Polo Vivo
Ford Ranger
```

```css
font-family: var(--font-display);
font-size: 20px;
font-weight: 700;
letter-spacing: -0.02em;
```

---

### Financial Values

Large monetary values should use:

```css
font-family: var(--font-display);
font-size: 40px;
font-weight: 800;
line-height: 1;
letter-spacing: -0.05em;
font-variant-numeric: tabular-nums;
```

Examples:

```text
R2,394
R5,000
R25,450
```

---

### Card Value Numbers

Used for:

```text
75%
12 Months
R800 / month
```

```css
font-family: var(--font-display);
font-size: 24px;
font-weight: 700;
font-variant-numeric: tabular-nums;
```

---

### Body Text

Used for:

* Registration numbers
* Monthly contribution
* Goal amounts
* Navigation labels
* Vehicle metadata

```css
font-family: var(--font-body);
font-size: 14px;
font-weight: 500;
line-height: 1.5;
color: var(--text-secondary);
```

---

### Secondary Labels

Used for:

```text
Current Balance
Contribution Goal
Vehicle Registration
```

```css
font-family: var(--font-body);
font-size: 12px;
font-weight: 600;
letter-spacing: 0.02em;
text-transform: uppercase;
color: #8B95A7;
```

---

### Navigation Labels

```css
font-family: var(--font-body);
font-size: 12px;
font-weight: 600;
```

Active:

```css
color: var(--accent-primary);
```

Inactive:

```css
color: #9AA4B5;
```

---

## Numeric Formatting

Financial products should prioritize numerical clarity.

```css
font-variant-numeric: tabular-nums;
font-feature-settings: "tnum";
```

Apply to:

* Wallet balances
* Savings goals
* Maintenance budgets
* Monthly contributions
* Progress metrics

---

## Typography Tokens

```css
:root {
  --font-display: "Manrope", sans-serif;
  --font-body: "Inter", sans-serif;

  --text-primary: #1C2740;
  --text-secondary: #667085;
  --text-muted: #98A2B3;
  --text-inverse: #F8FAFC;
}
```

## Border Radius

The screenshot uses much softer corners than the current workspace UI.

| Component       | Radius           |
| --------------- | ---------------- |
| Small Button    | `rounded-2xl`    |
| Navigation Item | `rounded-2xl`    |
| Card            | `rounded-3xl`    |
| Hero Banner     | `rounded-[32px]` |
| Floating Action | `rounded-full`   |

The original context already scales radius by surface hierarchy. 

---

## Layout Patterns

### Welcome Hero

Large top card containing:

* Greeting
* Customer name
* Vehicle information

Styling:

```css
background: linear-gradient(
  135deg,
  #1C2740,
  #24334F
);
```

Decorative transparent teal circles should appear in the background.

---

### Financial Wallet Card

Contains:

* Wallet balance
* Contribution progress
* Goal tracking

Rules:

* White surface
* Large financial amount
* Progress bar
* Wallet icon on right

---

### Progress Components

Progress bars use:

```css
Track: #E6E8EC
Fill:  #76D8C5
```

Height:

```css
12px
```

Radius:

```css
999px
```

---

## Navigation

Bottom navigation is permanently visible.

### Active State

```css
color: var(--accent-primary);
```

Features:

* Top indicator bar
* Icon tint
* Label tint

### Inactive State

```css
color: #9AA4B5;
```

Navigation items:

* Home
* Purse
* Book
* Repairs
* Profile

---

## Cards

### Style Rules

```css
background: white;
border: none;
box-shadow: 0 2px 10px rgba(0,0,0,.04);
```

Padding:

```css
24px
```

Radius:

```css
32px
```

---

## Icons

Continue using Lucide icons as specified in the existing context. 

Preferred icon colors:

```css
Active:   #4D9E93
Inactive: #98A2B3
```

---

## Component Personality

The original UI context describes a dark AI workspace with layered surfaces and vivid accents. 

For Fair-Drive, replace that personality with:

> A premium automotive-finance experience that blends digital banking, vehicle ownership, savings goals, and maintenance management. The design should feel modern, trustworthy, and approachable, using deep navy backgrounds, soft teal accents, large rounded cards, and clear financial hierarchy.
