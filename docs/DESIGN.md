---
version: "alpha"
name: "SwagatOS Hotel Command"
description: "A calm, multilingual hotel operations design system for Indian hotel managers who need simple, fast booking, inventory, payment, and WhatsApp workflows."
colors:
  light-background: "#004643"
  light-headline: "#fffffe"
  light-paragraph: "#abd1c6"
  light-button: "#f9bc60"
  light-button-text: "#001e1d"
  light-illustration-stroke: "#001e1d"
  light-main: "#e8e4e6"
  light-highlight: "#f9bc60"
  light-secondary: "#abd1c6"
  light-tertiary: "#e16162"

  dark-background: "#242629"
  dark-headline: "#fffffe"
  dark-subheadline: "#94a1b2"
  dark-card-background: "#16161a"
  dark-card-heading: "#fffffe"
  dark-card-paragraph: "#94a1b2"
  dark-icon-stroke: "#010101"
  dark-main: "#fffffe"
  dark-highlight: "#f9bc60"

  app-background: "#f7f4f1"
  app-surface: "#fffffe"
  app-surface-muted: "#f1eeeb"
  app-border: "#d8d4cf"
  app-text: "#001e1d"
  app-text-muted: "#53625f"
  app-primary: "#004643"
  app-primary-soft: "#abd1c6"
  app-accent: "#f9bc60"
  app-danger: "#e16162"
  app-success: "#2f8f6b"
  app-warning: "#d98a1f"
  app-info: "#2f6fed"
  app-disabled: "#b6b8b7"

typography:
  display:
    fontFamily: "Inter, Noto Sans Devanagari, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: "2.5rem"
    letterSpacing: "-0.03em"
  h1:
    fontFamily: "Inter, Noto Sans Devanagari, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: "2rem"
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "Inter, Noto Sans Devanagari, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 650
    lineHeight: "1.75rem"
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, Noto Sans Devanagari, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5rem"
  body-sm:
    fontFamily: "Inter, Noto Sans Devanagari, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.25rem"
  label:
    fontFamily: "Inter, Noto Sans Devanagari, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: "1.25rem"
  caption:
    fontFamily: "Inter, Noto Sans Devanagari, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: "1rem"
  number:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 650
    lineHeight: "1.25rem"

rounded:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  full: "999px"

spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "20px"
  6: "24px"
  8: "32px"
  10: "40px"
  12: "48px"
  16: "64px"

components:
  page:
    backgroundColor: "{colors.app-background}"
    textColor: "{colors.app-text}"
  sidebar:
    backgroundColor: "{colors.app-surface}"
    textColor: "{colors.app-text}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.app-surface}"
    textColor: "{colors.app-text}"
    rounded: "{rounded.lg}"
    padding: "{spacing.5}"
  card-muted:
    backgroundColor: "{colors.app-surface-muted}"
    textColor: "{colors.app-text}"
    rounded: "{rounded.lg}"
    padding: "{spacing.5}"
  button-primary:
    backgroundColor: "{colors.app-primary}"
    textColor: "{colors.light-headline}"
    rounded: "{rounded.md}"
    padding: "{spacing.3}"
  button-accent:
    backgroundColor: "{colors.app-accent}"
    textColor: "{colors.light-button-text}"
    rounded: "{rounded.md}"
    padding: "{spacing.3}"
  button-danger:
    backgroundColor: "{colors.app-danger}"
    textColor: "{colors.light-headline}"
    rounded: "{rounded.md}"
    padding: "{spacing.3}"
  input:
    backgroundColor: "{colors.app-surface}"
    textColor: "{colors.app-text}"
    rounded: "{rounded.md}"
    padding: "{spacing.3}"
  status-success:
    backgroundColor: "#e7f6ee"
    textColor: "#176b4d"
    rounded: "{rounded.full}"
    padding: "{spacing.2}"
  status-warning:
    backgroundColor: "#fff2d8"
    textColor: "#8a5600"
    rounded: "{rounded.full}"
    padding: "{spacing.2}"
  status-danger:
    backgroundColor: "#fde7e7"
    textColor: "#9b2c2c"
    rounded: "{rounded.full}"
    padding: "{spacing.2}"
  status-neutral:
    backgroundColor: "#ecebea"
    textColor: "#4c5350"
    rounded: "{rounded.full}"
    padding: "{spacing.2}"
