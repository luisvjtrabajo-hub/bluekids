---
name: Azure Safari
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#3e484f'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#6e7880'
  outline-variant: '#bdc8d0'
  surface-tint: '#00668a'
  primary: '#00668a'
  on-primary: '#ffffff'
  primary-container: '#29abe2'
  on-primary-container: '#003b53'
  inverse-primary: '#7bd0ff'
  secondary: '#b7102a'
  on-secondary: '#ffffff'
  secondary-container: '#db313f'
  on-secondary-container: '#fffbff'
  tertiary: '#775a00'
  on-tertiary: '#ffffff'
  tertiary-container: '#c79900'
  on-tertiary-container: '#463400'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c4e7ff'
  primary-fixed-dim: '#7bd0ff'
  on-primary-fixed: '#001e2c'
  on-primary-fixed-variant: '#004c69'
  secondary-fixed: '#ffdad8'
  secondary-fixed-dim: '#ffb3b1'
  on-secondary-fixed: '#410007'
  on-secondary-fixed-variant: '#92001c'
  tertiary-fixed: '#ffdf98'
  tertiary-fixed-dim: '#f3bf2f'
  on-tertiary-fixed: '#251a00'
  on-tertiary-fixed-variant: '#5a4300'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Quicksand
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.6'
  body-md:
    fontFamily: Quicksand
    fontSize: 16px
    fontWeight: '500'
    lineHeight: '1.6'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

The design system for this pediatric dental clinic balances whimsical energy with clinical precision. It is designed to reduce dental anxiety in children while projecting competence and reliability to parents. 

The aesthetic is **Kid-Friendly Modernism**: it utilizes the primary colors of the brand identity but anchors them against expansive white space to maintain a clean, medical-grade feel. Visual elements prioritize softness, using deep border radii and gentle depth to create a "squishy" and approachable interface. The goal is to make digital interactions feel like a friendly extension of the physical clinic environment.

## Colors

The palette is derived directly from the clinic's logo, organized to prioritize the "Blue" brand identity while using secondary colors for navigational cues and accents.

- **Primary (Sky Blue):** Used for main actions, headers, and brand-heavy components. It evokes calmness and trust.
- **Secondary (Cherry Red):** Reserved for urgent alerts, important reminders, or high-contrast call-to-actions.
- **Tertiary (Sunny Yellow):** Used for highlight states, warm illustrations, and badges.
- **Quaternary (Deep Purple):** Used for sophisticated accents, specialized service categories, or footer elements.
- **Neutral (Cloud White/Slate):** A clean white base (#FFFFFF) is used for all main surfaces to ensure the medical nature of the clinic is respected, with #F8FAFC used for subtle depth separation.

## Typography

Typography focuses on "rounded legibility." By pairing **Plus Jakarta Sans** for headlines and **Quicksand** for body text, the system maintains a friendly, geometric personality that is easy for both children and parents to read.

Headlines should use tight tracking and bold weights to appear confident. Body copy utilizes Quicksand’s naturally rounded terminals to soften the delivery of medical information. Ensure that all instructional text for parents is set at a minimum of 16px to guarantee accessibility during potentially stressful clinic visits or appointments.

## Layout & Spacing

This design system employs a **Fluid Grid** with generous white space to prevent the UI from feeling cluttered or overwhelming. 

- **Desktop:** 12-column grid with 24px gutters and 48px side margins. 
- **Tablet:** 8-column grid with 20px gutters and 32px side margins.
- **Mobile:** 4-column grid with 16px gutters and 20px side margins.

Horizontal spacing (margins/padding) should follow the 8px base unit. Component-level spacing uses "Airy Padding" (24px+) to ensure touch targets are large enough for both small fingers and busy parents. Vertical rhythm is driven by the `lg` (48px) and `xl` (80px) units to separate major content sections clearly.

## Elevation & Depth

Depth is used sparingly to maintain a modern, flat look while providing tactile feedback. The system uses **Ambient Shadows** and **Tonal Layers**:

1.  **Low Elevation (Surface-Level):** Elements like cards use a subtle 1px border in a slightly darker neutral tone or a very soft, high-diffusion shadow (`y: 4, blur: 12, opacity: 0.05`) to float just above the background.
2.  **High Elevation (Actionable):** Primary buttons and active modals use a more pronounced, colored shadow tinted with the primary blue (`y: 8, blur: 20, opacity: 0.15`) to suggest they are "pressable" and physical.
3.  **Containment:** Backgrounds alternate between White (#FFFFFF) and Off-White (#F8FAFC) to define sections without needing heavy lines.

## Shapes

The shape language is defined by the **Rounded (level 2)** setting. There are no sharp corners in this design system, mirroring the safety and friendliness of a pediatric environment.

- **Standard Elements:** Buttons, inputs, and small cards use a 0.5rem (8px) radius.
- **Container Elements:** Large cards and content sections (e.g., "Parent Testimonials") use a 1rem (16px) radius.
- **Interactive Accents:** Floating action buttons and badges use a full Pill-shape (999px) to stand out as playful, toy-like objects.

## Components

### Buttons
Buttons are "chunky" and high-contrast. The primary button is Blue with white text, featuring a subtle bottom-heavy shadow to give it a 3D "pushable" feel. Secondary buttons use a thick 2px outline in the primary color.

### Input Fields
Inputs use a white background with a soft gray border. Upon focus, the border transitions to Primary Blue with a subtle outer glow. Labels are always visible above the field in **Plus Jakarta Sans**.

### Cards
Cards are the primary way to display dental services or dentist profiles. They feature a white background, 1rem rounded corners, and the "Low Elevation" ambient shadow.

### Chips & Badges
Used for categorizing patient ages (e.g., "0-3 years") or dental tips. Chips should use the secondary palette (Red, Yellow, Purple) in high-saturation with white text to add "pops" of color throughout the page.

### Progress Indicators
For booking appointments, use a playful progress bar featuring a small tooth or elephant icon (as seen in the logo) moving along the track to make the process engaging for kids who might be watching.