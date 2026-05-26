"use client";

import { useState } from "react";
import { FileText, Settings } from "lucide-react";
import PdfGenerator from "./PdfGenerator";

interface DocumentLayoutProps {
  title: string;
  formContent: React.ReactNode;
  previewContent: React.ReactNode;
  documentId: string;
}

export default function DocumentLayout({
  title,
  formContent,
  previewContent,
  documentId,
}: DocumentLayoutProps) {
  const [activeTab, setActiveTab] = useState<"form" | "preview">("form");

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-background">
      {/* Mobile Tabs */}
      <div className="md:hidden flex border-b bg-white sticky top-16 z-40">
        <button
          onClick={() => setActiveTab("form")}
          className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${
            activeTab === "form"
              ? "border-primary text-primary"
              : "border-transparent text-muted hover:text-foreground"
          }`}
        >
          <Settings className="w-4 h-4" />
          Edit Details
        </button>
        <button
          onClick={() => setActiveTab("preview")}
          className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${
            activeTab === "preview"
              ? "border-primary text-primary"
              : "border-transparent text-muted hover:text-foreground"
          }`}
        >
          <FileText className="w-4 h-4" />
          Preview
        </button>
      </div>

      {/* Left Panel: Form */}
      <div
        className={`w-full md:w-[45%] lg:w-[40%] bg-white border-r flex flex-col ${
          activeTab === "preview" ? "hidden md:flex" : "flex"
        }`}
      >
        <div className="p-6 border-b bg-slate-50">
          <h1 className="text-2xl font-bold text-foreground">{title}</h1>
          <p className="text-sm text-muted mt-1">
            Fill in the details below. The document will update automatically.
          </p>
        </div>
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {formContent}
        </div>
      </div>

      {/* Right Panel: Live Preview */}
      <div
        className={`w-full md:flex-1 bg-slate-100 flex flex-col relative ${
          activeTab === "form" ? "hidden md:flex" : "flex"
        }`}
      >
        <div className="md:hidden p-4 bg-white border-b sticky top-[112px] z-30 flex justify-end">
           <PdfGenerator documentId={documentId} filename={`${documentId}.pdf`} />
        </div>
        
        <div className="hidden md:flex absolute top-6 right-6 z-10">
           <PdfGenerator documentId={documentId} filename={`${documentId}.pdf`} />
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-12 flex justify-center custom-scrollbar">
          {/* A4 Paper Container */}
          <div className="w-full max-w-[210mm] min-h-[297mm] bg-white shadow-lg print-container relative">
             <div id={documentId} className="w-full h-full text-black bg-white p-[25.4mm]">
               {previewContent}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
