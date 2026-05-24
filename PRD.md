# PRD: Indian Legal Document Generator
## Product Name: LegalDocs.in
## Version: 1.0 | Date: May 2026

---

## 1. PRODUCT OVERVIEW

A free, instant, browser-based legal document generator for India. Users fill a simple form, click generate, and download a professionally formatted, legally compliant PDF — no signup, no payment, no backend.

**Tagline:** *"Create legal documents in 2 minutes. Free forever."*

---

## 2. TARGET AUDIENCE

- Tenants and landlords creating rent agreements
- Freelancers needing client contracts
- Employees writing resignation/experience letters
- Small business owners needing NDAs and partnership deeds
- Individuals needing affidavits for government purposes

---

## 3. MONETIZATION

- Google AdSense (primary)
- Legal/finance niche = highest AdSense RPM in India (₹400–₹800 per 1000 views)

---

## 4. PAGES & ROUTES

### Home Page (`/`)
- Hero: "Generate Legal Documents Instantly — Free"
- Search bar for document type
- Grid of all document categories with icons
- How it works (3 steps: Choose → Fill → Download)
- FAQ section for SEO
- Trust badges

### Document Pages (each is a standalone SEO page):
- `/rent-agreement` — Rent Agreement Generator
- `/nda` — Non-Disclosure Agreement Generator
- `/affidavit` — Affidavit Generator (with sub-types: name change, address proof, lost document, income, DOB)
- `/freelance-contract` — Freelance Agreement Generator
- `/employment-contract` — Employment Contract Generator
- `/resignation-letter` — Resignation Letter Generator
- `/legal-notice` — Legal Notice Generator
- `/power-of-attorney` — Power of Attorney Generator
- `/partnership-deed` — Partnership Deed Generator
- `/experience-letter` — Experience Letter Generator

### Each document page layout:
- LEFT PANEL: Smart form with all required fields, helpful placeholders
- RIGHT PANEL: Live preview of the document (updates in real-time as user types)
- "Download PDF" button — prominent, always visible (sticky)
- SEO content section below the tool (500 words explaining the document, when to use it, key clauses)

---

## 5. DOCUMENT FIELD SPECIFICATIONS

### Rent Agreement:
- Landlord: name, address, phone, Aadhaar (optional)
- Tenant: name, address, phone, Aadhaar (optional), number of occupants
- Property: full address, type (1BHK/2BHK/3BHK/Villa/Commercial), area in sqft
- Terms: start date, end date (default 11 months from start), monthly rent (₹), security deposit (₹, default 2× rent), maintenance responsibility (landlord/tenant/shared), utility bills (tenant/landlord), lock-in period (months), notice period (default 30 days)
- State selector (shows applicable stamp duty info)
- 2 witnesses: name + address each

### NDA:
- Disclosing Party: name, company, address
- Receiving Party: name, company, address
- Purpose of disclosure (text area)
- Type: Mutual / One-sided
- Confidentiality duration (1/2/3/5 years dropdown)
- Jurisdiction city
- Effective date

### Affidavit (with sub-type selector):
- Sub-types: General / Name Change / Address Proof / Lost Document / Income / Date of Birth
- Deponent: full name, father's name, age, full address, occupation
- Content auto-fills based on sub-type (editable)
- City, Date

### Freelance Agreement:
- Client: company name, address, contact person, email
- Freelancer: full name, address, PAN, GST number (optional)
- Project title
- Scope of work (text area)
- Deliverables (add multiple items)
- Start date, deadline
- Payment: total amount (₹), payment schedule (upfront/milestone/on completion)
- IP transfer to client on payment: Yes/No
- Confidentiality clause: Yes/No
- Notice period for termination (days)
- Jurisdiction city

### Resignation Letter:
- Employee: name, designation, department, employee ID
- Reporting manager: name, designation
- Company: name, address
- Date of resignation, last working day (auto-calculated from notice period)
- Notice period: 30/60/90/custom days
- Reason (optional): personal reasons / better opportunity / higher studies / health reasons / other
- Tone: Formal / Warm / Brief

