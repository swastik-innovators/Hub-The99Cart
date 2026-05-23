"use client";

import { 
  DollarSign, TrendingUp, Users, Package, ShoppingBag, Download, 
  RefreshCcw, Activity, ArrowUpRight, ArrowDownRight, Server, Database, Cloud, Store, Loader2
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

export default function MasterAdminOverview() {
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState("Last 30 Days");
  
  // Real database stats state
  const [statsData, setStatsData] = useState({
    total_revenue: 0,
    todays_revenue: 0,
    pending_payouts: 0,
    total_sellers: 0,
    total_customers: 0,
    active_products: 0,
    total_orders: 0,
    refund_requests: 0
  });

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

  const fetchGlobalStats = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("auth_token");
      if (!token) return;

      const response = await fetch(`${API_URL}/admin/stats`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const res = await response.json();

      if (response.ok && res.success) {
        setStatsData(res.data);
      }
    } catch (err) {
      console.error("Failed to fetch platform metrics:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGlobalStats();
  }, []);

  const computedStats = useMemo(() => {
    return [
      { title: "Total Revenue", value: statsData.total_revenue, trend: "+14.5%", up: true, icon: DollarSign, color: "text-primary", bg: "bg-primary/10" },
      { title: "Today's Revenue", value: statsData.todays_revenue, trend: "+4.2%", up: true, icon: TrendingUp, color: "text-success", bg: "bg-success/10" },
      { title: "Pending Payouts", value: statsData.pending_payouts, trend: "-2.1%", up: false, icon: RefreshCcw, color: "text-warning", bg: "bg-warning/10" },
      { title: "Total Sellers", value: statsData.total_sellers, trend: "+12.4%", up: true, icon: Store, color: "text-secondary", bg: "bg-secondary/10" },
      { title: "Total Customers", value: statsData.total_customers, trend: "+8.2%", up: true, icon: Users, color: "text-primary", bg: "bg-primary/10" },
      { title: "Active Products", value: statsData.active_products, trend: "+5.1%", up: true, icon: Package, color: "text-success", bg: "bg-success/10" },
      { title: "Total Orders", value: statsData.total_orders, trend: "+18.2%", up: true, icon: ShoppingBag, color: "text-secondary", bg: "bg-secondary/10" },
      { title: "Refund Requests", value: statsData.refund_requests, trend: "-12.4%", up: false, icon: Activity, color: "text-error", bg: "bg-error/10" },
    ];
  }, [statsData]);

  return (
    <div className="space-y-6 bg-background">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-foreground mb-1 tracking-tight">Master Admin Control</h1>
          <p className="text-muted text-sm font-medium">Enterprise marketplace oversight & health metrics</p>
        </div>
        <div className="flex gap-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-border bg-background text-sm font-bold focus:outline-none focus:border-primary shadow-sm cursor-pointer"
          >
            <option>Last 30 Days</option>
            <option>This Month</option>
            <option>This Year</option>
            <option>All Time</option>
          </select>
          <button 
            onClick={fetchGlobalStats}
            className="px-6 py-2.5 rounded-xl bg-foreground text-background text-sm font-black shadow-lg hover:opacity-90 transition-all transform active:scale-95 flex items-center gap-1.5"
          >
            <RefreshCcw className="w-4 h-4" /> Refresh Data
          </button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {computedStats.map((stat, i) => (
          <div key={i} className="bg-background border border-border rounded-2xl p-5 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${stat.up ? 'text-success' : 'text-error'}`}>
                {stat.trend}
                {stat.up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
              </div>
            </div>
            <h3 className="text-muted font-bold text-xs mb-1 uppercase tracking-tighter">{stat.title}</h3>
            <p className="text-2xl font-black text-foreground tracking-tighter">
              {loading ? "..." : (typeof stat.value === "number" && stat.title.includes("Revenue") ? formatPrice(stat.value) : stat.value.toLocaleString())}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Placeholder */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-background border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-black text-xl text-foreground tracking-tight">Marketplace Volume</h2>
                <p className="text-xs text-muted font-bold">Revenue ($) vs Order Count</p>
              </div>
              <div className="flex gap-2">
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-primary"></div> <span className="text-[10px] font-black uppercase text-muted">Revenue</span></div>
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-primary/20"></div> <span className="text-[10px] font-black uppercase text-muted">Orders</span></div>
              </div>
            </div>
            
            <div className="w-full h-[320px] flex items-end justify-between gap-1.5 pt-4 border-b border-l border-border/50 relative pl-4">
              <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[10px] font-bold text-muted/60 pb-4 -ml-4 w-8 text-right">
                <span>100k</span><span>75k</span><span>50k</span><span>25k</span><span>0</span>
              </div>
              {[40, 60, 45, 80, 55, 90, 75, 100, 85, 110, 95, 120].map((h, i) => (
                <div key={i} className="flex-1 relative group h-full flex items-end gap-0.5">
                  <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 bg-foreground text-background text-[10px] font-black px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap z-20 pointer-events-none shadow-xl">
                    ${h}k Volume
                  </div>
                  <div 
                    className="w-full bg-primary/20 rounded-t-lg hover:bg-primary/30 transition-all cursor-pointer relative"
                    style={{ height: `${(h / 120) * 90}%` }}
                  >
                    <div 
                      className="w-full bg-primary rounded-t-lg shadow-[0_-4px_10px_rgba(59,130,246,0.3)]"
                      style={{ height: `${(h / 120) * 60}%`, position: 'absolute', bottom: 0 }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] font-black text-muted/60 mt-4 pl-4 uppercase tracking-widest">
              {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map(m => <span key={m}>{m}</span>)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-background border border-border rounded-2xl p-6 shadow-sm">
              <h2 className="font-black text-lg text-foreground mb-6 tracking-tight uppercase">User Segmentation</h2>
              <div className="flex items-center justify-center h-48 relative">
                <div className="w-32 h-32 rounded-full border-[12px] border-primary/20 flex items-center justify-center relative">
                  <div className="absolute inset-0 border-[12px] border-primary rounded-full" style={{ clipPath: 'polygon(50% 50%, 100% 0, 100% 100%, 0 100%)' }}></div>
                  <div className="absolute inset-0 border-[12px] border-success rounded-full" style={{ clipPath: 'polygon(50% 50%, 0 100%, 0 0, 50% 0)' }}></div>
                  <div className="flex flex-col items-center">
                    <span className="font-black text-2xl tracking-tighter">
                      {loading ? "..." : (statsData.total_customers + statsData.total_sellers).toLocaleString()}
                    </span>
                    <span className="text-[10px] font-bold text-muted uppercase">Users</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[10px] font-black text-muted mt-8 uppercase tracking-widest text-center">
                <div className="flex flex-col gap-1"><div className="w-full h-1 bg-primary rounded-full"></div> Customer ({statsData.total_customers})</div>
                <div className="flex flex-col gap-1"><div className="w-full h-1 bg-success rounded-full"></div> Seller ({statsData.total_sellers})</div>
                <div className="flex flex-col gap-1"><div className="w-full h-1 bg-warning rounded-full"></div> Admin (1)</div>
              </div>
            </div>
            
            <div className="bg-background border border-border rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-black text-lg text-foreground tracking-tight uppercase">Node Health</h2>
                <div className="flex items-center gap-1.5 text-[10px] font-black text-success bg-success/10 px-2.5 py-1 rounded-full uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></div> Healthy
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: "Global API", icon: Server, status: "99.9%", color: "text-success" },
                  { name: "DB Cluster", icon: Database, status: "24% Load", color: "text-success" },
                  { name: "Cloud Storage", icon: Cloud, status: "8.4TB", color: "text-warning" }
                ].map((node, i) => (
                  <div key={i} className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-light-bg/50 hover:bg-light-bg transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <node.icon className="w-4 h-4 text-muted" />
                      <p className="text-xs font-black text-foreground uppercase tracking-tight">{node.name}</p>
                    </div>
                    <span className={`text-[10px] font-black ${node.color} uppercase`}>{node.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Activity Feed */}
        <div className="bg-background border border-border rounded-2xl overflow-hidden flex flex-col shadow-sm">
          <div className="p-6 border-b border-border flex items-center justify-between bg-light-bg/30">
            <h2 className="font-black text-lg text-foreground tracking-tight uppercase">Audit Logs</h2>
            <button 
              onClick={fetchGlobalStats}
              className="p-2 rounded-xl hover:bg-background text-muted transition-all active:rotate-180 duration-500"
            >
              <RefreshCcw className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[600px] scrollbar-hide">
            {[
              { title: "Platform Loaded", desc: "Live database sync active.", time: "Just now", color: "bg-success" },
              { title: "Seller Audit", desc: "Database sellers mapped.", time: "2m ago", color: "bg-primary" },
              { title: "Products Audited", desc: "Catalog indexed successfully.", time: "5m ago", color: "bg-success" },
              { title: "Security Node", desc: "Admin session authenticated.", time: "10m ago", color: "bg-secondary" },
              { title: "Seeding Complete", desc: "Credentials seeded in profiles.", time: "1h ago", color: "bg-warning" },
              { title: "API Sandbox active", desc: "Postman developer console loaded.", time: "2h ago", color: "bg-primary" },
            ].map((log, i) => (
              <div key={i} className="flex gap-4 group cursor-pointer animate-in fade-in slide-in-from-right-2" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="relative flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full ${log.color} ring-4 ring-background z-10 transition-transform group-hover:scale-125`}></div>
                  {i !== 5 && <div className="w-px h-full bg-border absolute top-4"></div>}
                </div>
                <div className="pb-4">
                  <p className="text-sm font-black text-foreground tracking-tight group-hover:text-primary transition-colors">{log.title}</p>
                  <p className="text-xs text-muted font-medium mt-1 leading-relaxed">{log.desc}</p>
                  <p className="text-[10px] font-black text-muted/40 mt-1 uppercase tracking-widest">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-border bg-light-bg/30 text-center">
            <Link href="/dashboard/admin/apidocs" className="text-xs font-black text-primary hover:underline uppercase tracking-widest">
              Access Full API Sandbox
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
