import RentAgreementGenerator from "./RentAgreementGenerator";

export const metadata = {
  title: "Rent Agreement Format India 2026 - Free PDF Generator | LegalDocs.in",
  description: "Create a legally valid rent agreement in 2 minutes. Free online rent agreement generator for India. Download PDF instantly.",
};

export default function RentAgreementPage() {
  return (
    <>
      <RentAgreementGenerator />
      
      {/* SEO Content Section */}
      <article className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
        <h2>What is a Rent Agreement?</h2>
        <p>
          A rent agreement is a legal document that outlines the terms and conditions under which a property is leased by a landlord to a tenant. In India, an 11-month rent agreement is the standard practice to avoid the mandatory registration required by the Registration Act, 1908, for leases exceeding 12 months.
        </p>
        
        <h3>Why do you need one?</h3>
        <ul>
          <li><strong>Legal Protection:</strong> Protects both the landlord and the tenant in case of disputes.</li>
          <li><strong>Address Proof:</strong> Accepted as valid address proof for passports, bank accounts, and Aadhaar.</li>
          <li><strong>Clarity of Terms:</strong> Clearly defines rent, maintenance, lock-in period, and notice period.</li>
        </ul>

        <h3>Important Clauses to Include</h3>
        <ul>
          <li><strong>Lock-in Period:</strong> The minimum duration before which neither party can terminate the agreement.</li>
          <li><strong>Notice Period:</strong> The advance notice required before vacating (usually 1 or 2 months).</li>
          <li><strong>Security Deposit:</strong> The refundable amount paid upfront (usually 2 to 10 months of rent, depending on the city).</li>
        </ul>
        <p className="text-sm text-muted mt-8">Last Updated: May 2026</p>
      </article>
    </>
  );
}
