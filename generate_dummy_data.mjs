import fs from 'fs';
import path from 'path';

const baseDir = path.join(process.cwd(), 'src/app/master-admin');

const pagesData = {
  orders: {
    title: "Orders Management",
    desc: "View and manage all customer orders across the platform.",
    headers: ['Order ID', 'Customer', 'Product', 'Amount', 'Date', 'Status'],
    rows: [
      { id: "ORD-94821", cust: "alex@example.com", prod: "SaaS Admin Template", amt: "$79.00", date: "Oct 24, 2023", stat: "Completed", statColor: "success" },
      { id: "ORD-94822", cust: "john.d@gmail.com", prod: "Premium Icons Set", amt: "$24.00", date: "Oct 24, 2023", stat: "Completed", statColor: "success" },
      { id: "ORD-94823", cust: "sarah.m@studio.co", prod: "Fintech UI Kit", amt: "$49.00", date: "Oct 23, 2023", stat: "Refunded", statColor: "error" },
      { id: "ORD-94824", cust: "mike_dev@yahoo.com", prod: "Next.js Boilerplate", amt: "$99.00", date: "Oct 23, 2023", stat: "Completed", statColor: "success" },
      { id: "ORD-94825", cust: "emily.w@design.net", prod: "Logo Mockups", amt: "$15.00", date: "Oct 22, 2023", stat: "Pending", statColor: "warning" },
    ]
  },
  customers: {
    title: "Customer Management",
    desc: "Manage buyers, view purchase histories, and handle accounts.",
    headers: ['Customer', 'Email', 'Total Spent', 'Orders', 'Joined Date', 'Status'],
    rows: [
      { id: "Alex Johnson", cust: "alex@example.com", prod: "$450.00", amt: "12", date: "Jan 14, 2023", stat: "Active", statColor: "success" },
      { id: "John Doe", cust: "john.d@gmail.com", prod: "$24.00", amt: "1", date: "Oct 12, 2023", stat: "Active", statColor: "success" },
      { id: "Sarah Smith", cust: "sarah.m@studio.co", prod: "$1,290.00", amt: "34", date: "Mar 05, 2022", stat: "Active", statColor: "success" },
      { id: "Mike Dev", cust: "mike_dev@yahoo.com", prod: "$0.00", amt: "0", date: "Oct 20, 2023", stat: "Inactive", statColor: "muted" },
      { id: "Spammer Account", cust: "spam@fake.com", prod: "$0.00", amt: "0", date: "Oct 22, 2023", stat: "Suspended", statColor: "error" },
    ]
  },
  transactions: {
    title: "Transactions Ledger",
    desc: "Track all monetary movements, gateway charges, and fees.",
    headers: ['Transaction ID', 'Type', 'Amount', 'Gateway', 'Date', 'Status'],
    rows: [
      { id: "TXN-8849201", cust: "Purchase", prod: "+$79.00", amt: "Stripe", date: "Oct 24, 2023", stat: "Succeeded", statColor: "success" },
      { id: "TXN-8849202", cust: "Purchase", prod: "+$24.00", amt: "PayPal", date: "Oct 24, 2023", stat: "Succeeded", statColor: "success" },
      { id: "TXN-8849203", cust: "Payout", prod: "-$4,200.00", amt: "Bank Transfer", date: "Oct 23, 2023", stat: "Processing", statColor: "warning" },
      { id: "TXN-8849204", cust: "Refund", prod: "-$49.00", amt: "Stripe", date: "Oct 23, 2023", stat: "Succeeded", statColor: "error" },
      { id: "TXN-8849205", cust: "Purchase", prod: "+$99.00", amt: "Razorpay", date: "Oct 22, 2023", stat: "Failed", statColor: "error" },
    ]
  },
  payouts: {
    title: "Payout Management",
    desc: "Process and review creator withdrawal requests.",
    headers: ['Payout ID', 'Seller', 'Amount', 'Method', 'Requested', 'Status'],
    rows: [
      { id: "PAY-10042", cust: "Phoenix Coded", prod: "$4,200.00", amt: "Bank Transfer", date: "Oct 24, 2023", stat: "Pending", statColor: "warning" },
      { id: "PAY-10041", cust: "UI Forge", prod: "$1,850.00", amt: "PayPal", date: "Oct 23, 2023", stat: "Processed", statColor: "success" },
      { id: "PAY-10040", cust: "Design Studio", prod: "$8,900.00", amt: "Wire Transfer", date: "Oct 20, 2023", stat: "Processed", statColor: "success" },
      { id: "PAY-10039", cust: "DevAcademy", prod: "$540.00", amt: "PayPal", date: "Oct 19, 2023", stat: "Processed", statColor: "success" },
      { id: "PAY-10038", cust: "Suspicious Store", prod: "$12,000.00", amt: "Crypto", date: "Oct 18, 2023", stat: "Rejected", statColor: "error" },
    ]
  },
  support: {
    title: "Support Tickets",
    desc: "Handle customer and seller inquiries and disputes.",
    headers: ['Ticket ID', 'Subject', 'User', 'Priority', 'Last Updated', 'Status'],
    rows: [
      { id: "TIC-4492", cust: "Cannot download purchased file", prod: "alex@example.com", amt: "High", date: "10 mins ago", stat: "Open", statColor: "error" },
      { id: "TIC-4491", cust: "How do I update my billing info?", prod: "john.d@gmail.com", amt: "Low", date: "2 hours ago", stat: "Open", statColor: "warning" },
      { id: "TIC-4490", cust: "Refund request for Order #94823", prod: "sarah.m@studio.co", amt: "Medium", date: "1 day ago", stat: "Resolved", statColor: "success" },
      { id: "TIC-4489", cust: "Question about Extended License", prod: "mike_dev@yahoo.com", amt: "Medium", date: "2 days ago", stat: "Resolved", statColor: "success" },
      { id: "TIC-4488", cast: "Seller payout delayed", prod: "phoenix@example.com", amt: "High", date: "3 days ago", stat: "Closed", statColor: "muted" },
    ]
  },
  categories: {
    title: "Category Management",
    desc: "Organize taxonomy for marketplace discovery.",
    headers: ['Category Name', 'Slug', 'Total Products', 'Total Sales', 'Created', 'Status'],
    rows: [
      { id: "UI Kits", cust: "/ui-kits", prod: "1,240", amt: "$145k", date: "Jan 12, 2022", stat: "Active", statColor: "success" },
      { id: "Templates", cust: "/templates", prod: "3,400", amt: "$480k", date: "Jan 12, 2022", stat: "Active", statColor: "success" },
      { id: "Source Code", cust: "/source-code", prod: "850", amt: "$320k", date: "Feb 04, 2022", stat: "Active", statColor: "success" },
      { id: "AI Prompts", cust: "/ai-prompts", prod: "2,100", amt: "$45k", date: "Nov 15, 2022", stat: "Active", statColor: "success" },
      { id: "Seasonal Assets", cust: "/seasonal", prod: "120", amt: "$4k", date: "Oct 01, 2023", stat: "Hidden", statColor: "warning" },
    ]
  },
  coupons: {
    title: "Coupons & Discounts",
    desc: "Manage platform-wide promotional codes.",
    headers: ['Code', 'Discount', 'Usage Limit', 'Times Used', 'Expiry Date', 'Status'],
    rows: [
      { id: "BLACKFRIDAY23", cust: "30% OFF", prod: "1000", amt: "450", date: "Nov 30, 2023", stat: "Active", statColor: "success" },
      { id: "WELCOME10", cust: "10% OFF", prod: "Unlimited", amt: "12,402", date: "Never", stat: "Active", statColor: "success" },
      { id: "SUMMER50", cust: "$50 OFF", prod: "100", amt: "100", date: "Aug 31, 2023", stat: "Expired", statColor: "error" },
      { id: "CREATORVIP", cust: "100% OFF", prod: "50", amt: "12", date: "Dec 31, 2023", stat: "Active", statColor: "success" },
      { id: "TESTCODE", cust: "5% OFF", prod: "10", amt: "0", date: "Oct 25, 2023", stat: "Disabled", statColor: "muted" },
    ]
  },
  roles: {
    title: "Roles & Permissions",
    desc: "Control access levels for team members.",
    headers: ['Role Name', 'Users Assigned', 'Access Level', 'Permissions', 'Created', 'Status'],
    rows: [
      { id: "Super Admin", cust: "2", prod: "Full Access", amt: "All Modules", date: "Jan 01, 2022", stat: "Active", statColor: "success" },
      { id: "Moderator", cust: "8", prod: "Partial", amt: "Products, Support", date: "Mar 15, 2022", stat: "Active", statColor: "success" },
      { id: "Support Agent", cust: "12", prod: "Restricted", amt: "Support Only", date: "Apr 20, 2022", stat: "Active", statColor: "success" },
      { id: "Financial Admin", cust: "3", prod: "Partial", amt: "Payouts, Reports", date: "Jun 10, 2022", stat: "Active", statColor: "success" },
      { id: "Trainee", cust: "0", prod: "View Only", amt: "None", date: "Oct 20, 2023", stat: "Inactive", statColor: "muted" },
    ]
  },
  audit: {
    title: "System Audit Logs",
    desc: "Track all administrative actions for security compliance.",
    headers: ['Admin', 'Action', 'Entity', 'Details', 'Date & Time', 'IP Address'],
    rows: [
      { id: "alex.admin@99cart", cust: "APPROVED_PRODUCT", prod: "PRD-9402", amt: "Approved 'SaaS UI Kit'", date: "Oct 24, 10:42 AM", stat: "192.168.1.1", statColor: "muted" },
      { id: "sarah.finance@99cart", cust: "PROCESSED_PAYOUT", prod: "PAY-10041", amt: "Released $1,850 to UI Forge", date: "Oct 24, 09:15 AM", stat: "10.0.0.45", statColor: "muted" },
      { id: "mike.mod@99cart", cust: "SUSPENDED_USER", prod: "USR-8821", amt: "Suspended for copyright infringement", date: "Oct 23, 16:20 PM", stat: "172.16.2.8", statColor: "muted" },
      { id: "system.automated", cust: "GENERATED_REPORT", prod: "REP-Weekly", amt: "Auto-generated weekly revenue report", date: "Oct 23, 00:01 AM", stat: "localhost", statColor: "muted" },
      { id: "alex.admin@99cart", cust: "LOGIN_SUCCESS", prod: "AUTH", amt: "Successful login via SSO", date: "Oct 22, 08:30 AM", stat: "192.168.1.1", statColor: "muted" },
    ]
  }
};

