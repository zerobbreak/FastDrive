# Fair-Drive

## Overview

Fair-Drive is a South African mobile-first application that helps vehicle owners take control of their automotive finances and maintenance. Users register a vehicle, set up a dedicated **Automotive Purse** to save towards vehicle costs, book services and repairs, and track their maintenance history — all within a single app. The product is designed for the South African market, with ZAR-denominated financials and local vehicle registration formats.

---

## Goals

1. Let authenticated users register and manage one or more vehicles.
2. Provide a personal Automotive Purse per vehicle for ring-fenced savings towards maintenance costs.
3. Allow users to book vehicle servicing and repair appointments.
4. Allow users to view and track their vehicle repair history.
5. Surface a clear, at-a-glance dashboard showing the user's vehicle, purse balance, and savings progress.
6. Deliver timely notifications for bookings, contribution reminders, and purse milestones.

---

## Core User Flow

1. User signs up or signs in.
2. User registers a vehicle (make, model, year, licence plate).
3. User is taken to the Home dashboard showing their vehicle and Automotive Purse summary.
4. User sets a monthly contribution amount and a savings goal for their purse.
5. Contributions are debited on a recurring schedule and credited to the purse balance.
6. User books a service or repair appointment via the Book tab.
7. Completed repairs are logged and visible in the Repairs tab.
8. User receives notifications for booking confirmations, upcoming services, and goal milestones.
9. User manages their account and vehicle details from the Profile tab.

---

## Features

### Authentication and Accounts

- User sign-up, sign-in, and session management.
- Protected routes redirect unauthenticated users to onboarding.
- Each account is tied to a single authenticated identity.

### Vehicle Management

- Users register one or more vehicles with make, model, year, and licence plate.
- The active vehicle is prominently surfaced on the Home dashboard.
- Vehicle details can be updated or switched from the Profile tab.

### Automotive Purse

- Each vehicle has a dedicated Automotive Purse — a ring-fenced savings wallet.
- The Home screen displays the current purse balance (ZAR), monthly contribution amount, savings goal, and a visual progress bar.
- Users can set and update their monthly contribution amount and savings goal.
- The Purse tab provides a full transaction history and contribution management controls.
- All monetary values are stored in ZAR cents and displayed in formatted Rand.

### Booking

- Users can book vehicle servicing or repair appointments from the Book tab.
- Booking captures service type, preferred date and time, and workshop selection.
- Bookings have a lifecycle: `pending` → `confirmed` → `cancelled` or `completed`.

### Repairs

- The Repairs tab surfaces the user's vehicle repair history.
- Each repair record includes description, cost, workshop name, and completion date.
- Repairs are linked to a specific vehicle.

### Notifications

- A notification bell with an unread badge is accessible from the Home screen.
- Notifications are generated server-side for booking confirmations, contribution processing, and purse milestone events.
- Notifications are read-only on the client.

---

## Scope

### In Scope

- User authentication and route protection
- Vehicle registration and management
- Automotive Purse: balance tracking, monthly contributions, savings goal, and progress
- Service and repair appointment booking
- Repair history per vehicle
- Push and in-app notifications for key lifecycle events
- South African locale: ZAR currency, GP/WC licence plate formats

### Out of Scope

- Multi-user access to a single vehicle or purse
- Marketplace or mechanic-side booking management interface
- Insurance or financial product integration beyond the purse savings model
- In-app chat or customer support flows
- Web browser-based interface (mobile app only)

---

## Success Criteria

1. A signed-in user can register a vehicle and have an Automotive Purse automatically created for it.
2. The Home dashboard accurately reflects the current purse balance, monthly contribution, and goal progress.
3. A user can set a monthly contribution and see it reflected in the purse balance over time.
4. A user can successfully book a service or repair appointment and receive a confirmation notification.
5. Completed repairs appear in the Repairs tab linked to the correct vehicle.
6. All monetary values are stored in cents and displayed correctly in ZAR throughout the app.
7. Protected routes are inaccessible without authentication.