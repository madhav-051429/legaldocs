import PowerOfAttorneyGenerator from "./PowerOfAttorneyGenerator";

export const metadata = {
  title: "Power of Attorney (POA) Format India - Free PDF Generator",
  description: "Create a General or Special Power of Attorney document instantly. Authorize someone to act on your behalf.",
};

export default function PowerOfAttorneyPage() {
  return (
    <>
      <PowerOfAttorneyGenerator />
      
      <article className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
        <h2>What is a Power of Attorney?</h2>
        <p>A Power of Attorney (POA) is a legal document where one person (the Principal) authorizes another person (the Agent or Attorney-in-Fact) to act on their behalf in legal, financial, or administrative matters.</p>
        
        <h3>General vs. Special POA</h3>
        <ul>
          <li><strong>General POA:</strong> Gives broad authorizations to the agent (e.g., managing all real estate or bank accounts).</li>
          <li><strong>Special POA:</strong> Grants authority only for a specific task (e.g., selling a specific property or registering a specific document).</li>
        </ul>
        <p className="text-sm text-muted mt-8">Last Updated: May 2026</p>
      </article>
    </>
  );
}
