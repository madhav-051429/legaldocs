import Link from "next/link";
import { FileText } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 font-bold text-xl mb-4">
            <FileText className="h-6 w-6 text-accent" />
            <span>LegalDocs.in</span>
          </div>
          <p className="text-sm text-gray-300 max-w-md mb-4">
            Generate legal documents instantly. Free, professional, and secure. No signup required.
          </p>
          <p className="text-xs text-gray-400 max-w-md border-t border-gray-700 pt-4 mt-4">
            <strong>Disclaimer:</strong> LegalDocs.in is not a law firm and does not provide legal advice. Documents generated are templates for informational purposes only. Stamp duty, registration fees, and legal requirements vary by state. Please consult a qualified legal professional before using any document officially.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 text-white">Top Documents</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link href="/rent-agreement" className="hover:text-accent transition-colors">Rent Agreement</Link></li>
            <li><Link href="/nda" className="hover:text-accent transition-colors">Non-Disclosure Agreement</Link></li>
            <li><Link href="/freelance-contract" className="hover:text-accent transition-colors">Freelance Contract</Link></li>
            <li><Link href="/resignation-letter" className="hover:text-accent transition-colors">Resignation Letter</Link></li>
            <li><Link href="/affidavit" className="hover:text-accent transition-colors">Affidavit</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 text-white">Company</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
            <li><Link href="/disclaimer" className="hover:text-accent transition-colors">Full Disclaimer</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} LegalDocs.in. All rights reserved.</p>
      </div>
    </footer>
  );
}
