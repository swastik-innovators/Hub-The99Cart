import { Plus, Download, Filter, Search, MoreVertical, Eye, Edit, Trash2 } from "lucide-react";

export default function MasterAdminAudit() {
  const rows = [
  {
    "id": "alex.admin@99cart",
    "cust": "APPROVED_PRODUCT",
    "prod": "PRD-9402",
    "amt": "Approved 'SaaS UI Kit'",
    "date": "Oct 24, 10:42 AM",
    "stat": "192.168.1.1",
    "statColor": "muted"
  },
  {
    "id": "sarah.finance@99cart",
    "cust": "PROCESSED_PAYOUT",
    "prod": "PAY-10041",
    "amt": "Released $1,850 to UI Forge",
    "date": "Oct 24, 09:15 AM",
    "stat": "10.0.0.45",
    "statColor": "muted"
  },
  {
    "id": "mike.mod@99cart",
    "cust": "SUSPENDED_USER",
    "prod": "USR-8821",
    "amt": "Suspended for copyright infringement",
    "date": "Oct 23, 16:20 PM",
    "stat": "172.16.2.8",
    "statColor": "muted"
  },
  {
    "id": "system.automated",
    "cust": "GENERATED_REPORT",
    "prod": "REP-Weekly",
    "amt": "Auto-generated weekly revenue report",
    "date": "Oct 23, 00:01 AM",
    "stat": "localhost",
    "statColor": "muted"
  },
  {
    "id": "alex.admin@99cart",
    "cust": "LOGIN_SUCCESS",
    "prod": "AUTH",
    "amt": "Successful login via SSO",
    "date": "Oct 22, 08:30 AM",
    "stat": "192.168.1.1",
    "statColor": "muted"
  }
];
  const headers = [
  "Admin",
  "Action",
  "Entity",
  "Details",
  "Date & Time",
  "IP Address"
];

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1">System Audit Logs</h1>
          <p className="text-muted text-sm">Track all administrative actions for security compliance.</p>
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
