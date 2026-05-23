"use client";

import { useState, useEffect, useMemo } from "react";
import { Plus, Download, Filter, Search, Edit, Trash2, Loader2, AlertCircle, CheckCircle, XCircle, RefreshCw, X } from "lucide-react";
import { format } from "date-fns";

interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  role: "customer" | "seller" | "admin";
  is_verified: boolean;
  onboarding_completed: boolean;
  created_at: string;
}

export default function MasterAdminCustomers() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  // Form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<"customer" | "seller" | "admin">("customer");
  const [isVerified, setIsVerified] = useState(true);
  const [onboardingCompleted, setOnboardingCompleted] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem("auth_token");
      if (!token) {
        setError("Unauthorized. Please log in again.");
        return;
      }

      const response = await fetch(`${API_URL}/admin/users`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const res = await response.json();

      if (response.ok && res.success) {
        setUsers(res.data || []);
      } else {
        setError(res.message || "Failed to load users from database.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to communicate with the admin server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleOpenCreateModal = () => {
    setEditingUser(null);
    setEmail("");
    setPassword("");
    setFullName("");
    setPhone("");
    setRole("customer");
    setIsVerified(true);
    setOnboardingCompleted(true);
    setModalError(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (user: UserProfile) => {
    setEditingUser(user);
    setEmail(user.email);
    setPassword(""); // Clear password for security, only update if entered
    setFullName(user.full_name || "");
    setPhone(user.phone || "");
    setRole(user.role);
    setIsVerified(user.is_verified);
    setOnboardingCompleted(user.onboarding_completed);
    setModalError(null);
    setIsModalOpen(true);
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalLoading(true);
    setModalError(null);

    const token = localStorage.getItem("auth_token");
    if (!token) {
      setModalError("Session expired. Please log in.");
      setModalLoading(false);
      return;
    }

    try {
      if (editingUser) {
        // Edit User
        const response = await fetch(`${API_URL}/admin/users/${editingUser.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            full_name: fullName || null,
            phone: phone || null,
            role,
            is_verified: isVerified,
            onboarding_completed: onboardingCompleted,
            ...(password ? { password } : {})
          })
        });
        const res = await response.json();

        if (response.ok && res.success) {
          setUsers(prev => prev.map(u => u.id === editingUser.id ? res.data : u));
          setIsModalOpen(false);
        } else {
          setModalError(res.message || "Failed to update user.");
        }
      } else {
        // Create User
        if (!email || !password) {
          setModalError("Email and Password are required for new users.");
          setModalLoading(false);
          return;
        }

        const response = await fetch(`${API_URL}/admin/users`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            email,
            password,
            full_name: fullName || null,
            phone: phone || null,
            role
          })
        });
        const res = await response.json();

        if (response.ok && res.success) {
          setUsers(prev => [res.data, ...prev]);
          setIsModalOpen(false);
        } else {
          setModalError(res.message || "Failed to create user.");
        }
      }
    } catch (err) {
      console.error(err);
      setModalError("Network communication failed.");
    } finally {
      setModalLoading(false);
    }
  };

  const handleDeleteUser = async (id: string, name: string) => {
    if (!confirm(`Are you absolutely sure you want to delete user "${name || id}"? All associated store and data will be permanently wiped.`)) {
      return;
    }

    try {
      const token = localStorage.getItem("auth_token");
      if (!token) return;

      const response = await fetch(`${API_URL}/admin/users/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const res = await response.json();

      if (response.ok && res.success) {
        setUsers(prev => prev.filter(u => u.id !== id));
      } else {
        alert(res.message || "Failed to delete user.");
      }
    } catch (err) {
      console.error(err);
      alert("Error occurred while deleting user.");
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchesSearch = 
        u.email.toLowerCase().includes(search.toLowerCase()) || 
        (u.full_name || "").toLowerCase().includes(search.toLowerCase()) ||
        u.id.toLowerCase().includes(search.toLowerCase());
      
      const matchesRole = roleFilter === "all" || u.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1">Customer & User Management</h1>
          <p className="text-muted text-sm">Directly manage real database users, edit roles, reset passwords, and approve seller status.</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button 
            onClick={fetchUsers} 
            className="flex items-center justify-center p-2.5 rounded-xl border border-border bg-background hover:bg-light-bg transition-colors"
            title="Refresh database"
          >
            <RefreshCw className={`w-4 h-4 text-muted ${loading ? "animate-spin" : ""}`} />
          </button>
          <button 
            onClick={handleOpenCreateModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all transform active:scale-95"
          >
            <Plus className="w-4 h-4" /> Add User Manually
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-error/10 border border-error/20 text-error flex items-center gap-3 text-sm animate-shake">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="font-semibold">{error}</span>
          <button onClick={fetchUsers} className="underline font-bold ml-auto hover:opacity-80">Retry</button>
        </div>
      )}

      {/* Filters Area */}
      <div className="bg-background border border-border rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or UUID..." 
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm transition-all"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
          <select 
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-border bg-light-bg text-xs font-bold focus:outline-none focus:border-primary min-w-max cursor-pointer"
          >
            <option value="all">All Roles</option>
            <option value="customer">Customers</option>
            <option value="seller">Sellers / Creators</option>
            <option value="admin">Administrators</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-bg/50 border-b border-border text-[10px] uppercase tracking-widest text-muted font-black">
                <th className="p-4 w-12"><input type="checkbox" className="rounded border-border accent-primary w-4 h-4" /></th>
                <th className="p-4">User profile</th>
                <th className="p-4">Contact info</th>
                <th className="p-4">Role</th>
                <th className="p-4">Joined date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                Array(5).fill(0).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="p-4"><div className="w-4 h-4 bg-muted/20 rounded"></div></td>
                    <td className="p-4 flex items-center gap-3"><div className="w-10 h-10 bg-muted/20 rounded-full"></div><div className="space-y-2"><div className="w-32 h-3 bg-muted/20 rounded"></div><div className="w-20 h-2 bg-muted/10 rounded"></div></div></td>
                    <td className="p-4"><div className="w-24 h-3 bg-muted/20 rounded"></div></td>
                    <td className="p-4"><div className="w-16 h-3 bg-muted/20 rounded"></div></td>
                    <td className="p-4"><div className="w-20 h-3 bg-muted/20 rounded"></div></td>
                    <td className="p-4"><div className="w-16 h-6 bg-muted/20 rounded-full"></div></td>
                    <td className="p-4"><div className="w-24 h-8 bg-muted/20 rounded-lg mx-auto"></div></td>
                  </tr>
                ))
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-light-bg/30 transition-colors group">
                    <td className="p-4"><input type="checkbox" className="rounded border-border accent-primary w-4 h-4" /></td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-black text-sm uppercase shrink-0">
                          {user.full_name ? user.full_name.substring(0, 2) : user.email.substring(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-foreground text-sm line-clamp-1 group-hover:text-primary transition-colors">{user.full_name || "No name set"}</p>
                          <p className="text-[10px] text-muted font-mono tracking-tighter truncate max-w-[200px]">{user.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-0.5">
                        <p className="text-xs font-semibold text-foreground">{user.email}</p>
                        <p className="text-[10px] text-muted font-medium">{user.phone || "—"}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      {user.role === "admin" && <span className="px-2.5 py-0.5 rounded-full bg-error/10 text-error text-[10px] font-black uppercase tracking-tight">Admin</span>}
                      {user.role === "seller" && <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-tight">Creator</span>}
                      {user.role === "customer" && <span className="px-2.5 py-0.5 rounded-full bg-muted/10 text-muted text-[10px] font-black uppercase tracking-tight">Buyer</span>}
                    </td>
                    <td className="p-4 text-xs font-medium text-muted">
                      {user.created_at ? format(new Date(user.created_at), "MMM dd, yyyy") : "—"}
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        {user.is_verified ? (
                          <span className="inline-flex items-center gap-1 text-success text-[10px] font-bold"><CheckCircle className="w-3 h-3" /> Verified</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-muted text-[10px] font-bold"><XCircle className="w-3 h-3" /> Unverified</span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                        <button 
                          onClick={() => handleOpenEditModal(user)}
                          title="Edit User Info" 
                          className="p-2 text-muted hover:text-foreground rounded-xl border border-border bg-background hover:shadow-md transition-all"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteUser(user.id, user.full_name || user.email)}
                          title="Delete User" 
                          className="p-2 text-muted hover:text-error rounded-xl border border-border bg-background hover:shadow-md transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="p-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-light-bg rounded-full flex items-center justify-center text-muted">
                        <Search className="w-8 h-8" />
                      </div>
                      <p className="font-bold text-foreground">No users found</p>
                      <p className="text-sm text-muted">No database rows matches the search criteria.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-border flex items-center justify-between bg-light-bg/10">
          <span className="text-xs font-bold text-muted">Showing {filteredUsers.length} of {users.length} database profiles</span>
        </div>
      </div>

      {/* CREATE & EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-background border border-border rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl animate-scaleUp">
            <div className="flex justify-between items-center px-8 py-6 border-b border-border bg-light-bg/20">
              <h3 className="text-xl font-black text-foreground">
                {editingUser ? "Edit User Profile" : "Register User Manually"}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="p-1.5 rounded-xl border border-border hover:bg-light-bg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveUser} className="p-8 space-y-5">
              {modalError && (
                <div className="p-3 rounded-xl bg-error/10 border border-error/20 text-error flex items-center gap-2 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span className="font-bold">{modalError}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-black text-foreground uppercase tracking-widest">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={!!editingUser}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm disabled:opacity-50"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-foreground uppercase tracking-widest">
                  {editingUser ? "New Password (Leave blank to keep current)" : "Password"}
                </label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={editingUser ? "••••••••" : "At least 6 characters"}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm"
                  required={!editingUser}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-foreground uppercase tracking-widest">Full Name</label>
                  <input 
                    type="text" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-foreground uppercase tracking-widest">Phone Number</label>
                  <input 
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555-0000"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-foreground uppercase tracking-widest">User Role</label>
                  <select 
                    value={role}
                    onChange={(e) => setRole(e.target.value as any)}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm"
                  >
                    <option value="customer">Buyer / Customer</option>
                    <option value="seller">Seller / Creator</option>
                    <option value="admin">Platform Admin</option>
                  </select>
                </div>
                {editingUser && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-foreground uppercase tracking-widest">Verification</label>
                    <select 
                      value={isVerified ? "true" : "false"}
                      onChange={(e) => setIsVerified(e.target.value === "true")}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm"
                    >
                      <option value="true">Verified</option>
                      <option value="false">Unverified</option>
                    </select>
                  </div>
                )}
              </div>

              {editingUser && role === "seller" && (
                <div className="flex items-center gap-3 py-2 border-y border-border/50">
                  <input 
                    type="checkbox" 
                    id="onb"
                    checked={onboardingCompleted}
                    onChange={(e) => setOnboardingCompleted(e.target.checked)}
                    className="rounded border-border accent-primary w-4 h-4 cursor-pointer"
                  />
                  <label htmlFor="onb" className="text-xs font-bold text-foreground cursor-pointer select-none">
                    Mark seller onboarding as completed (Enables store access)
                  </label>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-border bg-light-bg/10 -mx-8 -mb-8 px-8 py-5">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  disabled={modalLoading}
                  className="px-5 py-2.5 rounded-xl border border-border bg-background text-sm font-bold hover:bg-light-bg transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={modalLoading}
                  className="px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 min-w-[100px] disabled:opacity-50"
                >
                  {modalLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : editingUser ? "Save Updates" : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
