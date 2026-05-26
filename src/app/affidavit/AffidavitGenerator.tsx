"use client";

import { useState } from "react";
import DocumentLayout from "@/components/DocumentLayout";

export default function AffidavitGenerator() {
  const [data, setData] = useState({
    affidavitType: "general", // general, nameChange, addressProof
    deponentName: "Priya Sharma",
    fatherName: "Ramesh Sharma",
    age: "28",
    address: "789, Green Park, South Extension, New Delhi",
    occupation: "Software Engineer",
    oldName: "Priya Sharma",
    newName: "Priya Verma",
    declaration: "I am a citizen of India and have not been convicted of any criminal offense.",
    place: "New Delhi",
    date: "01-06-2026",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formContent = (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Affidavit Type</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Select Type</label>
          <select name="affidavitType" value={data.affidavitType} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none bg-white">
            <option value="general">General Declaration</option>
            <option value="nameChange">Name Change</option>
            <option value="addressProof">Address Proof</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Deponent Details</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input type="text" name="deponentName" value={data.deponentName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Father&#39;s / Husband&#39;s Name</label>
            <input type="text" name="fatherName" value={data.fatherName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Age</label>
            <input type="number" name="age" value={data.age} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Occupation</label>
            <input type="text" name="occupation" value={data.occupation} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Current Address</label>
          <input type="text" name="address" value={data.address} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      {data.affidavitType === "nameChange" && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg border-b pb-2">Name Change Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Old Name</label>
              <input type="text" name="oldName" value={data.oldName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">New Name</label>
              <input type="text" name="newName" value={data.newName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
            </div>
          </div>
        </div>
      )}

      {data.affidavitType === "general" && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg border-b pb-2">Declaration Statement</h3>
          <div>
            <label className="block text-sm font-medium mb-1">Statement of Facts</label>
            <textarea name="declaration" value={data.declaration} onChange={handleChange} rows={4} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="I solemnly swear that..." />
          </div>
        </div>
      )}

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Execution</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Place</label>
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

  const renderContent = () => {
    switch (data.affidavitType) {
      case "nameChange":
        return (
          <ol className="list-decimal pl-6 space-y-3 mt-6">
            <li>That my maiden/old name is <strong>{data.oldName || "[Old Name]"}</strong>.</li>
            <li>That I have changed my name from <strong>{data.oldName || "[Old Name]"}</strong> to <strong>{data.newName || "[New Name]"}</strong>.</li>
            <li>That I shall hereafter be known and addressed as <strong>{data.newName || "[New Name]"}</strong> for all purposes and intents.</li>
            <li>That the old name and new name belong to one and the same person, that is, myself.</li>
            <li>That I am executing this affidavit to be submitted to the concerned authorities to update my name in all records.</li>
          </ol>
        );
      case "addressProof":
        return (
          <ol className="list-decimal pl-6 space-y-3 mt-6">
            <li>That I am currently residing at the address mentioned above since [Month, Year].</li>
            <li>That I do not possess any other valid documentary proof of address for my current residence.</li>
            <li>That this affidavit is being submitted as a valid proof of address for [Purpose, e.g., opening a bank account/passport application].</li>
          </ol>
        );
      case "general":
      default:
        return (
          <div className="mt-6">
            <p>That the following statement of facts is true and correct:</p>
            <p className="mt-4 p-4 border border-dashed border-gray-400 bg-gray-50 italic">
              &quot;{data.declaration || "[Declaration statement]"}&quot;
            </p>
          </div>
        );
    }
  };

  const previewContent = (
    <div className="font-[Times] text-sm leading-relaxed text-justify space-y-4">
      <h1 className="text-xl font-bold text-center underline mb-8">AFFIDAVIT</h1>
      
      <p>
        I, <strong>{data.deponentName || "[Name]"}</strong>, S/o / W/o / D/o <strong>{data.fatherName || "[Father/Husband Name]"}</strong>, aged about <strong>{data.age || "[Age]"} years</strong>, occupation <strong>{data.occupation || "[Occupation]"}</strong>, currently residing at <strong>{data.address || "[Address]"}</strong>, do hereby solemnly affirm and declare on oath as under:
      </p>

      {renderContent()}

      <div className="mt-12 text-right">
        <div className="inline-block text-center">
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>DEPONENT</strong>
        </div>
      </div>

      <h2 className="font-bold underline mt-12 mb-2 text-center">VERIFICATION</h2>
      <p>
        Verified at <strong>{data.place || "[Place]"}</strong> on this <strong>{data.date || "[Date]"}</strong>, that the contents of this affidavit are true and correct to the best of my knowledge and belief, and nothing material has been concealed therefrom.
      </p>

      <div className="mt-12 text-right">
        <div className="inline-block text-center">
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>DEPONENT</strong>
        </div>
      </div>
      
      <div className="mt-16 text-center italic">
        <p>Sworn and signed before me</p>
        <div className="mt-8 mx-auto border-t border-black w-48 mb-2"></div>
        <strong>NOTARY PUBLIC</strong>
      </div>
    </div>
  );

  return (
    <DocumentLayout 
      title="Affidavit Generator"
      formContent={formContent}
      previewContent={previewContent}
      documentId="affidavit"
    />
  );
}
