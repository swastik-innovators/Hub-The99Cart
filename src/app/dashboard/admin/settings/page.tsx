import { Settings, Globe, DollarSign, Percent, Mail, Lock, Shield, CreditCard, Link as LinkIcon, Database, Save } from "lucide-react";

export default function MasterAdminSettings() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1">Platform Settings</h1>
          <p className="text-muted text-sm">Configure core marketplace parameters and integrations.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-bold shadow-sm hover:bg-primary/90 transition-colors">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Settings Navigation */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="bg-background border border-border rounded-2xl overflow-hidden sticky top-24">
            <nav className="flex flex-col">
              {[
                { name: "General", icon: Globe, active: true },
                { name: "Marketplace", icon: Store, active: false },
                { name: "Commissions", icon: Percent, active: false },
                { name: "Payments", icon: CreditCard, active: false },
                { name: "Currency & Tax", icon: DollarSign, active: false },
                { name: "Emails", icon: Mail, active: false },
                { name: "Storage", icon: Database, active: false },
                { name: "Security", icon: Shield, active: false },
              ].map((item, i) => (
                <button 
                  key={i} 
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
                    item.active 
                      ? "bg-primary/10 text-primary border-r-2 border-primary" 
                      : "text-muted hover:bg-light-bg hover:text-foreground"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Settings Form Content */}
        <div className="flex-1 space-y-6">
          <div className="bg-background border border-border rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-foreground mb-6 pb-4 border-b border-border">General Settings</h2>
            
            <div className="space-y-6 max-w-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Platform Name</label>
                  <input type="text" defaultValue="99cart" className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Support Email</label>
                  <input type="email" defaultValue="support@99cart.com" className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Platform Description</label>
                <textarea rows={3} defaultValue="The premium marketplace for digital creators." className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm resize-none" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Maintenance Mode</label>
                <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-light-bg">
                  <div>
                    <p className="font-bold text-sm text-foreground">Enable Maintenance Mode</p>
                    <p className="text-xs text-muted mt-0.5">Disables storefront access for all non-admin users.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-error"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background border border-border rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-foreground mb-6 pb-4 border-b border-border">Commission Settings</h2>
            
            <div className="space-y-6 max-w-2xl">
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Default Platform Fee (%)</label>
                <div className="relative">
                  <input type="number" defaultValue="15" className="w-full pl-4 pr-10 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm" />
                  <Percent className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                </div>
                <p className="text-xs text-muted">This is the default cut the platform takes from each sale.</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Payment Gateway Fee Strategy</label>
                <select className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm appearance-none">
                  <option>Deduct from Seller Earnings</option>
                  <option>Absorb into Platform Fee</option>
                  <option>Pass to Buyer (Added at Checkout)</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-light-bg mt-4">
                <div>
                  <p className="font-bold text-sm text-foreground">Allow Custom Seller Rates</p>
                  <p className="text-xs text-muted mt-0.5">Allows manually overriding commission rates per seller.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-success"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Needed to import Store correctly. Let's make sure it's handled.
import { Store } from "lucide-react";
