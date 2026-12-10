# Airo prompt — recreate webbai.co.uk

Paste everything below the line into Airo. If Airo's prompt box truncates it,
paste PART 1 first to generate the site, then feed PART 2–PART 8 one page at a
time using Airo's per-page "edit this page" prompt.

---

## PART 1 — Brand, design system and global elements

Build a 7-page business website for **Webb AI**, a UK AI consultancy for small
and medium-sized businesses, run by Jack Webb. Domain: webbai.co.uk. Language:
British English (en-GB) — keep UK spellings ("prioritise", "summarising",
"licences") and UK phone formats exactly as written.

Tone: plain-spoken, confident, anti-hype, slightly dry. No buzzwords, no
exclamation marks, no emoji.

**Visual style — text and cards, no photography, no illustrations, no icons.**
The design is deliberately minimal: white background, thin grey hairlines,
bordered white cards, one violet accent. Do not add hero images, background
photos, gradients, glassmorphism, animations, parallax, testimonial photos,
logo strips, or decorative graphics of any kind. Do not invent client logos,
testimonials, case studies, statistics, awards, team photos or staff bios —
this business shows none of those on its site.

Colour palette (use these exact hex values):

- Page background: #ffffff
- Card / alternate surface: #f5f6f8
- Hero band background: #f3f1fb (a very faint violet tint)
- Hairline borders: #dfe2e8
- Form input borders: #7c8494
- Headings: #14161a
- Body text: #3d434d
- Small print / muted: #5e6572
- Accent (buttons, links): #6d28d9
- Accent hover: #5b21b6
- Accent soft (badges, chips): #ede9fe

Typography: Inter (weights 400/500/600/700) with a system sans fallback. Body
text 17px, line-height 1.65. Headings bold with tight line-height (1.2) and
slight negative letter-spacing. Page H1 about 44px desktop / 32px mobile,
section H2 about 32px, card H3 18px semibold.

Layout: a single narrow centred column, max width 56rem (896px), with 1–2rem
side padding. Sections have 4rem of vertical padding. Cards are white with a
1px #dfe2e8 border, 12px radius and 1.5rem padding, arranged in three-across
grids on desktop that stack to one column on mobile. Buttons have an 8px
radius, 600 weight and generous padding: primary is solid violet with white
text, secondary is white with a violet border and violet text, and a third
"plain" style is light grey with a grey border and dark text.

