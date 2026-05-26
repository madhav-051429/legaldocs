export const metadata = {
  title: "About Us | LegalDocs.in",
  description: "Learn about LegalDocs.in, India's free legal document generator.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
      <h1>About LegalDocs.in</h1>
      
      <p className="lead text-xl text-muted font-medium">
        Our mission is simple: to make essential legal documents accessible, free, and completely hassle-free for every Indian.
      </p>

      <h2>The Problem</h2>
      <p>
        Getting a standard rent agreement, an NDA, or an affidavit usually involves finding a lawyer or a tout, paying unnecessary drafting fees, and waiting days for a simple template to be filled out. Alternatively, downloading Word templates online often results in formatting disasters and outdated legal clauses.
      </p>

      <h2>Our Solution</h2>
      <p>
        LegalDocs.in is a modern, browser-based tool that lets you generate professional, legally sound documents in under 2 minutes. 
      </p>
      <ul>
        <li><strong>100% Free:</strong> No paywalls, no premium tiers, no watermarks.</li>
        <li><strong>Privacy First:</strong> Our technology runs entirely in your browser. We do not send your sensitive data to any server. Your PDFs are generated locally on your device.</li>
        <li><strong>Instant Preview:</strong> See exactly what your document will look like as you type.</li>
        <li><strong>No Registration:</strong> We value your time. No need to create an account or verify your email.</li>
      </ul>

      <h2>Who is this for?</h2>
      <p>
        LegalDocs.in is built for landlords, tenants, freelancers, startup founders, HR professionals, and everyday citizens who need standard legal documents quickly and reliably.
      </p>

      <h2>Support Us</h2>
      <p>
        We keep this service free by displaying tasteful, unobtrusive advertisements. If you found our tool helpful, please consider sharing it with your friends and colleagues!
      </p>
    </div>
  );
}
