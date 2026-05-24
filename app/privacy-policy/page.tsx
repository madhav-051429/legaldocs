import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar/>
      <div className="gradient-hero text-white py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
          <p className="text-blue-200 mt-1">Last updated: May 2026</p>
        </div>
      </div>
      <div className="flex-1 max-w-4xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 prose prose-slate max-w-none">
          <h2>Data We Collect</h2>
          <p>LegalDocs.in processes all document data <strong>entirely in your browser</strong>. We do not send your form data (names, addresses, amounts) to any server. All PDF generation happens client-side using JavaScript.</p>
          <p>We may collect anonymized analytics data (page views, browser type) via Google Analytics to improve our service.</p>
          <h2>Cookies</h2>
          <p>We use cookies for Google Analytics and Google AdSense. These are standard cookies used by Google across the web. You can opt out via your browser settings or Google's opt-out tools.</p>
          <h2>Google AdSense</h2>
          <p>We use Google AdSense to display advertisements. Google may use cookies to serve ads based on your prior visits to this or other websites. You can opt out at <a href="https://www.google.com/settings/ads" target="_blank">Google Ad Settings</a>.</p>
          <h2>Your Data Rights (DPDP Act 2023)</h2>
          <p>Under India's Digital Personal Data Protection Act 2023, you have the right to access, correct, and delete any personal data we hold about you. Since we do not store your document data, there is nothing to delete from our servers.</p>
          <h2>Contact</h2>
          <p>For privacy concerns, please contact us at: privacy@legaldocs.in</p>
        </div>
      </div>
      <Footer/>
    </div>
  );
}