const defaultTemplate = (page) => `import { Download, Filter, Search, MoreVertical, Eye, Edit, Trash2 } from "lucide-react";

export default function MasterAdmin${page.charAt(0).toUpperCase() + page.slice(1)}() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1 capitalize">${page} Management</h1>
          <p className="text-muted text-sm">Manage your platform ${page} and data efficiently.</p>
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
}`;

Object.keys(pagesData).forEach(page => {
  const data = pagesData[page];
  const dir = path.join(baseDir, page);
  
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const content = `import { Plus, Download, Filter, Search, MoreVertical, Eye, Edit, Trash2 } from "lucide-react";

export default function MasterAdmin${page.charAt(0).toUpperCase() + page.slice(1)}() {
  const rows = ${JSON.stringify(data.rows, null, 2)};
  const headers = ${JSON.stringify(data.headers, null, 2)};

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1">${data.title}</h1>
          <p className="text-muted text-sm">${data.desc}</p>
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
                  <td className="p-4 font-bold text-sm text-foreground">{row.id || row.cast}</td>
                  <td className="p-4 text-sm">{row.cust}</td>
                  <td className="p-4 text-sm font-medium">{row.prod}</td>
                  <td className="p-4 text-sm font-medium">{row.amt}</td>
                  <td className="p-4 text-sm text-muted whitespace-nowrap">{row.date}</td>
                  <td className="p-4">
                    <span className={\`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-\${row.statColor}/10 text-\${row.statColor}\`}>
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
}`;

  fs.writeFileSync(path.join(dir, 'page.tsx'), content);
  console.log(`Generated robust data for ${page}`);
});

// For the remaining pages without specific dummy arrays, use the default template
const remainingPages = ['subscriptions', 'reports', 'analytics', 'cms', 'notifications'];
remainingPages.forEach(page => {
  const dir = path.join(baseDir, page);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'page.tsx'), defaultTemplate(page));
  console.log(`Generated default layout for ${page}`);
});