---

## Overview

SwagatOS should feel like a **hotel operations command center**, not a generic SaaS dashboard.

The main user is an Indian hotel owner, front-desk manager, or staff member who may not be fluent in English and does not want complex software. The interface must be calm, simple, readable, and action-first.

The product should help the user do common hotel tasks quickly:

- Add or edit bookings.
- Update room availability.
- Change room rates.
- Generate payment links.
- Send receipts and confirmations.
- Answer guest enquiries through WhatsApp.
- Manage hotel FAQs in English, Hindi, and Marathi.

The UI should feel trustworthy, stable, and operational. Avoid flashy startup patterns. Avoid visual noise. Every screen should answer: **what needs action now?**

Design principle:

> One screen. One primary task. One obvious next action.

## Colors

The core palette comes from a teal, cream, gold, and coral system.

Use the provided Happy Hues-inspired colors carefully:

- **#004643** is the primary deep hotel-control color. Use it for strong brand areas, active navigation, important headers, and dark theme background.
- **#fffffe** is the clean surface/headline color. Use it for white cards and readable text on dark surfaces.
- **#abd1c6** is a soft support color. Use it for muted surfaces, helper text on dark areas, and calm secondary states.
- **#f9bc60** is the warm action/highlight color. Use it for important non-destructive actions and callouts, but do not overuse it.
- **#001e1d** is the deepest text color. Use it for strong readable text on light backgrounds.
- **#e8e4e6** is the warm main background/surface support color.
- **#e16162** is danger/attention. Use it for cancellation, failed payment, sold out, or destructive actions.

### App Light Mode

The actual admin dashboard should usually use a warm light background, not a fully dark teal page.

Recommended light app usage:

- Page background: `#f7f4f1`
- Card background: `#fffffe`
- Primary text: `#001e1d`
- Muted text: `#53625f`
- Border: `#d8d4cf`
- Primary action: `#004643`
- Accent action: `#f9bc60`
- Danger: `#e16162`

Use deep teal as a brand/interaction color, not as the full app background for data-heavy dashboard screens.

### Dark Mode

Dark mode should feel like a calm night-shift front desk.

Use:

- Background: `#242629`
- Card background: `#16161a`
- Headline: `#fffffe`
- Subheadline / paragraph: `#94a1b2`
- Highlight: `#f9bc60`

Dark mode should reduce eye strain but keep hotel operation statuses highly visible.

### Status Colors

Use simple, universal chips:

- Available: green
- Low inventory: amber
- Sold out / failed: red
- Blocked / closed: gray
- Payment pending: amber
- Payment paid: green
- Confirmation sent: green
- Needs action: amber or teal

Never communicate status using color alone. Always include text labels like `Paid`, `Pending`, `Sold Out`, `Blocked`.

## Typography

Use:

- `Inter` for English UI.
- `Noto Sans Devanagari` for Hindi and Marathi.
- System sans-serif as fallback.

The interface must remain readable for non-technical users. Avoid tiny text.

Minimum practical sizes:

- Body text: 16px
- Table text: 14px minimum
- Captions: 12px only for metadata, never for critical actions
- Buttons: 14-16px
- Mobile buttons: 16px+

Use clear labels, not clever labels.

Good:
- Add Booking
- Block Rooms
- Generate Checkout Link
- Send Confirmation
- Mark as Paid
- Update Rate

Avoid:
- Launch Flow
- Optimize Yield
- Automate Journey
- Engage Guest
- Revenue Engine

### Multilingual Text Rules

Admin UI can be English-first, but guest-facing WhatsApp and template messages must support:

- English
- Hindi
- Marathi

Write simple, direct sentences.

Do not translate:

- Hotel names
- Guest names
- Booking IDs
- Payment amounts
- Phone numbers
- Email addresses
- Room names unless the hotel has provided local versions

Allow longer Hindi/Marathi strings without breaking layout. Buttons and cards must not assume English text length.

## Layout

The app should use a simple, stable layout:

- Left sidebar for navigation.
- Top bar for hotel selector, date range, search, and profile.
- Main content area for task workflow.
- Right-side drawer/panel for selected booking, inventory cell, or payment details.

Preferred desktop layout:

1. Navigation on the left.
2. Main operational workspace in the center.
3. Context panel on the right when something is selected.

