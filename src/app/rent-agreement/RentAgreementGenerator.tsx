"use client";

import { useState } from "react";
import DocumentLayout from "@/components/DocumentLayout";

export default function RentAgreementGenerator() {
  const [data, setData] = useState({
    landlordName: "Rajesh Kumar",
    landlordAddress: "123, Palm Grove, MG Road, Bangalore",
    tenantName: "Amit Sharma",
    tenantAddress: "456, Rose Apartments, Kormangala, Bangalore",
    propertyAddress: "Flat 402, Sunshine Residency, HSR Layout, Bangalore",
    propertyType: "2BHK",
    startDate: "01-06-2026",
    rentAmount: "25000",
    securityDeposit: "50000",
    noticePeriod: "30",
    lockInPeriod: "6",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formContent = (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Landlord Details</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input type="text" name="landlordName" value={data.landlordName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Permanent Address</label>
          <input type="text" name="landlordAddress" value={data.landlordAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Tenant Details</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input type="text" name="tenantName" value={data.tenantName} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Permanent Address</label>
          <input type="text" name="tenantAddress" value={data.tenantAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b pb-2">Property & Terms</h3>
        <div>
          <label className="block text-sm font-medium mb-1">Rented Property Address</label>
          <input type="text" name="propertyAddress" value={data.propertyAddress} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Start Date</label>
            <input type="text" name="startDate" value={data.startDate} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" placeholder="DD-MM-YYYY" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Property Type</label>
            <input type="text" name="propertyType" value={data.propertyType} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Monthly Rent (₹)</label>
            <input type="number" name="rentAmount" value={data.rentAmount} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Security Deposit (₹)</label>
            <input type="number" name="securityDeposit" value={data.securityDeposit} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Notice Period (Days)</label>
            <input type="number" name="noticePeriod" value={data.noticePeriod} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Lock-in Period (Months)</label>
            <input type="number" name="lockInPeriod" value={data.lockInPeriod} onChange={handleChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
      </div>
    </form>
  );

  const previewContent = (
    <div className="font-[Times] text-sm leading-relaxed text-justify space-y-4">
      <h1 className="text-xl font-bold text-center underline mb-8">RENT AGREEMENT</h1>
      
      <p>
        This Rent Agreement is made on this <strong>{data.startDate || "[Start Date]"}</strong> by and between:
      </p>
      
      <p>
        <strong>{data.landlordName || "[Landlord Name]"}</strong>, residing at {data.landlordAddress || "[Landlord Address]"}, hereinafter referred to as the &quot;Landlord&quot; (which expression shall mean and include his/her heirs, successors, legal representatives and assigns) of the ONE PART.
      </p>
      
      <div className="text-center font-bold">AND</div>
      
      <p>
        <strong>{data.tenantName || "[Tenant Name]"}</strong>, residing at {data.tenantAddress || "[Tenant Address]"}, hereinafter referred to as the &quot;Tenant&quot; (which expression shall mean and include his/her heirs, successors, legal representatives and assigns) of the OTHER PART.
      </p>
      
      <p>
        WHEREAS the Landlord is the absolute owner of the property situated at <strong>{data.propertyAddress || "[Property Address]"}</strong> (hereinafter referred to as the &quot;Demised Premises&quot;).
      </p>

      <p>
        AND WHEREAS the Tenant has requested the Landlord to let out the Demised Premises on rent and the Landlord has agreed to do so on the following terms and conditions:
      </p>

      <h2 className="font-bold underline mt-6 mb-2">NOW THIS AGREEMENT WITNESSETH AS UNDER:</h2>
      
      <ol className="list-decimal pl-5 space-y-3">
        <li>
          That the tenancy shall commence from <strong>{data.startDate || "[Start Date]"}</strong> and shall be for a period of 11 (Eleven) months.
        </li>
        <li>
          That the monthly rent payable by the Tenant to the Landlord shall be <strong>₹{data.rentAmount || "[Rent Amount]"}/-</strong> per month, excluding electricity and water charges.
        </li>
        <li>
          That the Tenant has paid a sum of <strong>₹{data.securityDeposit || "[Deposit]"}/-</strong> as interest-free security deposit to the Landlord, which shall be refunded at the time of vacating the premises after deducting any arrears of rent or damages.
        </li>
        <li>
          That there is a lock-in period of <strong>{data.lockInPeriod || "[X]"} months</strong> during which neither party can terminate this agreement.
        </li>
        <li>
          That after the lock-in period, either party may terminate this agreement by giving <strong>{data.noticePeriod || "[X]"} days</strong> advance written notice to the other party.
        </li>
        <li>
          That the Tenant shall use the premises for residential purposes only and shall not sublet the premises without written consent of the Landlord.
        </li>
      </ol>

      <div className="mt-16 pt-8 grid grid-cols-2 gap-8">
        <div>
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>Signature of Landlord</strong><br />
          {data.landlordName || "[Landlord Name]"}
        </div>
        <div>
          <div className="border-t border-black w-48 mb-2"></div>
          <strong>Signature of Tenant</strong><br />
          {data.tenantName || "[Tenant Name]"}
        </div>
      </div>

      <div className="mt-12 pt-8 grid grid-cols-2 gap-8">
        <div>
          <strong>WITNESS 1:</strong>
          <div className="mt-8 border-t border-black w-48"></div>
          <p className="mt-2 text-xs">Name:<br/>Address:</p>
        </div>
        <div>
          <strong>WITNESS 2:</strong>
          <div className="mt-8 border-t border-black w-48"></div>
          <p className="mt-2 text-xs">Name:<br/>Address:</p>
        </div>
      </div>
    </div>
  );

  return (
    <DocumentLayout 
      title="Rent Agreement Generator"
      formContent={formContent}
      previewContent={previewContent}
      documentId="rent-agreement"
    />
  );
}
