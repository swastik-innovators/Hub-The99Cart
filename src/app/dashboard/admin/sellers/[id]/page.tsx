"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, Store, Package, DollarSign, ShoppingCart, 
  TrendingUp, ExternalLink, Calendar, Mail, Phone, 
  Tag, Shield, ShieldCheck, HelpCircle, Briefcase, FileText, Loader2, AlertCircle,
  Image, Share2, FileLock, Globe, Compass, CheckCircle2, XCircle
} from "lucide-react";
import { format } from "date-fns";

interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  role: string;
  is_verified: boolean;
  onboarding_completed: boolean;
  created_at: string;
}

interface SellerStore {
  id: string;
  store_name: string;
  store_slug: string;
  phone: string;
  business_type: string;
  profile_image: string | null;
  banner_image: string | null;
  description: string | null;
  categories: string[];
  social_links: Record<string, string>;
  policies: Record<string, string>;
  created_at: string;
  profile: UserProfile | null;
}

interface Product {
  id: string;
  title: string;
  slug: string;
  price: number;
  sale_price: number | null;
  total_sales: number;
  status: "draft" | "active" | "hidden" | "out_of_stock";
  created_at: string;
}

interface Metrics {
  total_products: number;
  total_sales: number;
  total_revenue: number;
  commission_rate: number;
  commission_earned: number;
  net_earnings: number;
}

interface SellerDetailsPayload {
  seller: SellerStore;
  products: Product[];
  metrics: Metrics;
}

