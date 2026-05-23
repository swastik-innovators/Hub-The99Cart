import { Plus, Download, Filter, Search, MoreVertical, Eye, Edit, Trash2 } from "lucide-react";

export default function MasterAdminOrders() {
  const rows = [
  {
    "id": "ORD-94821",
    "cust": "alex@example.com",
    "prod": "SaaS Admin Template",
    "amt": "$79.00",
    "date": "Oct 24, 2023",
    "stat": "Completed",
    "statColor": "success"
  },
  {
    "id": "ORD-94822",
    "cust": "john.d@gmail.com",
    "prod": "Premium Icons Set",
    "amt": "$24.00",
    "date": "Oct 24, 2023",
    "stat": "Completed",
    "statColor": "success"
  },
  {
    "id": "ORD-94823",
    "cust": "sarah.m@studio.co",
    "prod": "Fintech UI Kit",
    "amt": "$49.00",
    "date": "Oct 23, 2023",
    "stat": "Refunded",
    "statColor": "error"
  },
  {
    "id": "ORD-94824",
    "cust": "mike_dev@yahoo.com",
    "prod": "Next.js Boilerplate",
    "amt": "$99.00",
    "date": "Oct 23, 2023",
    "stat": "Completed",
    "statColor": "success"
  },
  {
    "id": "ORD-94825",
    "cust": "emily.w@design.net",
    "prod": "Logo Mockups",
    "amt": "$15.00",
    "date": "Oct 22, 2023",
    "stat": "Pending",
    "statColor": "warning"
  }
];
  const headers = [
  "Order ID",
  "Customer",
  "Product",
  "Amount",
  "Date",
  "Status"
];

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1">Orders Management</h1>
          <p className="text-muted text-sm">View and manage all customer orders across the platform.</p>
        </div>
        <div className="flex gap-3">
          <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-background text-sm font-bold shadow-sm hover:bg-light-bg transition-colors">
            <Download className="w-4 h-4" /> Export Data
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-bold shadow-sm hover:bg-primary/90 transition-colors">
            <Plus className="w-4 h-4" /> Add New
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
              placeholder="Search records..." 
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm transition-colors"
            />
          </div>
          <button className="p-2 rounded-xl border border-border bg-background hover:bg-light-bg transition-colors">
            <Filter className="w-4 h-4 text-muted" />
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-background border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-bg border-b border-border text-xs uppercase tracking-wider text-muted">
                <th className="p-4 font-bold w-12"><input type="checkbox" className="rounded border-border accent-primary w-4 h-4" /></th>
                {headers.map((h, i) => (
                  <th key={i} className="p-4 font-bold whitespace-nowrap">{h}</th>
                ))}
                <th className="p-4 font-bold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((row, i) => (
                <tr key={i} className="hover:bg-light-bg/50 transition-colors">
                  <td className="p-4"><input type="checkbox" className="rounded border-border accent-primary w-4 h-4" /></td>
                  <td className="p-4 font-bold text-sm text-foreground">{row.id}</td>
                  <td className="p-4 text-sm">{row.cust}</td>
                  <td className="p-4 text-sm font-medium">{row.prod}</td>
                  <td className="p-4 text-sm font-medium">{row.amt}</td>
                  <td className="p-4 text-sm text-muted whitespace-nowrap">{row.date}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-${row.statColor}/10 text-${row.statColor}`}>
                      {row.stat}
                    </span>
                  </td>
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
          <span className="text-sm text-muted">Showing 1 to {rows.length} entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 rounded-lg border border-border text-sm font-bold text-muted hover:bg-light-bg" disabled>Prev</button>
            <button className="px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-bold">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-border text-sm font-bold text-foreground hover:bg-light-bg">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
