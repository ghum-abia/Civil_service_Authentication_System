import React, { useState } from 'react';
import { api } from '../services/api';
import { toast } from "react-toastify";

const Leaves = () => {
  // const [isUploading, setIsUploading] = (false); 
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    leaveType: "ANNUAL",
    startDate: "",
    endDate: "",
    nin: "",
    reason: "",
    document: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let sanitizedValue = value;

    if (name === "nin") {
      sanitizedValue = value.replace(/\D/g, "").slice(0, 11);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: sanitizedValue
    }));
  };

  // Handle submit function//
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const payload = {
        ...formData, 
        leaveType: "ANNUAL",
        startDate: formData.startDate ? new Date(formData.startDate).toISOString() : "2000-01-01",
        endDate: formData.endDate ? new Date(formData.endDate).toISOString() : "2002-01-01",
        nin: formData.nin ? Number(formData.nin) : 1234567890,
        reason: formData.reason ? formData.reason : "Annual leave approved by admin",
        document: formData.document ? formData.document : ""
      }; 

      const response = await api.post("/leaves/apply", payload);

      toast.success(response.data?.message || "Leave Applied Successfully");
    } catch (error) {
      toast.error("Leave application failed");
      console.log("Leave not approved", error);
    } finally{
      setIsSubmitting(false);
    }
  }; 

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm h-full flex flex-col gap-4">
      <p className="font-bold text-[1.5rem]">Apply for Leave</p>

      <form onSubmit={handleSubmit} className="grid grid-cols-3 grid-rows-2 gap-y-8 gap-x-3">
        <div className="flex flex-col gap-2">
          <label className="font-semibold">Start Date</label>
          <input 
            name="startDate" 
            value={formData.startDate} 
            onChange={handleChange} 
            type="date" 
            className="border rounded-2xl px-2 py-1"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold">End Date</label>
          <input 
            name="endDate" 
            value={formData.endDate} 
            onChange={handleChange} 
            type="date" 
            className="border rounded-2xl px-2 py-1"
          />
        </div>

        <div className="flex flex-col gap-2"> 
          <label className="font-semibold">NIN</label>
          <input 
            name="nin" 
            onChange={handleChange} 
            value={formData.nin} 
            type="text" 
            placeholder="Enter 11-digit NIN"
            className="border rounded-2xl px-2 py-1"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold">Reason</label>
          <input 
            name="reason" 
            value={formData.reason} 
            onChange={handleChange} 
            type="text" 
            maxLength={60}
            className="border rounded-2xl px-2 py-1" 
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold">Upload file</label> 
          <input 
            name="document" 
            type="file"
            onChange={(e) => setFormData(prev => ({ ...prev, document: e.target.files[0]?.name || "" }))} 
          />  
        </div>

        <div className="col-span-3 flex justify-start">
          <button 
            type="submit" 
            disabled = {isSubmitting} 
            className="bg-navy text-white px-6 py-2 rounded-2xl font-semibold hover:bg-navy-800 disabled:opacity-70 transition"
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button> 
        </div>
      </form>
    </div>
  );
};

export default Leaves;