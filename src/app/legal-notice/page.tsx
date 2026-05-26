import LegalNoticeGenerator from "./LegalNoticeGenerator";

export const metadata = {
  title: "Legal Notice Format India - Free PDF Generator",
  description: "Draft a legally sound Legal Notice for recovery of money, breach of contract, or defamation in 2 minutes.",
};

export default function LegalNoticePage() {
  return (
    <>
      <LegalNoticeGenerator />
      
      <article className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
        <h2>What is a Legal Notice?</h2>
        <p>A legal notice is a formal communication sent by a person or entity (the sender) to another (the recipient), informing them of an intent to undertake legal proceedings if a specific demand is not met.</p>
        
        <h3>When should you send one?</h3>
        <ul>
          <li><strong>Recovery of Money:</strong> Unpaid dues, bounced cheques (under Section 138 of the Negotiable Instruments Act).</li>
          <li><strong>Breach of Contract:</strong> Failure to perform contractual obligations.</li>
          <li><strong>Property Disputes:</strong> Eviction of tenants, disputes over property lines.</li>
          <li><strong>Defamation:</strong> Demanding an apology for false statements.</li>
        </ul>
        <p className="text-sm text-muted mt-8">Last Updated: May 2026</p>
      </article>
    </>
  );
}
