import Link from "next/link";
import { FileText, Home, Briefcase, FileSignature, Shield, ScrollText, ChevronRight, Scale, Users, FileCheck, Building } from "lucide-react";

export const metadata = {
  title: "LegalDocs.in - Generate Legal Documents Instantly",
  description: "Free, instant, browser-based legal document generator for India. Create rent agreements, NDAs, and more in 2 minutes.",
};

const documents = [
  {
    title: "Rent Agreement",
    description: "Standard 11-month residential rental agreement",
    icon: Home,
    href: "/rent-agreement",
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Non-Disclosure (NDA)",
    description: "Protect your confidential business information",
    icon: Shield,
    href: "/nda",
    color: "bg-amber-100 text-amber-600",
  },
  {
    title: "Resignation Letter",
    description: "Professional resignation letter format",
    icon: FileSignature,
    href: "/resignation-letter",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Affidavit",
    description: "Name change, address proof, and general affidavits",
    icon: ScrollText,
    href: "/affidavit",
    color: "bg-rose-100 text-rose-600",
  },
  {
    title: "Freelance Contract",
    description: "Clear terms for freelance work and payments",
    icon: Briefcase,
    href: "/freelance-contract",
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Employment Contract",
    description: "Standard employment agreement with CTC & probation",
    icon: Users,
    href: "/employment-contract",
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "Legal Notice",
    description: "Notice for debt recovery or breach of contract",
    icon: Scale,
    href: "/legal-notice",
    color: "bg-red-100 text-red-600",
  },
  {
    title: "Power of Attorney",
    description: "General or special POA to authorize an agent",
    icon: FileCheck,
    href: "/power-of-attorney",
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Partnership Deed",
    description: "Define profit sharing and duties for your firm",
    icon: Building,
    href: "/partnership-deed",
    color: "bg-teal-100 text-teal-600",
  },
  {
    title: "Experience Letter",
    description: "Standard work experience certificate",
    icon: FileText,
    href: "/experience-letter",
    color: "bg-indigo-100 text-indigo-600",
  },
];

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="bg-primary text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Generate Legal Documents <span className="text-accent">Instantly</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Create professional, legally compliant documents for India in 2 minutes. Free forever. No signup required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="#documents"
              className="bg-accent hover:bg-amber-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg flex items-center gap-2"
            >
              Get Started <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-white px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-primary">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 text-secondary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-semibold text-xl mb-2">Choose Template</h3>
              <p className="text-muted">Select the legal document you need from our extensive library.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 text-secondary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-semibold text-xl mb-2">Fill the Details</h3>
              <p className="text-muted">Answer a few simple questions. Watch the document update live.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/20 text-accent rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-semibold text-xl mb-2">Download PDF</h3>
              <p className="text-muted">Get your professionally formatted PDF instantly. No payment needed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Documents Grid */}
      <section id="documents" className="py-20 bg-slate-50 px-4 flex-1">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-4 text-primary">Popular Documents</h2>
          <p className="text-center text-muted mb-12 max-w-2xl mx-auto">Select a document to start generating. All templates are drafted by legal experts and compliant with Indian laws.</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc, index) => (
              <Link 
                key={index} 
                href={doc.href}
                className="bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition-all hover:border-secondary group"
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${doc.color}`}>
                  <doc.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-secondary transition-colors">{doc.title}</h3>
                <p className="text-muted text-sm">{doc.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
