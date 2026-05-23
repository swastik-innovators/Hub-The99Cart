"use client";

import { useState, useEffect } from "react";
import { Terminal, Send, Copy, Check, Play, Globe, Shield, Lock, FileCode, Loader2, AlertCircle } from "lucide-react";

interface Endpoint {
  id: string;
  module: string;
  name: string;
  description: string;
  method: "GET" | "POST" | "PATCH" | "DELETE";
  path: string;
  headers: Record<string, string>;
  bodyTemplate?: string;
}

const API_ENDPOINTS: Endpoint[] = [
  // ─── AUTHENTICATION ────────────────────────────────────────────────────────
  {
    id: "auth-me",
    module: "Authentication",
    name: "Get Current Profile Info",
    description: "Retrieve profile role, verification status, and details of the currently logged in user based on authorization cookie/header.",
    method: "GET",
    path: "/auth/me",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer <current_token>"
    }
  },
  {
    id: "auth-login",
    module: "Authentication",
    name: "Login User Account",
    description: "Authenticates a user by email and password, returning an access token and setting secure cookies.",
    method: "POST",
    path: "/auth/login",
    headers: {
      "Content-Type": "application/json"
    },
    bodyTemplate: JSON.stringify({
      email: "admin@the99cart.com",
      password: "Admin@07",
      role: "MASTER_ADMIN"
    }, null, 2)
  },
  
  // ─── HUB ADMIN ONLY ────────────────────────────────────────────────────────
  {
    id: "admin-users-list",
    module: "Platform Admin",
    name: "List Database Profiles",
    description: "Query and retrieve all registered customer, seller, and administrator accounts directly from the profiles table.",
    method: "GET",
    path: "/admin/users",
    headers: {
      "Authorization": "Bearer <current_token>"
    }
  },
  {
    id: "admin-user-create",
    module: "Platform Admin",
    name: "Create User Profile Manually",
    description: "Manually register and instantly verify a new buyer, creator, or admin in both Supabase Auth credentials and DB profiles.",
    method: "POST",
    path: "/admin/users",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer <current_token>"
    },
    bodyTemplate: JSON.stringify({
      email: "new-user@the99cart.com",
      password: "UserSecretPassword@99",
      full_name: "John Doe",
      phone: "+91 98765-43210",
      role: "customer"
    }, null, 2)
  },
  {
    id: "admin-user-patch",
    module: "Platform Admin",
    name: "Update User details",
    description: "Update existing profile parameters, onboarding toggle flags, verification state, or force password resets.",
    method: "PATCH",
    path: "/admin/users/:userId",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer <current_token>"
    },
    bodyTemplate: JSON.stringify({
      full_name: "John Update",
      phone: "+91 99999-99999",
      role: "seller",
      is_verified: true,
      onboarding_completed: true
    }, null, 2)
  },
  {
    id: "admin-user-delete",
    module: "Platform Admin",
    name: "Permanently Delete User",
    description: "Completely wipes out auth credentials and database cascade rows associated with the given user profile ID.",
    method: "DELETE",
    path: "/admin/users/:userId",
    headers: {
      "Authorization": "Bearer <current_token>"
    }
  },
  {
    id: "admin-sellers-list",
    module: "Platform Admin",
    name: "List Registered Stores",
    description: "Fetch all onboarded seller profile rows joined with their customer credentials directly from the database.",
    method: "GET",
    path: "/admin/sellers",
    headers: {
      "Authorization": "Bearer <current_token>"
    }
  },
  {
    id: "admin-seller-create",
    module: "Platform Admin",
    name: "Onboard Store manually",
    description: "Turn an existing customer profile into a storefront creator, specifying store names, phone, business type and subdomain slug.",
    method: "POST",
    path: "/admin/sellers",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer <current_token>"
    },
    bodyTemplate: JSON.stringify({
      userId: "<profile_uuid_here>",
      store_name: "Creative Lab Store",
      store_slug: "creative-lab",
      phone: "+91 88888-88888",
      business_type: "individual",
      categories: ["Software", "Templates"]
    }, null, 2)
  },

  // ─── CREATORS / SELLERS ────────────────────────────────────────────────────
  {
    id: "seller-stats",
    module: "Creator Services",
    name: "Get Seller Store Metrics",
    description: "Retrieve comprehensive metrics including total revenue, order count, unique products count, and payout logs.",
    method: "GET",
    path: "/seller/stats",
    headers: {
      "Authorization": "Bearer <current_token>"
    }
  },
  
  // ─── PRODUCTS & PUBLIC ─────────────────────────────────────────────────────
  {
    id: "public-products",
    module: "Marketplace & Products",
    name: "Get Marketplace Products",
    description: "List public digital products on the main storefront with filtering, indexing, and category parameters.",
    method: "GET",
    path: "/products",
    headers: {
      "Content-Type": "application/json"
    }
  },
  {
    id: "product-create",
    module: "Marketplace & Products",
    name: "Upload Digital Product Asset",
    description: "Create a new digital storefront product entry under the authenticated creator's profile catalog.",
    method: "POST",
    path: "/products",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer <current_token>"
    },
    bodyTemplate: JSON.stringify({
      title: "UI Design Kit V1",
      slug: "ui-design-kit-v1",
      description: "State-of-the-art landing layouts and assets in Figma format.",
      price: 19,
      category: "graphics",
      is_free: false
    }, null, 2)
  }
];

