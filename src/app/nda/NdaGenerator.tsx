"use client";

import { useState } from "react";
import DocumentLayout from "@/components/DocumentLayout";

export default function NdaGenerator() {
  const [data, setData] = useState({
    disclosingPartyName: "Tech Innovations Pvt Ltd",
    disclosingPartyAddress: "1st Floor, Tech Park, Whitefield, Bangalore",
    receivingPartyName: "John Doe",
    receivingPartyAddress: "Plot 42, Startup Hub, HSR Layout, Bangalore",
    effectiveDate: "01-06-2026",
    purpose: "evaluating a potential business partnership regarding AI software development",
    duration: "2",
    jurisdiction: "Bangalore",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formContent = (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Disclosing Party</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Company / Individual Name</label>
          <input type="text" name="disclosingPartyName" value={data.disclosingPartyName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Full Address</label>
          <input type="text" name="disclosingPartyAddress" value={data.disclosingPartyAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Receiving Party</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Company / Individual Name</label>
          <input type="text" name="receivingPartyName" value={data.receivingPartyName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Full Address</label>
          <input type="text" name="receivingPartyAddress" value={data.receivingPartyAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Agreement Terms</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Purpose of Disclosure</label>
          <textarea name="purpose" value={data.purpose} onChange={handleChange} rows={3} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. evaluating a potential business partnership..." />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Effective Date</label>
            <input type="text" name="effectiveDate" value={data.effectiveDate} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="DD-MM-YYYY" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Duration (Years)</label>
            <select name="duration" value={data.duration} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none bg-white">
              <option value="1">1 Year</option>
              <option value="2">2 Years</option>
              <option value="3">3 Years</option>
              <option value="5">5 Years</option>
              <option value="10">10 Years</option>
            </select>
          </div>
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
      <h1 className="text-xl font-bold text-center underline mb-8">NON-DISCLOSURE AGREEMENT</h1>
      
      <p>
        This Non-Disclosure Agreement (the &quot;Agreement&quot;) is entered into on this <strong>{data.effectiveDate || "[Effective Date]"}</strong> (the &quot;Effective Date&quot;), by and between:
      </p>
      
      <p>
        <strong>{data.disclosingPartyName || "[Disclosing Party Name]"}</strong>, located at {data.disclosingPartyAddress || "[Disclosing Party Address]"} (hereinafter referred to as the &quot;Disclosing Party&quot;).
      </p>
      
      <div className="text-center font-bold">AND</div>
      
      <p>
        <strong>{data.receivingPartyName || "[Receiving Party Name]"}</strong>, located at {data.receivingPartyAddress || "[Receiving Party Address]"} (hereinafter referred to as the &quot;Receiving Party&quot;).
      </p>
      
      <p>
        The Disclosing Party and the Receiving Party may collectively be referred to as the &quot;Parties&quot; and individually as a &quot;Party&quot;.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">1. PURPOSE</h2>
      <p>
        The Disclosing Party intends to disclose Confidential Information to the Receiving Party for the purpose of <strong>{data.purpose || "[Purpose]"}</strong> (the &quot;Purpose&quot;).
      </p>

      <h2 className="font-bold underline mt-6 mb-2">2. CONFIDENTIAL INFORMATION</h2>
      <p>
        &quot;Confidential Information&quot; means all non-public, proprietary, or confidential information disclosed by the Disclosing Party to the Receiving Party, whether orally, in writing, or otherwise, that is designated as confidential or that reasonably should be understood to be confidential given the nature of the information.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">3. OBLIGATIONS OF RECEIVING PARTY</h2>
      <p>
        The Receiving Party agrees to:
      </p>
      <ul className="list-disc pl-8 space-y-2">
        <li>Hold the Confidential Information in strict confidence.</li>
        <li>Not disclose the Confidential Information to any third party without prior written consent.</li>
        <li>Use the Confidential Information solely for the Purpose stated above.</li>
        <li>Protect the Confidential Information with the same degree of care it uses to protect its own confidential information of a similar nature.</li>
      </ul>

      <h2 className="font-bold underline mt-6 mb-2">4. TERM AND DURATION</h2>
      <p>
        This Agreement shall commence on the Effective Date and shall remain in effect for a period of <strong>{data.duration || "[X]"} years</strong> from the date of disclosure.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">5. GOVERNING LAW</h2>
      <p>
        This Agreement shall be governed by and construed in accordance with the laws of India. Any disputes arising out of this Agreement shall be subject to the exclusive jurisdiction of the courts located in <strong>{data.jurisdiction || "[Jurisdiction City]"}</strong>.
      </p>

      <p className="mt-8">
        IN WITNESS WHEREOF, the Parties have executed this Non-Disclosure Agreement as of the Effective Date.
      </p>

      <div className="mt-16 pt-8 grid grid-cols-2 gap-8">
        <div>
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>For Disclosing Party</strong><br />
          Name: {data.disclosingPartyName || "[Name]"}<br />
          Title: Authorized Signatory
        </div>
        <div>
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>For Receiving Party</strong><br />
          Name: {data.receivingPartyName || "[Name]"}<br />
          Title: Authorized Signatory
        </div>
      </div>
    </div>
  );

  return (
    <DocumentLayout 
      title="NDA Generator"
      formContent={formContent}
      previewContent={previewContent}
      documentId="nda"
    />
  );
}
