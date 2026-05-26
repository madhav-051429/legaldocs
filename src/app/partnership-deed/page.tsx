import PartnershipDeedGenerator from "./PartnershipDeedGenerator";

export const metadata = {
  title: "Partnership Deed Format India - Free PDF Generator",
  description: "Create a Partnership Deed online in 2 minutes. Define profit sharing, capital contribution, and duties for your business.",
};

export default function PartnershipDeedPage() {
  return (
    <>
      <PartnershipDeedGenerator />
      
      <article className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
        <h2>What is a Partnership Deed?</h2>
        <p>A Partnership Deed is a legal document that outlines the terms, conditions, and operational structure of a partnership business. It serves as a contract between the partners, clearly defining their roles, responsibilities, capital contributions, and profit-sharing ratios.</p>
        
        <h3>Why is it important?</h3>
        <ul>
          <li><strong>Prevents Disputes:</strong> Clear rules prevent misunderstandings between partners regarding money and responsibilities.</li>
          <li><strong>Business Registration:</strong> Required to register the firm with the Registrar of Firms and for opening a bank account in the firm&apos;s name.</li>
          <li><strong>Tax Purposes:</strong> Necessary for obtaining a PAN card for the partnership firm.</li>
        </ul>
        <p className="text-sm text-muted mt-8">Last Updated: May 2026</p>
      </article>
    </>
  );
}
