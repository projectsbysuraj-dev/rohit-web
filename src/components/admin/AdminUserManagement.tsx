import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User } from '../../types';
import { 
  Users, 
  UserCheck, 
  UserX, 
  Ban, 
  Search, 
  Download, 
  Eye, 
  Trash2, 
  X, 
  Phone, 
  Key,
  EyeOff,
  CheckCircle2,
  Database
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AdminUserManagement: React.FC = () => {
  const { users, updateUserStatus, deleteUser, deleteAllDemoUsers, clearAllUsers } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [revealedPasswords, setRevealedPasswords] = useState<Record<string, boolean>>({});
  const [actionSuccess, setActionSuccess] = useState<string>('');

  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [showDeleteDemoModal, setShowDeleteDemoModal] = useState<boolean>(false);
  const [showClearAllModal, setShowClearAllModal] = useState<boolean>(false);

  const togglePasswordVisibility = (userId: string) => {
    setRevealedPasswords(prev => ({ ...prev, [userId]: !prev[userId] }));
  };

  const showToast = (msg: string) => {
    setActionSuccess(msg);
    setTimeout(() => setActionSuccess(''), 3500);
  };

  const confirmDeleteUser = (u: User) => {
    setUserToDelete(u);
  };

  const handleExecuteDeleteUser = () => {
    if (userToDelete) {
      deleteUser(userToDelete.id);
      showToast(`User "${userToDelete.name}" database se delete ho gaya!`);
      setUserToDelete(null);
    }
  };

  const handleExecuteDeleteDemoUsers = () => {
    deleteAllDemoUsers();
    showToast('Sare Demo Users database se delete ho gaye!');
    setShowDeleteDemoModal(false);
  };

  const handleExecuteClearAllUsers = () => {
    clearAllUsers();
    showToast('Sabhi Users database se clear kar diye gaye!');
    setShowClearAllModal(false);
  };

  // Stats calculation
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'active').length;
  const inactiveUsers = users.filter(u => u.status === 'inactive').length;
  const blockedUsers = users.filter(u => u.status === 'blocked').length;

  const filteredUsers = users.filter(user => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = user.name.toLowerCase().includes(term) ||
                          user.email.toLowerCase().includes(term) ||
                          (user.phone && user.phone.includes(term)) ||
                          (user.password && user.password.toLowerCase().includes(term));
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Export CSV Functionality
  const exportUsersCSV = () => {
    const headers = ['ID', 'Name', 'Phone', 'Password', 'Email', 'Role', 'Status', 'Registered Date', 'Total Earned', 'Claims Count'];
    const rows = users.map(u => [
      u.id,
      `"${u.name}"`,
      `"${u.phone || 'N/A'}"`,
      `"${u.password || 'N/A'}"`,
      u.email,
      u.role,
      u.status,
      u.registeredDate,
      u.totalEarned,
      u.claimsCount
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Rohit_Tricks_Users_Supabase_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Registered Users Database
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
              <Database className="w-3 h-3 animate-pulse" />
              Supabase & Firebase Sync
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Aap sabhi registered users ke Naam, Mobile Number, or Passwords yahan dekh sakte hain aur database se completely delete kar sakte hain.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setShowDeleteDemoModal(true)}
            className="py-2.5 px-3.5 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-bold text-xs border border-amber-500/30 flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Sare Demo Users Ko Delete Karein"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Demo Users</span>
          </button>

          <button
            onClick={() => setShowClearAllModal(true)}
            className="py-2.5 px-3.5 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-bold text-xs border border-rose-500/30 flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Sare Users Clear Karein"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All Users</span>
          </button>

          <button
            onClick={exportUsersCSV}
            className="py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Success Notification Banner */}
      <AnimatePresence>
        {actionSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold text-xs flex items-center gap-2 shadow-lg"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{actionSuccess}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-xs font-semibold">Total Registered</span>
            <Users className="w-4 h-4 text-[#38bdf8]" />
          </div>
          <div className="text-2xl font-extrabold text-white">{totalUsers}</div>
          <p className="text-[11px] text-slate-400 mt-0.5">Supabase Database Users</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-xs font-semibold">Active Users</span>
            <UserCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-400">{activeUsers}</div>
          <p className="text-[11px] text-emerald-500/80 mt-0.5">Verified Active</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-xs font-semibold">Inactive Users</span>
            <UserX className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-amber-400">{inactiveUsers}</div>
          <p className="text-[11px] text-amber-500/80 mt-0.5">Dormant Accounts</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-xs font-semibold">Blocked Users</span>
            <Ban className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-extrabold text-rose-400">{blockedUsers}</div>
          <p className="text-[11px] text-rose-500/80 mt-0.5">Suspended Access</p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Naam, Mobile Number ya Email search karein..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {['all', 'active', 'inactive', 'blocked'].map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize whitespace-nowrap transition-colors cursor-pointer ${
                statusFilter === st
                  ? 'bg-sky-500 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">User (Naam)</th>
                <th className="p-4">Mobile Number</th>
                <th className="p-4">Password</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Earned</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500 font-medium">
                    Koi registered user nahi mila.
                  </td>
                </tr>
              ) : (
                filteredUsers.map(u => {
                  const isPasswordShow = revealedPasswords[u.id];
                  const cleanEmail = (u.email || '').replace(/projectsbysuraj\.app/gi, 'user.app');
                  return (
                    <tr key={u.id} className="hover:bg-slate-800/40 transition-colors">
                      {/* User Column */}
                      <td className="p-4 flex items-center gap-3">
                        <img
                          src={u.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'}
                          alt={u.name}
                          className="w-9 h-9 rounded-full object-cover ring-2 ring-slate-700 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-white text-xs">{u.name}</div>
                          <div className="text-[11px] text-slate-400">{cleanEmail}</div>
                        </div>
                      </td>

                      {/* Mobile Number Column */}
                      <td className="p-4">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-950 border border-slate-800 text-sky-400 font-mono font-bold text-xs">
                          <Phone className="w-3.5 h-3.5 text-sky-500" />
                          <span>{u.phone || '9999999999'}</span>
                        </div>
                      </td>

                      {/* Password Column */}
                      <td className="p-4">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-xl bg-slate-950 border border-slate-800 text-amber-300 font-mono text-xs">
                          <Key className="w-3.5 h-3.5 text-amber-400" />
                          <span>
                            {isPasswordShow
                              ? (u.password || '12345')
                              : (u.password ? '•'.repeat(Math.min(u.password.length, 8)) : '••••••')}
                          </span>
                          <button
                            type="button"
                            onClick={() => togglePasswordVisibility(u.id)}
                            className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer ml-1"
                            title={isPasswordShow ? 'Hide Password' : 'Show Password'}
                          >
                            {isPasswordShow ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>

                      {/* Role Column */}
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          u.role === 'admin' ? 'bg-orange-500/20 text-[#FF8C00] border border-orange-500/30' : 'bg-slate-800 text-slate-300'
                        }`}>
                          {u.role}
                        </span>
                      </td>

                      {/* Status Column */}
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold capitalize ${
                          u.status === 'active'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : u.status === 'blocked'
                            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}>
                          {u.status}
                        </span>
                      </td>

                      {/* Earned Column */}
                      <td className="p-4 font-bold text-emerald-400">
                        ₹{u.totalEarned}
                      </td>

                      {/* Actions Column */}
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedUser(u)}
                            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                            title="View Full Profile"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {u.status === 'blocked' ? (
                            <button
                              onClick={() => updateUserStatus(u.id, 'active')}
                              className="px-2.5 py-1 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-[11px] font-bold border border-emerald-500/20 transition-colors cursor-pointer"
                            >
                              Unblock
                            </button>
                          ) : (
                            <button
                              onClick={() => updateUserStatus(u.id, 'blocked')}
                              className="px-2.5 py-1 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-[11px] font-bold border border-rose-500/20 transition-colors cursor-pointer"
                            >
                              Block
                            </button>
                          )}

                          <button
                            onClick={() => confirmDeleteUser(u)}
                            className="p-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30 transition-colors cursor-pointer"
                            title="Database Se Delete Karein"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View User Profile Modal */}
      <AnimatePresence>
        {selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-800 text-white"
            >
              <button
                onClick={() => setSelectedUser(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center mb-6">
                <img
                  src={selectedUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'}
                  alt={selectedUser.name}
                  className="w-20 h-20 rounded-full object-cover ring-4 ring-sky-500 mx-auto mb-3"
                />
                <h3 className="text-lg font-extrabold text-white">{selectedUser.name}</h3>
                <p className="text-xs text-slate-400">{(selectedUser.email || '').replace(/projectsbysuraj\.app/gi, 'user.app')}</p>
                <span className="inline-block mt-2 px-3 py-0.5 rounded-full bg-slate-800 text-emerald-400 text-[11px] font-bold border border-slate-700">
                  {selectedUser.status.toUpperCase()}
                </span>
              </div>

              <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Mobile Number:</span>
                  <span className="font-extrabold text-sky-400 font-mono">{selectedUser.phone || '9999999999'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Password:</span>
                  <span className="font-extrabold text-amber-300 font-mono">{selectedUser.password || '12345'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Total Earned:</span>
                  <span className="font-extrabold text-emerald-400">₹{selectedUser.totalEarned}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Total Claims:</span>
                  <span className="font-bold text-white">{selectedUser.claimsCount} Offers</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Registered On:</span>
                  <span className="text-slate-300">{selectedUser.registeredDate}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  onClick={() => {
                    const u = selectedUser;
                    setSelectedUser(null);
                    confirmDeleteUser(u);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete From DB</span>
                </button>
                <button
                  onClick={() => setSelectedUser(null)}
                  className="py-2.5 px-4 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Delete Single User Confirmation Modal */}
        {userToDelete && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl text-center relative overflow-hidden"
            >
              <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Delete User?</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Kya aap <span className="text-white font-bold">"{userToDelete.name}"</span> ({userToDelete.phone || userToDelete.email}) ko Supabase aur Database se permanently delete karna chahte hain?
              </p>
              <div className="flex items-center justify-center gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => setUserToDelete(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleExecuteDeleteUser}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Haan, Delete Karein</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Delete Demo Users Modal */}
        {showDeleteDemoModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl text-center relative overflow-hidden"
            >
              <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Delete Demo Users?</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Kya aap sare Demo Users (Mock Users) ko database se permanently delete karna chahte hain?
              </p>
              <div className="flex items-center justify-center gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => setShowDeleteDemoModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleExecuteDeleteDemoUsers}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Haan, Delete Karein</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Clear All Users Modal */}
        {showClearAllModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl text-center relative overflow-hidden"
            >
              <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Clear All Users?</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                DHYAN DEIN: Kya aap SABHI registered users ko database se bilkul clear karna chahte hain?
              </p>
              <div className="flex items-center justify-center gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => setShowClearAllModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleExecuteClearAllUsers}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Haan, Sabhi Clear Karein</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

