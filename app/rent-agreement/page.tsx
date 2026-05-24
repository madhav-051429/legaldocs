"use client";
import { useState, useCallback, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Download, Eye, FileText, ChevronDown } from "lucide-react";

const STATES = ["Andhra Pradesh","Bihar","Delhi","Gujarat","Haryana","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Punjab","Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","West Bengal","Other"];
const PROPERTY_TYPES = ["1 BHK","2 BHK","3 BHK","4 BHK","Villa","Studio","Commercial","Other"];

interface FormData {
  landlordName: string; landlordAddress: string; landlordPhone: string;
  tenantName: string; tenantAddress: string; tenantPhone: string; occupants: string;
  propertyAddress: string; propertyType: string; propertyArea: string;
  state: string; startDate: string; endDate: string;
  monthlyRent: string; securityDeposit: string;
  maintenanceBy: string; utilitiesBy: string;
  lockIn: string; noticePeriod: string;
  witness1Name: string; witness1Address: string;
  witness2Name: string; witness2Address: string;
}

const defaultForm: FormData = {
  landlordName: "", landlordAddress: "", landlordPhone: "",
  tenantName: "", tenantAddress: "", tenantPhone: "", occupants: "1",
  propertyAddress: "", propertyType: "2 BHK", propertyArea: "",
  state: "Karnataka", startDate: "", endDate: "",
  monthlyRent: "", securityDeposit: "",
  maintenanceBy: "Tenant", utilitiesBy: "Tenant",
  lockIn: "3", noticePeriod: "1",
  witness1Name: "", witness1Address: "",
  witness2Name: "", witness2Address: "",
};

