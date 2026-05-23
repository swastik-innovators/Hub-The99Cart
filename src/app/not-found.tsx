import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="w-20 h-20 rounded-full bg-light-bg flex items-center justify-center mb-6">
        <AlertCircle className="w-10 h-10 text-muted" />
      </div>
      <h1 className="text-4xl font-extrabold text-foreground mb-4">Page not found</h1>
      <p className="text-lg text-muted max-w-md mx-auto mb-8">
        We couldn't find the page you were looking for. It might have been moved or doesn't exist.
      </p>
      <Link href="/" className="px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors">
        Return to Home
      </Link>
    </div>
  );
}
