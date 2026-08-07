/**
 * AllBuddy Email Template & Developer Document Sync Script
 * 
 * Automatically syncs root-level email templates (*.html), enforces exact email sequence,
 * generates itemized sidebar navigation for email notifications, injects live iframe previews,
 * and updates reference-email/AllBuddy_Email_DevDoc.html.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DEVDOC_PATH = path.join(ROOT_DIR, 'reference-email', 'AllBuddy_Email_DevDoc.html');

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  purple: '\x1b[35m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  dim: '\x1b[2m'
};

// Authoritative Sequence Matrix for Email Notifications Only
const EMAIL_TAXONOMY = [
  // Part 1: Events & Hosting
  { seq: '1', title: 'User Onboarding', file: 'Welcome_Template.html', section: 'part1', recipient: 'Onboarded User' },
  { seq: '1B', title: 'Incomplete Onboarding Reminder', file: 'Onboarding_Incomplete_Reminder_Template.html', section: 'part1', recipient: 'User with Incomplete Onboarding' },
  { seq: '2', title: 'Bank Account Verified', file: 'Payout_Bank_Verification_Success_Template.html', section: 'part1', recipient: 'Event Host / Organizer' },
  { seq: '3', title: 'Bank Account Verification Failed', file: 'Payout_Bank_Verification_Error_Template.html', section: 'part1', recipient: 'Event Host / Organizer' },
  { seq: '4', title: 'Event Created (Host)', file: 'Event_Created_Success_Template.html', section: 'part1', recipient: 'Event Host' },
  { seq: '5', title: 'Booking Confirmation (Attendee)', file: 'Booking_Confirmation_Template.html', section: 'part1', recipient: 'Event Attendee' },
  { seq: '7A', title: 'Event Booking Closed – Paid (Host)', file: 'Paid_Event_Booking_Closed_Template.html', section: 'part1', recipient: 'Event Host' },
  { seq: '7B', title: 'Event Booking Closed – Free (Host)', file: 'Free_Event_Booking_Closed_Template.html', section: 'part1', recipient: 'Event Host' },
  { seq: '8', title: 'One Day Before Event (Attendee)', file: 'Attendee_Event_Reminder_One_Day_Template.html', section: 'part1', recipient: 'Event Attendee' },
  { seq: '9', title: 'One Day Before Event (Host)', file: 'Host_Event_Reminder_One_Day_Template.html', section: 'part1', recipient: 'Event Host' },
  { seq: '14', title: 'Event Cancelled (Attendees)', file: 'Attendee_Event_Cancelled_Template.html', section: 'part1', recipient: 'Event Attendees' },
  { seq: '15', title: 'Event Cancelled (Host)', file: 'Host_Event_Cancelled_Confirmation_Template.html', section: 'part1', recipient: 'Event Host' },
  { seq: '17', title: 'Earnings Settled & Withdrawal (Host)', file: 'Earnings_Settled_Withdrawal_Available_Template.html', section: 'part1', recipient: 'Event Host' },
  { seq: '18', title: 'Weekly Discovery Notification (All)', file: 'Weekly_Discovery_Notification_Template.html', section: 'part1', recipient: 'All Registered Users' },

  // Part 2: Networking (If email files exist)
  { seq: 'N1', title: 'Weekly AI Contact Digest', file: 'Weekly_AI_Contact_Digest_Template.html', section: 'part2', recipient: 'Active User with Contact Updates' },
  { seq: 'N2', title: 'Space Invitation (Invited Member)', file: 'Space_Invitation_Template.html', section: 'part2', recipient: 'Invited Member' }
];

function parseTemplateDetails(item) {
  const filePath = path.join(ROOT_DIR, item.file);
  if (!fs.existsSync(filePath)) return null;

  const content = fs.readFileSync(filePath, 'utf-8');

  // Extract variables
  const varMatches = content.match(/\{\{([^}]+)\}\}/g) || [];
  const uniqueVars = Array.from(new Set(varMatches)).map(v => v.trim());

  // Extract CTAs
  const ctaMatches = Array.from(content.matchAll(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi));
  const ctaLabels = ctaMatches
    .map(m => m[2].replace(/<[^>]+>/g, '').trim())
    .filter(label => {
      if (!label) return false;
      const lower = label.toLowerCase();
      return !lower.includes('login') &&
             !lower.includes('privacy') &&
             !lower.includes('instagram') &&
             !lower.includes('x') &&
             !lower.includes('website') &&
             !lower.includes('app store') &&
             !lower.includes('google play') &&
             !lower.includes('linkedin') &&
             !lower.includes('youtube') &&
             !lower.includes('img') &&
             !lower.includes('src');
    });

  return {
    ...item,
    uniqueVars,
    ctaLabels: ctaLabels.length > 0 ? Array.from(new Set(ctaLabels)).join(' & ') : 'None'
  };
}

function generateTemplateCardHtml(item) {
  const cardId = `notification-${item.seq.toLowerCase()}`;

  let varBadges = '<code>None</code>';
  if (item.uniqueVars && item.uniqueVars.length > 0) {
    if (item.uniqueVars.length <= 5) {
      varBadges = item.uniqueVars.map(v => `<code>${escapeHtml(v)}</code>`).join('');
    } else {
      const visibleVars = item.uniqueVars.slice(0, 5).map(v => `<code>${escapeHtml(v)}</code>`).join('');
      const hiddenVars = item.uniqueVars.slice(5).map(v => `<code>${escapeHtml(v)}</code>`).join('');
      const count = item.uniqueVars.length - 5;
      varBadges = `${visibleVars}<span class="more-vars" style="display:none;">${hiddenVars}</span> <button type="button" class="var-toggle-btn" data-count="${count}" onclick="window.toggleVars(this)">+${count} more</button>`;
    }
  }

  return `
        <!-- NOTIFICATION ${item.seq} -->
        <article class="template-card" id="${cardId}" data-template="${item.file}">
          <div class="card-head">
            <p class="card-kicker">Notification ${item.seq}</p>
            <div class="card-title-row">
              <h3>${escapeHtml(item.title)}</h3>
              <a class="source-link" href="../${item.file}" target="_blank">Open source HTML</a>
            </div>
            <div class="meta-grid">
              <div class="meta"><span class="meta-label">Recipients</span><div class="meta-value">${escapeHtml(item.recipient)}</div></div>
              <div class="meta"><span class="meta-label">CTA</span><div class="meta-value">${escapeHtml(item.ctaLabels || 'None')}</div></div>
              <div class="meta"><span class="meta-label">Runtime variables</span><div class="variables">${varBadges}</div></div>
              <div class="meta"><span class="meta-label">Source file</span><div class="meta-value">${item.file}</div></div>
            </div>
          </div>
          <div class="preview-wrap">
            <p class="preview-label">Exact body preview</p>
            <iframe class="template-iframe" src="../${item.file}" style="width: 100%; height: 500px; border: none; display: block; margin: 0 auto;" title="Preview"></iframe>
          </div>
        </article>`;
}

function runSync() {
  const startTime = Date.now();
  console.log(`\n${colors.purple}${colors.bold}====================================================${colors.reset}`);
  console.log(`${colors.purple}${colors.bold}   AllBuddy Email Templates & DevDoc Sync Engine   ${colors.reset}`);
  console.log(`${colors.purple}${colors.bold}====================================================${colors.reset}\n`);

  if (!fs.existsSync(DEVDOC_PATH)) {
    console.error(`${colors.yellow}Error: Developer document not found at ${DEVDOC_PATH}${colors.reset}`);
    process.exit(1);
  }

  // Find all active root HTML files
  const rootFiles = fs.readdirSync(ROOT_DIR);
  const emailFiles = rootFiles.filter(file => file.endsWith('.html') && file.toLowerCase() !== 'index.html');

  // Filter taxonomy for existing files
  const activeItems = EMAIL_TAXONOMY
    .map(item => parseTemplateDetails(item))
    .filter(item => item !== null);

  // Add any unmapped root email templates dynamically
  emailFiles.forEach(file => {
    if (!activeItems.some(item => item.file === file)) {
      const titleMatch = fs.readFileSync(path.join(ROOT_DIR, file), 'utf-8').match(/<title>([^<]*)<\/title>/i);
      const title = titleMatch ? titleMatch[1].trim() : file.replace('.html', '').replace(/_/g, ' ');
      activeItems.push(parseTemplateDetails({
        seq: String(activeItems.length + 1),
        title,
        file,
        section: 'part1',
        recipient: 'Target Recipient'
      }));
    }
  });

  const part1Items = activeItems.filter(t => t.section === 'part1');
  const part2Items = activeItems.filter(t => t.section === 'part2');

  const part1Cards = part1Items.map(t => generateTemplateCardHtml(t));
  const part2Cards = part2Items.map(t => generateTemplateCardHtml(t));

  let devdocHtml = fs.readFileSync(DEVDOC_PATH, 'utf-8');

  // Generate Itemized Navigation Links for Sidebar
  let navLinksHtml = `
        <a href="#overview">Implementation contract</a>
        
        <p class="nav-group-title">Part 1: Events &amp; Hosting (${part1Items.length})</p>`;
  
  part1Items.forEach(t => {
    const cardId = `notification-${t.seq.toLowerCase()}`;
    navLinksHtml += `\n        <a href="#${cardId}" class="nav-item-link"><span class="nav-seq">${t.seq}</span> ${escapeHtml(t.title)}</a>`;
  });

  if (part2Items.length > 0) {
    navLinksHtml += `\n
        <p class="nav-group-title">Part 2: Networking (${part2Items.length})</p>`;

    part2Items.forEach(t => {
      const cardId = `notification-${t.seq.toLowerCase()}`;
      navLinksHtml += `\n        <a href="#${cardId}" class="nav-item-link"><span class="nav-seq">${t.seq}</span> ${escapeHtml(t.title)}</a>`;
    });
  }

  // Generate Modules HTML
  let modulesHtml = `
      <!-- PART 1: EVENTS & HOSTING EMAIL TEMPLATES -->
      <section class="module" id="part1">
        <div class="module-heading">
          <div>
            <h2>Part 1: Events &amp; Hosting Email Templates</h2>
            <p>Onboarding, bank account verification, event creation, ticket bookings, reminders, cancellations, and settlements.</p>
          </div>
          <span class="count">${part1Cards.length} templates</span>
        </div>
        ${part1Cards.join('\n        ')}
      </section>`;

  if (part2Cards.length > 0) {
    modulesHtml += `

      <!-- PART 2: NETWORKING EMAIL TEMPLATES -->
      <section class="module" id="part2">
        <div class="module-heading">
          <div>
            <h2>Part 2: Networking Email Templates</h2>
            <p>Space invitations and member onboarding notifications.</p>
          </div>
          <span class="count">${part2Cards.length} templates</span>
        </div>
        ${part2Cards.join('\n        ')}
      </section>`;
  }

  // Replace sidebar nav links in DevDoc
  devdocHtml = devdocHtml.replace(
    /<nav id="sidebar-nav">[\s\S]*?<\/nav>/,
    `<nav id="sidebar-nav">${navLinksHtml}\n      </nav>`
  );

  // Replace modules content in main content
  const mainStartTag = '<main id="main-content">';
  const mainStartIndex = devdocHtml.indexOf(mainStartTag);
  const overviewEndTag = '</section>';
  const overviewEndIndex = devdocHtml.indexOf(overviewEndTag, mainStartIndex) + overviewEndTag.length;
  const emptyStateTag = '<div class="empty-state" id="empty-state">';
  const emptyStateIndex = devdocHtml.indexOf(emptyStateTag, overviewEndIndex);

  if (mainStartIndex !== -1 && overviewEndIndex !== -1 && emptyStateIndex !== -1) {
    const beforeModules = devdocHtml.substring(0, overviewEndIndex);
    const afterModules = devdocHtml.substring(emptyStateIndex);
    devdocHtml = beforeModules + '\n' + modulesHtml + '\n      ' + afterModules;
  }

  // Remove any leftover Spec Doc buttons in Hero header
  devdocHtml = devdocHtml.replace(/<div style="display: flex; align-items: center; margin-left: auto;">[\s\S]*?<\/div>/g, '');

  // Update stat banner stats in DevDoc
  devdocHtml = devdocHtml.replace(
    /<strong id="stat-template-count">[^<]*<\/strong>/,
    `<strong id="stat-template-count">${emailFiles.length}</strong>`
  );
  devdocHtml = devdocHtml.replace(
    /<strong id="stat-module-count">[^<]*<\/strong>/,
    `<strong id="stat-module-count">${part2Items.length > 0 ? 2 : 1}</strong>`
  );

  // Write updated DevDoc
  fs.writeFileSync(DEVDOC_PATH, devdocHtml, 'utf-8');

  // Print Summary Table
  const duration = Date.now() - startTime;
  console.log(`\n${colors.bold}----------------------------------------------------${colors.reset}`);
  console.log(`${colors.bold}                 SYNC SUMMARY REPORT                ${colors.reset}`);
  console.log(`${colors.bold}----------------------------------------------------${colors.reset}`);
  console.log(`${colors.green}✨ DevDoc email-only taxonomy generated successfully!${colors.reset}`);
  console.log(`${colors.purple}📌 Part 1 (Events & Hosting Email Templates): ${part1Cards.length} templates${colors.reset}`);
  if (part2Cards.length > 0) {
    console.log(`${colors.purple}📌 Part 2 (Networking Email Templates): ${part2Cards.length} templates${colors.reset}`);
  }
  console.log(`${colors.blue}📊 Total Active Email Templates: ${emailFiles.length}${colors.reset}`);
  console.log(`${colors.dim}⚡ Execution Time: ${duration}ms${colors.reset}`);
  console.log(`${colors.purple}${colors.bold}====================================================${colors.reset}\n`);
}

runSync();
