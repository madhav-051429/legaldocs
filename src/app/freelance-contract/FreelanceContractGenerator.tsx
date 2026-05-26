"use client";

import { useState } from "react";
import DocumentLayout from "@/components/DocumentLayout";

export default function FreelanceContractGenerator() {
  const [data, setData] = useState({
    freelancerName: "Neha Gupta",
    freelancerAddress: "12, Creative Enclave, Andheri West, Mumbai",
    clientName: "Startup Ventures LLP",
    clientAddress: "Block C, Tech Park, Koramangala, Bangalore",
    startDate: "01-06-2026",
    endDate: "30-08-2026",
    services: "design and develop a custom e-commerce website using Next.js and Shopify",
    compensation: "1,50,000",
    paymentTerms: "50% upfront, 50% upon completion",
    jurisdiction: "Mumbai",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formContent = (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Freelancer Details</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Freelancer / Agency Name</label>
          <input type="text" name="freelancerName" value={data.freelancerName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Full Address</label>
          <input type="text" name="freelancerAddress" value={data.freelancerAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Client Details</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Client / Company Name</label>
          <input type="text" name="clientName" value={data.clientName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Full Address</label>
          <input type="text" name="clientAddress" value={data.clientAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Project Scope & Timeline</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Description of Services</label>
          <textarea name="services" value={data.services} onChange={handleChange} rows={3} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. design and develop a custom e-commerce website..." />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Start Date</label>
            <input type="text" name="startDate" value={data.startDate} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="DD-MM-YYYY" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">End Date (Estimated)</label>
            <input type="text" name="endDate" value={data.endDate} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="DD-MM-YYYY" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Payment Terms</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Total Compensation (₹)</label>
          <input type="text" name="compensation" value={data.compensation} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Payment Schedule</label>
          <input type="text" name="paymentTerms" value={data.paymentTerms} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. 50% upfront, 50% on completion" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Jurisdiction City (For Disputes)</label>
          <input type="text" name="jurisdiction" value={data.jurisdiction} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>
    </form>
  );

  const previewContent = (
    <div className="font-[Times] text-sm leading-relaxed text-justify space-y-4">
      <h1 className="text-xl font-bold text-center underline mb-8">INDEPENDENT CONTRACTOR AGREEMENT</h1>
      
      <p>
        This Independent Contractor Agreement (the &quot;Agreement&quot;) is made and entered into on this <strong>{data.startDate || "[Start Date]"}</strong>, by and between:
      </p>
      
      <p>
        <strong>{data.clientName || "[Client Name]"}</strong>, located at {data.clientAddress || "[Client Address]"} (hereinafter referred to as the &quot;Client&quot;),
      </p>
      
      <div className="text-center font-bold">AND</div>
      
      <p>
        <strong>{data.freelancerName || "[Freelancer Name]"}</strong>, located at {data.freelancerAddress || "[Freelancer Address]"} (hereinafter referred to as the &quot;Contractor&quot;).
      </p>

      <h2 className="font-bold underline mt-6 mb-2">1. SERVICES PROVIDED</h2>
      <p>
        The Client hereby engages the Contractor, and the Contractor accepts such engagement, to provide the following services: <strong>{data.services || "[Description of Services]"}</strong> (the &quot;Services&quot;).
      </p>

      <h2 className="font-bold underline mt-6 mb-2">2. TERM OF AGREEMENT</h2>
      <p>
        The Contractor shall commence providing the Services on <strong>{data.startDate || "[Start Date]"}</strong> and shall complete the Services by approximately <strong>{data.endDate || "[End Date]"}</strong>, unless this Agreement is terminated earlier in accordance with its terms.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">3. COMPENSATION & PAYMENT TERMS</h2>
      <p>
        In consideration for the Services provided, the Client agrees to pay the Contractor a total compensation of <strong>₹{data.compensation || "[Amount]"}</strong>. Payment shall be made according to the following schedule: <strong>{data.paymentTerms || "[Payment Schedule]"}</strong>.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">4. INDEPENDENT CONTRACTOR STATUS</h2>
      <p>
        It is expressly understood that the Contractor is an independent contractor and not an employee, partner, or agent of the Client. The Contractor shall be responsible for all taxes arising from compensation paid under this Agreement.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">5. INTELLECTUAL PROPERTY RIGHTS</h2>
      <p>
        Upon receipt of full payment by the Client, the Contractor agrees that all work product produced under this Agreement shall be considered &quot;work made for hire&quot; and all intellectual property rights shall belong exclusively to the Client.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">6. CONFIDENTIALITY</h2>
      <p>
        The Contractor acknowledges that they may have access to the Client&#39;s confidential information and agrees not to disclose such information to any third party without prior written consent.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">7. GOVERNING LAW</h2>
      <p>
        This Agreement shall be governed by the laws of India. Any disputes arising out of this Agreement shall be subject to the exclusive jurisdiction of the courts located in <strong>{data.jurisdiction || "[Jurisdiction City]"}</strong>.
      </p>

      <div className="mt-16 pt-8 grid grid-cols-2 gap-8">
        <div>
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>Client Signature</strong><br />
          Name: {data.clientName || "[Client Name]"}
        </div>
        <div>
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>Contractor Signature</strong><br />
          Name: {data.freelancerName || "[Freelancer Name]"}
        </div>
      </div>
    </div>
  );

  return (
    <DocumentLayout 
      title="Freelance Contract Generator"
      formContent={formContent}
      previewContent={previewContent}
      documentId="freelance-contract"
    />
  );
}