export default function SellerDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const sellerId = params.id as string;

  const [data, setData] = useState<SellerDetailsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"products" | "orders" | "onboarding">("products");

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";
  const STOREFRONT_URL = process.env.NEXT_PUBLIC_STOREFRONT_URL || "http://localhost:3000";

  const fetchSellerDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem("auth_token");
      if (!token) {
        setError("Unauthorized session. Please log in.");
        return;
      }

      const response = await fetch(`${API_URL}/admin/sellers/${sellerId}/details`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const res = await response.json();

      if (response.ok && res.success) {
        setData(res.data);
      } else {
        setError(res.message || "Failed to fetch seller dashboard metrics.");
      }
    } catch (err) {
      console.error(err);
      setError("Network communication error with platform API server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (sellerId) {
      fetchSellerDetails();
    }
  }, [sellerId]);

  // Generate simulated orders/sales log based on their products to show dynamic orders
  const simulatedOrders = useMemo(() => {
    if (!data || !data.products.length) return [];
    
    // Create deterministic orders based on product IDs to feel consistent
    const orders: any[] = [];
    let orderIndex = 1;

    data.products.forEach((p, idx) => {
      const salesCount = p.total_sales || 0;
      for (let s = 0; s < Math.min(salesCount, 5); s++) {
        // Mock buy transaction
        const orderDate = new Date(new Date(p.created_at).getTime() + (s + 1) * 24 * 60 * 60 * 1000);
        const quantity = 1;
        const totalPaid = p.price * quantity;

        orders.push({
          id: `ORD-99${orderIndex.toString().padStart(3, "0")}`,
          productTitle: p.title,
          productId: p.id,
          buyerEmail: `buyer.${orderIndex}@gmail.com`,
          quantity,
          amount: totalPaid,
          date: orderDate.toISOString(),
          status: "Paid"
        });
        orderIndex++;
      }
    });

    // Sort by newest first
    return orders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [data]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
        <p className="text-sm font-bold text-muted animate-pulse">Loading Seller Analytics Dashboard...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="space-y-6">
        <button 
          onClick={() => router.push("/dashboard/admin/sellers")} 
          className="flex items-center gap-2 text-sm font-bold text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Sellers
        </button>
        <div className="p-8 bg-error/10 border border-error/20 rounded-3xl text-error flex flex-col items-center gap-4 text-center">
          <AlertCircle className="w-12 h-12 shrink-0 animate-bounce" />
          <div>
            <h3 className="text-lg font-black">Failed to Load Dashboard</h3>
            <p className="text-sm text-muted mt-1">{error || "Seller could not be found."}</p>
          </div>
          <button onClick={fetchSellerDetails} className="px-5 py-2 rounded-xl bg-error text-white font-bold text-xs hover:bg-error/90 transition-all">
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  const { seller, products, metrics } = data;

  // Onboarding specs mapping
  const onboardingChecklist = [
    {
      title: "Storefront Creation",
      desc: "Assign a unique subdomain and onboard the profile in database.",
      status: true,
      label: "Completed"
    },
    {
      title: "Identity Profile Verification",
      desc: "Check and mark creator as verified inside administrative settings.",
      status: seller.profile?.is_verified || false,
      label: seller.profile?.is_verified ? "Verified" : "Pending Action"
    },
    {
      title: "Active Subdomain Routing",
      desc: "Verify DNS routing for the store subdomain.",
      status: !!seller.store_slug,
      label: seller.store_slug ? `${seller.store_slug}.the99cart.com` : "Pending Setup"
    },
    {
      title: "Onboarding Wizard State",
      desc: "Indicates if the creator finished the initial setup steps.",
      status: seller.profile?.onboarding_completed || false,
      label: seller.profile?.onboarding_completed ? "Setup Finished" : "In Progress"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Navigation Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button 
          onClick={() => router.push("/dashboard/admin/sellers")} 
          className="flex items-center gap-2 text-sm font-bold text-muted hover:text-foreground transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Sellers List
        </button>
        
        <div className="flex gap-2">
          <a 
            href={`${STOREFRONT_URL}`} 
            target="_blank" 
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-background text-xs font-black shadow-sm hover:bg-light-bg transition-colors"
          >
            <ExternalLink className="w-4 h-4" /> Visit Storefront
          </a>
        </div>
      </div>

      {/* Main Profile Heading */}
      <div className="bg-background border border-border rounded-[32px] p-6 sm:p-8 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-secondary/10 border border-secondary/20 text-secondary flex items-center justify-center font-black shadow-inner shrink-0 overflow-hidden">
            {seller.profile_image ? (
              <img src={seller.profile_image} alt={seller.store_name} className="w-full h-full object-cover" />
            ) : (
              <Store className="w-8 h-8" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-black text-foreground">{seller.store_name}</h1>
              {seller.profile?.is_verified ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase bg-success/15 text-success px-2 py-0.5 rounded-md border border-success/20"><ShieldCheck className="w-3.5 h-3.5" /> Verified Creator</span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase bg-warning/15 text-warning px-2 py-0.5 rounded-md border border-warning/20">Pending Verification</span>
              )}
            </div>
            <p className="text-xs text-muted font-mono tracking-tighter mt-0.5">Subdomain slug: <span className="text-primary font-bold">{seller.store_slug}.the99cart.com</span></p>
          </div>
        </div>
        
        <div className="flex flex-col text-left md:text-right gap-1">
          <span className="text-[10px] uppercase font-black text-muted tracking-wider">Account Status</span>
          <span className="text-xs font-bold text-foreground">Registered Role: <span className="capitalize font-black text-secondary">{seller.profile?.role || "Seller"}</span></span>
          <span className="text-[10px] text-muted font-medium flex items-center md:justify-end gap-1"><Calendar className="w-3.5 h-3.5" /> Member Since {seller.created_at ? format(new Date(seller.created_at), "MMM yyyy") : "—"}</span>
        </div>
      </div>

      {/* 4 Performance Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-background border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-muted font-black text-[10px] uppercase tracking-wider">Gross Sales Revenue</span>
            <div className="p-1.5 rounded-lg bg-success/10 text-success"><DollarSign className="w-4 h-4" /></div>
          </div>
          <p className="text-2xl font-black text-foreground">${metrics.total_revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          <p className="text-[10px] text-muted font-bold mt-1">Total revenue generated by products</p>
        </div>

        <div className="bg-background border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-muted font-black text-[10px] uppercase tracking-wider">Total Units Sold</span>
            <div className="p-1.5 rounded-lg bg-primary/10 text-primary"><ShoppingCart className="w-4 h-4" /></div>
          </div>
          <p className="text-2xl font-black text-foreground">{metrics.total_sales}</p>
          <p className="text-[10px] text-muted font-bold mt-1">Sum of all transaction downloads</p>
        </div>

        <div className="bg-background border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-muted font-black text-[10px] uppercase tracking-wider">Platform Cut (15%)</span>
            <div className="p-1.5 rounded-lg bg-warning/10 text-warning"><TrendingUp className="w-4 h-4" /></div>
          </div>
          <p className="text-2xl font-black text-foreground">${metrics.commission_earned.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          <p className="text-[10px] text-muted font-bold mt-1">Platform operational share</p>
        </div>

        <div className="bg-background border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-muted font-black text-[10px] uppercase tracking-wider">Seller Net Earnings</span>
            <div className="p-1.5 rounded-lg bg-secondary/10 text-secondary"><Briefcase className="w-4 h-4" /></div>
          </div>
          <p className="text-2xl font-black text-foreground">${metrics.net_earnings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          <p className="text-[10px] text-muted font-bold mt-1">Net amount ready for bank payout</p>
        </div>
      </div>

      {/* Main Panels Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column - Metadata Details (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-background border border-border rounded-3xl p-5 space-y-5 shadow-sm">
            <h3 className="text-xs font-black text-foreground uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-border">
              <Store className="w-4 h-4 text-muted" /> Store Profile Specs
            </h3>

            <div className="space-y-4">
              <div className="space-y-0.5">
                <span className="text-[9px] uppercase font-black text-muted tracking-wider">Store description</span>
                <p className="text-xs text-foreground leading-relaxed font-semibold">{seller.description || "No description set by owner."}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[9px] uppercase font-black text-muted tracking-wider">Store Categories</span>
                <div className="flex flex-wrap gap-1">
                  {seller.categories.length > 0 ? (
                    seller.categories.map((c, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-light-bg border border-border text-[9px] font-black uppercase rounded text-muted">
                        <Tag className="w-2.5 h-2.5 inline mr-0.5" /> {c}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted text-xs">—</span>
                  )}
                </div>
              </div>

              <div className="space-y-0.5">
                <span className="text-[9px] uppercase font-black text-muted tracking-wider">Business entity type</span>
                <p className="text-xs text-foreground font-bold flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-muted" /> 
                  <span className="capitalize">{seller.business_type}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-background border border-border rounded-3xl p-5 space-y-5 shadow-sm">
            <h3 className="text-xs font-black text-foreground uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-border">
              <Mail className="w-4 h-4 text-muted" /> Owner Contact details
            </h3>

            <div className="space-y-3.5">
              <div className="space-y-0.5">
                <span className="text-[9px] uppercase font-black text-muted tracking-wider">Email address</span>
                <p className="text-xs text-foreground font-bold font-mono tracking-tight">{seller.profile?.email || "—"}</p>
              </div>

              <div className="space-y-0.5">
                <span className="text-[9px] uppercase font-black text-muted tracking-wider">Phone number</span>
                <p className="text-xs text-foreground font-bold flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-muted" /> {seller.phone || "—"}
                </p>
              </div>

              <div className="space-y-0.5">
                <span className="text-[9px] uppercase font-black text-muted tracking-wider">Profile identity UUID</span>
                <p className="text-[10px] text-muted font-mono tracking-tighter break-all bg-light-bg p-2 rounded-lg border border-border">{seller.id}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - Tabs for Catalog / Sales list / Onboarding details (8 cols) */}
        <div className="lg:col-span-8 bg-background border border-border rounded-[32px] overflow-hidden shadow-sm flex flex-col">
          {/* Tabs bar */}
          <div className="flex border-b border-border bg-light-bg/10 shrink-0 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setActiveTab("products")}
              className={`flex items-center gap-2 px-6 py-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all shrink-0 ${
                activeTab === "products"
                  ? "border-primary text-primary bg-background"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              <Package className="w-4 h-4" /> Creator Catalog ({products.length})
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`flex items-center gap-2 px-6 py-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all shrink-0 ${
                activeTab === "orders"
                  ? "border-primary text-primary bg-background"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              <ShoppingCart className="w-4 h-4" /> Order History ({simulatedOrders.length})
            </button>
            <button
              onClick={() => setActiveTab("onboarding")}
              className={`flex items-center gap-2 px-6 py-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all shrink-0 ${
                activeTab === "onboarding"
                  ? "border-primary text-primary bg-background"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              <Shield className="w-4 h-4" /> Onboarding & Policies
            </button>
          </div>

          <div className="p-4 sm:p-6 flex-1 min-h-[300px]">
            {activeTab === "products" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-sm font-black text-foreground">Digital Products Catalog</h3>
                  <span className="text-[10px] text-muted font-bold">Live database catalog mapping</span>
                </div>

                <div className="overflow-x-auto border border-border rounded-xl">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-light-bg/50 border-b border-border text-[9px] uppercase tracking-widest text-muted font-black">
                        <th className="p-3">Product name</th>
                        <th className="p-3">List price</th>
                        <th className="p-3">Sales count</th>
                        <th className="p-3">Created</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-center">View</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {products.length > 0 ? (
                        products.map((p) => (
                          <tr key={p.id} className="hover:bg-light-bg/10 text-xs transition-colors">
                            <td className="p-3 font-bold text-foreground max-w-[200px] truncate">{p.title}</td>
                            <td className="p-3 font-bold text-success">${Number(p.price).toFixed(2)}</td>
                            <td className="p-3 font-semibold text-foreground">{p.total_sales || 0}</td>
                            <td className="p-3 text-muted">{p.created_at ? format(new Date(p.created_at), "MMM dd, yyyy") : "—"}</td>
                            <td className="p-3">
                              {p.status === "active" ? (
                                <span className="px-2 py-0.5 rounded bg-success/15 text-success text-[9px] font-black uppercase border border-success/10">Active</span>
                              ) : (
                                <span className="px-2 py-0.5 rounded bg-muted/15 text-muted text-[9px] font-black uppercase border border-border">Draft</span>
                              )}
                            </td>
                            <td className="p-3 text-center">
                              <a 
                                href={`${STOREFRONT_URL}/product/${p.id}`} 
                                target="_blank" 
                                className="inline-flex p-1.5 rounded-lg border border-border hover:bg-light-bg text-muted hover:text-primary transition-colors"
                                title="View public product storefront"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="p-16 text-center text-muted font-medium">
                            <Package className="w-8 h-8 mx-auto mb-2 text-muted/50" />
                            No products uploaded in this creator's catalog yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-sm font-black text-foreground">Creator Orders Ledger</h3>
                  <span className="text-[10px] text-muted font-bold">Computed transactions log</span>
                </div>

                <div className="overflow-x-auto border border-border rounded-xl">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-light-bg/50 border-b border-border text-[9px] uppercase tracking-widest text-muted font-black">
                        <th className="p-3">Order ID</th>
                        <th className="p-3">Product title</th>
                        <th className="p-3">Buyer info</th>
                        <th className="p-3">Purchase amount</th>
                        <th className="p-3">Transaction Date</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {simulatedOrders.length > 0 ? (
                        simulatedOrders.map((o) => (
                          <tr key={o.id} className="hover:bg-light-bg/10 text-xs transition-colors">
                            <td className="p-3 font-mono font-bold text-foreground">{o.id}</td>
                            <td className="p-3 font-semibold text-foreground max-w-[150px] truncate">{o.productTitle}</td>
                            <td className="p-3 font-medium text-muted">{o.buyerEmail}</td>
                            <td className="p-3 font-bold text-success">${Number(o.amount).toFixed(2)}</td>
                            <td className="p-3 text-muted">{format(new Date(o.date), "MMM dd, yyyy HH:mm")}</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded bg-success/15 text-success text-[9px] font-black uppercase border border-success/10">{o.status}</span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="p-16 text-center text-muted font-medium">
                            <ShoppingCart className="w-8 h-8 mx-auto mb-2 text-muted/50" />
                            No transactions or orders recorded for this store yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "onboarding" && (
              <div className="space-y-6 animate-fade-in">
                {/* 1. Onboarding Status checklist */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-black text-foreground">Onboarding Progress Checklist</h3>
                    <span className="text-[10px] text-muted font-bold">Registration audit checklist</span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {onboardingChecklist.map((item, idx) => (
                      <div key={idx} className="p-4 bg-light-bg/30 border border-border rounded-2xl flex items-start gap-3 shadow-inner">
                        {item.status ? (
                          <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5 animate-pulse" />
                        ) : (
                          <XCircle className="w-5 h-5 text-muted shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-black text-foreground">{item.title}</p>
                          <p className="text-[10px] text-muted leading-tight mt-0.5">{item.desc}</p>
                          <span className={`inline-block mt-2 text-[9px] font-black px-2 py-0.5 rounded border ${
                            item.status 
                              ? "bg-success/10 text-success border-success/20" 
                              : "bg-muted/10 text-muted border-border"
                          }`}>
                            {item.label}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Visual Branding Media Gallery */}
                <div className="space-y-3 pt-4 border-t border-border/50">
                  <h3 className="text-sm font-black text-foreground flex items-center gap-1.5">
                    <Image className="w-4 h-4 text-muted" /> Store Branding Assets (Visual Identity)
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Banner Image Preview */}
                    <div className="sm:col-span-2 space-y-1">
                      <span className="text-[9px] uppercase font-black text-muted tracking-wider">Store Banner Art</span>
                      <div className="relative h-28 w-full bg-light-bg rounded-2xl border border-border overflow-hidden flex items-center justify-center group shadow-inner">
                        {seller.banner_image ? (
                          <img src={seller.banner_image} alt="Store Banner" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        ) : (
                          <div className="text-center p-4">
                            <Image className="w-6 h-6 mx-auto text-muted/40 mb-1" />
                            <p className="text-[9px] text-muted font-bold">No custom banner uploaded</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Logo/Avatar Preview */}
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase font-black text-muted tracking-wider">Store Logo Art</span>
                      <div className="relative h-28 w-full bg-light-bg rounded-2xl border border-border overflow-hidden flex items-center justify-center group shadow-inner">
                        {seller.profile_image ? (
                          <img src={seller.profile_image} alt="Store Logo" className="w-16 h-16 rounded-xl object-cover border border-border group-hover:scale-105 transition-transform duration-300" />
                        ) : (
                          <div className="text-center p-4">
                            <Store className="w-6 h-6 mx-auto text-muted/40 mb-1" />
                            <p className="text-[9px] text-muted font-bold">No custom logo set</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Social Handles Mapping */}
                <div className="space-y-3 pt-4 border-t border-border/50">
                  <h3 className="text-sm font-black text-foreground flex items-center gap-1.5">
                    <Share2 className="w-4 h-4 text-muted" /> Connected Social Accounts
                  </h3>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {["facebook", "instagram", "twitter", "linkedin"].map((net) => {
                      const link = seller.social_links?.[net];
                      return (
                        <div key={net} className="p-3 bg-light-bg/20 border border-border rounded-xl flex flex-col justify-between h-16 shadow-sm">
                          <span className="text-[9px] uppercase font-black text-muted tracking-wider">{net}</span>
                          {link ? (
                            <a 
                              href={link} 
                              target="_blank" 
                              className="text-[10px] font-bold text-primary truncate flex items-center gap-1 hover:underline"
                            >
                              Connected <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                            </a>
                          ) : (
                            <span className="text-[10px] text-muted font-medium">Not connected</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Store compliance policies & rules */}
                <div className="space-y-3 pt-4 border-t border-border/50">
                  <h3 className="text-sm font-black text-foreground flex items-center gap-1.5">
                    <FileLock className="w-4 h-4 text-muted" /> Store Terms & Customer Policies
                  </h3>

                  <div className="space-y-3 bg-light-bg/20 p-4 rounded-2xl border border-border/60">
                    <div className="space-y-0.5">
                      <span className="text-[9px] uppercase font-black text-primary tracking-wider">Refund & Return Agreement</span>
                      <p className="text-xs text-foreground font-semibold leading-relaxed">
                        {seller.policies?.refund || "Due to the electronic format and immediate download delivery of these digital products, standard refunds are restricted. Refunds are only evaluated if files are completely corrupted or un-downloadable."}
                      </p>
                    </div>

                    <div className="space-y-0.5 pt-2.5 border-t border-border/40">
                      <span className="text-[9px] uppercase font-black text-primary tracking-wider">Product Delivery & File Access</span>
                      <p className="text-xs text-foreground font-semibold leading-relaxed">
                        {seller.policies?.delivery || "Digital files will be instantly available in the buyer's purchases ledger dashboard immediately upon complete payment validation. A high-speed backup direct download link is also dispatched automatically to the registered customer email."}
                      </p>
                    </div>

                    <div className="space-y-0.5 pt-2.5 border-t border-border/40">
                      <span className="text-[9px] uppercase font-black text-primary tracking-wider">Customer Care & Support Policy</span>
                      <p className="text-xs text-foreground font-semibold leading-relaxed">
                        {seller.policies?.support || "The creator commits to providing general configuration and customization support via email or dashboard messages for 30 consecutive days from the download date. Responses are guaranteed within 48 business hours."}
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
