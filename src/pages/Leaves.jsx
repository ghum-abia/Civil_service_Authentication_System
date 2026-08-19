import React, { useState } from 'react';
import { api } from '../services/api';
import { toast } from "react-toastify";
import { Loader, ThumbsUp } from 'lucide-react';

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
    formDataObj.append('document', file);

    const response = await api.post('/leaves/upload-document', formDataObj, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return response.data;
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const res = await uploadProof(file);
      const url = res?.data.url;

      setFormData((prev) => ({
        ...prev,
        document_url: url
      }));

      toast.success("uploaded successfully!");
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
        startDate: formData.startDate ? new Date(formData.startDate).toISOString() : "2000-01-01",
        endDate: formData.endDate ? new Date(formData.endDate).toISOString() : "2002-01-01",
        nin: formData.nin ? Number(formData.nin) : 1234567890,
        reason: formData.reason ? formData.reason : "Annual leave approved by admin",
      };

      const response = await api.post("/leaves/apply", payload);

      toast.success("Application Successfully");
    } catch (error) {
      toast.error("Leave application failed");
      console.log("Leave not approved", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm h-full flex flex-col gap-6 border border-slate-100">
      <div>
        <h2 className="font-bold text-2xl text-slate-900">Apply for Leave</h2>
        <p className="text-sm text-slate-500">Fill out the form details below to submit your leave application.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Start Date Input */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-sm text-slate-700">Start Date</label>
          <input
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            type="date"
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:bg-white focus:outline-none focus:border-navy transition-all"
          />
        </div>

        {/* End Date Input */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-sm text-slate-700">End Date</label>
          <input
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            type="date"
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:bg-white focus:outline-none focus:border-navy transition-all"
          />
        </div>

        {/* NIN Input */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-sm text-slate-700">NIN</label>
          <input
            name="nin"
            onChange={handleChange}
            value={formData.nin}
            type="text"
            maxLength={11}
            placeholder="Enter 11-digit NIN"
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:bg-white focus:outline-none focus:border-navy transition-all"
          />
        </div>

        {/* Reason Input */}
        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="font-semibold text-sm text-slate-700">Reason</label>
          <input
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            type="text"
            maxLength={60}
            placeholder="Enter reason for leave..."
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:bg-white focus:outline-none focus:border-navy transition-all"
          />
        </div>

        {/* Customized File Upload Component */}
        <div className="flex flex-col gap-2 md:col-span-3">
          <label className="font-semibold text-sm text-slate-700">Upload Document</label> 
          
          <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 hover:bg-slate-100/60 transition-colors">
            
            {/* Hidden Native File Input wrapped inside a custom styled button label */}
            <label className="cursor-pointer inline-flex items-center justify-center px-4 py-2.5 bg-navy hover:bg-navy-800 text-white rounded-xl text-sm font-semibold transition-all shadow-sm">
              <span>Browse File</span>
              <input
                name="file"
                type="file"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {/* Dynamic Status Feedback */}
            <div className="mt-3 text-center">
              {isUploading ? (
                <div className='flex items-center justify-center gap-2 text-slate-600 text-sm'>
                  <Loader size={16} className='animate-spin text-navy' /> 
                  <span className="font-medium">Uploading to cloud...</span>
                </div>
              ) : formData.document_url ? (
                <div className='flex items-center justify-center gap-2 text-emerald-600 text-sm font-medium'> 
                  <ThumbsUp size={16}/>
                  <span>Document uploaded successfully!</span>
                </div>
              ) : (
                <span className='text-xs text-slate-400'>Supports PDF, JPG, or PNG</span>
              )}
            </div>

          </div>
        </div>

        {/* Submit Button */}
        <div className="col-span-3 flex justify-start pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-navy text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-navy-800 disabled:opacity-70 transition-all shadow-sm"
          >
            {isSubmitting ? "Submitting Application..." : "Submit Application"}
          </button>
        </div>

      </form>
    </div>
  );
};

export default Leaves;