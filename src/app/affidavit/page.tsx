import AffidavitGenerator from "./AffidavitGenerator";

export const metadata = {
  title: "Affidavit Format India 2026 - Free PDF Generator",
  description: "Create a valid sworn affidavit in 2 minutes. General, Name Change, and Address Proof affidavits. Download PDF instantly.",
};

export default function AffidavitPage() {
  return (
    <>
      <AffidavitGenerator />
      
      <article className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
        <h2>What is an Affidavit?</h2>
        <p>
          An affidavit is a written sworn statement of fact voluntarily made by an affiant or deponent under an oath or affirmation administered by a person authorized to do so by law.
        </p>
        
        <h3>Common Types of Affidavits in India</h3>
        <ul>
          <li><strong>Name Change Affidavit:</strong> Required for officially changing your name in government records, passports, and bank accounts. Must be followed by a newspaper publication.</li>
          <li><strong>Address Proof Affidavit:</strong> Used when you don&apos;t have standard address proofs (like Aadhaar or passport) for your current residence.</li>
          <li><strong>General Affidavit:</strong> Used to declare facts under oath for miscellaneous legal or administrative purposes.</li>
        </ul>

        <h3>Execution Requirements</h3>
        <p>
          To be legally valid in India, an affidavit typically must be printed on non-judicial stamp paper of the appropriate value (usually ₹10 to ₹100 depending on the state) and notarized by an authorized Notary Public.
        </p>
        <p className="text-sm text-muted mt-8">Last Updated: May 2026</p>
      </article>
    </>
  );
}
