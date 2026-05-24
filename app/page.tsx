import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  FileText, Home, Users, Briefcase, LogOut, Award,
  Gavel, Key, Handshake, ArrowRight, CheckCircle, Zap, Shield, Download
} from "lucide-react";

export const metadata: Metadata = {
  title: "LegalDocs.in — Free Indian Legal Document Generator | Instant PDF Download",
  description: "Generate legally compliant Indian documents instantly — rent agreements, NDAs, affidavits, freelance contracts, resignation letters & more. Free, no signup required.",
};

const documents = [
  {
    icon: Home,
    title: "Rent Agreement",
    description: "11-month tenancy agreement with all standard clauses. State-wise stamp duty info included.",
    href: "/rent-agreement",
    color: "bg-blue-50 text-blue-600",
    tag: "Most Popular",
  },
  {
    icon: Shield,
    title: "NDA",
    description: "Non-disclosure agreement for business partnerships, employees, and freelancers.",
    href: "/nda",
    color: "bg-purple-50 text-purple-600",
    tag: "",
  },
  {
    icon: FileText,
    title: "Affidavit",
    description: "Sworn declarations for name change, address proof, lost documents, income proof & more.",
    href: "/affidavit",
    color: "bg-green-50 text-green-600",
    tag: "6 Types",
  },
  {
    icon: Briefcase,
    title: "Freelance Contract",
    description: "Protect your work with a proper freelance agreement covering scope, payment & IP.",
    href: "/freelance-contract",
    color: "bg-orange-50 text-orange-600",
    tag: "",
  },
  {
    icon: LogOut,
    title: "Resignation Letter",
    description: "Professional resignation letters in formal, warm, or brief tone. Auto-calculates last day.",
    href: "/resignation-letter",
    color: "bg-red-50 text-red-600",
    tag: "",
  },
  {
    icon: Award,
    title: "Experience Letter",
    description: "Company experience letters for employees — professional letterhead style PDF.",
    href: "/experience-letter",
    color: "bg-teal-50 text-teal-600",
    tag: "",
  },
];

const steps = [
  { icon: FileText, title: "Choose Document", desc: "Select from 10+ legal document templates" },
  { icon: Zap, title: "Fill the Form", desc: "Enter your details in our smart guided form" },
  { icon: Download, title: "Download PDF", desc: "Instantly download a professional PDF — free" },
];

const faqs = [
  {
    q: "Are these documents legally valid in India?",
    a: "Yes. All templates are based on Indian laws (Indian Contract Act 1872, Transfer of Property Act 1882, etc.). However, for official use, you may need stamp paper and/or registration depending on your state. Always consult a lawyer for high-stakes matters.",
  },
  {
    q: "Is this completely free? Any hidden charges?",
    a: "100% free. No signup, no credit card, no watermarks. We earn from Google AdSense ads on the site.",
  },
  {
    q: "Do I need to register my rent agreement?",
    a: "Agreements for 11 months or less don't require mandatory registration under the Registration Act 1908 — but registration is recommended. Agreements over 12 months must be registered.",
  },
  {
    q: "How do I add a stamp paper to my document?",
    a: "Print the generated PDF on non-judicial stamp paper of the appropriate value (varies by state). Alternatively, use e-stamping services available in most states.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Free • No Signup • Instant PDF Download</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            Generate Legal Documents
            <br />
            <span className="text-amber-400">Instantly — Free</span>
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Rent agreements, NDAs, affidavits, freelance contracts & more. 
            Fill the form → Download PDF. Done in 2 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/rent-agreement" className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all shadow-lg">
              Create Rent Agreement <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="#documents" className="inline-flex items-center gap-2 bg-white/10 border border-white/30 backdrop-blur px-6 py-3 rounded-xl hover:bg-white/20 transition-all">
              All Documents
            </Link>
          </div>
          <div className="flex items-center justify-center gap-6 mt-10 text-sm text-blue-200">
            {["10,000+ documents generated", "100% Free forever", "No registration needed"].map((t) => (
              <div key={t} className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-2" style={{color:"#1E3A5F"}}>How It Works</h2>
          <p className="text-center text-slate-500 mb-10">3 simple steps. No complications.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white relative" style={{background: "linear-gradient(135deg, #1E3A5F, #2563EB)"}}>
                  <step.icon className="w-6 h-6" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-amber-400 rounded-full text-xs font-bold text-white flex items-center justify-center">{i + 1}</span>
                </div>
                <h3 className="font-semibold text-slate-800 mb-1">{step.title}</h3>
                <p className="text-slate-500 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Document Grid */}
      <section id="documents" className="py-14 px-4" style={{background:"#F8FAFC"}}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-2" style={{color:"#1E3A5F"}}>Choose Your Document</h2>
          <p className="text-center text-slate-500 mb-10">All documents based on Indian law. Updated May 2026.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc) => (
              <Link key={doc.href} href={doc.href} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 card-hover group">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${doc.color}`}>
                    <doc.icon className="w-6 h-6" />
                  </div>
                  {doc.tag && (
                    <span className="text-xs bg-amber-100 text-amber-700 font-semibold px-2 py-1 rounded-full">{doc.tag}</span>
                  )}
                </div>
                <h3 className="font-semibold text-slate-800 mb-2 group-hover:text-blue-700 transition-colors">{doc.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{doc.description}</p>
                <div className="flex items-center gap-1 text-sm font-medium text-blue-600">
                  Generate Free <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-2" style={{color:"#1E3A5F"}}>Frequently Asked Questions</h2>
          <p className="text-center text-slate-500 mb-10">Everything you need to know.</p>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-slate-200 rounded-xl p-5">
                <h3 className="font-semibold text-slate-800 mb-2">{faq.q}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 px-4 gradient-hero text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to create your document?</h2>
          <p className="text-blue-200 mb-6">Free, instant, and no signup required. Download your PDF in minutes.</p>
          <Link href="/rent-agreement" className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition-all shadow-lg">
            Get Started — It&apos;s Free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
