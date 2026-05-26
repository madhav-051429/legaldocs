export const metadata = {
  title: "Privacy Policy | LegalDocs.in",
  description: "Privacy policy for LegalDocs.in. Learn how we handle your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
      <h1>Privacy Policy</h1>
      <p>Last updated: May 2026</p>
      
      <h2>1. Information Collection</h2>
      <p>
        LegalDocs.in is designed to respect your privacy. We do not store, track, or save any of the personal information you enter into our document generation forms on our servers. All document generation happens strictly within your browser (client-side).
      </p>

      <h2>2. Local Storage & Cookies</h2>
      <p>
        We may use standard analytics tools (like Google Analytics) and advertising platforms (like Google AdSense) which may use cookies to serve relevant ads and track aggregated, non-personally identifiable usage statistics.
      </p>

      <h2>3. Third-Party Services</h2>
      <p>
        Since we display advertisements, third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.
      </p>

      <h2>4. Data Security</h2>
      <p>
        Because we do not transmit your form data to any backend server, your sensitive information (names, addresses, PAN numbers) remains entirely on your device. The generated PDFs are created locally on your computer/phone.
      </p>

      <h2>5. Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us at privacy@legaldocs.in.
      </p>
    </div>
  );
}
