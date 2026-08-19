import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { superService } from '../services/superService';
import ConfirmationModal from '../components/UI/ConfirmationModal';
import { ArrowBigLeft, ChevronLeft } from 'lucide-react';

const ManageUnits = () => {
  const [allMdas, setAllMdas] = useState([]);
  const [selectedMda, setSelectedMda] = useState(null);
  const [selectedDept, setSelectedDept] = useState(null);
  
  const [unitName, setUnitName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState({ type: '', data: null });

  useEffect(() => { fetchAllData(); }, []);

  const fetchAllData = async () => {
    try {
      const res = await superService.getMdas();
      setAllMdas(res.data || res);
    } catch (err) { toast.error("Failed to fetch MDAs"); }
  };

  const handleAction = async () => {
    const { type, data } = pendingAction;
    try {
      if (type === 'DELETE') {
        await superService.deleteUnit(data.id);
        toast.success("Unit deleted!");
        // Update local state
        const updatedDept = { ...selectedDept, units: selectedDept.units.filter(u => u.id !== data.id) };
        setSelectedDept(updatedDept);
      } 
      else if (type === 'CREATE') {
        const response = await superService.createUnit(selectedMda.id, selectedDept.id, { name: unitName });
        const newUnit = response.data || response;
        toast.success("Unit created!");
        const updatedDept = { ...selectedDept, units: [...(selectedDept.units || []), newUnit] };
        setSelectedDept(updatedDept);
      } 
      else if (type === 'UPDATE') {
        await superService.updateUnit(editingId, { name: unitName });
        toast.success("Unit updated!");
        const updatedDept = {
          ...selectedDept,
          units: selectedDept.units.map(u => u.id === editingId ? { ...u, name: unitName } : u)
        };
        setSelectedDept(updatedDept);
      }
      setUnitName('');
      setEditingId(null);
    } catch (err) {
      toast.error(err.response?.data?.message?.[0] || "Operation failed");
    } finally {
      setModalOpen(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
      <h2 className="text-xl font-bold mb-4">Manage Units</h2>

      {!selectedMda ? (
        // Step 1: Select MDA
        <div>
          <h3 className="mb-2 font-medium">Select MDA</h3>
          {allMdas.map(mda => (
            <button key={mda.id} onClick={() => setSelectedMda(mda)} className="block w-full text-left p-3 hover:bg-slate-50 border-b">{mda.name}</button>
          ))}
        </div>
      ) : !selectedDept ? (
        // Step 2: Select Department
        <div>
          <button onClick={() => setSelectedMda(null)} className="text-slate-600 flex items-center mb-4"><ChevronLeft /> Back to MDAs</button>
          <h3 className="mb-2 font-medium">Select Department for {selectedMda.name}</h3>
          {selectedMda.departments?.map(dept => (
            <button key={dept.id} onClick={() => setSelectedDept(dept)} className="block w-full text-left p-3 hover:bg-slate-50 border-b">{dept.name}</button>
          ))}
        </div>
      ) : (
        // Step 3: Manage Units
        <div>
          <button onClick={() => setSelectedDept(null)} className="text-slate-600 flex items-center mb-4"><ChevronLeft /> Back to Departments</button>
          <h3 className="font-bold text-lg mb-4">Units in {selectedDept.name}</h3>
          
          <div className="flex gap-2 mb-6">
            <input className="border p-2 flex-1 rounded-lg" value={unitName} onChange={(e) => setUnitName(e.target.value)} placeholder="Unit Name" />
            <button onClick={() => { if(!unitName) return; setPendingAction({ type: editingId ? 'UPDATE' : 'CREATE' }); setModalOpen(true); }} className="bg-blue-800 text-white px-4 py-2 rounded-lg">
              {editingId ? 'Update' : 'Add'}
            </button>
          </div>

          <div className="space-y-2">
            {selectedDept.units?.map(unit => (
              <div key={unit.id} className="flex justify-between items-center p-3 border rounded-lg">
                {unit.name}
                <div className="flex gap-2">
                  <button onClick={() => { setEditingId(unit.id); setUnitName(unit.name); }} className="text-blue-600">Edit</button>
                  <button onClick={() => { setPendingAction({ type: 'DELETE', data: unit }); setModalOpen(true); }} className="text-red-600">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <ConfirmationModal isOpen={modalOpen} title="Confirm" message="Are you sure?" onConfirm={handleAction} onCancel={() => setModalOpen(false)} />
    </div>
  );
};

export default ManageUnits;