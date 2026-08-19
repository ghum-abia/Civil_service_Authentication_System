import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { superService } from '../services/superService';
import ConfirmationModal from '../components/UI/ConfirmationModal';

const ManageMda = () => {
  const [mdas, setMdas] = useState([]);
  const [mdaName, setMdaName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState({ type: '', data: null });

  useEffect(() => {
    fetchMdas();
  }, []);

  const fetchMdas = async () => {
    try {
      const res = await superService.getMdas();
      const data = res.data; 
      setMdas(data.data);
    } catch (err) {
      toast.error("Failed to load MDAs");
      setMdas([]);
    }
  };

  const handleAction = async () => {
  const { type, data } = pendingAction;
  try {
    if (type === 'DELETE') {
      await superService.deleteMda(data.id);
      toast.success("MDA deleted successfully");
    } else if (type === 'CREATE') {
      await superService.createMda({ name: mdaName });
      toast.success(`MDA "${mdaName}" created!`);
    } else if (type === 'UPDATE') {
      await superService.updateMda(editingId, { name: mdaName });
      toast.success(`MDA updated to "${mdaName}"`);
    }
    setMdaName('');
    setEditingId(null);
    fetchMdas();
  } catch (err) {
    toast.error(err.response?.data?.message || "Operation failed");
  }
  setModalOpen(false);
};

  return (
    <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
      <h2 className="text-xl font-bold mb-6 text-slate-800">Manage MDAs</h2>
      
      {/* Form Section */}
      <div className="flex gap-2 mb-8">
        <input 
          className="border border-slate-300 p-2 rounded-lg flex-1 focus:ring-2 focus:ring-slate-500 outline-none"
          placeholder="Enter MDA Name"
          value={mdaName}
          onChange={(e) => setMdaName(e.target.value)}
        />
        <button 
          onClick={() => {
            if (!mdaName.trim()) return toast.error("Please enter a name");
            setPendingAction({ type: editingId ? 'UPDATE' : 'CREATE' });
            setModalOpen(true);
          }}
          className="bg-slate-700 text-white px-6 py-2 rounded-sm hover:bg-slate-600 transition"
        >
          {editingId ? 'Update MDA' : 'Create MDA'}
        </button>
        {editingId && (
          <button onClick={() => { setEditingId(null); setMdaName(''); }} className="text-slate-500 px-4">Cancel</button>
        )}
      </div>

      {/* List Section */}
      <div className="space-y-2">
        {mdas.length > 0 ? (
          mdas.map((mda) => (
            <div key={mda.id} className="flex justify-between items-center p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition">
              <span className="font-medium text-slate-700">{mda.name}</span>
              <div className="flex gap-4">
                <button onClick={() => { setEditingId(mda.id); setMdaName(mda.name); }} className="text-slate-600 hover:text-slate-800 font-semibold">Edit</button>
                <button onClick={() => { setPendingAction({ type: 'DELETE', data: mda }); setModalOpen(true); }} className="text-red-700 hover:text-red-800 font-semibold">Delete</button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-slate-400 py-10">No MDAs available.</p>
        )}
      </div>

      <ConfirmationModal 
        isOpen={modalOpen}
        title="Confirm Operation"
        message={`Are you sure you want to ${pendingAction.type.toLowerCase()} this MDA?`}
        onConfirm={handleAction}
        onCancel={() => setModalOpen(false)}
      />
    </div>
  );
};

export default ManageMda;