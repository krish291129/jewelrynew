import { Link } from "react-router-dom";
import { Diamond, Mail, Phone, MapPin, Settings, Instagram, Facebook, Twitter, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";

const Footer = () => {
  const { isAdmin, isProductManager, isDelivery } = useAuth();
  const navigate = useNavigate();
  const hasAdminAccess = isAdmin || isProductManager || isDelivery;
  const [email, setEmail] = useState("");

  const handleAdminClick = () => {
    if (hasAdminAccess) navigate("/admin");
    else navigate("/login");
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thank you for subscribing to AURUM");
      setEmail("");
    }
  };

  return (
    <footer className="bg-foreground text-background mt-20">
      {/* Newsletter */}
      <div className="border-b border-background/10">
        <div className="container mx-auto px-6 lg:px-8 py-14">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-primary text-xs tracking-[0.25em] uppercase mb-3">Exclusive Access</p>
            <h3 className="font-display text-3xl md:text-4xl font-light text-background mb-2">
              Join the AURUM Circle
            </h3>
            <p className="text-background/50 text-sm mb-8">
              Be the first to discover new collections, private events, and members-only offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent border border-background/20 rounded-sm px-4 py-3 text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-primary/60 transition-colors"
              />
              <button type="submit" className="flex items-center justify-center gap-2 bg-primary text-primary-foreground text-xs tracking-[0.15em] uppercase font-medium px-6 py-3 rounded-sm hover:bg-primary/90 transition-colors whitespace-nowrap">
                Subscribe <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Links grid */}
      <div className="container mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-5">
              <Diamond className="w-5 h-5 text-primary" />
              <span className="font-display text-xl font-semibold gold-text tracking-wide">AURUM</span>
            </Link>
            <p className="text-background/50 text-sm leading-relaxed mb-6">
              Crafting timeless luxury jewelry since 1995. Every piece tells a story of elegance, craftsmanship, and enduring beauty.
            </p>
            <div className="flex items-center gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-sm border border-background/20 flex items-center justify-center text-background/40 hover:text-primary hover:border-primary/50 transition-all">
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base font-light text-background mb-5 tracking-wide">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {[
                { name: "Shop All", to: "/shop" },
                { name: "About Us", to: "/about" },
                { name: "Reviews", to: "/reviews" },
                { name: "FAQ", to: "/faq" },
                { name: "Contact", to: "/contact" },
              ].map((item) => (
                <Link key={item.name} to={item.to} className="text-sm text-background/50 hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-3 h-px bg-primary/0 group-hover:bg-primary/60 transition-all" />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-display text-base font-light text-background mb-5 tracking-wide">Collections</h4>
            <div className="flex flex-col gap-3">
              {["Necklaces", "Rings", "Earrings", "Bracelets", "Watches"].map((item) => (
                <Link key={item} to="/shop" className="text-sm text-background/50 hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-3 h-px bg-primary/0 group-hover:bg-primary/60 transition-all" />
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-base font-light text-background mb-5 tracking-wide">Contact</h4>
            <div className="flex flex-col gap-4 text-sm text-background/50">
              {[
                { Icon: Mail, text: "contact@aurum.com" },
                { Icon: Phone, text: "+1 (555) 123-4567" },
                { Icon: MapPin, text: "Beverly Hills, CA 90210" },
              ].map(({ Icon, text }, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Icon className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-background/10">
              <p className="text-[10px] text-background/30 tracking-[0.15em] uppercase mb-3">We Accept</p>
              <div className="flex gap-2">
                {["VISA", "MC", "AMEX", "PayPal"].map((brand) => (
                  <span key={brand} className="text-[9px] font-medium tracking-wider text-background/40 border border-background/15 px-2 py-1 rounded-sm">
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/30 tracking-wide">
            © {new Date().getFullYear()} AURUM Luxury Jewelry. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a key={item} href="#" className="text-xs text-background/30 hover:text-background/60 transition-colors">
                {item}
              </a>
            ))}
            <button onClick={handleAdminClick} className="opacity-10 hover:opacity-40 transition-opacity p-1" title="">
              <Settings className="w-3 h-3 text-background" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
