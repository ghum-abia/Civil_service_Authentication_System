import React, { useState, useEffect } from 'react';
import { UserPlus, Loader2, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'react-toastify';
import { api } from '../services/api';
import AddCivilServantModal from '../components/civilServants/AddCivilServant'; 

const CivilServants = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [servants, setServants] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination & Filter States
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  const fetchServants = async () => {
    setLoading(true);
    try {
      const response = await api.get('/employees', {
        params: {
          page,
          limit,
          search: activeSearch,
          isRetired: false
        }
      });

      const resData = response.data?.data || response.data;
      console.log('Fetched civil servants data:', resData);
      const items = resData?.items || resData?.docs || (Array.isArray(resData) ? resData : []);
      
      setServants(items);
      setTotalPages(resData?.totalPages || Math.ceil((resData?.total || items.length) / limit) || 1);
      console.log('total pages:', resData?.totalPages || 0);
      setTotalRecords(resData?.total || resData?.totalRecords || items.length);
    } catch (err) {
      console.error('Failed to fetch civil servants:', err);
      if (err.response?.status === 401) {
        toast.error('Session expired or unauthorized. Please log in again.');
      } else {
        toast.error('Could not load civil servants records.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServants();
  }, [page, limit, activeSearch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1); // Reset to page 1 on new search query
    setActiveSearch(searchInput);
  };

  const filteredServants = servants.filter(servant => !servant.isRetired);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Civil Servants Management</h1>
          <p className="text-sm text-slate-500">
            Total Database Records: <span className="font-semibold text-slate-700">{totalRecords.toLocaleString()}</span> Officer's Found
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center px-4 py-2.5 bg-navy hover:bg-navy-800 text-white rounded-xl text-sm font-semibold transition-all shadow-sm space-x-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>Register New Servant</span>
        </button>
      </div>

      {/* Search Bar Form */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between gap-4">
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, service number..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-navy"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            Search
          </button>
        </form>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
        {loading ? (
          <div className="flex items-center justify-center p-16 text-slate-400 space-x-2">
            <Loader2 className="w-6 h-6 animate-spin text-navy" />
            <span className="text-sm font-medium animate-pulse">Fetching records...</span>
          </div>
        ) : servants.length === 0 ? (
          <div className="text-center py-16 px-4">
            <p className="text-slate-500 text-sm">No civil servant records match your search criteria.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-3.5">Service No</th>
                  <th className="px-6 py-3.5">Full Name</th>
                  <th className="px-6 py-3.5">Cadre</th>
                  <th className="px-6 py-3.5">Grade Level</th>
                  <th className="px-6 py-3.5">Current MDA</th>
                  <th className="px-6 py-3.5">Phone Number</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
                {filteredServants.map((servant) => (
                  <tr key={servant.id || servant._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{servant.
                      id_card_service_number}</td>
                    <td className="px-6 py-4">{`${servant.surname || ''} ${servant.firstname || ''}`}</td>
                    <td className="px-6 py-4">{servant.cadre ? servant.cadre.replace(/_/g, ' ') : 'N/A'}</td>
                    <td className="px-6 py-4">Level {servant.grade_level}</td>
                    <td className="px-6 py-4">{servant.current_mda}</td>
                    <td className="px-6 py-4">{servant.phone_number}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer Controls */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
          <span className="text-xs text-slate-500">
            Page <span className="font-semibold text-slate-700">{page}</span> of <span className="font-semibold text-slate-700">{totalPages}</span>
          </span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1 || loading}
              className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page >= totalPages || loading}
              className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Registration Modal */}
      <AddCivilServantModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => {
          fetchServants();
        }}
      />
    </div>
  );
};

export default CivilServants;