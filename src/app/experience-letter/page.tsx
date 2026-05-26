import ExperienceLetterGenerator from "./ExperienceLetterGenerator";

export const metadata = {
  title: "Experience Letter Format India - Free PDF Generator",
  description: "Create a professional work experience letter in 2 minutes. Free template for HR and employers.",
};

export default function ExperienceLetterPage() {
  return (
    <>
      <ExperienceLetterGenerator />
      
      <article className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
        <h2>What is an Experience Letter?</h2>
        <p>An experience letter is a formal document issued by an employer to an employee when they leave the organization. It certifies the employee&apos;s tenure, designation, and conduct during their time at the company.</p>
        
        <h3>Why is it needed?</h3>
        <ul>
          <li><strong>Background Verification:</strong> Future employers require it to verify work history.</li>
          <li><strong>Visa Applications:</strong> Often required by embassies as proof of professional experience.</li>
          <li><strong>Higher Education:</strong> Universities may ask for it when applying for postgraduate programs.</li>
        </ul>
        <p className="text-sm text-muted mt-8">Last Updated: May 2026</p>
      </article>
    </>
  );
}
