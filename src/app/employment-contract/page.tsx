import EmploymentContractGenerator from "./EmploymentContractGenerator";

export const metadata = {
  title: "Employment Contract Format India - Free PDF Generator",
  description: "Create a standard employment agreement. Define CTC, probation, and termination clauses instantly.",
};

export default function EmploymentContractPage() {
  return (
    <>
      <EmploymentContractGenerator />
      
      <article className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
        <h2>Employment Contract Overview</h2>
        <p>An employment contract outlines the terms of employment between an employer and an employee, ensuring both parties understand their rights and obligations.</p>
        <h3>Key Clauses</h3>
        <ul>
          <li><strong>Remuneration (CTC):</strong> Clear breakdown of salary.</li>
          <li><strong>Probation Period:</strong> Standard assessment period (usually 3 to 6 months).</li>
          <li><strong>Notice Period:</strong> Time required for resignation or termination.</li>
        </ul>
      </article>
    </>
  );
}
