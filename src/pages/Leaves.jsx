import React, { useState } from 'react';
import { api } from '../services/api';
import { toast } from "react-toastify";

const Leaves = () => {
  const [isUploading, setIsUploading] = useState(false); 
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    leaveType: "ANNUAL",
    startDate: "",
    endDate: "",
    nin: "",
    reason: "",
    document_url: ""
  });


  // Helper function to upload document and store response 
  const uploadProof = async (file) => {
    const formDataObj = new FormData();
    formDataObj.append('file', file);
    
    const response = await api.post('/leaves/upload-document', formDataObj, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    
    return response.data;
  };

  const handleFileChange = async (e) => {
    //file uploaded by user
    const file = e.target.files[0];

    //validation block
    if (!file) return;

    setIsUploading(true);
    try {
      // Use the uploadProof helper to properly send the file via FormData
      const res = await uploadProof(file);
      console.log('res', res);
      

      //response gotten from the post request
      const url = res.document_url || res.data?.document_url || res;
      
      setFormData((prev) => ({
        ...prev,
        document_url: url
      }));
      
      toast.success("Proof uploaded successfully!");
    } catch (err) {
      console.error(err);
      toast.error("File upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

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
        document_url: formData.document_url ? formData.document_url : "nothing sent"
      }; 

      const response = await api.post("/leaves/apply", payload);

      toast.success(response.data?.message || "Leave Applied Successfully");
    } catch (error) {
      toast.error("Leave application failed");
      console.log("Leave not approved", error);
    } finally {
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
          <input name="file" type="file" onChange={handleFileChange} />
          {
            isUploading ? (
              <h2>Testing upload...</h2>
            ) : formData.document_url ? (
              <h2>Uploaded</h2> 
            ) : (
              <h2>Upload a document</h2>
            )
          } 
        </div>

        <div className="col-span-3 flex justify-start">
          <button 
            type="submit" 
            disabled={isSubmitting} 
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