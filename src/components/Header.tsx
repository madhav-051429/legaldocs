import Link from "next/link";
import { FileText, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            <FileText className="h-6 w-6 text-secondary" />
            <span>LegalDocs.in</span>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
            All Documents
          </Link>
          <Link href="/rent-agreement" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
            Rent Agreement
          </Link>
          <Link href="/nda" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
            NDA
          </Link>
          <Link href="/resignation-letter" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
            Resignation Letter
          </Link>
        </nav>

        <button className="md:hidden p-2 text-foreground">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}
