"use client";

import { useState } from "react";
import DocumentLayout from "@/components/DocumentLayout";

export default function EmploymentContractGenerator() {
  const [data, setData] = useState({
    companyName: "Global Tech Solutions Pvt Ltd",
    companyAddress: "Sector 62, Noida, UP",
    employeeName: "Sandeep Kumar",
    employeeAddress: "A-45, Phase 1, Ashok Vihar, Delhi",
    jobTitle: "Marketing Manager",
    joiningDate: "15-06-2026",
    ctc: "12,00,000",
    probationPeriod: "6",
    noticePeriod: "60",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formContent = (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Employer Details</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Company Name</label>
          <input type="text" name="companyName" value={data.companyName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Registered Address</label>
          <input type="text" name="companyAddress" value={data.companyAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Employee Details</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input type="text" name="employeeName" value={data.employeeName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Residential Address</label>
          <input type="text" name="employeeAddress" value={data.employeeAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Job & Compensation</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Job Title / Designation</label>
            <input type="text" name="jobTitle" value={data.jobTitle} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date of Joining</label>
            <input type="text" name="joiningDate" value={data.joiningDate} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Annual CTC (₹)</label>
            <input type="text" name="ctc" value={data.ctc} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Probation Period (Months)</label>
            <input type="number" name="probationPeriod" value={data.probationPeriod} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Notice Period (Days)</label>
          <input type="number" name="noticePeriod" value={data.noticePeriod} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>
    </form>
  );

  const previewContent = (
    <div className="font-[Times] text-sm leading-relaxed text-justify space-y-4">
      <h1 className="text-xl font-bold text-center underline mb-8">EMPLOYMENT AGREEMENT</h1>
      
      <p>
        This Employment Agreement (the &quot;Agreement&quot;) is executed on this <strong>{data.joiningDate || "[Date]"}</strong>, by and between:
      </p>
      
      <p>
        <strong>{data.companyName || "[Company Name]"}</strong>, having its registered office at {data.companyAddress || "[Company Address]"} (hereinafter referred to as the &quot;Company&quot; or &quot;Employer&quot;),
      </p>
      
      <div className="text-center font-bold">AND</div>
      
      <p>
        <strong>{data.employeeName || "[Employee Name]"}</strong>, residing at {data.employeeAddress || "[Employee Address]"} (hereinafter referred to as the &quot;Employee&quot;).
      </p>

      <h2 className="font-bold underline mt-6 mb-2">1. POSITION AND DUTIES</h2>
      <p>
        The Company hereby employs the Employee in the capacity of <strong>{data.jobTitle || "[Job Title]"}</strong>. The Employee agrees to perform the duties and responsibilities assigned to them by the Company diligently and to the best of their abilities.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">2. COMPENSATION</h2>
      <p>
        In consideration of the services rendered, the Company shall pay the Employee an Annual Cost to Company (CTC) of <strong>₹{data.ctc || "[CTC Amount]"}</strong>. This amount shall be subject to applicable statutory deductions including TDS, PF, and Professional Tax as per Indian laws.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">3. PROBATION</h2>
      <p>
        The Employee shall be on probation for a period of <strong>{data.probationPeriod || "[X]"} months</strong> from the Date of Joining. The Company reserves the right to extend the probation period or confirm the employment based on performance assessment.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">4. TERMINATION AND NOTICE PERIOD</h2>
      <p>
        During the probation period, either party may terminate this Agreement by giving 15 days notice. After confirmation, either party may terminate this Agreement by providing a written notice of <strong>{data.noticePeriod || "[X]"} days</strong> or salary in lieu thereof.
      </p>

      <h2 className="font-bold underline mt-6 mb-2">5. NON-DISCLOSURE</h2>
      <p>
        The Employee shall not, during the term of employment or thereafter, disclose any confidential information, trade secrets, or business strategies of the Company to any third party.
      </p>

      <div className="mt-16 pt-8 grid grid-cols-2 gap-8">
        <div>
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>For {data.companyName || "the Company"}</strong><br />
          Authorized Signatory
        </div>
        <div>
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>Accepted & Agreed</strong><br />
          {data.employeeName || "[Employee Name]"}
        </div>
      </div>
    </div>
  );

  return (
    <DocumentLayout 
      title="Employment Contract Generator"
      formContent={formContent}
      previewContent={previewContent}
      documentId="employment-contract"
    />
  );
}
