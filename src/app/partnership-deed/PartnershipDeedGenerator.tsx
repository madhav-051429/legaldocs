"use client";

import { useState } from "react";
import DocumentLayout from "@/components/DocumentLayout";

export default function PartnershipDeedGenerator() {
  const [data, setData] = useState({
    firmName: "Tech Innovations",
    businessNature: "Software Development and IT Consulting",
    firmAddress: "1st Floor, Tech Hub, MG Road, Bangalore",
    startDate: "01-06-2026",
    partner1Name: "Anil Kumar",
    partner1Address: "Flat 4, Rose Apartments, Indiranagar, Bangalore",
    partner1Capital: "5,00,000",
    partner1Share: "50",
    partner2Name: "Sunil Sharma",
    partner2Address: "Villa 12, Palm Meadows, Whitefield, Bangalore",
    partner2Capital: "5,00,000",
    partner2Share: "50",
    jurisdiction: "Bangalore",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formContent = (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Firm Details</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Name of the Partnership Firm</label>
          <input type="text" name="firmName" value={data.firmName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Nature of Business</label>
          <input type="text" name="businessNature" value={data.businessNature} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. Software Development" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Principal Place of Business (Address)</label>
          <textarea name="firmAddress" value={data.firmAddress} onChange={handleChange} rows={2} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Date of Commencement</label>
          <input type="text" name="startDate" value={data.startDate} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="DD-MM-YYYY" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">First Partner</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input type="text" name="partner1Name" value={data.partner1Name} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Address</label>
          <input type="text" name="partner1Address" value={data.partner1Address} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Capital Contribution (₹)</label>
            <input type="text" name="partner1Capital" value={data.partner1Capital} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Profit/Loss Share (%)</label>
            <input type="number" name="partner1Share" value={data.partner1Share} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Second Partner</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input type="text" name="partner2Name" value={data.partner2Name} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Address</label>
          <input type="text" name="partner2Address" value={data.partner2Address} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Capital Contribution (₹)</label>
            <input type="text" name="partner2Capital" value={data.partner2Capital} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Profit/Loss Share (%)</label>
            <input type="number" name="partner2Share" value={data.partner2Share} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Legal</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Jurisdiction City (For Disputes)</label>
          <input type="text" name="jurisdiction" value={data.jurisdiction} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>
    </form>
  );

  const previewContent = (
    <div className="font-[Times] text-sm leading-relaxed text-justify space-y-4">
      <h1 className="text-xl font-bold text-center underline mb-8">DEED OF PARTNERSHIP</h1>
      
      <p>
        This Deed of Partnership is made and executed on this <strong>{data.startDate || "[Date]"}</strong>, by and between:
      </p>
      
      <p>
        <strong>1. {data.partner1Name || "[First Partner Name]"}</strong>, residing at {data.partner1Address || "[First Partner Address]"}, (hereinafter referred to as the &quot;First Partner&quot;),
      </p>
      
      <div className="text-center font-bold">AND</div>
      
      <p>
        <strong>2. {data.partner2Name || "[Second Partner Name]"}</strong>, residing at {data.partner2Address || "[Second Partner Address]"}, (hereinafter referred to as the &quot;Second Partner&quot;).
      </p>

      <p>
        WHEREAS the parties hereto have agreed to commence and carry on the business of <strong>{data.businessNature || "[Nature of Business]"}</strong> in partnership under the name and style of <strong>M/s. {data.firmName || "[Firm Name]"}</strong> and are desirous of reducing the terms and conditions of their partnership into writing.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">NOW THIS DEED WITNESSETH AS UNDER:</h2>
      
      <ol className="list-decimal pl-6 space-y-3">
        <li><strong>Name of Firm:</strong> The business of the partnership shall be carried on under the name and style of <strong>M/s. {data.firmName || "[Firm Name]"}</strong> or such other name as the partners may mutually decide.</li>
        
        <li><strong>Place of Business:</strong> The principal place of business shall be situated at <strong>{data.firmAddress || "[Firm Address]"}</strong>, or at such other place(s) as may be decided from time to time.</li>
        
        <li><strong>Commencement:</strong> The partnership business shall be deemed to have commenced on <strong>{data.startDate || "[Start Date]"}</strong>.</li>
        
        <li>
          <strong>Capital Contribution:</strong> The initial capital of the firm shall be contributed by the partners as follows:
          <ul className="list-disc pl-8 mt-2">
            <li>First Partner: ₹ {data.partner1Capital || "[Amount]"}</li>
            <li>Second Partner: ₹ {data.partner2Capital || "[Amount]"}</li>
          </ul>
        </li>
        
        <li>
          <strong>Profit and Loss Sharing:</strong> The net profits or losses of the partnership business shall be shared/borne by the partners in the following ratio:
          <ul className="list-disc pl-8 mt-2">
            <li>First Partner: {data.partner1Share || "[X]"}%</li>
            <li>Second Partner: {data.partner2Share || "[X]"}%</li>
          </ul>
        </li>
        
        <li><strong>Bank Accounts:</strong> The bank account(s) of the firm shall be opened in the name of the firm and shall be operated jointly by the partners or as mutually agreed.</li>
        
        <li><strong>Dispute Resolution:</strong> In the event of any dispute arising between the partners, the same shall be subject to the jurisdiction of the courts at <strong>{data.jurisdiction || "[Jurisdiction City]"}</strong>.</li>
      </ol>

      <p className="mt-8">
        IN WITNESS WHEREOF, the parties hereto have set their respective hands to this Deed of Partnership on the day, month, and year first mentioned above.
      </p>

      <div className="mt-16 pt-8 grid grid-cols-2 gap-8">
        <div>
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>First Partner</strong><br />
          {data.partner1Name || "[First Partner Name]"}
        </div>
        <div>
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>Second Partner</strong><br />
          {data.partner2Name || "[Second Partner Name]"}
        </div>
      </div>

      <div className="mt-12 pt-8 grid grid-cols-2 gap-8">
        <div>
          <strong>WITNESS 1:</strong>
          <div className="mt-8 border-t border-black w-48"></div>
          <p className="mt-2 text-xs">Name:<br/>Address:<br/>Signature:</p>
        </div>
        <div>
          <strong>WITNESS 2:</strong>
          <div className="mt-8 border-t border-black w-48"></div>
          <p className="mt-2 text-xs">Name:<br/>Address:<br/>Signature:</p>
        </div>
      </div>
    </div>
  );

  return (
    <DocumentLayout 
      title="Partnership Deed Generator"
      formContent={formContent}
      previewContent={previewContent}
      documentId="partnership-deed"
    />
  );
}