Favicon / logo mark: a violet (#6d28d9) rounded square with a white bold
capital "W". The header wordmark is simply the text "Webb AI" in bold dark
grey — no icon beside it, no tagline.

Accessibility requirements to keep: every text/background pair meets WCAG AA or
better; the current page in the nav is marked with violet text, 600 weight AND
a 2px underline (never colour alone); a visible 3px violet focus ring on every
interactive element; a "Skip to content" link as the first element on the page;
the mobile menu button is a real button with an aria-label of "Menu" and an
aria-expanded state; reduced motion is respected.

**Global header** (identical on every page): a white bar with a 1px bottom
hairline, 64px tall. Left: the "Webb AI" wordmark linking to the homepage.
Right: text nav links at 15px in this order — Home, Services, Pricing, About,
FAQ, Contact. Below 768px the links collapse into a hamburger button that opens
a simple stacked white dropdown, which closes on outside click, on Escape, and
on resize back to desktop.

**Global footer** (identical on every page): a light grey (#f5f6f8) band with a
top hairline. Three columns of links under small uppercase letter-spaced
headings:

- "Services" — AI Readiness Audit, Process Automation, Document Intelligence,
  Team Training (each linking to the matching anchor on the Services page)
- "Company" — About, Pricing, FAQ, Contact
- "Get in touch" — jack@webbai.co.uk (mailto link), +44 7495 753952 (tel link)

Below a divider, a bottom row reads "© [current year] Webb AI. All rights
reserved." on the left and "webbai.co.uk" on the right. The year updates
automatically.

**Every page** follows the same pattern: a small hero band (#f3f1fb, centred
text, an H1 plus a single 19–21px lede paragraph no wider than 44rem), then the
page sections, then the footer. Only the homepage and 404 heroes carry buttons.

SEO — set these titles and meta descriptions exactly:

- Home: "Webb AI | AI Consultancy for UK Small & Medium Businesses" — "Webb AI helps UK small and medium-sized businesses adopt AI that actually pays for itself. Readiness audits, process automation, document intelligence and staff training — jargon free."
- Services: "Services | Webb AI" — "AI readiness audits, process automation, document and data intelligence, and team training for UK small and medium-sized businesses."
- Pricing: "Pricing | Webb AI" — "How Webb AI engagements work: readiness audits, pilot projects and ongoing AI support for UK small and medium businesses, quoted as a fixed price."
- About: "About | Webb AI"
- FAQ: "FAQ | Webb AI"
- Contact: "Contact | Webb AI"
- Privacy: "Privacy notice | Webb AI"

Add ProfessionalService schema.org JSON-LD on the homepage: name "Webb AI", url
https://webbai.co.uk, email jack@webbai.co.uk, areaServed GB, serviceType
["AI Consultancy","Business Process Automation","AI Training"], address country
GB.

Use the exact copy given in the parts below. Do not rewrite, shorten, expand or
"improve" any of it.

---

## PART 2 — Home page

Hero (violet-tinted band, centred):

- H1: "AI that earns its keep"
- Lede: "Practical AI consultancy for UK small and medium-sized businesses. We find the two or three things AI can genuinely fix in your business, build them, and make sure your team actually uses them."
- Two buttons side by side (stacked on mobile): primary "Book a free call" to Contact, secondary "See what we do" to Services.

Section 2 — three bordered cards in a row, with no heading above them. Each card
has an H3, a paragraph, and an underlined violet link with a trailing arrow
pinned to the bottom of the card:

1. "Find the opportunity" — "An AI readiness audit that looks at how your business actually runs, and comes back with a ranked, costed list of what's worth doing." — link "Readiness audits →" to the Services audit section.
2. "Build the thing" — "Automations and document processing that plug into the tools you already pay for. Live in weeks, not quarters." — link "What we build →" to the Services automation section.
3. "Make it stick" — "Hands-on training and clear documentation, so the work keeps paying off after we've gone." — link "Training & policy →" to the Services training section.

Section 3 — left-aligned heading and intro, then three cards:

- H2: "Sound familiar?"
- Intro: "You don't have an AI problem. You have a time problem, a staffing problem or an admin problem — and AI happens to be good at those."
- Card 1 — H3: "Everyone says we should be using AI" (keep the quotation marks in the heading) — "But nobody can tell you which bit of your business it should touch first, or what it costs once the free trial ends."
- Card 2 — H3: "We tried it and it fizzled out" (in quotation marks) — "Two people used it for a fortnight. Without a workflow, training and an owner, tools quietly go unused."
- Card 3 — H3: "We're worried about our data" (in quotation marks) — "Fair. Contracts, quotes and customer data shouldn't be pasted into random tools. There's a right way to do this."

Section 4 — centred closing call to action:

- H2: "Ready to find out if AI is worth it for you?"
- Intro: "A free, no-pressure 30-minute call. Bring your biggest time-waster and we'll tell you honestly whether AI can fix it."
- Buttons: primary "Get in touch" to Contact, plain grey "See pricing" to Pricing.

---

## PART 3 — Services page

Hero:

- H1: "What we actually do"
- Lede: "Every engagement starts with your business, not with a piece of technology. Most clients start with an audit, then pick one or two things to build."

Then one long prose column (about 66 characters per line) with four sections.
Each has an H2 with its own URL anchor, body paragraphs, a bulleted list with
small round violet bullets, and a final smaller muted-grey note line.

### H2 "AI Readiness Audit" (anchor: audit)

"A structured look at how work really flows through your business — where time goes, where things get retyped, where customers wait. We interview the people doing the work, not just the owner."

"You come away with a ranked list of opportunities, each with an honest estimate of effort, cost and hours saved, plus the ones we recommend you **don't** do." (bold the word "don't")

List:

- Discovery workshop with your team
- Review of your current tools, data and where it lives
- Opportunity map scored on value vs. effort
- Costed recommendations with realistic timelines
- 90-minute findings session to talk it through

Note: "Typically 1–2 weeks. You own the report outright — usable with us or with anyone else."

### H2 "Process Automation" (anchor: automation)

"The dull middle of a process — reading an email, pulling out the details, putting them in the right system, chasing when nothing comes back. Machines are good at this and people resent it."

"We connect the tools you already pay for and drop AI in only where it genuinely adds something: understanding messy human input, summarising, classifying, drafting."

List:

- Enquiry triage and routing straight from the inbox
- Quote and proposal drafting from your templates and price list
- Order, booking and job-sheet processing
- Automatic follow-ups and chasing
- Reporting packs built and sent on a schedule

Note: "Works with Microsoft 365, Google Workspace, Xero, QuickBooks, HubSpot, Pipedrive, Salesforce, Shopify, Monday, Trello, Slack, Teams — and most things with an API. Anything that reaches a customer gets a human approval step by default." (plain text only — do not add third-party logos)

### H2 "Document & Data Intelligence" (anchor: documents)

"Most small businesses sit on a mountain of PDFs, scans, emails and spreadsheets that nothing can search properly. We turn that into structured, usable data."

List:

- Supplier invoices and purchase orders read and pushed into your accounts package
- Contracts summarised with key dates, renewal terms and obligations extracted
- Site reports, survey forms and timesheets digitised from photos and scans
- Customer feedback and reviews grouped into themes you can act on
- Messy spreadsheets cleaned, de-duplicated and reconciled

Note: "We measure accuracy on a real sample of your documents before go-live, and set confidence thresholds so anything uncertain goes to a person."

### H2 "Team Training & Enablement" (anchor: training)

"Tools don't change a business; habits do. Our sessions are hands-on and role-specific — people work on their own real tasks and leave with things they'll use on Monday."

List:

- An introductory session for the whole team — what AI is good and bad at, in plain English
- Role-based workshops for sales, operations, finance and marketing
- A prompt library written around your business, not generic examples
- "What not to paste into a chatbot" — practical data safety
- Champion coaching, so one or two people internally can keep momentum going

Note: "Delivered online, or in person where that works better. Groups of up to 15 work best. You get a recording and a written playbook for new starters."

Closing centred call to action:

- H2: "Not sure which you need?"
- Intro: "That's the normal starting point. Book a free 30-minute call and we'll point you at the right one — even if it's none of them."
- Buttons: primary "Book a free call" to Contact, plain "See pricing" to Pricing.

---

## PART 4 — Pricing page

Hero:

- H1: "How we work"
- Lede: "No day-rate surprises. Every engagement is a fixed price, scoped and quoted before we start."

**Important: show no prices, no figures and no currency amounts anywhere on
this page.** The cards deliberately carry no numbers — do not invent any.

Three cards in a row. The middle one is emphasised with a 2px violet border and
a small violet pill badge reading "Most popular" above its heading. Each card
has an H3, a small muted term line, a bulleted list, then a full-width button at
the bottom.

1. "Readiness Audit" — term line: "One-off · 1–2 weeks"
   - Discovery workshop with your team
   - Ranked opportunity map
   - Costed recommendations
   - 90-minute findings session

   Full-width secondary button: "Enquire" to Contact, pre-selecting the audit enquiry type.

2. "Pilot Project" (badge "Most popular") — term line: "One-off · 3–6 weeks"
   - Everything in the audit
   - One working solution, built and live
   - Integration with your existing tools
   - Team training and documentation
   - 30 days of post-launch support

   Full-width primary button: "Enquire" to Contact, pre-selecting the pilot enquiry type.

3. "AI Partner" — term line: "Rolling monthly · cancel any time"
   - Your part-time AI lead
   - Continuous improvements & new builds
   - Monthly team clinic
   - Tooling reviews and cost control
   - Priority support

   Full-width secondary button: "Enquire" to Contact, pre-selecting the partner enquiry type.

Muted note below the cards: "Every engagement is quoted as a fixed price after a free call, so you know the number before anything starts. Quotes exclude VAT and any third-party software licences — licences stay in your own accounts, at cost, and we don't mark them up or resell them."

Next section:

- H2: "How an engagement works"
- Intro: "Four steps, no mystery."
- Four numbered step cards in a 2×2 grid on desktop, stacked on mobile. Each is
  a bordered white card with a small uppercase violet pill label, an H3 and a
  paragraph:
  - "STEP 01" / "Discover" / "A free 30-minute call, then a proper look at how work flows through your business — the bottlenecks, the double-handling, the things nobody enjoys doing."
  - "STEP 02" / "Prioritise" / "We rank the opportunities by value versus effort and agree what a win looks like in numbers: hours saved, response times, error rates."
  - "STEP 03" / "Pilot" / "We build the highest-value one first, in weeks not quarters, with a small group of your team using it for real work."
  - "STEP 04" / "Scale & hand over" / "Roll out to the wider team, train them, document it, and leave you able to run it without us. Ongoing support if you want it."

Closing centred call to action:

- H2: "Not sure which fits?"
- Intro: "Start with a free call and we'll tell you straight — including if the answer is "don't spend the money yet"."
- Buttons: primary "Book a free call" to Contact, plain "Read the FAQ" to FAQ.

---

## PART 5 — About page

Hero:

- H1: "Consultancy without the theatre"
- Lede: "Webb AI exists because the gap between what AI can do and what small businesses are actually getting from it is enormous — and most of what's sold into that gap is either overpriced or oversold."

Prose column:

**H2 "The short version"**

"Webb AI is a UK consultancy run by Jack Webb, working with small and medium-sized businesses that want AI to solve a real problem rather than tick a box."

"After 9 years working in software, the same pattern kept appearing: enormous enthusiasm about AI at the top of a business, no idea where to start in the middle of it, and quiet scepticism from the people who'd actually have to use the thing. Bridging those three is most of the job."

**H2 "What we believe"** — followed by five H3 subsections:

- "Start with the work, not the tool" — "Nobody needs "an AI strategy". They need quotes out faster, fewer evenings spent on invoices, enquiries answered before a competitor gets there. We start from the job to be done and work backwards. Sometimes the answer turns out to be a better spreadsheet, and we'll say so."
- "Small, fast, provable" — "Long discovery phases mostly protect the consultant. We'd rather have something working in a few weeks that you can judge honestly. If a pilot doesn't earn its keep, you've lost weeks, not a year's budget."
- "Your team has to want it" — "The fastest way to waste money on AI is to buy it for people who weren't asked. We involve the people doing the work from the first week, and we're straight with them about what changes. Adoption is not a training problem, it's a trust problem."
- "No lock-in" — "You own the accounts, the data, the configuration and the documentation. We write things down so that you can run them without us. Repeat work should be because you want more, not because you can't leave."
- "Honest about limits" — "AI models are confident even when they're wrong, they cost money per use, and they change under you. We design around that — approval steps where mistakes matter, cost monitoring from day one, and a plain answer when something isn't ready yet."

**H2 "Who we work with"**

"Typically UK businesses with roughly 5 to 250 staff, in professional services, trades and construction, e-commerce, manufacturing, property and recruitment. Common thread: a lot of paperwork, a busy inbox, and a team that's already at capacity."

"We're a good fit if you want a straight answer and a working result. We're a poor fit if you're after a large strategy deck, or if the goal is a press release."

**H2 "How we charge"**

"Fixed prices, agreed before work starts. Audits and pilots are one-off fees; ongoing support is a rolling monthly arrangement you can stop at any time. Third-party software licences are yours directly, at cost, in your own accounts — we don't mark them up or resell them."

Then an underlined violet link: "See pricing →" to the Pricing page.

Next section — H2 "How an engagement usually goes", with four step cards in a
2×2 grid, same style as the Pricing steps but labelled by time:

- "WEEK 0" / "Free call" / "Thirty minutes. You describe the problem; we say whether AI is the right tool and roughly what it would take."
- "WEEKS 1–2" / "Audit" / "We map the work, talk to your team and come back with a ranked, costed list of opportunities."
- "WEEKS 3–6" / "Pilot" / "We build the best one, put it in front of real users and measure it against the numbers we agreed."
- "ONGOING" / "Scale or stop" / "Roll it out and train the team, or stop and try something else. Either is a legitimate outcome."

Closing centred call to action:

- H2: "Have a problem in mind?"
- Intro: "Bring it to a free 30-minute call. Worst case, you get a second opinion that costs nothing."
- Buttons: primary "Book a free call" to Contact, plain "See what we do" to Services.

No photo of Jack, no team section, no client logos, no timeline graphic.

---

## PART 6 — FAQ page

Hero:

- H1: "Questions we get asked"
- Lede: "If yours isn't here, ask it on a free call — we'd rather answer it properly than leave you guessing."

Then ten collapsible accordion items in a single narrow column. Each is a
bordered white card; the question is bold dark text with a violet "+" on the
right that becomes "–" when open; all start closed; more than one can be open at
a time. Questions and answers, in this order:

1. "We're only a small team. Are we too small for this?" — "Almost certainly not. Small teams often see the biggest difference, because one person's admin day is a much larger share of total capacity. If AI genuinely won't pay for itself in your business, we'll tell you on the first call rather than sell you something."
2. "Do we need to replace our existing software?" — "No. We work with what you already have — your CRM, accounting package, inboxes, shared drives and spreadsheets. Ripping systems out is expensive and rarely necessary."
3. "What about our data and UK GDPR?" — "We start by agreeing what data may be used and where it may go. We favour tools with business terms that don't train on your data, keep personal data out of prompts wherever possible, and document the lawful basis and retention rules alongside anything we build. We're consultants, not solicitors — for regulated or high-risk processing we'll say so and work with your legal advisers."
4. "Will this put my staff out of a job?" — "That's not what we're here for, and it's rarely what happens. The realistic outcome is that the same team stops spending evenings on admin and gets time back for customers and the work that actually needs a human. We're upfront with your team about that from day one — buy-in matters more than technology."
5. "How quickly will we see something working?" — "An audit takes one to two weeks. A first pilot is typically live within three to six weeks of kick-off. We deliberately keep the first build small so you can judge it on results rather than promises."
6. "What does it cost to run afterwards?" — "AI tools charge per use, so running costs depend on volume. We estimate them during the audit, build in cost monitoring from day one, and tell you when a cheaper approach would do the same job. Licences stay in your own accounts at cost — we don't mark them up."
7. "What if the AI gets something wrong?" — "It will, occasionally — that's why anything customer-facing gets a human approval step until you're confident, and anything involving numbers gets confidence thresholds that route uncertain cases to a person. We design for being wrong rather than pretending it won't happen."
8. "Are we locked in to you?" — "No. You own the accounts, the data, the configuration and the documentation. We write things down so you can run them without us. Repeat work should be because you want more, not because you can't leave."
9. "Which industries do you work with?" — "Professional services, trades and construction, e-commerce and retail, manufacturing, property, and recruitment — anywhere with paperwork, quoting, or a busy inbox. The underlying problems are more similar than people expect."
10. "Do you work on site or remotely?" — "Both. Day-to-day build work is remote; discovery workshops and training tend to go better in a room, so we travel for those anywhere in the UK."

Closing centred call to action:

- H2: "Still have a question?"
- Intro: "Ask it directly. No charge, no obligation, no follow-up sequence."
- Buttons: primary "Get in touch" to Contact, plain "See what we do" to Services.

---

## PART 7 — Contact page

Hero:

- H1: "Let's have a proper conversation"
- Lede: "Tell us the thing that eats the most time in your business. We reply within one working day, usually with a couple of thoughts before we've even met."

Below it, a two-column layout (roughly 3:2, stacking on mobile). No map and no
address block — this business publishes no street address.

**Left column — enquiry form.** Fields, in this order and layout:

- A row of two: "Name *" (text, required, placeholder "Your full name") and "Company" (text, placeholder "Your business")
- A row of two: "Email *" (email, required, placeholder "you@yourbusiness.co.uk") and "Phone" (tel, placeholder "Optional")
- A row of two dropdowns:
  - "What's this about?" with options: A free introductory call / AI Readiness Audit / A pilot project / Ongoing AI support / Team training / Something else
  - "Team size" with options: Prefer not to say / 1–4 people / 5–20 people / 21–50 people / 51–250 people / 250+ people
- "What would you like to fix? *" — a six-row required textarea, placeholder: "For example: we spend two days a week turning site notes into quotes, and things get missed."
- A required consent checkbox, label: "I'm happy for Webb AI to use these details to reply to my enquiry."
- Full-width primary submit button: "Send enquiry"
- Muted note under the button: "We reply within one working day, Monday to Friday. No mailing list, no follow-up sequence."

Form behaviour: validate inline on submit — empty required fields get a red 2px
border and a red message underneath ("This field is required.", the email field
"Please enter a valid email address.", the checkbox "Please tick this box so we
can reply."); focus jumps to the first invalid field; the error clears as soon
as the user types. Include a hidden honeypot field named "website" for spam. On
success show a green banner: "Thanks — your message is on its way. We usually
reply within one working day."; on failure a red banner: "Sorry, something went
wrong sending that. Please email jack@webbai.co.uk directly." Send submissions
to jack@webbai.co.uk. The "What's this about?" dropdown should pre-select from
an ?enquiry= URL parameter (values: audit, pilot, partner) so the Pricing page
buttons land on the right option.

**Right column — four small stacked cards:**

1. "Prefer email?" — the underlined violet link "jack@webbai.co.uk" (mailto).
2. "Prefer to talk?" — the underlined violet link "+44 7495 753952" (tel), then a muted line "Mon–Fri, 9am–5.30pm".
3. "What happens next" — bulleted list: "We reply within one working day" / "A 30-minute call, no charge, no slides" / "A short written summary of what we'd suggest" / "You decide whether to go further".
4. "Where we work" — "Remotely across the UK, and on site where it helps — workshops and training tend to go better in a room."

---

## PART 8 — Privacy notice and 404

**Privacy notice** page, linked from the footer and reachable at /privacy, in
the same prose column style. H1 "Privacy notice", with these H2 sections in
order: Who we are · What we collect · Why we use it, and our lawful basis · Who
else sees it · Fonts and third-party requests · Where it's stored · How long we
keep it · Cookies · Your rights · Changes. Write it as a short, plain-English UK
GDPR notice for a sole-trader consultancy: the only data collected is what
people type into the contact form (name, company, email, phone, enquiry type,
team size, message); the lawful basis is a legitimate interest in replying to an
enquiry, plus the consent tick; data is used only to reply, never sold and never
added to a mailing list; enquiry emails sit in the business mailbox; the site
sets no cookies and runs no analytics or tracking; Google Fonts is the one
third-party request; enquiries are kept for around two years then deleted; and
list the UK GDPR rights (access, rectification, erasure, objection, and
complaint to the ICO) with jack@webbai.co.uk as the contact. Keep it factual —
do not invent a company number, ICO registration number or postal address.

**404 page**: same header and footer, a full-height violet-tinted hero with H1
"Page not found", lede "The link may be old, or we may have moved something.
Here's the way back.", and two buttons — primary "Back to the homepage" and
secondary "Get in touch".

---

## Final check

Before finishing, confirm: no images or icons anywhere except the "W" favicon;
no prices shown; no invented testimonials, clients, logos or statistics; British
spellings intact; nav order Home / Services / Pricing / About / FAQ / Contact;
the phone number +44 7495 753952 and email jack@webbai.co.uk in the footer of
every page; and every heading and paragraph reproduced word for word as
specified above.