function Preview({ f }: { f: FormData }) {
  const start = f.startDate ? new Date(f.startDate).toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"}) : "[Start Date]";
  const end = f.endDate ? new Date(f.endDate).toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"}) : "[End Date]";
  const rent = f.monthlyRent ? `₹${Number(f.monthlyRent).toLocaleString("en-IN")}` : "[Rent Amount]";
  const deposit = f.securityDeposit ? `₹${Number(f.securityDeposit).toLocaleString("en-IN")}` : "[Deposit]";

  return (
    <div className="pdf-preview text-xs leading-relaxed" id="pdf-content">
      <h1 style={{fontSize:16,fontWeight:"bold",textAlign:"center",marginBottom:4}}>RENT AGREEMENT</h1>
      <div style={{textAlign:"center",marginBottom:12,fontSize:11,color:"#444"}}>
        (11-Month Tenancy Agreement)
      </div>
      <div style={{borderTop:"1.5px solid #000",marginBottom:12}}/>

      <p style={{marginBottom:10}}>
        This Rent Agreement is made and executed on <strong>{start}</strong> at <strong>{f.state || "[State]"}</strong>, between:
      </p>

      <div style={{marginBottom:10}}>
        <strong>LANDLORD (First Party):</strong><br/>
        {f.landlordName || "[Landlord Name]"}, residing at {f.landlordAddress || "[Landlord Address]"}{f.landlordPhone ? `, Contact: ${f.landlordPhone}` : ""}
      </div>
      <div style={{marginBottom:12}}>
        <strong>TENANT (Second Party):</strong><br/>
        {f.tenantName || "[Tenant Name]"}, residing at {f.tenantAddress || "[Tenant Address]"}{f.tenantPhone ? `, Contact: ${f.tenantPhone}` : ""}<br/>
        Number of occupants: {f.occupants}
      </div>

      <div style={{borderTop:"1px solid #ccc",marginBottom:10}}/>
      <strong>PROPERTY DETAILS:</strong>
      <p style={{marginTop:4,marginBottom:10}}>
        The Landlord agrees to let out the property — a <strong>{f.propertyType}</strong>{f.propertyArea ? ` (${f.propertyArea} sq.ft.)` : ""} located at <strong>{f.propertyAddress || "[Property Address]"}</strong> — to the Tenant for residential purposes only.
      </p>

      <div style={{borderTop:"1px solid #ccc",marginBottom:10}}/>
      <strong>TERMS & CONDITIONS:</strong>

      <div style={{marginTop:8}}>
        <p><strong>1. Tenure:</strong> This agreement is valid for a period of 11 (eleven) months commencing from <strong>{start}</strong> to <strong>{end}</strong>.</p>
        <p style={{marginTop:6}}><strong>2. Rent:</strong> The monthly rent is <strong>{rent}</strong>, payable on or before the 5th of every month via bank transfer / cheque / UPI.</p>
        <p style={{marginTop:6}}><strong>3. Security Deposit:</strong> The Tenant shall pay a refundable security deposit of <strong>{deposit}</strong>, which shall be returned at the end of the tenancy subject to deductions for damages if any.</p>
        <p style={{marginTop:6}}><strong>4. Maintenance:</strong> Monthly maintenance charges shall be paid by the <strong>{f.maintenanceBy}</strong>.</p>
        <p style={{marginTop:6}}><strong>5. Utilities:</strong> Electricity, water, and other utility bills shall be paid by the <strong>{f.utilitiesBy}</strong>.</p>
        <p style={{marginTop:6}}><strong>6. Lock-in Period:</strong> Neither party shall terminate this agreement during the first <strong>{f.lockIn} month(s)</strong> from the commencement date.</p>
        <p style={{marginTop:6}}><strong>7. Notice Period:</strong> Either party may terminate this agreement after the lock-in period by giving <strong>{f.noticePeriod} month(s)</strong> written notice.</p>
        <p style={{marginTop:6}}><strong>8. Use of Premises:</strong> The Tenant shall use the premises solely for residential purposes and shall not sublet without written consent.</p>
        <p style={{marginTop:6}}><strong>9. Repairs:</strong> The Landlord shall be responsible for major structural repairs. The Tenant shall maintain the property in good condition and bear the cost of minor repairs.</p>
        <p style={{marginTop:6}}><strong>10. Governing Law:</strong> This agreement is governed by the laws of India applicable in the state of {f.state || "[State]"}.</p>
      </div>

      <div style={{borderTop:"1px solid #ccc",marginTop:16,marginBottom:12}}/>
      <p style={{textAlign:"center",fontSize:11,marginBottom:16}}>IN WITNESS WHEREOF, the parties have signed this agreement on the date mentioned above.</p>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:40,marginTop:8}}>
        <div>
          <div style={{borderTop:"1px solid #000",paddingTop:4}}>
            <div>{f.landlordName || "________________________"}</div>
            <div style={{fontSize:10,color:"#444"}}>Landlord (First Party)</div>
          </div>
        </div>
        <div>
          <div style={{borderTop:"1px solid #000",paddingTop:4}}>
            <div>{f.tenantName || "________________________"}</div>
            <div style={{fontSize:10,color:"#444"}}>Tenant (Second Party)</div>
          </div>
        </div>
      </div>

      <div style={{marginTop:20}}>
        <strong style={{fontSize:11}}>WITNESSES:</strong>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:40,marginTop:12}}>
          <div>
            <div style={{borderTop:"1px solid #000",paddingTop:4}}>
              <div>{f.witness1Name || "________________________"}</div>
              <div style={{fontSize:10,color:"#444"}}>{f.witness1Address || "Witness 1"}</div>
            </div>
          </div>
          <div>
            <div style={{borderTop:"1px solid #000",paddingTop:4}}>
              <div>{f.witness2Name || "________________________"}</div>
              <div style={{fontSize:10,color:"#444"}}>{f.witness2Address || "Witness 2"}</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{marginTop:20,borderTop:"1px solid #ccc",paddingTop:8,fontSize:10,color:"#888",textAlign:"center"}}>
        Generated by LegalDocs.in | For informational purposes only | Not legal advice
      </div>
    </div>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
    </div>
  );
}

