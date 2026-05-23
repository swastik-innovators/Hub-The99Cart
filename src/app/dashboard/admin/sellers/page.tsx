"use client";

import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { Plus, Download, Search, Edit, Trash2, Loader2, AlertCircle, CheckCircle, RefreshCw, X, Store, Package, Phone, Briefcase, Tag } from "lucide-react";
import { format } from "date-fns";

interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  role: string;
}

interface SellerStore {
  id: string;
  store_name: string;
  store_slug: string;
  phone: string;
  business_type: string;
  description: string | null;
  categories: string[];
  social_links: Record<string, string>;
  created_at: string;
  profile: UserProfile | null;
}

export default function MasterAdminSellers() {
  const [sellers, setSellers] = useState<SellerStore[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]); // To select user for new seller onboarding
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [businessFilter, setBusinessFilter] = useState("all");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSeller, setEditingSeller] = useState<SellerStore | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  // Form fields
  const [selectedUserId, setSelectedUserId] = useState("");
  const [storeName, setStoreName] = useState("");
  const [storeSlug, setStoreSlug] = useState("");
  const [phone, setPhone] = useState("");
  const [businessType, setBusinessType] = useState("individual");
  const [description, setDescription] = useState("");
  const [categoriesInput, setCategoriesInput] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

  const fetchSellers = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem("auth_token");
      if (!token) {
        setError("Unauthorized. Please log in again.");
        return;
      }

      // Fetch Sellers
      const response = await fetch(`${API_URL}/admin/sellers`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const res = await response.json();

      if (response.ok && res.success) {
        setSellers(res.data || []);
      } else {
        setError(res.message || "Failed to load stores from database.");
      }

      // Fetch potential users (customers) to onboard
      const usersResponse = await fetch(`${API_URL}/admin/users`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const usersRes = await usersResponse.json();
      if (usersResponse.ok && usersRes.success) {
        // Only select profiles that are not already admins
        setUsers((usersRes.data || []).filter((u: UserProfile) => u.role !== "admin"));
      }

    } catch (err) {
      console.error(err);
      setError("Failed to communicate with the admin server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  // Sync slug auto-generation on store name change
  const handleStoreNameChange = (val: string) => {
    setStoreName(val);
    if (!editingSeller) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setStoreSlug(generatedSlug);
    }
  };

  const handleOpenOnboardModal = () => {
    setEditingSeller(null);
    setSelectedUserId("");
    setStoreName("");
    setStoreSlug("");
    setPhone("");
    setBusinessType("individual");
    setDescription("");
    setCategoriesInput("");
    setModalError(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (seller: SellerStore) => {
    setEditingSeller(seller);
    setSelectedUserId(seller.id);
    setStoreName(seller.store_name);
    setStoreSlug(seller.store_slug);
    setPhone(seller.phone);
    setBusinessType(seller.business_type);
    setDescription(seller.description || "");
    setCategoriesInput(seller.categories.join(", "));
    setModalError(null);
    setIsModalOpen(true);
  };

  const handleSaveSeller = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalLoading(true);
    setModalError(null);

    const token = localStorage.getItem("auth_token");
    if (!token) {
      setModalError("Session expired. Please log in.");
      setModalLoading(false);
      return;
    }

    const categoriesArray = categoriesInput
      .split(",")
      .map(c => c.trim())
      .filter(c => c.length > 0);

    try {
      if (editingSeller) {
        // Edit Seller Store details
        const response = await fetch(`${API_URL}/admin/sellers/${editingSeller.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            store_name: storeName,
            store_slug: storeSlug,
            phone,
            business_type: businessType,
            description: description || null,
            categories: categoriesArray
          })
        });
        const res = await response.json();

        if (response.ok && res.success) {
          // Keep user profile information intact
          const updatedStore = {
            ...res.data,
            profile: editingSeller.profile
          };
          setSellers(prev => prev.map(s => s.id === editingSeller.id ? updatedStore : s));
          setIsModalOpen(false);
        } else {
          setModalError(res.message || "Failed to update store.");
        }
      } else {
        // Onboard Seller manually
        if (!selectedUserId || !storeName || !storeSlug || !phone) {
          setModalError("Please fill out all required fields.");
          setModalLoading(false);
          return;
        }

        const response = await fetch(`${API_URL}/admin/sellers`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            userId: selectedUserId,
            store_name: storeName,
            store_slug: storeSlug,
            phone,
            business_type: businessType,
            description: description || null,
            categories: categoriesArray
          })
        });
        const res = await response.json();

        if (response.ok && res.success) {
          // Re-fetch to load correct profile join
          fetchSellers();
          setIsModalOpen(false);
        } else {
          setModalError(res.message || "Failed to onboard seller.");
        }
      }
    } catch (err) {
      console.error(err);
      setModalError("Network communication failed.");
    } finally {
      setModalLoading(false);
    }
  };

  const handleDeleteSeller = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove store "${name}"? This deletes the seller profile and resets the user's role to standard buyer.`)) {
      return;
    }

    try {
      const token = localStorage.getItem("auth_token");
      if (!token) return;

      const response = await fetch(`${API_URL}/admin/sellers/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const res = await response.json();

      if (response.ok && res.success) {
        setSellers(prev => prev.filter(s => s.id !== id));
      } else {
        alert(res.message || "Failed to delete store.");
      }
    } catch (err) {
      console.error(err);
      alert("Error occurred while deleting store.");
    }
  };

  const stats = useMemo(() => {
    const total = sellers.length;
    const individual = sellers.filter(s => s.business_type === "individual").length;
    const company = sellers.filter(s => s.business_type === "company").length;
    const totalCategories = Array.from(new Set(sellers.flatMap(s => s.categories))).length;

    return { total, individual, company, totalCategories };
  }, [sellers]);

  const filteredSellers = useMemo(() => {
    return sellers.filter(s => {
      const matchesSearch = 
        s.store_name.toLowerCase().includes(search.toLowerCase()) || 
        s.store_slug.toLowerCase().includes(search.toLowerCase()) ||
        (s.profile?.email || "").toLowerCase().includes(search.toLowerCase()) ||
        s.id.toLowerCase().includes(search.toLowerCase());
      
      const matchesBusiness = businessFilter === "all" || s.business_type === businessFilter;

      return matchesSearch && matchesBusiness;
    });
  }, [sellers, search, businessFilter]);

  // Find users who are NOT yet sellers
  const availableUsers = useMemo(() => {
    const existingSellerIds = new Set(sellers.map(s => s.id));
    return users.filter(u => !existingSellerIds.has(u.id));
  }, [users, sellers]);

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1">Sellers & Creator Stores</h1>
          <p className="text-muted text-sm">Monitor public storefronts, register existing users as sellers, customize slugs, and manage subdomains.</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button 
            onClick={fetchSellers} 
            className="flex items-center justify-center p-2.5 rounded-xl border border-border bg-background hover:bg-light-bg transition-colors"
            title="Refresh list"
          >
            <RefreshCw className={`w-4 h-4 text-muted ${loading ? "animate-spin" : ""}`} />
          </button>
          <button 
            onClick={handleOpenOnboardModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all transform active:scale-95"
          >
            <Plus className="w-4 h-4" /> Onboard New Creator
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-error/10 border border-error/20 text-error flex items-center gap-3 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="font-semibold">{error}</span>
        </div>
      )}

      {/* Stats Blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-background border border-border rounded-[24px] p-5 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-muted font-bold text-[10px] mb-1 uppercase tracking-wider">Total Creator Stores</h3>
          <p className="text-2xl font-black text-foreground">{stats.total}</p>
        </div>
        <div className="bg-background border border-border rounded-[24px] p-5 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-muted font-bold text-[10px] mb-1 uppercase tracking-wider">Individual Creators</h3>
          <p className="text-2xl font-black text-primary">{stats.individual}</p>
        </div>
        <div className="bg-background border border-border rounded-[24px] p-5 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-muted font-bold text-[10px] mb-1 uppercase tracking-wider">Registered Companies</h3>
          <p className="text-2xl font-black text-success">{stats.company}</p>
        </div>
        <div className="bg-background border border-border rounded-[24px] p-5 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-muted font-bold text-[10px] mb-1 uppercase tracking-wider">Unique Categories</h3>
          <p className="text-2xl font-black text-warning">{stats.totalCategories}</p>
        </div>
      </div>

      {/* Filters Area */}
      <div className="bg-background border border-border rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by store name, slug or email..." 
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm transition-all"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
          <select 
            value={businessFilter}
            onChange={(e) => setBusinessFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-border bg-light-bg text-xs font-bold focus:outline-none focus:border-primary min-w-max cursor-pointer"
          >
            <option value="all">All Entity Types</option>
            <option value="individual">Individual</option>
            <option value="company">Company</option>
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
                <th className="p-4">Store Identity</th>
                <th className="p-4">Subdomain / Slug</th>
                <th className="p-4">Business type</th>
                <th className="p-4">Store categories</th>
                <th className="p-4">Phone contact</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                Array(4).fill(0).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="p-4"><div className="w-4 h-4 bg-muted/20 rounded"></div></td>
                    <td className="p-4 flex items-center gap-3"><div className="w-10 h-10 bg-muted/20 rounded-lg"></div><div className="space-y-2"><div className="w-32 h-3 bg-muted/20 rounded"></div><div className="w-20 h-2 bg-muted/10 rounded"></div></div></td>
                    <td className="p-4"><div className="w-24 h-3 bg-muted/20 rounded"></div></td>
                    <td className="p-4"><div className="w-16 h-3 bg-muted/20 rounded"></div></td>
                    <td className="p-4"><div className="w-28 h-3 bg-muted/20 rounded"></div></td>
                    <td className="p-4"><div className="w-20 h-3 bg-muted/20 rounded"></div></td>
                    <td className="p-4"><div className="w-24 h-8 bg-muted/20 rounded-lg mx-auto"></div></td>
                  </tr>
                ))
              ) : filteredSellers.length > 0 ? (
                filteredSellers.map((seller) => (
                  <tr key={seller.id} className="hover:bg-light-bg/30 transition-colors group">
                    <td className="p-4"><input type="checkbox" className="rounded border-border accent-primary w-4 h-4" /></td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 text-secondary flex items-center justify-center font-black shrink-0">
                          <Store className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <Link href={`/dashboard/admin/sellers/${seller.id}`}>
                            <p className="font-bold text-foreground text-sm line-clamp-1 hover:text-primary transition-colors cursor-pointer hover:underline">{seller.store_name}</p>
                          </Link>
                          <p className="text-[10px] text-muted truncate max-w-[200px]">{seller.profile?.email || "No owner profile"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-0.5">
                        <span className="font-mono text-xs text-foreground font-semibold bg-light-bg px-2 py-1 rounded-md border border-border">{seller.store_slug}</span>
                        <p className="text-[9px] text-primary font-bold lowercase tracking-tighter truncate max-w-[160px]">{seller.store_slug}.the99cart.com</p>
                      </div>
                    </td>
                    <td className="p-4">
                      {seller.business_type === "company" ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success/10 text-success text-[10px] font-black uppercase tracking-tight"><Briefcase className="w-3 h-3" /> Company</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-muted/10 text-muted text-[10px] font-black uppercase tracking-tight">Individual</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1 max-w-[200px]">
                        {seller.categories.length > 0 ? (
                          seller.categories.map((c, idx) => (
                            <span key={idx} className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-light-bg border border-border text-[9px] font-black uppercase rounded text-muted">
                              <Tag className="w-2.5 h-2.5" /> {c}
                            </span>
                          ))
                        ) : (
                          <span className="text-muted text-[10px]">—</span>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-foreground"><Phone className="w-3.5 h-3.5 text-muted" /> {seller.phone}</span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                        <button 
                          onClick={() => handleOpenEditModal(seller)}
                          title="Edit Store Info" 
                          className="p-2 text-muted hover:text-foreground rounded-xl border border-border bg-background hover:shadow-md transition-all"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteSeller(seller.id, seller.store_name)}
                          title="Remove Store profile" 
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
                      <p className="font-bold text-foreground">No creator stores found</p>
                      <p className="text-sm text-muted">No database rows matches the search criteria.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border flex items-center justify-between bg-light-bg/10">
          <span className="text-xs font-bold text-muted">Showing {filteredSellers.length} of {sellers.length} registered seller profiles</span>
        </div>
      </div>

      {/* ONBOARD & EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-background border border-border rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl animate-scaleUp">
            <div className="flex justify-between items-center px-8 py-6 border-b border-border bg-light-bg/20">
              <h3 className="text-xl font-black text-foreground">
                {editingSeller ? "Edit Store Details" : "Onboard New Creator"}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="p-1.5 rounded-xl border border-border hover:bg-light-bg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSeller} className="p-8 space-y-5">
              {modalError && (
                <div className="p-3 rounded-xl bg-error/10 border border-error/20 text-error flex items-center gap-2 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span className="font-bold">{modalError}</span>
                </div>
              )}

              {!editingSeller && (
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-foreground uppercase tracking-widest">Select Existing User Profile</label>
                  <select 
                    value={selectedUserId}
                    onChange={(e) => setSelectedUserId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm"
                    required
                  >
                    <option value="">-- Choose User Profile to Onboard --</option>
                    {availableUsers.map(user => (
                      <option key={user.id} value={user.id}>
                        {user.full_name || "No name"} ({user.email})
                      </option>
                    ))}
                  </select>
                  <p className="text-[10px] text-muted">Only profiles with 'customer' or 'seller' roles can be selected.</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-foreground uppercase tracking-widest">Store Name</label>
                  <input 
                    type="text" 
                    value={storeName}
                    onChange={(e) => handleStoreNameChange(e.target.value)}
                    placeholder="Infinity Store"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-foreground uppercase tracking-widest">Store Slug (Subdomain)</label>
                  <input 
                    type="text" 
                    value={storeSlug}
                    onChange={(e) => setStoreSlug(e.target.value.toLowerCase())}
                    placeholder="infinity-store"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm font-mono"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-foreground uppercase tracking-widest">Store Contact Phone</label>
                  <input 
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 99999-99999"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-foreground uppercase tracking-widest">Business Entity</label>
                  <select 
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm"
                  >
                    <option value="individual">Individual Creator</option>
                    <option value="company">Registered Company</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-foreground uppercase tracking-widest">Store Categories (comma-separated)</label>
                <input 
                  type="text" 
                  value={categoriesInput}
                  onChange={(e) => setCategoriesInput(e.target.value)}
                  placeholder="Software, Templates, UI Kits, Graphics"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-foreground uppercase tracking-widest">Store Description</label>
                <textarea 
                  rows={3} 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell clients what this digital designer specializes in..."
                  className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm resize-none"
                />
              </div>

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
                  {modalLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : editingSeller ? "Save Changes" : "Onboard Seller"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
