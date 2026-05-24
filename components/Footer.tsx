import Link from "next/link";
import { FileText, Shield, AlertCircle } from "lucide-react";

const docs = [
  { name: "Rent Agreement", href: "/rent-agreement" },
  { name: "NDA", href: "/nda" },
  { name: "Affidavit", href: "/affidavit" },
  { name: "Freelance Contract", href: "/freelance-contract" },
  { name: "Resignation Letter", href: "/resignation-letter" },
  { name: "Experience Letter", href: "/experience-letter" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-16">
      {/* Disclaimer Banner */}
      <div className="bg-amber-50 border-t-2 border-amber-400 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-start gap-2 text-sm text-amber-800">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <p>
            <strong>Disclaimer:</strong> LegalDocs.in is not a law firm and does not provide legal advice. All documents are templates for informational purposes only. Stamp duty and registration requirements vary by state. Please consult a qualified legal professional before using any document officially.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{background: "linear-gradient(135deg, #1E3A5F, #2563EB)"}}>
              <FileText className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-white">LegalDocs<span className="text-blue-400">.in</span></span>
          </div>
          <p className="text-sm leading-relaxed">Free, instant legal document generator for India. No signup. No payment. No complications.</p>
          <div className="flex items-center gap-1.5 mt-3 text-xs text-green-400">
            <Shield className="w-3.5 h-3.5" />
            <span>Trusted by 10,000+ users</span>
          </div>
        </div>

        {/* Documents */}
        <div>
          <h4 className="font-semibold text-white mb-3 text-sm">Documents</h4>
          <ul className="space-y-2">
            {docs.map((d) => (
              <li key={d.href}>
                <Link href={d.href} className="text-sm hover:text-white transition-colors">{d.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-semibold text-white mb-3 text-sm">Legal</h4>
          <ul className="space-y-2">
            <li><Link href="/disclaimer" className="text-sm hover:text-white transition-colors">Disclaimer</Link></li>
            <li><Link href="/privacy-policy" className="text-sm hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/about" className="text-sm hover:text-white transition-colors">About</Link></li>
          </ul>
          <p className="text-xs mt-6 text-slate-500">Last updated: May 2026<br/>Templates based on Indian Contract Act, 1872</p>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-600">
        © 2026 LegalDocs.in — For informational purposes only. Not legal advice.
      </div>
    </footer>
  );
}