export default function RentAgreementPage() {
  const [form, setForm] = useState<FormData>(defaultForm);
  const [activeTab, setActiveTab] = useState<"form"|"preview">("form");
  const [downloading, setDownloading] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const set = useCallback((key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [key]: e.target.value }));
  }, []);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const { default: jsPDF } = await import("jspdf");
      const { default: html2canvas } = await import("html2canvas");
      const el = document.getElementById("pdf-content");
      if (!el) return;
      const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: "#fff" });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      let heightLeft = pdfHeight;
      let position = 0;
      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
      heightLeft -= pdf.internal.pageSize.getHeight();
      while (heightLeft > 0) {
        position = heightLeft - pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
        heightLeft -= pdf.internal.pageSize.getHeight();
      }
      pdf.save(`Rent_Agreement_${form.landlordName || "LegalDocs"}.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  const inputClass = "input-field";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Page Header */}
      <div className="gradient-hero text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-blue-200 text-sm mb-2">
            <span>Home</span><span>/</span><span>Rent Agreement</span>
          </div>
          <h1 className="text-3xl font-bold">Rent Agreement Generator</h1>
          <p className="text-blue-200 mt-1">Free 11-month tenancy agreement — fill in your details and download PDF instantly</p>
        </div>
      </div>

      {/* Mobile tab switcher */}
      <div className="md:hidden flex border-b border-slate-200 bg-white sticky top-16 z-40">
        {(["form","preview"] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-sm font-medium capitalize transition-colors ${activeTab === tab ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-500"}`}>
            {tab === "form" ? "Fill Form" : "Preview"}
          </button>
        ))}
      </div>

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

        {/* FORM */}
        <div className={`space-y-5 ${activeTab === "preview" ? "hidden md:block" : ""}`}>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><FileText className="w-4 h-4 text-blue-600"/>Landlord Details</h2>
            <div className="space-y-3">
              <Field label="Full Name *" id="lName"><input id="lName" className={inputClass} placeholder="e.g. Rajesh Kumar" value={form.landlordName} onChange={set("landlordName")}/></Field>
              <Field label="Full Address *" id="lAddr"><input id="lAddr" className={inputClass} placeholder="Full address with city, pincode" value={form.landlordAddress} onChange={set("landlordAddress")}/></Field>
              <Field label="Phone Number" id="lPhone"><input id="lPhone" className={inputClass} placeholder="e.g. 9876543210" value={form.landlordPhone} onChange={set("landlordPhone")}/></Field>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><FileText className="w-4 h-4 text-green-600"/>Tenant Details</h2>
            <div className="space-y-3">
              <Field label="Full Name *" id="tName"><input id="tName" className={inputClass} placeholder="e.g. Priya Sharma" value={form.tenantName} onChange={set("tenantName")}/></Field>
              <Field label="Current Address *" id="tAddr"><input id="tAddr" className={inputClass} placeholder="Tenant's current address" value={form.tenantAddress} onChange={set("tenantAddress")}/></Field>
              <Field label="Phone Number" id="tPhone"><input id="tPhone" className={inputClass} placeholder="e.g. 9123456789" value={form.tenantPhone} onChange={set("tenantPhone")}/></Field>
              <Field label="Number of Occupants" id="occ">
                <input id="occ" type="number" min="1" className={inputClass} value={form.occupants} onChange={set("occupants")}/>
              </Field>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><FileText className="w-4 h-4 text-purple-600"/>Property Details</h2>
            <div className="space-y-3">
              <Field label="Property Address *" id="pAddr"><input id="pAddr" className={inputClass} placeholder="Full property address" value={form.propertyAddress} onChange={set("propertyAddress")}/></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Property Type" id="pType">
                  <select id="pType" className={inputClass} value={form.propertyType} onChange={set("propertyType")}>
                    {PROPERTY_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </Field>
                <Field label="Area (sq.ft.)" id="pArea"><input id="pArea" className={inputClass} placeholder="e.g. 1000" value={form.propertyArea} onChange={set("propertyArea")}/></Field>
              </div>
              <Field label="State *" id="state">
                <select id="state" className={inputClass} value={form.state} onChange={set("state")}>
                  {STATES.map(s => <option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><FileText className="w-4 h-4 text-orange-600"/>Agreement Terms</h2>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Start Date *" id="sDate"><input id="sDate" type="date" className={inputClass} value={form.startDate} onChange={set("startDate")}/></Field>
                <Field label="End Date *" id="eDate"><input id="eDate" type="date" className={inputClass} value={form.endDate} onChange={set("endDate")}/></Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Monthly Rent (₹) *" id="rent"><input id="rent" type="number" className={inputClass} placeholder="e.g. 15000" value={form.monthlyRent} onChange={set("monthlyRent")}/></Field>
                <Field label="Security Deposit (₹) *" id="dep"><input id="dep" type="number" className={inputClass} placeholder="e.g. 30000" value={form.securityDeposit} onChange={set("securityDeposit")}/></Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Maintenance by" id="maint">
                  <select id="maint" className={inputClass} value={form.maintenanceBy} onChange={set("maintenanceBy")}>
                    {["Tenant","Landlord","Shared"].map(v=><option key={v}>{v}</option>)}
                  </select>
                </Field>
                <Field label="Utilities by" id="util">
                  <select id="util" className={inputClass} value={form.utilitiesBy} onChange={set("utilitiesBy")}>
                    {["Tenant","Landlord","Shared"].map(v=><option key={v}>{v}</option>)}
                  </select>
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Lock-in Period (months)" id="lock"><input id="lock" type="number" min="0" max="11" className={inputClass} value={form.lockIn} onChange={set("lockIn")}/></Field>
                <Field label="Notice Period (months)" id="notice"><input id="notice" type="number" min="1" className={inputClass} value={form.noticePeriod} onChange={set("noticePeriod")}/></Field>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><FileText className="w-4 h-4 text-slate-500"/>Witness Details</h2>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Witness 1 Name" id="w1n"><input id="w1n" className={inputClass} placeholder="Witness 1 name" value={form.witness1Name} onChange={set("witness1Name")}/></Field>
                <Field label="Witness 1 Address" id="w1a"><input id="w1a" className={inputClass} placeholder="Address" value={form.witness1Address} onChange={set("witness1Address")}/></Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Witness 2 Name" id="w2n"><input id="w2n" className={inputClass} placeholder="Witness 2 name" value={form.witness2Name} onChange={set("witness2Name")}/></Field>
                <Field label="Witness 2 Address" id="w2a"><input id="w2a" className={inputClass} placeholder="Address" value={form.witness2Address} onChange={set("witness2Address")}/></Field>
              </div>
            </div>
          </div>

          <button onClick={handleDownload} disabled={downloading}
            className="w-full btn-primary flex items-center justify-center gap-2 py-3 text-base">
            {downloading ? "Generating PDF..." : <><Download className="w-5 h-5"/> Download Rent Agreement PDF</>}
          </button>
        </div>

        {/* PREVIEW */}
        <div className={`md:sticky md:top-20 ${activeTab === "form" ? "hidden md:block" : ""}`}>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Eye className="w-4 h-4"/>Live Preview
              </div>
              <button onClick={handleDownload} disabled={downloading}
                className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700">
                <Download className="w-4 h-4"/>
                {downloading ? "Generating..." : "Download PDF"}
              </button>
            </div>
            <div ref={previewRef} className="overflow-auto max-h-[75vh]">
              <Preview f={form} />
            </div>
          </div>

          {/* Stamp Duty Info */}
          <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm">
            <div className="font-semibold text-amber-800 mb-1">📋 Stamp Duty Info — {form.state}</div>
            <div className="text-amber-700 text-xs leading-relaxed">
              {form.state === "Maharashtra" && "Stamp duty: 0.25% of annual rent + deposit. Use e-stamping at IGR Maharashtra portal."}
              {form.state === "Karnataka" && "Stamp duty: ₹500 fixed for 11-month residential agreements. E-stamp at Kaveri portal."}
              {form.state === "Delhi" && "Stamp duty: 2% of average annual rent. Use e-stamping at SHCIL or Stock Holding portals."}
              {form.state === "Tamil Nadu" && "Stamp duty: 1% of total rent + deposit. Available at e-GRAS portal."}
              {form.state === "Telangana" && "Stamp duty: ₹500 for residential agreements under 11 months. Use IGRS Telangana portal."}
              {form.state === "Uttar Pradesh" && "Stamp duty: 4% of annual rent. Use Stamp & Registration Dept UP portal."}
              {!["Maharashtra","Karnataka","Delhi","Tamil Nadu","Telangana","Uttar Pradesh"].includes(form.state) && "Please check your state's official stamp duty department website for current rates."}
            </div>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-xl font-bold mb-3" style={{color:"#1E3A5F"}}>About Rent Agreements in India</h2>
        <div className="prose prose-slate max-w-none text-sm leading-relaxed text-slate-600 space-y-3">
          <p>A rent agreement (also called a rental agreement or tenancy agreement) is a legal contract between a landlord and tenant that defines the terms of tenancy. In India, most rental agreements are created for 11 months to avoid mandatory registration under the Registration Act 1908, which is required for agreements exceeding 12 months.</p>
          <p><strong>Key clauses in a valid rent agreement include:</strong> monthly rent amount, security deposit, lock-in period, notice period for termination, maintenance responsibilities, and permitted use of the property.</p>
          <p><strong>Is stamp paper required?</strong> Yes. The agreement should be executed on non-judicial stamp paper. The required stamp duty value varies by state — for example, Karnataka charges ₹500 for residential agreements, while Maharashtra charges 0.25% of annual rent.</p>
          <p><strong>Registration:</strong> While 11-month agreements are exempt from mandatory registration, registering your agreement provides stronger legal protection in case of disputes. Many states now offer online e-registration.</p>
          <p>Last updated: May 2026. Templates based on Transfer of Property Act 1882 and applicable state Rent Control Acts.</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
