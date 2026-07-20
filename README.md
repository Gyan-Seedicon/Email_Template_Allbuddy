# AllBuddy Email Templates Workspace

This repository contains production-ready, responsive HTML email templates for **AllBuddy** (an event hosting, networking, and contact saving application).

## 📂 Repository Structure

* 📄 [Welcome_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Welcome_Template.html) - The primary onboarding and welcoming email template. Used as the base baseline for all future template designs.
* 📄 [Event_Created_Success_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Event_Created_Success_Template.html) - Event creation confirmation email with event summary and cover-photo card.
* 📄 [Booking_Confirmation_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Booking_Confirmation_Template.html) - Attendee booking confirmation email with QR e-ticket, event card, order summary, and helpful links.
* 📄 [Paid_Event_Booking_Closed_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Paid_Event_Booking_Closed_Template.html) - Paid event booking-closed email with revenue summary and payout details.
* 📄 [Earnings_Settled_Withdrawal_Available_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Earnings_Settled_Withdrawal_Available_Template.html) - Host settlement email for available withdrawal after event completion.
* 📄 [Weekly_Discovery_Notification_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Weekly_Discovery_Notification_Template.html) - Marketing discovery email with responsive two-column event cards.
* 📄 [Free_Event_Booking_Closed_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Free_Event_Booking_Closed_Template.html) - Free event booking-closed email with event summary CTA.
* 📄 [Attendee_Event_Reminder_One_Day_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Attendee_Event_Reminder_One_Day_Template.html) - Attendee one-day event reminder with ticket QR and event details.
* 📄 [Host_Event_Reminder_One_Day_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Host_Event_Reminder_One_Day_Template.html) - Host one-day event reminder with checklist and event overview details.
* 📄 [Attendee_Event_Cancelled_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Attendee_Event_Cancelled_Template.html) - Attendee event-cancelled notice with cancellation and discovery CTAs.
* 📄 [Host_Event_Cancelled_Confirmation_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Host_Event_Cancelled_Confirmation_Template.html) - Host event-cancelled confirmation with cancellation summary CTA.
* 📄 [Payout_Bank_Verification_Success_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Payout_Bank_Verification_Success_Template.html) - Success-state payout bank verification email template.
* 📄 [Payout_Bank_Verification_Error_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/Payout_Bank_Verification_Error_Template.html) - Error-state payout bank verification email template.
* 📄 [index.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/index.html) - Dev entrypoint template.
* 📁 `reference-email/` - Reference branding files and legacy design blocks:
  * 📄 [Context.md](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/reference-email/Context.md) - The design system manual, layout principles, and production specifications.
  * 📄 [Combined_Template.html](file:///Users/fwcuser/Desktop/AllBuddy_Email_Template/reference-email/Combined_Template.html) - Standard branding references.

## 🎨 Branding Guidelines

* **Primary Brand Color**: `#913175` (Purple)
* **Background Color**: `#f1edf2` (Soft lavender-grey backdrop)
* **Typography**: Global `Inter` font stack.
* **Layout Structure**: White rounded card container (`border-radius: 16px`) centered on the `#f1edf2` background, with a clean top header and mockup-aligned footer.

## 📱 Mobile Optimizations

* **Margins**: Set container wrappers to `padding: 12px 12px` on mobile viewports (≤ 480px) to guarantee a visual side margin and prevent edge-to-edge layouts.
* **Fluid Scaling**: All tables use fluid `width="100%"` attributes with `max-width` CSS constraints to prevent Outlook and Gmail layout collapse bugs.
* **Header Auto-scale**: Logos and links auto-scale typography (`22px` for logo) and padding (`16px`) on mobile viewports to prevent crowded lines.
