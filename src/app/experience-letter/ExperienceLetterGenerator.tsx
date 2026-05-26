"use client";

import { useState } from "react";
import DocumentLayout from "@/components/DocumentLayout";

export default function ExperienceLetterGenerator() {
  const [data, setData] = useState({
    companyName: "Tech Solutions Pvt Ltd",
    companyAddress: "Sector 62, Noida, UP, India",
    dateOfIssue: "01-06-2026",
    employeeName: "Aditya Varma",
    employeeId: "EMP-4592",
    designation: "Senior Software Engineer",
    joiningDate: "15-06-2023",
    relievingDate: "30-06-2026",
    hrName: "Meera Reddy",
    hrDesignation: "Head of HR",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formContent = (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Company Details</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Company Name</label>
          <input type="text" name="companyName" value={data.companyName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Company Address</label>
          <input type="text" name="companyAddress" value={data.companyAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Date of Issue</label>
          <input type="text" name="dateOfIssue" value={data.dateOfIssue} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="DD-MM-YYYY" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Employee Details</h3>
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
          <label className="block text-sm font-medium mb-1">Final Designation</label>
          <input type="text" name="designation" value={data.designation} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Tenure</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Date of Joining</label>
            <input type="text" name="joiningDate" value={data.joiningDate} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="DD-MM-YYYY" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Relieving Date</label>
            <input type="text" name="relievingDate" value={data.relievingDate} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="DD-MM-YYYY" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Issuer (HR/Manager)</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input type="text" name="hrName" value={data.hrName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Designation</label>
            <input type="text" name="hrDesignation" value={data.hrDesignation} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
      </div>
    </form>
  );

  const previewContent = (
    <div className="font-[Times] text-sm leading-relaxed text-justify space-y-6">
      
      {/* Letterhead Placeholder */}
      <div className="text-center mb-12 pb-6 border-b-2 border-gray-300">
        <h1 className="text-2xl font-bold uppercase tracking-wider">{data.companyName || "[Company Name]"}</h1>
        <p className="text-sm mt-1">{data.companyAddress || "[Company Address]"}</p>
      </div>
      
      <div className="flex justify-between items-center font-bold">
        <p>Ref: EXP/{new Date().getFullYear()}/{data.employeeId || "000"}</p>
        <p>Date: {data.dateOfIssue || "[Date]"}</p>
      </div>

      <h2 className="text-xl font-bold text-center underline my-8 uppercase">TO WHOMSOEVER IT MAY CONCERN</h2>
      
      <p>
        This is to certify that <strong>{data.employeeName || "[Employee Name]"}</strong> (Employee ID: {data.employeeId || "[ID]"}) was employed with <strong>{data.companyName || "[Company Name]"}</strong>.
      </p>

      <p>
        During their tenure, they worked with us from <strong>{data.joiningDate || "[Joining Date]"}</strong> to <strong>{data.relievingDate || "[Relieving Date]"}</strong>. At the time of leaving, their designation was <strong>{data.designation || "[Designation]"}</strong>.
      </p>

      <p>
        During their employment with us, we found {data.employeeName ? data.employeeName.split(' ')[0] : "[Employee]"} to be professional, hardworking, and dedicated to their responsibilities. Their conduct and character were found to be satisfactory.
      </p>

      <p>
        They have been relieved from their duties at the close of working hours on {data.relievingDate || "[Relieving Date]"}.
      </p>

      <p>
        We wish them all the best in their future endeavors.
      </p>

      <div className="mt-16 pt-8">
        <p>For <strong>{data.companyName || "[Company Name]"}</strong>,</p>
        <div className="mt-12">
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>{data.hrName || "[Authorized Signatory Name]"}</strong><br />
          {data.hrDesignation || "[Designation]"}
        </div>
      </div>
    </div>
  );

  return (
    <DocumentLayout 
      title="Experience Letter Generator"
      formContent={formContent}
      previewContent={previewContent}
      documentId="experience-letter"
    />
  );
}
