import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar/>
      <div className="gradient-hero text-white py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Disclaimer</h1>
          <p className="text-blue-200 mt-1">Please read carefully before using any documents from LegalDocs.in</p>
        </div>
      </div>
      <div className="flex-1 max-w-4xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 prose prose-slate max-w-none">
          <h2>Not Legal Advice</h2>
          <p>LegalDocs.in is an online document template generator. We are <strong>not a law firm</strong> and do not provide legal advice. The documents, templates, and information available on this website are for <strong>general informational purposes only</strong> and do not constitute legal advice.</p>
          <h2>No Attorney-Client Relationship</h2>
          <p>Use of this website does not create an attorney-client relationship between you and LegalDocs.in or any of its operators.</p>
          <h2>Accuracy of Information</h2>
          <p>While we strive to keep our templates up-to-date with current Indian laws, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, or suitability of the information and templates for any purpose.</p>
          <h2>State-Specific Variations</h2>
          <p>Legal requirements, stamp duty rates, and registration requirements vary significantly by state in India. Users must verify applicable requirements in their specific state before executing any document.</p>
          <h2>Consult a Professional</h2>
          <p>For any legal matter of importance, we strongly recommend consulting a qualified legal professional licensed to practice in your jurisdiction before executing any document generated on this platform.</p>
          <h2>Last Updated</h2>
          <p>May 2026</p>
        </div>
      </div>
      <Footer/>
    </div>
  );
}
