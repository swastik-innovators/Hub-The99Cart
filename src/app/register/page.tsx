"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuth } from "@/context/AuthContext";
import { Loader2, ShoppingBag, Store, Shield, Star, Package, Users, TrendingUp, Lock, ArrowRight, CheckCircle, Info } from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

type RoleType = "CUSTOMER" | "SELLER" | "MASTER_ADMIN";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

const ROLE_CONFIG = {
  CUSTOMER: {
    label: "Buyer",
    icon: ShoppingBag,
    accentClass: "bg-primary text-primary",
    btnClass: "bg-primary hover:bg-primary/90 shadow-primary/20",
    pillClass: "bg-primary/10 text-primary border-primary/20",
    heroTitle: "Join the elite digital marketplace.",
    heroDesc: "Unlock thousands of premium UI kits, landing page templates, raw source code packages, and curated creative assets to fast-track your design and development pipeline.",
    heroImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop",
    formTitle: "Create buyer account",
    formDesc: "Get started for free. Download templates, rate your favorite items, and manage your wishlist.",
    btnText: "Register as Buyer",
    loginLink: "/login?role=customer",
    features: [
      { icon: Package, text: "Instant access to all digital assets" },
      { icon: Star, text: "Rate products and read verified reviews" },
      { icon: Lock, text: "Safe & completely secure billing" },
    ],
  },
  SELLER: {
    label: "Seller",
    icon: Store,
    accentClass: "bg-secondary text-secondary",
    btnClass: "bg-secondary hover:bg-secondary/90 shadow-secondary/20",
    pillClass: "bg-secondary/10 text-secondary border-secondary/20",
    heroTitle: "Turn code and designs into cash.",
    heroDesc: "Establish your custom storefront under the 99cart ecosystem. Showcase your custom templates and products to a highly targeted, global buyer pool with automated instant payouts.",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    formTitle: "Become a creator",
    formDesc: "Launch your custom store, customize your brand, and keep up to 85% of your total generated revenue.",
    btnText: "Register as Seller",
    loginLink: "/login?role=seller",
    features: [
      { icon: TrendingUp, text: "Keep 85% of every transaction" },
      { icon: Users, text: "Reach over 100,000+ prospective developers" },
      { icon: CheckCircle, text: "Custom brand subdomain (e.g. yourname.99cart.com)" },
    ],
  },
  MASTER_ADMIN: {
    label: "Admin",
    icon: Shield,
    accentClass: "bg-error text-error",
    btnClass: "bg-error hover:bg-error/90 shadow-error/20",
    pillClass: "bg-error/10 text-error border-error/20",
    heroTitle: "Strict compliance, total authority.",
    heroDesc: "Authorized network nodes and system operators interface directly with primary registry. Security compliance logs strictly recorded.",
    heroImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    formTitle: "Admin Registrations",
    formDesc: "Request platform administration and system clearance.",
    btnText: "Submit Security Clearance Request",
    loginLink: "/login?role=admin",
    features: [
      { icon: Shield, text: "Role-based administrative credentials" },
      { icon: Lock, text: "Strict multi-factor authentication (MFA)" },
      { icon: Info, text: "Subject to platform terms of security compliance" },
    ],
  },
};

function RegisterContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [activeRole, setActiveRole] = useState<RoleType>("CUSTOMER");
  const [error, setError] = useState<string | null>(null);

  // Set the active role dynamically from URL query params
  useEffect(() => {
    const roleParam = searchParams.get("role")?.toLowerCase();
    if (roleParam === "seller") {
      setActiveRole("SELLER");
    } else if (roleParam === "admin" || roleParam === "master_admin") {
      setActiveRole("MASTER_ADMIN");
    } else {
      setActiveRole("CUSTOMER");
    }
  }, [searchParams]);

  const config = ROLE_CONFIG[activeRole];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const { register: signup, googleLogin, logout } = useAuth();

  // Load Google Identity Services script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      if ((window as any).google) {
        (window as any).google.accounts.id.initialize({
          client_id: "775232362444-md3r5ud20sfrdeq45oav2pbgd7ba6jqp.apps.googleusercontent.com",
          callback: async (response: any) => {
            try {
              setError(null);
              await googleLogin(response.credential, activeRole);
            } catch (err: any) {
              setError(err.message || "Google Sign-up failed.");
            }
          },
        });

        // Render the official Google Sign-In button which opens the standard BIG popup!
        const btnContainer = document.getElementById("google-signin-button");
        if (btnContainer) {
          (window as any).google.accounts.id.renderButton(btnContainer, {
            theme: "outline",
            size: "large",
            width: btnContainer.clientWidth || 380,
            text: "signup_with",
            shape: "rectangular",
          });
        }
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, [activeRole]);

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      setError(null);
      await signup(data.name, data.email, data.password, activeRole);
    } catch (err: any) {
      setError(err.message || "Registration failed. Please check your details.");
    }
  };

  return (
    <div className="flex w-full min-h-[calc(100vh-64px)] bg-background">
      {/* ─── Left Panel: Dynamic Hero ─── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeRole + "-register-hero"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="hidden lg:flex w-1/2 border-r border-border flex-col justify-between p-12 relative overflow-hidden"
        >
          {/* Background image */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-700 opacity-[0.04]"
            style={{ backgroundImage: `url('${config.heroImage}')` }}
          />
          
          {/* Gradient overlay based on role */}
          <div className={`absolute inset-0 transition-all duration-700 ${
            activeRole === "CUSTOMER" ? "bg-gradient-to-br from-primary/[0.03] via-transparent to-primary/[0.06]" :
            activeRole === "SELLER" ? "bg-gradient-to-br from-secondary/[0.03] via-transparent to-secondary/[0.06]" :
            "bg-gradient-to-br from-error/[0.03] via-transparent to-error/[0.06]"
          }`} />

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center flex-1">
            <Link href="/" className="inline-block mb-10">
              <span className="text-3xl font-black text-primary tracking-tighter">99cart</span>
            </Link>

            <motion.div
              key={activeRole + "-register-content"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-black uppercase tracking-widest mb-6 ${config.pillClass}`}>
                <config.icon className="w-3.5 h-3.5" /> Join as {config.label}
              </div>

              <h1 className="text-4xl lg:text-[2.75rem] font-extrabold text-foreground mb-6 leading-[1.15] tracking-tight">
                {config.heroTitle}
              </h1>
              <p className="text-base text-muted leading-relaxed mb-10 max-w-md">
                {config.heroDesc}
              </p>

              {/* Features list */}
              <div className="space-y-4">
                {config.features.map((f, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${config.pillClass}`}>
                      <f.icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold text-foreground">{f.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Branding Note */}
          <div className="relative z-10 pt-8 border-t border-border/50 text-xs text-muted">
            Secure enterprise infrastructure powered by 99cart Core Engine. All rights reserved.
          </div>
        </motion.div>
      </AnimatePresence>

      {/* ─── Right Panel: Registration Form ─── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">

          {/* ─── Dynamic Form Header ─── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole + "-register-header"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mb-8"
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest mb-4 ${config.pillClass}`}>
                <config.icon className="w-3 h-3" /> {config.label} Registration
              </div>
              <h2 className="text-3xl font-extrabold text-foreground mb-2 tracking-tight">{config.formTitle}</h2>
              <p className="text-muted text-sm">{config.formDesc}</p>
            </motion.div>
          </AnimatePresence>

          {/* Admin security blocking banner */}
          {activeRole === "MASTER_ADMIN" && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mb-6 p-4 rounded-xl bg-error/5 border border-error/20 flex items-start gap-3"
            >
              <Shield className="w-5 h-5 text-error shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-black text-error uppercase tracking-widest mb-1">Restricted administrative request</p>
                <p className="text-xs text-muted leading-relaxed">
                  Administration portals are restricted to vetted security officers. Direct self-registration is currently closed. Submit your name and email to queue an automated KYC clearance request.
                </p>
              </div>
            </motion.div>
          )}

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-error/10 border border-error/20 text-error text-sm font-medium">
              {error}
            </div>
          )}

          {/* ─── Registration Form ─── */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Full Name</label>
              <input 
                {...register("name")}
                type="text" 
                className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-error' : 'border-border'} bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm`} 
                placeholder="John Doe"
              />
              {errors.name && <p className="text-xs text-error font-medium">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Email</label>
              <input 
                {...register("email")}
                type="email" 
                className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-error' : 'border-border'} bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm`} 
                placeholder="you@example.com" 
              />
              {errors.email && <p className="text-xs text-error font-medium">{errors.email.message}</p>}
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Password</label>
              <input 
                {...register("password")}
                type="password" 
                className={`w-full px-4 py-3 rounded-xl border ${errors.password ? 'border-error' : 'border-border'} bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm`} 
                placeholder="••••••••" 
              />
              {errors.password && <p className="text-xs text-error font-medium">{errors.password.message}</p>}
            </div>
            
            <div className="space-y-2 py-2">
              <div className="flex items-start gap-3">
                <input 
                  {...register("agreeTerms")} 
                  type="checkbox" 
                  id="agree" 
                  className="w-4 h-4 rounded border-border accent-primary mt-1" 
                />
                <label htmlFor="agree" className="text-xs text-muted cursor-pointer leading-relaxed">
                  I agree to the <Link href="/terms" className="text-primary hover:underline font-medium font-bold">Terms of Service</Link> and <Link href="/privacy" className="text-primary hover:underline font-medium font-bold">Privacy Policy</Link>.
                </label>
              </div>
              {errors.agreeTerms && <p className="text-xs text-error font-medium">{errors.agreeTerms.message}</p>}
            </div>
            
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3.5 rounded-xl text-white font-bold text-base shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center disabled:opacity-70 ${config.btnClass}`}
            >
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                <span className="flex items-center gap-2">
                  <config.icon className="w-4 h-4" /> {config.btnText}
                </span>
              )}
            </button>
          </form>

          {/* Social login - only for Customer & Seller */}
          {activeRole !== "MASTER_ADMIN" && (
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border"></div></div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-background text-muted text-xs">Or register with</span>
                </div>
              </div>
              <div className="mt-4 flex justify-center w-full">
                <div id="google-signin-button" className="w-full min-h-[44px] flex justify-center"></div>
              </div>
            </div>
          )}

          {/* Login redirection links */}
          <p className="mt-8 text-center text-sm text-muted">
            Already have an account? <Link href={config.loginLink} className="font-bold text-primary hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
          <p className="text-sm font-bold text-muted">Loading secure registration panel...</p>
        </div>
      </div>
    }>
      <RegisterContent />
    </Suspense>
  );
}
