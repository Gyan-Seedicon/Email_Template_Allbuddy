# AllBuddy Email Templates Workspace

This repository contains production-ready, responsive HTML email templates for **AllBuddy** (an event hosting, networking, and contact saving application).

## 📂 Repository Structure

* 📄 [Welcome_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Welcome_Template.html) - The primary onboarding and welcoming email template.
* 📄 [Onboarding_Incomplete_Reminder_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Onboarding_Incomplete_Reminder_Template.html) - Incomplete onboarding re-engagement email template with progress bar and value highlights.
* 📄 [Weekly_AI_Contact_Digest_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Weekly_AI_Contact_Digest_Template.html) - Weekly relationship digest showcasing active contacts, AI summaries, updates count, and links.
* 📄 [Space_Invitation_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Space_Invitation_Template.html) - Networking Space invitation email template.
* 📄 [Payout_Verification_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Payout_Verification_Template.html) - Bank account payout verification template.
* 📄 [index.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/index.html) - Root entry point that automatically redirects to the Developer Documentation.
* 📄 [vercel.json](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/vercel.json) - Vercel deployment config that rewrites root URL `/` to `reference-email/AllBuddy_Email_DevDoc.html`.
* 📁 `reference-email/` - Reference branding files and developer documentation:
  * 📄 [AllBuddy_Email_DevDoc.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/reference-email/AllBuddy_Email_DevDoc.html) - Interactive developer reference document featuring search/filter, template HTML copy actions, and visual previews.
  * 📄 [Context.md](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/reference-email/Context.md) - Design system manual, layout principles, and production specifications.
  * 📄 [Combined_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/reference-email/Combined_Template.html) - Standard branding reference.
* 📁 `scripts/` - Utility scripts:
  * 📄 `sync_devdoc.js` - Automated sync engine to keep Developer Documentation synchronized with template changes.

## ⚡ Developer Documentation & Sync Script

### How to Run the Sync Script
Whenever you add a new template or edit any existing root-level template HTML file, run the sync script to automatically update [AllBuddy_Email_DevDoc.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/reference-email/AllBuddy_Email_DevDoc.html):

```bash
# Using npm
npm run sync

# OR using node directly
node scripts/sync_devdoc.js
```

The script will:
1. Scan all root-level `*_Template.html` files.
2. Parse runtime variables, headings, CTAs, and body markup.
3. Dynamically update `reference-email/AllBuddy_Email_DevDoc.html`.
4. Output a concise summary report to the console showing added, updated, or removed templates.

## 🎨 Branding Guidelines

* **Primary Brand Color**: `#913175` (Purple)
* **Background Color**: `#f1edf2` (Soft lavender-grey backdrop)
* **Typography**: Global `Inter` font stack.
* **Layout Structure**: White rounded card container (`border-radius: 16px`) centered on the `#f1edf2` background, with a clean top header and Eventbrite-style footer.

## 📱 Mobile Optimizations

* **Margins**: Container wrappers use `padding: 12px 12px` on mobile viewports (≤ 480px) to guarantee side margins and prevent edge-to-edge rendering.
* **Fluid Scaling**: Tables use `width="100%"` with `max-width` CSS constraints to prevent Outlook and Gmail rendering bugs.
* **Header Scaling**: Logo and links auto-scale typography (`22px` for logo) on mobile viewports.
