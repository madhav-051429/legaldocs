import FreelanceContractGenerator from "./FreelanceContractGenerator";

export const metadata = {
  title: "Freelance Contract Format India 2026 - Free PDF Generator",
  description: "Create a professional freelance agreement in 2 minutes. Clear terms, payment schedules, and IP rights. Download PDF instantly.",
};

export default function FreelanceContractPage() {
  return (
    <>
      <FreelanceContractGenerator />
      
      <article className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
        <h2>What is a Freelance Contract?</h2>
        <p>
          A freelance contract is a legally binding agreement between an independent contractor (the freelancer) and a client. It outlines the scope of work, payment terms, deadlines, and ownership of the final deliverables.
        </p>
        
        <h3>Why do freelancers need a contract?</h3>
        <ul>
          <li><strong>Scope Creep Prevention:</strong> Clearly defines exactly what work is included (and excluded).</li>
          <li><strong>Payment Security:</strong> Establishes when and how you get paid, including late fees.</li>
          <li><strong>IP Ownership:</strong> Clarifies whether the client owns the work immediately or only after full payment.</li>
        </ul>

        <h3>Key Elements Included</h3>
        <ul>
          <li><strong>Services to be Performed:</strong> Detailed description of the project.</li>
          <li><strong>Compensation:</strong> Fixed fee or hourly rate structure.</li>
          <li><strong>Confidentiality:</strong> Basic NDA provisions built-in.</li>
        </ul>
        <p className="text-sm text-muted mt-8">Last Updated: May 2026</p>
      </article>
    </>
  );
}
