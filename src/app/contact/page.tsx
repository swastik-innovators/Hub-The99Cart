import { Mail, MessageSquare, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">Get in touch</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Have a question about a product, licensing, or becoming a seller? We're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-light-bg border border-border rounded-2xl p-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center mx-auto mb-6">
              <MessageSquare className="w-5 h-5 text-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2">General Support</h3>
            <p className="text-muted text-sm mb-4">For account, billing, and general inquiries.</p>
            <a href="mailto:support@99cart.com" className="font-bold text-primary hover:underline">support@99cart.com</a>
          </div>
          <div className="bg-light-bg border border-border rounded-2xl p-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center mx-auto mb-6">
              <Mail className="w-5 h-5 text-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2">Partnerships</h3>
            <p className="text-muted text-sm mb-4">For enterprise licensing and business development.</p>
            <a href="mailto:partners@99cart.com" className="font-bold text-primary hover:underline">partners@99cart.com</a>
          </div>
          <div className="bg-light-bg border border-border rounded-2xl p-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-5 h-5 text-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2">Office</h3>
            <p className="text-muted text-sm mb-4">123 Creator Lane, Design District<br/>San Francisco, CA 94103</p>
          </div>
        </div>

        <div className="bg-background border border-border rounded-2xl p-8 md:p-12 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Send us a message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Full Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-colors" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Subject</label>
              <select className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-colors appearance-none">
                <option>General Inquiry</option>
                <option>Technical Support</option>
                <option>Billing Issue</option>
                <option>Report a Product</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Message</label>
              <textarea rows={6} className="w-full px-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary focus:bg-background transition-colors resize-none" placeholder="How can we help you?"></textarea>
            </div>
            <button className="w-full h-14 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary/90 shadow-sm transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
