"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuth } from "@/context/AuthContext";
import { Loader2, ShoppingBag, Store, Shield, Star, Package, Users, TrendingUp, Lock, Activity, BarChart3, Eye, EyeOff } from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

type RoleType = "CUSTOMER" | "SELLER" | "MASTER_ADMIN";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const ROLE_CONFIG = {
  CUSTOMER: {
    label: "Buyer",
    icon: ShoppingBag,
    accentClass: "bg-primary text-primary",
    btnClass: "bg-primary hover:bg-primary/90 shadow-primary/20",
    pillClass: "bg-primary/10 text-primary border-primary/20",
    heroTitle: "Discover premium digital products.",
    heroDesc: "Join 20,000+ creators and buyers. Access UI kits, templates, source code, and more from the best creators worldwide.",
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    formTitle: "Welcome back",
    formDesc: "Sign in to your account and continue shopping.",
    btnText: "Sign in to Marketplace",
    registerLink: "/register?role=customer",
    stats: [
      { value: "50k+", label: "Downloads" },
      { value: "4.9", label: "Avg Rating" },
      { value: "500+", label: "Creators" },
    ],
    features: [
      { icon: Package, text: "Instant digital downloads" },
      { icon: Star, text: "Verified quality products" },
      { icon: Lock, text: "Secure payment gateway" },
    ],
  },
  SELLER: {
    label: "Seller",
    icon: Store,
    accentClass: "bg-secondary text-secondary",
    btnClass: "bg-secondary hover:bg-secondary/90 shadow-secondary/20",
    pillClass: "bg-secondary/10 text-secondary border-secondary/20",
    heroTitle: "Grow your digital business.",
    heroDesc: "Reach millions of buyers. Upload your UI kits, templates, and digital assets. Get paid for every sale with our 85% revenue share.",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    formTitle: "Seller Portal",
    formDesc: "Access your seller dashboard and manage your store.",
    btnText: "Sign in as Seller",
    registerLink: "/register?role=seller",
    stats: [
      { value: "85%", label: "Revenue Share" },
      { value: "$2.4M", label: "Paid Out" },
      { value: "1.2k", label: "Active Sellers" },
    ],
    features: [
      { icon: TrendingUp, text: "Real-time analytics dashboard" },
      { icon: Users, text: "Direct customer engagement" },
      { icon: BarChart3, text: "Sales & payout tracking" },
    ],
  },
  MASTER_ADMIN: {
    label: "Admin",
    icon: Shield,
    accentClass: "bg-error text-error",
    btnClass: "bg-error hover:bg-error/90 shadow-error/20",
    pillClass: "bg-error/10 text-error border-error/20",
    heroTitle: "Enterprise marketplace control.",
    heroDesc: "Full oversight of sellers, products, transactions, and platform health. Manage the entire 99cart ecosystem from one dashboard.",
    heroImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    formTitle: "Admin Access",
    formDesc: "Restricted area. Authorized personnel only.",
    btnText: "Sign in as Admin",
    registerLink: null,
    stats: [
      { value: "99.9%", label: "Uptime" },
      { value: "342k", label: "Total Orders" },
      { value: "84k", label: "Total Users" },
    ],
    features: [
      { icon: Shield, text: "Role-based access control" },
      { icon: Activity, text: "Real-time audit logging" },
      { icon: Lock, text: "Enterprise-grade security" },
    ],
  },
};

