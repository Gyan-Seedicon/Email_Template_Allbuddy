# AllBuddy Email Template Design System & Context

## 1. Design System & Coding Principles
* **App Description**: AllBuddy is an event hosting, networking, and contact saving application.
* **Base Template Baseline**: [Welcome_Template.html](file:///Users/fwcuser/Desktop/Email_Template_AllBuddy/Welcome_Template.html) is the primary base template for all subsequent email templates. It is production-ready, fully responsive, and tested on mobile devices.
* **Branding & Colors**:
  * **Primary Brand Color**: `#913175` (used for titles, headers, highlights).
  * **Success Accent**: `#1F8A4C` (used sparingly for successful state headings or positive confirmation emphasis).
  * **Orange Accent**: `#FF7518` with dark text `#C24F00`, deep text `#7A3200`, soft surface `#FFF6EE`, and soft border `#FFD2B8` (used sparingly for event metadata, secondary actions, share/promotional prompts, ticket price emphasis, and warm callouts).
  * **Background Color**: `#f1edf2` (soft grey-blue backdrop).
  * **Card Color**: `#FFFFFF` (white rounded cards) and `#F8F8F8` (off-white headers).
  * **Secondary elements / links**: Can use light gray borders (`#EEEEEE` or `#DDDDDD`), and text colors (headings `#222222`, body `#333333` / `#777777`, muted footers `#888888`).
  * **Accent Usage Rule**: Keep `#913175` as the brand anchor for the header, footer logo, and primary brand actions. Use green for success states and orange for event/promotion accents; avoid applying multiple accent colors to adjacent elements unless each color has a clear purpose.
  * **Callout Rule**: Do not use left-border bar callouts in email UI. Prefer evenly bordered, softly tinted rounded panels for prompts and notices.
* **Layout Structure**:
  * White rounded card container (`border-radius: 16px`, border/shadow style) centered on the `#f1edf2` background.
  * **Creative 2-Column Header**: 
    * Left: Bold `allbuddy` logo link in the brand `#913175` color.
    * Right: Semibold `Login` link pointing to `https://allbuddy.com/login`.
    * Nested in an off-white `#F8F8F8` block with balanced `24px` vertical padding and a bottom border.
  * **Footer Structure** (Eventbrite-like structure & tight spacing):
    * Row 1: `allbuddy` centered logo (`font-size: 24px; font-weight: 700; color: #913175;`).
    * Row 2: Centered Social Media Icons (Instagram, X, LinkedIn, YouTube) copied from reference files.
    * Row 3: Centered text: `Get the allbuddy app` (with `allbuddy` bolded).
    * Row 4: App Store | Play Store buttons side-by-side with a tight `8px` gap, explicitly scaled to equal height (`36px`).
    * Row 5: Single line: `Copyright © 2026 allbuddy. All rights reserved. | Privacy Policy`.
    * Row 6: Centered Location: `Bangalore, India`.
* **Typography**:
  * **Global Font**: Use only the `Inter` font globally.
  * **CSS font-family stack**: `Inter, BlinkMacSystemFont, Segoe UI, Helvetica Neue, Arial, sans-serif`

## 2. Lists & Icon Assets
* **Checkmark List (on Surface)**:
  * Do not use cards/box borders for list items. Have them directly on the card surface.
  * Use a 2-column table structure:
    * Left: Checkmark icon image (`20x20` pixels) from S3: `https://6f2ced64-6746-41c0-8f6f-eb0ddd98a8fd.b-cdn.net/e/c20753b6-0c80-4148-9bf3-b2e5ad7ada12/8c35381b-a106-48de-875a-6c8a3bd285eb.png`.
    * Right: Padded (`12px` left gap) text descriptions set to `font-weight: 500`.

## 3. Production Constraints & Mobile Optimization
* **Fluid Container Tables**:
  * The outer wrapper table must use `width="100%"` as an attribute and `style="max-width: 600px; width: 100% !important;"` to prevent table lock layout bugs on Outlook and Android Gmail.
* **Side Margin Padding**:
  * Set a wrapper container TD class `.mobile-wrapper` to have `padding: 12px 12px !important;` inside mobile media queries (width ≤ 480px). This guarantees a clean card-to-viewport margin instead of rendering edge-to-edge.
* **Mobile Header Scaling**:
  * To avoid logo and login link crowding/overlaps on mobile screens:
    * Scale down logo font size to `22px` via class `.header-logo`.
    * Scale down login link font size to `13px` via class `.header-link`.
    * Reduce mobile header padding to `16px` via class `.mobile-header`.
