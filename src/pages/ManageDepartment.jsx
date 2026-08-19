import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { superService } from '../services/superService';
import ConfirmationModal from '../components/UI/ConfirmationModal';
import { ArrowBigLeft, ChevronLeft } from 'lucide-react';

const ManageDepartment = () => {
  const [allMdas, setAllMdas] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedMda, setSelectedMda] = useState(null);

  // Department Actions State
  const [deptName, setDeptName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState({ type: '', data: null });

  useEffect(() => { fetchAllData(); }, []);

  const fetchAllData = async () => {
    try {
      const res = await superService.getMdas();
      
      // Safely extract the array from various common API response formats
      const data = res.data?.data || res.data?.items || res.data || res;
      setAllMdas(Array.isArray(data) ? data : []);
    } catch (err) { 
      toast.error("Failed to fetch data");
      setAllMdas([])
    }
  };

  const filteredMdas = allMdas.filter(mda =>
    mda.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAction = async () => {
    const { type, data } = pendingAction;
    try {
      if (type === 'DELETE') {
        await superService.deleteDepartment(selectedMda.id, data.id);
        toast.success(`Department "${data.name}" deleted!`);
        
        // Create new state with the department removed
        const updatedDepartments = selectedMda.departments.filter(d => d.id !== data.id);
        const updatedMda = { ...selectedMda, departments: updatedDepartments };
        
        setSelectedMda(updatedMda);
        setAllMdas(prev => prev.map(m => m.id === updatedMda.id ? updatedMda : m));
      } 
      else if (type === 'CREATE') {
        console.log(selectedMda.id, deptName)
        const res = await superService.createDepartment({
          mdaId: selectedMda.id,
          name: deptName
        });
        toast.success(`Department "${deptName}" created!`);
        
        // Add new department to the list (assuming API returns the new object)
        const newDept = res.data || res;
        const updatedMda = { ...selectedMda, departments: [...selectedMda.departments, newDept] };
        
        setSelectedMda(updatedMda);
        setAllMdas(prev => prev.map(m => m.id === updatedMda.id ? updatedMda : m));
      }

      else if (type === 'UPDATE') {
        await superService.updateDepartment(selectedMda.id, editingId, { name: deptName });
        toast.success(`Department updated to ${deptName}`);
        
        // Replace the specific department in the list
        const updatedDepartments = selectedMda.departments.map(d => 
          d.id === editingId ? { ...d, name: deptName } : d
        );
        const updatedMda = { ...selectedMda, departments: updatedDepartments };
        
        setSelectedMda(updatedMda);
        setAllMdas(prev => prev.map(m => m.id === updatedMda.id ? updatedMda : m));
      }
      
      setDeptName('');
      setEditingId(null);
    } catch (err) {
      toast.error(err.response?.data?.message?.[0] || "Operation failed");
    } finally {
      setModalOpen(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl border border-slate-200">
      <h2 className="text-xl font-bold mb-4">Manage Departments</h2>

      {/* Search/Select MDA */}
      {!selectedMda ? (
        <div className="mb-6">
          <input
            className="border p-2 w-full rounded"
            placeholder="Search MDA to manage departments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="mt-2 space-y-1">
            {filteredMdas.map(mda => (
              <button key={mda.id} onClick={() => setSelectedMda(mda)} className="block w-full text-left p-2 hover:bg-blue-50 border-b">
                {mda.name}
              </button>
            ))}
            {search && filteredMdas.length === 0 && <p className="text-red-600">"{search}" MDA not found</p>}
          </div>
        </div>
      ) : (
        <div>
          <button onClick={() => setSelectedMda(null)} className="text-sm text-slate-600 flex items-center mb-4"><ChevronLeft /> Back to search</button>
          <h3 className="font-bold text-lg mb-4">MDA: {selectedMda.name}</h3>

          {/* Create Form */}
          <div className="flex gap-2 mb-6">
            <input className="border p-2 flex-1 rounded" value={deptName} onChange={(e) => setDeptName(e.target.value)} placeholder="Dept Name" />
            <button onClick={() => { setPendingAction({ type: editingId ? 'UPDATE' : 'CREATE' }); setModalOpen(true); }} className="bg-slate-700 text-white px-4 py-2 rounded">
              {editingId ? 'Update' : 'Add Department'}
            </button>
          </div>

          {/* List existing departments for selected MDA */}
          <div className="space-y-2">
            {selectedMda.departments?.map(dept => (
              <div key={dept.id} className="flex justify-between p-3 border-b">
                {dept.name}
                <div className="flex gap-2">
                  <button onClick={() => { setEditingId(dept.id); setDeptName(dept.name); }} className="text-slate-700">Edit</button>
                  <button onClick={() => { setPendingAction({ type: 'DELETE', data: dept }); setModalOpen(true); }} className="text-red-700">Delete</button>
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

export default ManageDepartment;