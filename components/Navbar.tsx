"use client";
import Link from "next/link";
import { useState } from "react";
import { FileText, Menu, X, ChevronDown } from "lucide-react";

const documents = [
  { name: "Rent Agreement", href: "/rent-agreement" },
  { name: "NDA", href: "/nda" },
  { name: "Affidavit", href: "/affidavit" },
  { name: "Freelance Contract", href: "/freelance-contract" },
  { name: "Resignation Letter", href: "/resignation-letter" },
  { name: "Experience Letter", href: "/experience-letter" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background: "linear-gradient(135deg, #1E3A5F, #2563EB)"}}>
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg" style={{color: "#1E3A5F"}}>LegalDocs<span style={{color:"#2563EB"}}>.in</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                Documents <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>
              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50">
                  {documents.map((doc) => (
                    <Link
                      key={doc.href}
                      href={doc.href}
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      {doc.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/disclaimer" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Disclaimer</Link>
            <Link href="/rent-agreement" className="btn-primary text-sm py-2 px-4">
              Create Document
            </Link>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden p-2 rounded-lg hover:bg-slate-100" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-1">
          {documents.map((doc) => (
            <Link
              key={doc.href}
              href={doc.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700"
            >
              {doc.name}
            </Link>
          ))}
          <div className="pt-2">
            <Link href="/rent-agreement" className="block w-full text-center btn-primary text-sm py-2">
              Create Document
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
