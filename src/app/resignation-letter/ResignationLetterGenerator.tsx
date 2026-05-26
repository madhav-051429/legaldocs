"use client";

import { useState } from "react";
import DocumentLayout from "@/components/DocumentLayout";

export default function ResignationLetterGenerator() {
  const [data, setData] = useState({
    employeeName: "Aditya Varma",
    employeeId: "EMP-4592",
    designation: "Senior Software Engineer",
    companyName: "Tech Solutions Pvt Ltd",
    managerName: "Vikram Singh",
    managerDesignation: "Engineering Manager",
    submissionDate: "01-06-2026",
    lastWorkingDay: "30-06-2026",
    reason: "better career opportunity",
    tone: "professional", // professional, warm, brief
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formContent = (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Your Details</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input type="text" name="employeeName" value={data.employeeName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Employee ID</label>
            <input type="text" name="employeeId" value={data.employeeId} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Your Designation</label>
          <input type="text" name="designation" value={data.designation} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Company Details</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Company Name</label>
          <input type="text" name="companyName" value={data.companyName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Manager&#39;s Name</label>
            <input type="text" name="managerName" value={data.managerName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Manager&#39;s Designation</label>
            <input type="text" name="managerDesignation" value={data.managerDesignation} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Dates & Tone</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Submission Date</label>
            <input type="text" name="submissionDate" value={data.submissionDate} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="DD-MM-YYYY" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Last Working Day</label>
            <input type="text" name="lastWorkingDay" value={data.lastWorkingDay} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="DD-MM-YYYY" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Reason for Resignation (Optional)</label>
          <input type="text" name="reason" value={data.reason} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. better career opportunity, personal reasons" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Letter Tone</label>
          <select name="tone" value={data.tone} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none bg-white">
            <option value="professional">Professional & Standard</option>
            <option value="warm">Warm & Appreciative</option>
            <option value="brief">Brief & Direct</option>
          </select>
        </div>
      </div>
    </form>
  );

  const renderBody = () => {
    if (data.tone === "warm") {
      return (
        <>
          <p>
            It is with mixed emotions that I am writing to formally announce my resignation from my position as {data.designation || "[Designation]"} at {data.companyName || "[Company Name]"}. As per my notice period, my last working day will be <strong>{data.lastWorkingDay || "[Date]"}</strong>.
          </p>
          {data.reason && (
            <p>
              I have made the difficult decision to leave in order to pursue a {data.reason}.
            </p>
          )}
          <p>
            I want to express my deepest gratitude for the incredible opportunities and support I have received during my time here. Working with you and the team has been an exceptionally rewarding experience, and I am proud of what we have achieved together. I will genuinely miss the team and the collaborative environment.
          </p>
          <p>
            Please let me know how I can best support a smooth transition of my responsibilities over the coming weeks. I am fully committed to ensuring all my projects are properly handed over.
          </p>
        </>
      );
    }

    if (data.tone === "brief") {
      return (
        <>
          <p>
            Please accept this letter as formal notification that I am resigning from my position as {data.designation || "[Designation]"} at {data.companyName || "[Company Name]"}. My last working day will be <strong>{data.lastWorkingDay || "[Date]"}</strong>.
          </p>
          {data.reason && (
            <p>
              I am resigning due to a {data.reason}.
            </p>
          )}
          <p>
            Thank you for the opportunities provided to me during my time with the company. I will ensure a smooth handover of my duties before my departure.
          </p>
        </>
      );
    }

    // Default professional
    return (
      <>
        <p>
          Please accept this letter as formal notification that I am resigning from my position as {data.designation || "[Designation]"} at {data.companyName || "[Company Name]"}. As per the terms of my employment contract, my last day of work will be <strong>{data.lastWorkingDay || "[Date]"}</strong>.
        </p>
        {data.reason && (
          <p>
            I have made this decision to pursue a {data.reason}.
          </p>
        )}
        <p>
          I would like to thank you for the professional opportunities and growth I have experienced during my tenure here. I have appreciated the chance to work with the team and contribute to the company&#39;s objectives.
        </p>
        <p>
          During my notice period, I am fully committed to ensuring a smooth and seamless transition of my responsibilities. Please let me know the specific handover process you would like me to follow.
        </p>
      </>
    );
  };

  const previewContent = (
    <div className="font-[Times] text-sm leading-relaxed text-justify space-y-6">
      <p>
        <strong>Date:</strong> {data.submissionDate || "[Date]"}
      </p>
      
      <div>
        <p>To,</p>
        <p><strong>{data.managerName || "[Manager Name]"}</strong></p>
        <p>{data.managerDesignation || "[Manager Designation]"}</p>
        <p>{data.companyName || "[Company Name]"}</p>
      </div>

      <p className="font-bold underline">
        Subject: Resignation from the post of {data.designation || "[Designation]"}
      </p>

      <p>Dear {data.managerName ? data.managerName.split(' ')[0] : "[Manager First Name]"},</p>
      
      <div className="space-y-4">
        {renderBody()}
      </div>

      <p>
        Wishing you and the company all the best for the future.
      </p>

      <div className="mt-12">
        <p>Yours Sincerely,</p>
        <div className="mt-8">
          <strong>{data.employeeName || "[Your Name]"}</strong><br />
          {data.designation || "[Your Designation]"}<br />
          Emp ID: {data.employeeId || "[Emp ID]"}
        </div>
      </div>
    </div>
  );

  return (
    <DocumentLayout 
      title="Resignation Letter Generator"
      formContent={formContent}
      previewContent={previewContent}
      documentId="resignation-letter"
    />
  );
}
