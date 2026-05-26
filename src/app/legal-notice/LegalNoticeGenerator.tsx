"use client";

import { useState } from "react";
import DocumentLayout from "@/components/DocumentLayout";

export default function LegalNoticeGenerator() {
  const [data, setData] = useState({
    senderName: "Amit Patel",
    senderAddress: "45, Ring Road, Surat, Gujarat",
    recipientName: "XYZ Corp Ltd",
    recipientAddress: "Floor 3, Business Hub, Ahmedabad, Gujarat",
    date: "01-06-2026",
    subject: "Recovery of unpaid invoice dues",
    noticeBody: "Despite multiple reminders, the payment of ₹5,00,000 for the goods delivered on 01-01-2026 remains unpaid. This constitutes a clear breach of our agreement.",
    demand: "make the payment of ₹5,00,000 along with 18% interest",
    deadlineDays: "15",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formContent = (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Sender Details</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Your Name / Company</label>
          <input type="text" name="senderName" value={data.senderName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Your Address</label>
          <input type="text" name="senderAddress" value={data.senderAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Recipient Details</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Recipient Name / Company</label>
          <input type="text" name="recipientName" value={data.recipientName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Recipient Address</label>
          <input type="text" name="recipientAddress" value={data.recipientAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Notice Content</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Notice Date</label>
            <input type="text" name="date" value={data.date} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Deadline to comply (Days)</label>
            <input type="number" name="deadlineDays" value={data.deadlineDays} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Subject</label>
          <input type="text" name="subject" value={data.subject} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Statement of Facts (Cause of action)</label>
          <textarea name="noticeBody" value={data.noticeBody} onChange={handleChange} rows={4} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Demand (What must they do?)</label>
          <input type="text" name="demand" value={data.demand} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. make the payment of ₹5,00,000..." />
        </div>
      </div>
    </form>
  );

  const previewContent = (
    <div className="font-[Times] text-sm leading-relaxed text-justify space-y-4">
      <h1 className="text-xl font-bold text-center underline mb-8">LEGAL NOTICE</h1>
      
      <div className="flex justify-between items-start mb-6">
        <div>
          <p><strong>From:</strong></p>
          <p>{data.senderName || "[Sender Name]"}</p>
          <p>{data.senderAddress || "[Sender Address]"}</p>
        </div>
        <div>
          <p><strong>Date:</strong> {data.date || "[Date]"}</p>
        </div>
      </div>

      <div className="mb-8">
        <p><strong>To:</strong></p>
        <p>{data.recipientName || "[Recipient Name]"}</p>
        <p>{data.recipientAddress || "[Recipient Address]"}</p>
      </div>

      <p className="font-bold underline uppercase">
        Subject: Legal Notice regarding {data.subject || "[Subject]"}
      </p>

      <p>Dear Sir/Madam,</p>
      
      <p>
        Under the instructions from and on behalf of my client, <strong>{data.senderName || "[Sender Name]"}</strong>, residing at {data.senderAddress || "[Sender Address]"}, I hereby serve you with this Legal Notice under the following circumstances:
      </p>

      <ol className="list-decimal pl-6 space-y-3 mt-4">
        <li>That {data.noticeBody || "[Statement of facts regarding the dispute, breach, or unpaid amount.]"}</li>
        <li>That due to your wrongful actions and negligence, my client has suffered mental agony and financial loss.</li>
      </ol>

      <p className="mt-6">
        I therefore, through this Legal Notice, call upon you to <strong>{data.demand || "[Specific Demand]"}</strong> within a period of <strong>{data.deadlineDays || "[X]"} days</strong> from the date of receipt of this notice.
      </p>

      <p>
        Please take note that if you fail to comply with the requisitions of this notice within the stipulated timeframe, my client shall be constrained to initiate appropriate civil and/or criminal legal proceedings against you in a competent court of law, entirely at your own risk as to costs and consequences.
      </p>
      
      <p>
        A copy of this legal notice has been retained in my office for future reference.
      </p>

      <div className="mt-16 text-right">
        <div className="inline-block text-left">
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>Advocate / Sender Signature</strong><br />
          For: {data.senderName || "[Sender Name]"}
        </div>
      </div>
    </div>
  );

  return (
    <DocumentLayout 
      title="Legal Notice Generator"
      formContent={formContent}
      previewContent={previewContent}
      documentId="legal-notice"
    />
  );
}