Avoid opening too many full pages. Use drawers for quick edits.

### Mobile Layout

Mobile must be prioritized because Indian hotel managers and staff may use phones often.

Mobile rules:

- Collapse sidebar into bottom navigation or hamburger.
- Use cards instead of wide tables.
- For inventory/rates, show date cards by room type.
- Primary actions should be thumb-friendly.
- Avoid horizontal scrolling unless absolutely needed.
- Use step-by-step flows for booking and payment.

Mobile priority screens:

1. Today's bookings
2. Add offline booking
3. Update availability
4. Update rate
5. Payment link / mark paid
6. Send confirmation
7. WhatsApp conversation

### Dashboard Layout

The dashboard should not be generic KPI spam.

Show action-first sections:

- Needs Action
- Today's Check-ins
- Pending Payments
- New WhatsApp Enquiries
- Recently Confirmed
- Quick Actions

KPI cards are allowed, but they should not dominate the page.

### Inventory & Rates Layout

Use a calendar/tape-chart style matrix.

Rows:
- Room types

Columns:
- Dates

Cells:
- Available rooms
- Rate
- Status chip

Clicking a cell opens a right-side drawer with:

- Date
- Room type
- Available rooms
- Current rate
- Status
- Save changes
- Block inventory

This screen should feel closer to Google Calendar clarity than a generic database table.

### WhatsApp Booking Flow Layout

This is the signature screen.

Use a split workflow:

- Left: WhatsApp-style guest conversation.
- Middle: booking progress timeline.
- Right: booking summary and actions.

The user should see the full journey:

Guest enquiry -> availability shared -> booking intent -> booking created -> payment pending -> confirmation sent.

## Elevation & Depth

Keep elevation subtle.

Use:

- Thin borders.
- Soft shadows only for active drawers, popovers, and important cards.
- No heavy glassmorphism.
- No neon glow.
- No blurred gradient blobs.

Suggested shadows:

- Card: very light shadow or border only.
- Drawer: medium soft shadow.
- Modal: stronger shadow with dim backdrop.

Surfaces should feel tactile but not decorative.

## Shapes

Use rounded shapes for approachability.

Recommended:

- Cards: 16px radius
- Buttons: 10-12px radius
- Inputs: 10-12px radius
- Status chips: pill/full radius
- Modals/drawers: 18-20px radius

Avoid sharp enterprise corners. Avoid overly bubbly consumer-app corners.

The UI should feel like professional hospitality software, not a playful consumer app.

## Components

### Buttons

Each screen should have one obvious primary action.

Primary button:
- Use deep teal `#004643` or blue/teal in app context.
- Use white text.
- Use for save, confirm, generate, create.

Accent button:
- Use gold `#f9bc60`.
- Use dark text `#001e1d`.
- Use for highlighted but non-destructive actions.

Danger button:
- Use coral/red `#e16162`.
- Use for cancel booking, delete, block permanently, archive.

Button labels must be action-based.

Good:
- Save Changes
- Create Booking
- Generate Checkout Link
- Send Receipt
- Block Inventory

Avoid:
- Submit
- Proceed
- Continue
- Done

### Cards

Cards should be functional, not decorative.

Each card must have:

- Clear title
- One purpose
- One primary action or data group
- Enough spacing

Avoid cards with fake percentages unless they are operationally useful.

### Tables

Tables must be readable and sparse.

Rules:

- Use clear column names.
- Keep row height comfortable.
- Use status chips.
- Use sticky headers where possible.
- On mobile, convert rows to cards.
- Do not put too many actions in each row; use a drawer or kebab menu.

### Forms

Forms should be forgiving.

Rules:

- Use clear labels above fields.
- Use examples in placeholders.
- Validate gently.
- Keep required fields obvious.
- Use sensible defaults.
- For dates, use date pickers.
- For phone numbers, support Indian formats.

### Drawers

Use right-side drawers for quick edits:

- Edit booking
- Edit selected inventory cell
- Update payment
- View guest details
- Send confirmation

Drawers should include a sticky footer with primary action.

### Status Chips

Use chips heavily because hotel staff need quick visual scanning.

Common chips:

- Confirmed
- Pending Payment
- Paid
- Failed
- Cancelled
- Available
- Low
- Sold Out
- Blocked
- Receipt Sent
- Link Sent

### WhatsApp Components

