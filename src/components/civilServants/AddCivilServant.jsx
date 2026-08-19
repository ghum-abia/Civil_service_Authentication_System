import React, { useState, useEffect } from 'react';
import { X, Loader2, UserPlus } from 'lucide-react';
import { toast } from 'react-toastify';
import { api } from '../../services/api';

const GENDERS = ['Male', 'Female'];
const MARITAL_STATUSES = ['Single', 'Married', 'Divorced', 'Widowed', 'Other'];
const APPOINTMENT_TYPES = ['Permanent', 'Temporary', 'Contract'];
const GRADE_LEVELS = Array.from({ length: 17 }, (_, i) => i + 1);

const STATES_OF_ORIGIN = [
  'Abia', 'Adamawa', 'Akwa_Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 
  'Cross_River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa', 
  'Kano', 'Kaduna', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Ogun', 
  'Ondo', 'Osun', 'Oyo', 'Niger', 'Plateau', 'Rivers', 'Sokoto', 'Zamfara', 'Yobe', 'Taraba'
];

const CADRES = [
  'ADMIN_OFFICERS_CADRE', 'ACCOUNTING_EXECUTIVE_OFFR_A_C__CADRE', 'AGRIC_OFFICER_SUPT_FIELD_ASST_CADRE',
  'ENGINEERING_CIVIL_MECHANICAL_ELECTRICAL_CADRE', 'EDUCATION_OFFICER_ASSISTANT_CADRE', 
  'MEDICAL_DENTAL_OFFICERS_CADRE', 'NURSING_CADRE', 'AUDIT_CADRE', 'PROGRAMME_ANALYST_CADRE', 
  'DATA_PROCESSING_OFFICER_CADRE', 'PLANNING_OFFICER_CADRE', 'Others'
];

