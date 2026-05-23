"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Menu, Search, Bell, MessageSquare, Zap, Moon, Sun, ChevronDown,
  LayoutDashboard, ShoppingBag, Package, Grid, Users, Store,
  CreditCard, DollarSign, RefreshCw, Tag, FileText, PieChart,
  LifeBuoy, FileEdit, AlertCircle, Shield, Activity, Settings, Terminal
} from "lucide-react";

export default function MasterAdminLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const pathname = usePathname();

  const sidebarLinks = [
    { section: "Main", items: [
      { name: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
    ]},
    { section: "Marketplace", items: [
      { name: "Products", href: "/dashboard/admin/products", icon: Package },
      { name: "Categories", href: "/dashboard/admin/categories", icon: Grid },
      { name: "Orders", href: "/dashboard/admin/orders", icon: ShoppingBag },
    ]},
    { section: "Users", items: [
      { name: "Customers", href: "/dashboard/admin/customers", icon: Users },
      { name: "Sellers", href: "/dashboard/admin/sellers", icon: Store },
    ]},
    { section: "Finance", items: [
      { name: "Transactions", href: "/dashboard/admin/transactions", icon: CreditCard },
      { name: "Payouts", href: "/dashboard/admin/payouts", icon: DollarSign },
      { name: "Subscriptions", href: "/dashboard/admin/subscriptions", icon: RefreshCw },
      { name: "Coupons", href: "/dashboard/admin/coupons", icon: Tag },
    ]},
    { section: "Data", items: [
      { name: "Reports", href: "/dashboard/admin/reports", icon: FileText },
      { name: "Analytics", href: "/dashboard/admin/analytics", icon: PieChart },
    ]},
    { section: "System", items: [
      { name: "API Docs", href: "/dashboard/admin/apidocs", icon: Terminal },
      { name: "Support Tickets", href: "/dashboard/admin/support", icon: LifeBuoy },
      { name: "CMS", href: "/dashboard/admin/cms", icon: FileEdit },
      { name: "Notifications", href: "/dashboard/admin/notifications", icon: AlertCircle },
      { name: "Roles & Permissions", href: "/dashboard/admin/roles", icon: Shield },
      { name: "Audit Logs", href: "/dashboard/admin/audit", icon: Activity },
      { name: "Settings", href: "/dashboard/admin/settings", icon: Settings },
    ]},
  ];

  return (
    <div className="flex h-screen bg-light-bg overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className={`bg-background border-r border-border flex flex-col transition-all duration-300 z-20 ${isSidebarOpen ? 'w-64' : 'w-20 lg:w-20 -ml-64 lg:ml-0'} shrink-0 absolute lg:relative h-full`}>
        <div className="h-16 flex items-center justify-center border-b border-border shrink-0">
          {isSidebarOpen ? (
            <span className="text-xl font-bold text-primary tracking-tight">99cart Admin</span>
          ) : (
            <span className="text-xl font-bold text-primary">99</span>
          )}
        </div>
        
        <div className="flex-1 overflow-y-auto scrollbar-hide py-4">
          {sidebarLinks.map((group, i) => (
            <div key={i} className="mb-6 px-4">
              {isSidebarOpen && (
                <p className="text-xs font-bold text-muted uppercase tracking-wider mb-3 ml-2">{group.section}</p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    title={!isSidebarOpen ? item.name : undefined}
                    className={`flex items-center ${isSidebarOpen ? 'justify-start px-3' : 'justify-center'} py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      pathname === item.href 
                        ? 'bg-primary/10 text-primary font-bold' 
                        : 'text-muted hover:bg-light-bg hover:text-foreground'
                    }`}
                  >
                    <item.icon className={`w-5 h-5 ${isSidebarOpen ? 'mr-3' : ''}`} />
                    {isSidebarOpen && <span>{item.name}</span>}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 bg-background border-b border-border flex items-center justify-between px-4 sm:px-6 shrink-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-xl text-muted hover:bg-light-bg hover:text-foreground transition-colors focus:outline-none"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div className="hidden md:flex items-center max-w-md w-full relative">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search across marketplace..." 
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary text-sm transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/10 text-primary font-bold text-sm hover:bg-primary/20 transition-colors">
              <Zap className="w-4 h-4" /> Quick Actions
            </button>
            <button className="p-2 rounded-xl text-muted hover:bg-light-bg transition-colors">
              <Sun className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-xl text-muted hover:bg-light-bg transition-colors relative">
              <MessageSquare className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-xl text-muted hover:bg-light-bg transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error border border-background"></span>
            </button>
            <div className="h-8 w-px bg-border mx-1"></div>
            <button className="flex items-center gap-2 p-1 rounded-xl hover:bg-light-bg transition-colors">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">
                SA
              </div>
              <div className="hidden md:block text-left mr-1">
                <p className="text-xs font-bold text-foreground leading-none">Super Admin</p>
              </div>
              <ChevronDown className="w-4 h-4 text-muted hidden sm:block" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-light-bg p-4 sm:p-6 lg:p-8">
          <div className="w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
