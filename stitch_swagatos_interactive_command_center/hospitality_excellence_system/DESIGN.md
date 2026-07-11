---
name: Hospitality Excellence System
colors:
  surface: '#fff9f0'
  surface-dim: '#dfd9d1'
  surface-bright: '#fff9f0'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f9f3ea'
  surface-container: '#f3ede4'
  surface-container-high: '#ede7df'
  surface-container-highest: '#e7e2d9'
  on-surface: '#1d1b16'
  on-surface-variant: '#3f4945'
  inverse-surface: '#32302a'
  inverse-on-surface: '#f6f0e7'
  outline: '#707975'
  outline-variant: '#bfc9c4'
  surface-tint: '#29695b'
  primary: '#00342b'
  on-primary: '#ffffff'
  primary-container: '#004d40'
  on-primary-container: '#7ebdac'
  inverse-primary: '#94d3c1'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#630004'
  on-tertiary: '#ffffff'
  tertiary-container: '#861613'
  on-tertiary-container: '#ff9386'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#afefdd'
  primary-fixed-dim: '#94d3c1'
  on-primary-fixed: '#00201a'
  on-primary-fixed-variant: '#065043'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#ffdad5'
  tertiary-fixed-dim: '#ffb4aa'
  on-tertiary-fixed: '#410001'
  on-tertiary-fixed-variant: '#8b1a16'
  background: '#fff9f0'
  on-background: '#1d1b16'
  surface-variant: '#e7e2d9'
typography:
  display-lg:
    fontFamily: Source Serif 4
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Source Serif 4
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 38px
  headline-md:
    fontFamily: Source Serif 4
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-bold:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  container-margin: 16px
  gutter: 12px
---

## Brand & Style

The design system is engineered for the high-stakes environment of independent Indian hotel operations. It balances "Modern Hospitality" with "Operational Rigor." The aesthetic is **Professional & Premium**, utilizing a corporate foundation elevated by editorial flourishes that evoke the feeling of a luxury concierge service.

The brand personality is:
- **Trustworthy:** Solid, dependable layouts that feel "Razorpay-ready" and secure.
- **Warmly Efficient:** A welcoming "Swagat" (Welcome) experience through color, paired with a high-density UI for rapid front-desk tasks.
- **Mobile-First:** Optimized for the "WhatsApp-first" workflow, emphasizing thumb-friendly interactions and high-readability in varied lighting conditions (lobby to back-office).

The style merges **Minimalism** (for focus) with **Tonal Layering** to create a sense of organized calm amidst the chaos of guest management.

## Colors

The palette is rooted in the "Heritage Modern" aesthetic of India.

- **Primary (Deep Teal):** Used for global navigation, primary actions, and brand presence. It signals stability and professional software.
- **Secondary (Gold):** Reserved for "Premium" moments—VIP guest tags, loyalty status, and subtle accents in high-end headings.
- **Tertiary (Coral):** The "Operational Signal" color. Used for urgent alerts, check-out notifications, or pending payments requiring attention.
- **Neutral (Cream):** The primary background color. It reduces eye strain compared to pure white, providing a soft, paper-like quality typical of luxury stationery.
- **Surface (White):** Used for cards and input fields to pop against the Cream background, creating clear information hierarchy.

## Typography

The system employs a sophisticated dual-font strategy:
- **Serif (Source Serif 4):** Used for headlines and guest-facing communications. It provides an authoritative, "Old World" hospitality feel.
- **Sans-Serif (Inter):** Used for all functional UI, data tables, and operational text. It ensures maximum legibility for front-desk managers scanning booking IDs and guest names.

**Hierarchy Rules:**
- Use **Source Serif 4** for page titles, guest names on profile cards, and "Welcome" messaging.
- Use **Inter** for all status labels, button text, and input fields.
- **Multi-language Support:** Inter and Source Serif 4 offer excellent support for Latin scripts; for Devanagari or other Indian scripts, fall back to Noto Sans/Serif to maintain the weight-match of the design system.

## Layout & Spacing

This design system utilizes a **Fluid-to-Fixed Hybrid** model:
- **Mobile (Default):** A single-column layout with 16px side margins. Elements are stacked to prioritize thumb-reach.
- **Desktop:** A 12-column grid with a maximum content width of 1280px. 
- **Operational Density:** For lists of bookings or guest requests, use a "Compact" vertical rhythm (8px spacing) to maximize information density. For guest-facing screens or profile views, use "Relaxed" rhythm (24px spacing).

The spacing system is based on a 4px scale, ensuring all elements align to a consistent baseline.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and **Ambient Shadows**:

1.  **Level 0 (Base):** The Cream (`#FFF9F0`) background.
2.  **Level 1 (Cards):** Pure White (`#FFFFFF`) cards with a 1px border in `#E0D7C6`. This provides a "clean sheet" look for data.
3.  **Level 2 (Interactive):** Elements that require action (e.g., active booking cards) use a soft, diffused shadow: `0px 4px 12px rgba(0, 77, 64, 0.08)`. The teal-tinted shadow ensures the depth feels integrated with the brand color.
4.  **Level 3 (Modals/Overlays):** Used for check-in forms or payment confirmations. High contrast shadow: `0px 12px 32px rgba(0, 0, 0, 0.12)`.

Avoid heavy black shadows. All depth should feel "light" and airy to maintain the premium hospitality aesthetic.

## Shapes

The shape language is **Soft and Balanced**.
- **Standard UI Elements:** (Buttons, Inputs) Use `rounded-md` (8px) to feel modern yet professional.
- **Cards & Containers:** Use `rounded-lg` (16px) to create a distinct, high-end look that separates main content areas.
- **Interactive Indicators:** (Status pills, check-in bubbles) Use `rounded-full` (Pill-shaped) for high visibility and a friendly feel.

## Components

### Buttons
- **Primary:** Deep Teal background, White text. Rounded (8px). 
- **Secondary (VIP/Gold):** Gold background with White text, used only for "Upgrade" or "Special Offer" actions.
- **Ghost:** Teal border (1px) with transparent background for secondary actions like "Edit Guest Details."

### Cards & Progress Timelines
- **Booking Cards:** White background, 16px corner radius. Include a vertical Teal bar on the left for "Confirmed" and Coral for "Action Required."
- **Interactive Timeline:** A vertical stepper for the check-in process. Completed steps use a Gold checkmark; the active step uses a pulsing Teal dot.

### Input Fields
- **WhatsApp-style Inputs:** Designed for speed. Large tap targets (min 48px height) with labels that stay visible above the field to prevent errors during fast data entry.
- **Localized Fields:** Specific input types for Aadhaar/ID verification and Razorpay-integrated "Pay Now" buttons (Primary Teal with the Razorpay logo).

### Chips & Badges
- **Status Pills:** Small, capitalized Inter Bold. 
    - *Check-in:* Pale Teal background with Deep Teal text.
    - *Pending Payment:* Pale Coral background with Coral text.
    - *Cleaned:* Pale Green background with Success Green text.

### Mobile-First Navigation
- A persistent bottom navigation bar on mobile for "Bookings," "Guest Chat," "Room Status," and "Finance," utilizing the Deep Teal as the active state color.