function LoginContent() {
  const searchParams = useSearchParams();
  const [activeRole, setActiveRole] = useState<RoleType>("CUSTOMER");
  const { login, googleLogin, loading: authLoading } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Set the active role dynamically from URL query params
  useEffect(() => {
    const roleParam = searchParams.get("role")?.toLowerCase();
    if (roleParam === "seller") {
      setActiveRole("SELLER");
    } else if (roleParam === "customer") {
      setActiveRole("CUSTOMER");
    } else {
      // Default to MASTER_ADMIN for the Hub Portal
      setActiveRole("MASTER_ADMIN");
    }
  }, [searchParams]);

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
              setError(err.message || "Google Sign-In failed.");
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
            text: "signin_with",
            shape: "rectangular",
          });
        }
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, [activeRole]);

  const config = ROLE_CONFIG[activeRole];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: false },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setError(null);
      await login(data.email, data.password, activeRole);
    } catch (err: any) {
      setError(err.message || "Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="flex w-full min-h-screen bg-background">
      {/* ─── Left Panel: Dynamic Hero ─── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeRole + "-hero"}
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
              key={activeRole + "-content"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-black uppercase tracking-widest mb-6 ${config.pillClass}`}>
                <config.icon className="w-3.5 h-3.5" /> {config.label} Portal
              </div>

              <h1 className="text-4xl lg:text-[2.75rem] font-extrabold text-foreground mb-6 leading-[1.15] tracking-tight">
                {config.heroTitle}
              </h1>
              <p className="text-base text-muted leading-relaxed mb-10 max-w-md">
                {config.heroDesc}
              </p>

              {/* Features list */}
              <div className="space-y-4 mb-10">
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

          {/* Bottom stats */}
          <motion.div
            key={activeRole + "-stats"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="relative z-10 flex items-center gap-8 pt-8 border-t border-border/50"
          >
            {config.stats.map((s, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-2xl font-black text-foreground tracking-tight">{s.value}</span>
                <span className="text-[10px] font-black text-muted uppercase tracking-widest">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* ─── Right Panel: Login Form ─── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">

          {/* ─── Dynamic Form Header ─── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole + "-header"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mb-8"
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest mb-4 ${config.pillClass}`}>
                <config.icon className="w-3 h-3" /> {config.label} Account
              </div>
              <h2 className="text-3xl font-extrabold text-foreground mb-2 tracking-tight">{config.formTitle}</h2>
              <p className="text-muted text-sm">{config.formDesc}</p>
            </motion.div>
          </AnimatePresence>

          {/* Admin security banner */}
          {activeRole === "MASTER_ADMIN" && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mb-6 p-4 rounded-xl bg-error/5 border border-error/20 flex items-start gap-3"
            >
              <Shield className="w-5 h-5 text-error shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-black text-error uppercase tracking-widest mb-1">Restricted Access</p>
                <p className="text-xs text-muted leading-relaxed">This portal is for authorized administrators only. All login attempts are logged and monitored.</p>
              </div>
            </motion.div>
          )}

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-error/10 border border-error/20 text-error text-sm font-medium">
              {error}
            </div>
          )}

          {/* ─── Login Form ─── */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">
                {activeRole === "MASTER_ADMIN" ? "Admin Email" : activeRole === "SELLER" ? "Business Email" : "Email"}
              </label>
              <input 
                {...register("email")}
                type="email" 
                className={`w-full px-4 py-3.5 rounded-xl border ${errors.email ? 'border-error' : 'border-border'} bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm`} 
                placeholder={
                  activeRole === "MASTER_ADMIN" ? "admin@the99cart.com" : 
                  activeRole === "SELLER" ? "studio@example.com" : 
                  "you@example.com"
                }
              />
              {errors.email && <p className="text-xs text-error font-medium">{errors.email.message}</p>}
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-foreground">Password</label>
                {activeRole !== "MASTER_ADMIN" && (
                  <Link href="/forgot-password" className="text-xs font-bold text-primary hover:underline">Forgot password?</Link>
                )}
              </div>
              <div className="relative">
                <input 
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  className={`w-full px-4 py-3.5 pr-12 rounded-xl border ${errors.password ? 'border-error' : 'border-border'} bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-all text-sm`} 
                  placeholder="••••••••" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-error font-medium">{errors.password.message}</p>}
            </div>

            {/* Admin 2FA */}
            {activeRole === "MASTER_ADMIN" && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-2">
                <label className="text-sm font-bold text-foreground">2FA Code</label>
                <input 
                  type="text"
                  maxLength={6}
                  className="w-full px-4 py-3.5 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-error focus:bg-background transition-all text-sm tracking-[0.5em] text-center font-mono"
                  placeholder="000000"
                />
                <p className="text-[10px] text-muted">Enter the 6-digit code from your authenticator app</p>
              </motion.div>
            )}
            
            <div className="flex items-center gap-3 py-1">
              <input {...register("rememberMe")} type="checkbox" id="remember" className="w-4 h-4 rounded border-border accent-primary" />
              <label htmlFor="remember" className="text-sm text-muted cursor-pointer">
                {activeRole === "MASTER_ADMIN" ? "Keep session active for this device" : "Remember me for 30 days"}
              </label>
            </div>
            
            <button 
              type="submit"
              disabled={isSubmitting || authLoading}
              className={`w-full py-3.5 rounded-xl text-white font-bold text-base shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center disabled:opacity-70 ${config.btnClass}`}
            >
              {(isSubmitting || authLoading) ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                <span className="flex items-center gap-2">
                  <config.icon className="w-4 h-4" /> {config.btnText}
                </span>
              )}
            </button>
          </form>

          {/* Social login - only for Customer & Seller */}
          {activeRole !== "MASTER_ADMIN" && (
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border"></div></div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-background text-muted text-xs">Or continue with</span>
                </div>
              </div>
              <div className="mt-6 flex justify-center w-full">
                <div id="google-signin-button" className="w-full min-h-[44px] flex justify-center"></div>
              </div>
            </div>
          )}

          {/* Register Link */}
          <p className="mt-8 text-center text-sm text-muted">
            {activeRole === "MASTER_ADMIN" ? (
              <>Need admin access? <Link href="/contact" className="font-bold text-error hover:underline">Contact IT Department</Link></>
            ) : (
              <>Don&apos;t have an account? <Link href={config.registerLink || "/register"} className="font-bold text-primary hover:underline">Create account</Link></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
          <p className="text-sm font-bold text-muted">Loading secure login panel...</p>
        </div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
