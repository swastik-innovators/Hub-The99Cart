import { CheckCircle, DollarSign, Upload, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FAQ } from "@/components/FAQ";

export default function BecomeSellerPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Hero */}
      <section className="py-24 bg-light-bg border-b border-border text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
            Join 500+ successful creators
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-foreground mb-6 leading-tight">
            Sell your digital products with 99cart
          </h1>
          <p className="text-xl text-muted mb-10 max-w-2xl mx-auto">
            Turn your side projects, UI kits, and templates into a passive income stream. We handle the distribution, payments, and licensing.
          </p>
          <Link href="/register?role=seller" className="h-14 px-8 inline-flex items-center justify-center rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary/90 shadow-sm transition-colors">
            Start selling today
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">How it works</h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">Start earning in three simple steps.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-border -z-10"></div>
            
            <div className="bg-background border border-border p-8 rounded-2xl text-center relative z-10">
              <div className="w-16 h-16 rounded-full bg-light-bg border border-border flex items-center justify-center mx-auto mb-6">
                <Upload className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">1. Upload Products</h3>
              <p className="text-muted">Package your files, write a description, and set your price. It's that simple.</p>
            </div>
            
            <div className="bg-background border border-border p-8 rounded-2xl text-center relative z-10">
              <div className="w-16 h-16 rounded-full bg-light-bg border border-border flex items-center justify-center mx-auto mb-6">
                <Users className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">2. Reach Buyers</h3>
              <p className="text-muted">Get your products in front of thousands of developers and designers worldwide.</p>
            </div>
            
            <div className="bg-background border border-border p-8 rounded-2xl text-center relative z-10">
              <div className="w-16 h-16 rounded-full bg-light-bg border border-border flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">3. Get Paid</h3>
              <p className="text-muted">Earn up to 80% commission on every sale. Payouts are automated and secure.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-light-bg border-y border-border">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Why creators love 99cart</h2>
            <div className="space-y-6">
              {[
                "Industry-leading 80% commission rate",
                "Non-exclusive agreement - sell anywhere else",
                "Detailed analytics and sales tracking",
                "Fast, reliable payouts via Stripe or PayPal",
                "Built-in licensing engine"
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-success shrink-0" />
                  <span className="text-lg font-medium text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-background border border-border rounded-2xl p-8">
            <h3 className="font-bold text-xl mb-6 pb-4 border-b border-border">Fee Structure</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted">Your Earnings</span>
                <span className="font-bold text-foreground">80%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted">Platform Fee</span>
                <span className="font-bold text-foreground">15%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted">Payment Processing</span>
                <span className="font-bold text-foreground">5%</span>
              </div>
            </div>
            <div className="mt-8 p-4 bg-light-bg rounded-xl text-sm text-muted text-center">
              No hidden fees. No subscription required to sell.
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Seller FAQ</h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">Common questions about selling on 99cart.</p>
          </div>
          <FAQ />
        </div>
      </section>
    </div>
  );
}