export default function PlatformApiDocs() {
  const [selectedEndpoint, setSelectedEndpoint] = useState<Endpoint>(API_ENDPOINTS[0]);
  const [requestUrl, setRequestUrl] = useState("");
  const [requestBody, setRequestBody] = useState("");
  const [loading, setLoading] = useState(false);
  
  // API response console states
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseStatusText, setResponseStatusText] = useState("");
  const [responseHeaders, setResponseHeaders] = useState<Record<string, string>>({});
  const [responseBody, setResponseBody] = useState<any>(null);
  
  const [copied, setCopied] = useState(false);
  const [tokenText, setTokenText] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

  // Initialize and keep token updated
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    setTokenText(token || "");
  }, []);

  // Update form inputs when selected endpoint changes
  useEffect(() => {
    setRequestUrl(`${API_URL}${selectedEndpoint.path}`);
    setRequestBody(selectedEndpoint.bodyTemplate || "");
    // Reset responses
    setResponseStatus(null);
    setResponseBody(null);
    setResponseHeaders({});
  }, [selectedEndpoint]);

  const handleCopyPath = () => {
    navigator.clipboard.writeText(requestUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExecuteRequest = async () => {
    setLoading(true);
    setResponseStatus(null);
    setResponseBody(null);

    const token = localStorage.getItem("auth_token");
    
    // Construct real headers
    const reqHeaders: Record<string, string> = {
      "Content-Type": "application/json"
    };

    if (token && selectedEndpoint.headers["Authorization"]) {
      reqHeaders["Authorization"] = `Bearer ${token}`;
    }

    try {
      const options: RequestInit = {
        method: selectedEndpoint.method,
        headers: reqHeaders
      };

      if (["POST", "PATCH", "DELETE"].includes(selectedEndpoint.method) && requestBody) {
        options.body = requestBody;
      }

      const startTime = performance.now();
      const response = await fetch(requestUrl, options);
      const duration = (performance.now() - startTime).toFixed(0);

      setResponseStatus(response.status);
      setResponseStatusText(`${response.statusText} (${duration}ms)`);

      // Extract response headers
      const resHeaders: Record<string, string> = {};
      response.headers.forEach((val, key) => {
        resHeaders[key] = val;
      });
      setResponseHeaders(resHeaders);

      const json = await response.json();
      setResponseBody(json);
    } catch (err: any) {
      console.error(err);
      setResponseStatus(500);
      setResponseStatusText("Internal Client Communication Error");
      setResponseBody({
        success: false,
        message: "Failed to fetch. Ensure the backend api is active and CORS is correctly allowed.",
        error: err.message || err
      });
    } finally {
      setLoading(false);
    }
  };

  // Group endpoints by module
  const groupedEndpoints = API_ENDPOINTS.reduce((acc, ep) => {
    if (!acc[ep.module]) acc[ep.module] = [];
    acc[ep.module].push(ep);
    return acc;
  }, {} as Record<string, Endpoint[]>);

  const getMethodBadgeClass = (method: string) => {
    switch (method) {
      case "GET": return "bg-success/10 text-success border-success/20";
      case "POST": return "bg-primary/10 text-primary border-primary/20";
      case "PATCH": return "bg-warning/10 text-warning border-warning/20";
      case "DELETE": return "bg-error/10 text-error border-error/20";
      default: return "bg-muted/10 text-muted";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1">Developer API documentation</h1>
          <p className="text-muted text-sm">Interactive HTTP Sandbox to test routes, verify response payloads, and check schemas.</p>
        </div>
        <div className="bg-background border border-border px-4 py-2 rounded-xl flex items-center gap-2.5 text-xs text-muted shadow-sm">
          <Globe className="w-4 h-4 text-primary animate-pulse" />
          <span>Active Origin: </span>
          <span className="font-mono font-bold text-foreground bg-light-bg px-2 py-0.5 rounded border border-border">{API_URL}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Endpoint Directory */}
        <div className="lg:col-span-4 bg-background border border-border rounded-3xl p-5 space-y-5 shadow-sm max-h-[80vh] overflow-y-auto scrollbar-hide">
          <h3 className="text-xs font-black text-foreground uppercase tracking-wider px-2 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-muted" /> Endpoint Directory
          </h3>

          {Object.entries(groupedEndpoints).map(([moduleName, list]) => (
            <div key={moduleName} className="space-y-2">
              <p className="text-[10px] font-bold text-muted uppercase tracking-widest px-2">{moduleName}</p>
              <div className="space-y-1">
                {list.map((ep) => (
                  <button
                    key={ep.id}
                    onClick={() => setSelectedEndpoint(ep)}
                    className={`w-full text-left p-3 rounded-2xl border text-xs font-semibold flex items-center gap-3 transition-all hover:bg-light-bg/40 ${
                      selectedEndpoint.id === ep.id
                        ? "bg-primary/10 border-primary/20 text-primary font-bold shadow-sm"
                        : "bg-background border-transparent text-muted"
                    }`}
                  >
                    <span className={`px-2 py-0.5 rounded-md text-[9px] font-black border tracking-tight ${getMethodBadgeClass(ep.method)}`}>
                      {ep.method}
                    </span>
                    <span className="truncate flex-1">{ep.name}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Request/Response Console */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Section A: Request configuration */}
          <div className="bg-background border border-border rounded-[32px] p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-md text-xs font-black border tracking-tight ${getMethodBadgeClass(selectedEndpoint.method)}`}>
                    {selectedEndpoint.method}
                  </span>
                  <h2 className="text-lg font-black text-foreground">{selectedEndpoint.name}</h2>
                </div>
                <p className="text-xs text-muted leading-relaxed">{selectedEndpoint.description}</p>
              </div>
            </div>

            {/* Path Box */}
            <div className="space-y-2">
              <label className="text-xs font-black text-foreground uppercase tracking-widest">Target Endpoint URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={requestUrl}
                  onChange={(e) => setRequestUrl(e.target.value)}
                  className="flex-1 bg-light-bg border border-border px-4 py-3 rounded-2xl font-mono text-xs focus:outline-none focus:border-primary text-foreground"
                />
                <button
                  onClick={handleCopyPath}
                  className="p-3 border border-border rounded-2xl bg-background hover:bg-light-bg transition-colors"
                  title="Copy URL"
                >
                  {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4 text-muted" />}
                </button>
              </div>
            </div>

            {/* Auth Indicator */}
            {selectedEndpoint.headers["Authorization"] && (
              <div className="p-4 rounded-2xl bg-secondary/5 border border-secondary/10 flex items-center gap-3.5 text-xs">
                <Shield className="w-5 h-5 text-secondary shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-foreground">Secure Token Detected</p>
                  <p className="text-[10px] text-muted truncate">
                    Will attach active Super Admin cookie session token: <span className="font-mono text-foreground font-semibold">{tokenText ? `${tokenText.substring(0, 30)}...` : "None"}</span>
                  </p>
                </div>
              </div>
            )}

            {/* Request Body (If applies) */}
            {["POST", "PATCH", "DELETE"].includes(selectedEndpoint.method) && selectedEndpoint.bodyTemplate && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-black text-foreground uppercase tracking-widest flex items-center gap-1.5">
                    <FileCode className="w-4 h-4 text-muted" /> Request Body (JSON)
                  </label>
                  <span className="text-[10px] text-muted">Editable payload</span>
                </div>
                <textarea
                  rows={6}
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  className="w-full bg-light-bg border border-border p-4 rounded-2xl font-mono text-xs focus:outline-none focus:border-primary text-foreground resize-none"
                />
              </div>
            )}

            {/* Submit */}
            <div className="pt-2 border-t border-border/50 flex justify-end">
              <button
                onClick={handleExecuteRequest}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-white text-xs font-bold shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all transform active:scale-95 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                Send API Request
              </button>
            </div>
          </div>

          {/* Section B: Response Console */}
          <div className="bg-background border border-border rounded-[32px] p-6 sm:p-8 space-y-6 shadow-sm overflow-hidden min-h-[300px] flex flex-col">
            <div className="flex justify-between items-center border-b border-border pb-4 shrink-0">
              <h3 className="text-xs font-black text-foreground uppercase tracking-widest">Response Sandbox</h3>
              {responseStatus !== null && (
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  responseStatus >= 200 && responseStatus < 300 
                    ? "bg-success/10 text-success border-success/20" 
                    : "bg-error/10 text-error border-error/20"
                }`}>
                  Status: {responseStatus} {responseStatusText}
                </span>
              )}
            </div>

            <div className="flex-1 flex flex-col justify-center min-h-[200px]">
              {loading ? (
                <div className="flex flex-col items-center gap-3.5 py-12">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                  <p className="text-xs font-bold text-muted tracking-wider animate-pulse">Awaiting Server Response...</p>
                </div>
              ) : responseBody ? (
                <div className="space-y-4 flex-1 flex flex-col">
                  {/* Response Body Payload */}
                  <div className="space-y-2 flex-1 flex flex-col">
                    <label className="text-[10px] font-black text-muted uppercase tracking-wider">JSON Response Payload</label>
                    <pre className="flex-1 overflow-auto bg-light-bg border border-border p-5 rounded-2xl font-mono text-[11px] text-foreground max-h-[350px] leading-relaxed scrollbar-hide">
                      {JSON.stringify(responseBody, null, 2)}
                    </pre>
                  </div>

                  {/* Response Headers */}
                  {Object.keys(responseHeaders).length > 0 && (
                    <div className="space-y-2 border-t border-border pt-4">
                      <label className="text-[10px] font-black text-muted uppercase tracking-wider">Response Headers</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[120px] overflow-y-auto bg-light-bg/50 p-3 rounded-xl border border-border/50 text-[10px] font-mono text-muted scrollbar-hide">
                        {Object.entries(responseHeaders).map(([key, val]) => (
                          <div key={key} className="truncate">
                            <span className="font-bold text-foreground">{key}:</span> {val}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 py-16 text-center text-muted">
                  <div className="w-14 h-14 rounded-full bg-light-bg flex items-center justify-center">
                    <Send className="w-6 h-6 text-muted" />
                  </div>
                  <p className="text-sm font-bold text-foreground">API Console Idle</p>
                  <p className="text-xs max-w-sm leading-relaxed">Choose an endpoint on the left directory sidebar and click "Send API Request" to interact with the database server live.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
