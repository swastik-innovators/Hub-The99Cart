import { Plus, Download, Upload, Filter, Search, MoreVertical, Edit, Trash2, Eye, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";

export default function MasterAdminProducts() {
  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1">Products Management</h1>
          <p className="text-muted text-sm">Review, approve, and manage all marketplace assets.</p>
        </div>
        <div className="flex gap-3">
          <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-background text-sm font-bold shadow-sm hover:bg-light-bg transition-colors">
            <Upload className="w-4 h-4" /> Import
          </button>
          <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-background text-sm font-bold shadow-sm hover:bg-light-bg transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-bold shadow-sm hover:bg-primary/90 transition-colors">
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>
      </div>

      {/* Filters Area */}
      <div className="bg-background border border-border rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search products by title or ID..." 
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm transition-colors"
            />
          </div>
          <button className="p-2 rounded-xl border border-border bg-background hover:bg-light-bg transition-colors">
            <Filter className="w-4 h-4 text-muted" />
          </button>
        </div>
        
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
          <select className="px-3 py-2 rounded-xl border border-border bg-light-bg text-sm font-medium focus:outline-none focus:border-primary min-w-max">
            <option>All Statuses</option>
            <option>Approved</option>
            <option>Pending</option>
            <option>Rejected</option>
          </select>
          <select className="px-3 py-2 rounded-xl border border-border bg-light-bg text-sm font-medium focus:outline-none focus:border-primary min-w-max">
            <option>All Categories</option>
            <option>UI Kits</option>
            <option>Templates</option>
          </select>
          <select className="px-3 py-2 rounded-xl border border-border bg-light-bg text-sm font-medium focus:outline-none focus:border-primary min-w-max">
            <option>Newest First</option>
            <option>Highest Sales</option>
            <option>Highest Rating</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-background border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-bg border-b border-border text-xs uppercase tracking-wider text-muted">
                <th className="p-4 font-bold w-12"><input type="checkbox" className="rounded border-border accent-primary w-4 h-4" /></th>
                <th className="p-4 font-bold">Product</th>
                <th className="p-4 font-bold">Seller</th>
                <th className="p-4 font-bold">Price</th>
                <th className="p-4 font-bold">Stats</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold">Date</th>
                <th className="p-4 font-bold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { title: "Able Pro Admin Template", seller: "Phoenix Coded", price: 49, dl: 3400, rate: 4.9, status: "Approved", date: "Oct 24, 2023" },
                { title: "SaaS Starter Kit", seller: "UI Forge", price: 79, dl: 1250, rate: 4.8, status: "Approved", date: "Oct 22, 2023" },
                { title: "Fintech App UI Kit", seller: "Design Studio", price: 39, dl: 0, rate: 0, status: "Pending", date: "Oct 26, 2023" },
                { title: "AI Midjourney Prompts", seller: "Prompt Base", price: 19, dl: 8200, rate: 4.9, status: "Approved", date: "Sep 14, 2023" },
                { title: "E-commerce React", seller: "DevAcademy", price: 99, dl: 4200, rate: 5.0, status: "Approved", date: "Aug 02, 2023" },
                { title: "Spammy Icon Pack", seller: "UnknownUser", price: 5, dl: 12, rate: 1.2, status: "Rejected", date: "Oct 25, 2023" },
              ].map((product, i) => (
                <tr key={i} className="hover:bg-light-bg/50 transition-colors">
                  <td className="p-4"><input type="checkbox" className="rounded border-border accent-primary w-4 h-4" /></td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-light-bg border border-border overflow-hidden shrink-0 hidden sm:block">
                        <img src={`https://images.unsplash.com/photo-${1551288049 + i}-bebda4e38f71?q=80&w=100&auto=format&fit=crop`} alt="Thumb" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground text-sm line-clamp-1">{product.title}</p>
                        <p className="text-xs text-muted mt-0.5">ID: PRD-{9402 + i}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-sm font-medium">{product.seller}</td>
                  <td className="p-4 text-sm font-bold">${product.price.toFixed(2)}</td>
                  <td className="p-4">
                    <div className="text-xs">
                      <span className="font-bold text-foreground">{product.dl}</span> DLs
                      <br/>
                      <span className="font-bold text-primary">★ {product.rate}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    {product.status === "Approved" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-success/10 text-success text-xs font-bold"><CheckCircle className="w-3 h-3" /> Approved</span>}
                    {product.status === "Pending" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-warning/10 text-warning text-xs font-bold">Pending Review</span>}
                    {product.status === "Rejected" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-error/10 text-error text-xs font-bold"><XCircle className="w-3 h-3" /> Rejected</span>}
                  </td>
                  <td className="p-4 text-sm text-muted">{product.date}</td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1.5 text-muted hover:text-primary bg-background rounded-md border border-border shadow-sm"><Eye className="w-4 h-4" /></button>
                      <button className="p-1.5 text-muted hover:text-foreground bg-background rounded-md border border-border shadow-sm"><Edit className="w-4 h-4" /></button>
                      <button className="p-1.5 text-muted hover:text-error bg-background rounded-md border border-border shadow-sm"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-border flex items-center justify-between bg-background">
          <span className="text-sm text-muted">Showing 1 to 6 of 12,400 entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 rounded-lg border border-border text-sm font-bold text-muted hover:bg-light-bg" disabled>Prev</button>
            <button className="px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-bold">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-border text-sm font-bold text-foreground hover:bg-light-bg">2</button>
            <button className="px-3 py-1.5 rounded-lg border border-border text-sm font-bold text-foreground hover:bg-light-bg">3</button>
            <button className="px-3 py-1.5 rounded-lg border border-border text-sm font-bold text-foreground hover:bg-light-bg">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
