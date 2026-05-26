"use client";

import { useState } from "react";
import DocumentLayout from "@/components/DocumentLayout";

export default function PowerOfAttorneyGenerator() {
  const [data, setData] = useState({
    poaType: "general", // general, special
    principalName: "Sanjay Patel",
    principalAge: "55",
    principalAddress: "12, Shanti Nagar, Pune",
    agentName: "Rahul Patel",
    agentAge: "30",
    agentRelation: "Son",
    agentAddress: "12, Shanti Nagar, Pune",
    powers: "manage, lease, and collect rent from all my properties located in Pune",
    date: "01-06-2026",
    place: "Pune",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formContent = (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">POA Type</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Select Type</label>
          <select name="poaType" value={data.poaType} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none bg-white">
            <option value="general">General Power of Attorney (Broad powers)</option>
            <option value="special">Special Power of Attorney (Specific task)</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Principal Details (You)</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input type="text" name="principalName" value={data.principalName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Age</label>
            <input type="number" name="principalAge" value={data.principalAge} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Full Address</label>
          <input type="text" name="principalAddress" value={data.principalAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Agent Details (Attorney-in-Fact)</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input type="text" name="agentName" value={data.agentName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Age</label>
            <input type="number" name="agentAge" value={data.agentAge} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Relationship to Principal</label>
          <input type="text" name="agentRelation" value={data.agentRelation} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. Son, Brother, Friend" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Full Address</label>
          <input type="text" name="agentAddress" value={data.agentAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Powers & Execution</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Specific powers granted to Agent</label>
          <textarea name="powers" value={data.powers} onChange={handleChange} rows={3} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. manage, lease, and collect rent from all my properties..." />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Place of Execution</label>
            <input type="text" name="place" value={data.place} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input type="text" name="date" value={data.date} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="DD-MM-YYYY" />
          </div>
        </div>
      </div>
    </form>
  );

  const titleText = data.poaType === "special" ? "SPECIAL POWER OF ATTORNEY" : "GENERAL POWER OF ATTORNEY";

  const previewContent = (
    <div className="font-[Times] text-sm leading-relaxed text-justify space-y-4">
      <h1 className="text-xl font-bold text-center underline mb-8">{titleText}</h1>
      
      <p>
        BY THIS POWER OF ATTORNEY, I, <strong>{data.principalName || "[Principal Name]"}</strong>, aged about {data.principalAge || "[Age]"} years, presently residing at {data.principalAddress || "[Principal Address]"} (hereinafter referred to as the &quot;Principal&quot;), do hereby nominate, constitute and appoint:
      </p>
      
      <p>
        <strong>{data.agentName || "[Agent Name]"}</strong>, my {data.agentRelation || "[Relationship]"}, aged about {data.agentAge || "[Age]"} years, presently residing at {data.agentAddress || "[Agent Address]"} (hereinafter referred to as the &quot;Attorney&quot;), to be my true and lawful Attorney to act for me and in my name and on my behalf.
      </p>

      <p>
        WHEREAS I am presently unable to personally attend to my affairs due to personal reasons/absence from the city, I hereby authorize my said Attorney to do, execute and perform all or any of the following acts, deeds, and things:
      </p>

      <ol className="list-decimal pl-6 space-y-3 mt-4">
        <li>To {data.powers || "[List of specific powers granted]"}.</li>
        <li>To sign, execute, and deliver any documents, applications, or declarations necessary to carry out the above powers.</li>
        <li>To represent me before any government authority, court, or private entity in connection with the aforementioned matters.</li>
      </ol>

      <p className="mt-6">
        AND I hereby agree to ratify and confirm all and whatsoever my said Attorney shall lawfully do or cause to be done by virtue of this Power of Attorney.
      </p>

      <p>
        IN WITNESS WHEREOF, I have executed this Power of Attorney at <strong>{data.place || "[Place]"}</strong> on this <strong>{data.date || "[Date]"}</strong>, in the presence of the following witnesses.
      </p>

      <div className="mt-16 text-right">
        <div className="inline-block text-center">
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>Signature of Principal</strong><br />
          {data.principalName || "[Principal Name]"}
        </div>
      </div>

      <div className="mt-12">
        <strong>ACCEPTED BY:</strong>
        <div className="mt-12 inline-block text-center">
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>Signature of Attorney</strong><br />
          {data.agentName || "[Agent Name]"}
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
      title="POA Generator"
      formContent={formContent}
      previewContent={previewContent}
      documentId="power-of-attorney"
    />
  );
}