WhatsApp-style UI should be familiar but not a direct clone.

Use:

- Chat bubbles
- Timestamps
- Status checkmarks
- Conversation timeline
- Suggested replies
- Generate booking action
- Send payment link action

Guest messages should be visibly separate from bot/staff messages.

### Knowledge Base Components

KB should be simple.

Each FAQ card should show:

- Question
- Answer
- Language
- Category
- Active/inactive
- Last updated

Use tabs or segmented controls for languages:

- English
- Hindi
- Marathi

### Empty States

Empty states must be helpful and action-oriented.

Examples:

- No bookings yet. Create your first booking.
- No FAQs added. Add hotel FAQs so WhatsApp can answer guests.
- No payment links pending. New payment links will appear here.
- No inventory blocks. Block rooms when offline bookings happen.

Avoid cute illustrations unless they are extremely subtle.

## Do's and Don'ts

### Do

- Use simple English.
- Prioritize mobile readability.
- Make primary actions obvious.
- Use hotel-specific language.
- Make booking/payment status impossible to miss.
- Show only useful metrics.
- Use drawer-based quick edits.
- Use multilingual support for guest communication.
- Keep forms short and forgiving.
- Make inventory/rates calendar-first.
- Show confirmation before destructive actions.

### Don't

- Do not create generic SaaS dashboards.
- Do not overload screens with charts.
- Do not use random gradients.
- Do not use glassmorphism.
- Do not use tiny table text.
- Do not hide important actions in kebab menus.
- Do not rely on English-only labels for guest-facing flows.
- Do not use vague button labels.
- Do not show fake growth percentages unless they are real.
- Do not make staff open five pages to complete one booking.
- Do not overuse AI/sparkle branding.
- Do not make the product feel like a toy.

## Product-Specific Screens

### Command Dashboard

Purpose:
Show what needs action now.

Sections:
- Needs Action
- Today
- Pending Payments
- WhatsApp Enquiries
- Quick Actions
- Recent Bookings

### WhatsApp Booking Flow

Purpose:
Turn a guest enquiry into a booking.

Layout:
- Chat on left
- Booking timeline in middle
- Booking summary/actions on right

Primary action:
- Generate Checkout Link

Secondary actions:
- Send Confirmation
- Mark as Paid
- Edit Booking

### Inventory & Rates Calendar

Purpose:
Update availability and rates quickly.

Layout:
- Week/month toggle
- Date range selector
- Room type rows
- Date columns
- Cell status chips
- Right-side selected cell drawer

Primary actions:
- Update Rates
- Block Rooms
- Add Offline Booking

### Products / Rooms

Purpose:
Manage rooms and add-ons.

Show:
- Product name
- Type
- Base price
- Quantity
- Status
- Last updated

### Payments

Purpose:
Track payment links and payment status.

Show:
- Pending links
- Paid payments
- Failed payments
- Booking relation
- Receipt relation

### Knowledge Base

Purpose:
Make the WhatsApp bot useful.

Show:
- FAQ categories
- Language tabs
- Active/inactive toggle
- Search

## Accessibility

Minimum requirements:

- Text contrast must be readable.
- Do not use color alone for status.
- Buttons must have visible focus states.
- Inputs must have labels.
- Mobile touch targets should be at least 44px tall.
- Support keyboard navigation for dashboard.
- Support readable Devanagari rendering.
- Avoid ultra-light gray text.

## Tone of Voice

Voice should be humble, clear, and operational.

Use:
- "Booking created"
- "Payment link sent"
- "Room blocked"
- "Rate updated"
- "Confirmation pending"

Avoid:
- "Your revenue engine is optimized"
- "AI transformed the guest journey"
- "Magical automation completed"

Hotel staff should trust the system because it speaks plainly.

## Implementation Notes for Coding Agents

When generating UI:

1. Do not make a generic SaaS dashboard.
2. Use the palette tokens from YAML.
3. Use English-first admin copy, but structure for Hindi/Marathi expansion.
4. Use Noto Sans Devanagari fallback.
5. Build responsive layouts from the start.
6. Prefer drawers for quick edits.
7. Keep every workflow under 3 clicks when possible.
8. Make WhatsApp booking flow and Inventory Calendar the hero screens.
9. Use realistic Indian hotel data and INR prices.
10. Avoid decorative complexity.
