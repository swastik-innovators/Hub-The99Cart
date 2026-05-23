import { Download, Filter, Search, MoreVertical, Eye, Edit, Trash2 } from "lucide-react";

export default function MasterAdminSubscriptions() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1 capitalize">subscriptions Management</h1>
          <p className="text-muted text-sm">Manage your platform subscriptions and data efficiently.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-bold shadow-sm hover:bg-primary/90 transition-colors">
            Generate Report
          </button>
        </div>
      </div>
      
      {/* Search Bar placeholder */}
      <div className="bg-background border border-border rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search..." className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm" />
        </div>
      </div>
      
      {/* Empty State / Generic Table */}
      <div className="bg-background border border-border rounded-2xl overflow-hidden min-h-[400px] flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-16 h-16 rounded-full bg-light-bg border border-border flex items-center justify-center mx-auto mb-4">
            <Filter className="w-6 h-6 text-muted" />
          </div>
          <h3 className="font-bold text-lg mb-2">No data available</h3>
          <p className="text-muted text-sm max-w-sm mx-auto">This section is currently collecting data. Try adjusting your filters or check back later.</p>
        </div>
      </div>
    </div>
  );
}
