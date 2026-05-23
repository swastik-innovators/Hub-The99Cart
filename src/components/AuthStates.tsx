import Link from "next/link";
import { AlertCircle, Lock, RotateCcw, CheckCircle } from "lucide-react";

export function Unauthorized() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
      <div className="w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mb-6">
        <Lock className="w-8 h-8" />
      </div>
      <h1 className="text-3xl font-bold mb-2">Access Denied</h1>
      <p className="text-muted mb-8 text-center max-w-md">You don't have the required permissions to view this page. Please contact your administrator if you believe this is an error.</p>
      <Link href="/" className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-colors">Return to Marketplace</Link>
    </div>
  );
}

export function SessionExpired() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
      <div className="w-16 h-16 bg-warning/10 text-warning rounded-full flex items-center justify-center mb-6">
        <RotateCcw className="w-8 h-8" />
      </div>
      <h1 className="text-3xl font-bold mb-2">Session Expired</h1>
      <p className="text-muted mb-8 text-center max-w-md">Your session has timed out due to inactivity. Please log in again to continue.</p>
      <Link href="/login" className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-colors">Login Again</Link>
    </div>
  );
}

export function EmailVerified() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
      <div className="w-16 h-16 bg-success/10 text-success rounded-full flex items-center justify-center mb-6">
        <CheckCircle className="w-8 h-8" />
      </div>
      <h1 className="text-3xl font-bold mb-2">Email Verified!</h1>
      <p className="text-muted mb-8 text-center max-w-md">Your email has been successfully verified. You can now access all features of the 99cart marketplace.</p>
      <Link href="/dashboard/customer/customer" className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-colors">Go to Dashboard</Link>
    </div>
  );
}
