import NdaGenerator from "./NdaGenerator";

export const metadata = {
  title: "Non-Disclosure Agreement (NDA) Format India 2026 - Free PDF Generator",
  description: "Create a legally binding Non-Disclosure Agreement (NDA) in 2 minutes. Protect your business secrets with our free PDF generator.",
};

export default function NdaPage() {
  return (
    <>
      <NdaGenerator />
      
      {/* SEO Content Section */}
      <article className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
        <h2>What is a Non-Disclosure Agreement (NDA)?</h2>
        <p>
          A Non-Disclosure Agreement (NDA), also known as a confidentiality agreement, is a legally binding contract that establishes a confidential relationship between parties. The parties signing the agreement agree that sensitive information they may obtain will not be made available to any others.
        </p>
        
        <h3>Types of NDAs</h3>
        <ul>
          <li><strong>Unilateral (One-sided):</strong> Only one party is disclosing confidential information to the other.</li>
          <li><strong>Mutual (Two-sided):</strong> Both parties will be sharing confidential information with each other (e.g., during a merger or joint venture).</li>
        </ul>

        <h3>When should you use an NDA?</h3>
        <ul>
          <li>Pitching a business idea or invention to potential investors or partners.</li>
          <li>Sharing financial, marketing, and other proprietary business information with a prospective buyer.</li>
          <li>Providing access to proprietary source code or intellectual property to employees or contractors.</li>
        </ul>
        <p className="text-sm text-muted mt-8">Last Updated: May 2026</p>
      </article>
    </>
  );
}