### Experience Letter:
- Company: name, address, HR name, HR designation
- Employee: name, designation, department, employee ID
- Date of joining, last working date
- Performance comment (optional dropdown): excellent / good / satisfactory

---

## 6. DESIGN SPECIFICATIONS

### Color Palette:
- Primary: #1E3A5F (Deep Navy Blue — trust, legal authority)
- Secondary: #2563EB (Bright Blue — CTAs, links)
- Accent: #F59E0B (Amber — highlights)
- Background: #F8FAFC (Light gray)
- Card background: #FFFFFF
- Text: #0F172A (Near black)
- Muted text: #64748B

### Typography:
- Font family: Inter (import from Google Fonts)
- Heading sizes: 3xl, 2xl, xl, lg
- Body: base (16px)

### Layout:
- Desktop: Two-column (form left 45%, live preview right 55%)
- Mobile: Tab switcher — "Form" | "Preview" | "Download"
- Navigation: Simple top navbar with logo, document categories dropdown, "All Documents" link
- Footer: Links to all document types, about, privacy policy, disclaimer

### Key UX Rules:
- Zero signup — open page, fill, download. That's it.
- Live preview updates as user types (debounced 300ms)
- All inputs have helpful placeholder text (e.g., "e.g. Rajesh Kumar")
- "Download PDF" button is always visible — sticky on mobile
- Success toast: "Your document is ready! Downloading..."
- Loading spinner during PDF generation (< 3 seconds)
- AdSense ads placed: below hero, in sidebar (desktop), between form and preview (mobile) — tasteful, not intrusive

---

## 7. PDF OUTPUT SPECIFICATIONS

### All PDFs must have:
- Professional header with document title
- Company/party names prominently displayed
- Clean table-like layout for key terms
- Signature lines with Name / Date / Signature label
- Witness signature section (where applicable)
- Page numbers
- Footer: "Generated by LegalDocs.in | For informational purposes only"
- Font: Times New Roman or similar serif (professional/legal look)
- Margins: 1 inch all sides

---

## 8. SEO SPECIFICATIONS

### Each page must have:
- `<title>` tag: "[Document] Format India 2026 — Free PDF Generator | LegalDocs.in"
- `<meta name="description">`: 150-160 chars, unique per page
- Single `<h1>` per page
- FAQ schema (JSON-LD) with 5 questions per document page
- Article content below tool: 500-800 words
- Internal linking to related document types
- Visible "Last Updated: May 2026" on each page
- Breadcrumb navigation

### Home page target keywords:
- "legal document generator India free"
- "online legal document maker India"

### Document page target keywords (examples):
- "rent agreement format India 2026"
- "rent agreement generator free online"
- "NDA format India free download"
- "affidavit format India 2026"
- "resignation letter format India"

---

## 9. LEGAL DISCLAIMER

Displayed in footer and on every document page:
> "LegalDocs.in is not a law firm and does not provide legal advice. Documents generated are templates for informational purposes only. Stamp duty, registration fees, and legal requirements vary by state. Please consult a qualified legal professional before using any document officially."

---

## 10. TECH STACK

- **Framework:** Next.js 14 with App Router
- **Styling:** Tailwind CSS
- **PDF Generation:** jsPDF + html2canvas (100% client-side, no server)
- **Icons:** Lucide React
- **Fonts:** Inter via Google Fonts
- **Deployment:** Static export compatible (for Cloudflare Pages)
- **No backend, no database, no authentication**

---

## 11. PERFORMANCE TARGETS

- Lighthouse Performance: 90+
- First Contentful Paint: < 1.5s
- PDF generation time: < 3 seconds
- All pages mobile responsive

---

## 12. MANDATORY PAGES

- `/privacy-policy` — GDPR/DPDP Act compliant
- `/disclaimer` — "Not a law firm" disclaimer
- `/about` — About LegalDocs.in
- `/sitemap.xml` — auto-generated
- `/robots.txt` — allow all crawlers
- `/ads.txt` — for AdSense approval