const AddCivilServantModal = ({ isOpen, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [mdas, setMdas] = useState([]);
  const [fetchingMdas, setFetchingMdas] = useState(false);
  
  const [formData, setFormData] = useState({
    surname: '',
    firstname: '',
    gender: '',
    dateOfBirth: '',
    phoneNumber: '',
    homeAddress: '',
    nationality: '',
    maritalStatus: '',
    idCardServiceNumber: '',
    nin: '',
    stateOfOrigin: '',
    localGovernmentArea: '',
    cadre: '',
    department: '',
    gradeLevel: '',
    dutyStation: '',
    typeOfAppointment: '',
    dateOfFirstAppointment: '',
    currentMda: 'Government_House',
    academicQualifications: ''
  });

  useEffect(() => {
    if (isOpen) {
      const fetchMdas = async () => {
        setFetchingMdas(true);
        try {
          const response = await api.get('/mdas');
          const mdaData = response.data?.data || response.data || [];
          console.log('Fetched MDAs data:', mdaData);
          setMdas(mdaData);
        } catch (err) {
          console.error('Failed to fetch MDAs:', err);
          toast.error('Could not load MDAs list from server.');
        } finally {
          setFetchingMdas(false);
        }
      };
      fetchMdas();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    let sanitizedValue = value;

    if (name === 'phoneNumber') {
      sanitizedValue = value.replace(/\D/g, '').slice(0, 11);
    } else if (name === 'nin') {
      sanitizedValue = value.replace(/\D/g, '').slice(0, 11);
    } else if (name === 'surname' || name === 'firstname') {
      sanitizedValue = value.replace(/[^a-zA-Z\s-]/g, '');
    } else if (name === 'gradeLevel') {
      sanitizedValue = value === '' ? '' : Number(value);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: sanitizedValue
    }));
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        gradeLevel: Number(formData.gradeLevel),
        dateOfBirth: formData.dateOfBirth ? new Date(formData.dateOfBirth).toISOString() : '',
        dateOfFirstAppointment: formData.dateOfFirstAppointment ? new Date(formData.dateOfFirstAppointment).toISOString() : ''
      };

      const response = await api.post('/employees', payload);

      toast.success(response.data?.message || 'Civil servant record created successfully!');
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      console.error('Creation error:', err.response?.data);
      const errorList = err.response?.data?.errors || err.response?.data?.message;
      
      if (Array.isArray(errorList)) {
        toast.error(errorList[0] || 'Validation failed. Please check inputs.');
      } else {
        toast.error(errorList || 'Failed to create civil servant record.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-100 my-auto">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-navy/10 text-navy flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Register New Civil Servant</h3>
              <p className="text-xs text-slate-500">Secure record creation portal with strict format validation.</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-slate-700 p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Section 1: Personal Identification */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-3">1. Personal Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Surname *</label>
                <input 
                  type="text" 
                  name="surname" 
                  value={formData.surname} 
                  onChange={handleChange} 
                  required
                  placeholder="Enter surname"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">First Name *</label>
                <input 
                  type="text" 
                  name="firstname" 
                  value={formData.firstname} 
                  onChange={handleChange} 
                  required
                  placeholder="Enter first name"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Gender *</label>
                <select 
                  name="gender" 
                  value={formData.gender} 
                  onChange={handleChange} 
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                >
                  <option value="" disabled>Select gender</option>
                  {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>d

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Date of Birth *</label>
                <input 
                  type="date" 
                  name="dateOfBirth" 
                  
                  value={formData.dateOfBirth} 
                  onChange={handleChange} 
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Phone Number (11 digits) *</label>
                <input 
                  type="text" 
                  name="phoneNumber" 
                  value={formData.phoneNumber} 
                  onChange={handleChange} 
                  required
                  maxLength={11}
                  placeholder="08012345678"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Marital Status *</label>
                <select 
                  name="maritalStatus" 
                  value={formData.maritalStatus} 
                  onChange={handleChange} 
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                >
                  <option value="" disabled>Select status</option>
                  {MARITAL_STATUSES.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-medium text-slate-700 mb-1">Home Address *</label>
                <input 
                  type="text" 
                  name="homeAddress" 
                  value={formData.homeAddress} 
                  onChange={handleChange} 
                  required
                  placeholder="Enter full residential address"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 2: Origin & Identification */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-3">2. Identification & Origin</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Nationality *</label>
                <input 
                  type="text" 
                  name="nationality" 
                  value={formData.nationality} 
                  onChange={handleChange} 
                  required
                  placeholder="e.g. Nigerian"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">State of Origin *</label>
                <select 
                  name="stateOfOrigin" 
                  value={formData.stateOfOrigin} 
                  onChange={handleChange} 
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                >
                  <option value="" disabled>Select state</option>
                  {STATES_OF_ORIGIN.map(state => <option key={state} value={state}>{state.replace('_', ' ')}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Local Gov. Area (LGA) *</label>
                <input 
                  type="text" 
                  name="localGovernmentArea" 
                  value={formData.localGovernmentArea} 
                  onChange={handleChange} 
                  required
                  placeholder="Enter LGA"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">ID Card Service Number *</label>
                <input 
                  type="text" 
                  name="idCardServiceNumber" 
                  value={formData.idCardServiceNumber} 
                  onChange={handleChange} 
                  required
                  placeholder="STF/ADM/001"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">NIN (11 digits) *</label>
                <input 
                  type="text" 
                  name="nin" 
                  value={formData.nin} 
                  onChange={handleChange} 
                  required
                  maxLength={11}
                  placeholder="Enter 11-digit NIN"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 3: Professional & Service Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-3">3. Service & Posting Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Current MDA *</label>
                <select 
                  name="currentMda" 
                  value={formData.currentMda} 
                  onChange={handleChange} 
                  disabled={fetchingMdas}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy disabled:opacity-50"
                >
                  <option value="" disabled>{fetchingMdas ? 'Loading MDAs...' : 'Select MDA'}</option>
                  {mdas.map((mda) => (
                    <option key={mda.id} value={mda.type}>
                      {mda.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Cadre *</label>
                <select 
                  name="cadre" 
                  value={formData.cadre} 
                  onChange={handleChange} 
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                >
                  <option value="" disabled>Select cadre</option>
                  {CADRES.map(c => <option key={c} value={c}>{c.replace(/_/g, ' ')}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Department *</label>
                <input 
                  type="text" 
                  name="department" 
                  value={formData.department} 
                  onChange={handleChange} 
                  required
                  placeholder="Enter department"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Grade Level *</label>
                <select 
                  name="gradeLevel" 
                  value={formData.gradeLevel} 
                  onChange={handleChange} 
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                >
                  <option value="" disabled>Select grade level</option>
                  {GRADE_LEVELS.map(lvl => <option key={lvl} value={lvl}>Level {lvl}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Duty Station *</label>
                <input 
                  type="text" 
                  name="dutyStation" 
                  value={formData.dutyStation} 
                  onChange={handleChange} 
                  required
                  placeholder="Enter duty station"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Appointment Type *</label>
                <select 
                  name="typeOfAppointment" 
                  value={formData.typeOfAppointment} 
                  onChange={handleChange} 
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                >
                  <option value="" disabled>Select type</option>
                  {APPOINTMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Date of First Appointment *</label>
                <input 
                  type="date" 
                  name="dateOfFirstAppointment" 
                  value={formData.dateOfFirstAppointment} 
                  onChange={handleChange} 
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">Academic Qualifications *</label>
                <input 
                  type="text" 
                  name="academicQualifications" 
                  value={formData.academicQualifications} 
                  onChange={handleChange} 
                  required
                  placeholder="e.g. B.Sc Computer Science"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
                />
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-navy hover:bg-navy-800 text-white rounded-xl text-sm font-semibold transition-all shadow-sm flex items-center disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Registering...
                </>
              ) : (
                'Save Civil Servant'
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddCivilServantModal;