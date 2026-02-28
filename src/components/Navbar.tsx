import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, User, LogOut, ChevronDown, Heart, Package, Search, Diamond } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface NavLink {
  name: string;
  path: string;
}

const navLinks: NavLink[] = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "About", path: "/about" },
  { name: "Reviews", path: "/reviews" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const { totalWishlist } = useWishlist();
  const { totalItems } = useCart();
  const { user, profile, isAdmin, isProductManager, isDelivery, logout } = useAuth();
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
    setSearchOpen(false);
  }, [location]);

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchOpen]);

  if (isAdminPage) return null;

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
  };

  const hasAdminAccess = isAdmin || isProductManager || isDelivery;
  const displayName = profile?.full_name || user?.email?.split("@")[0] || "User";

  return (
    <>
      <div className="bg-foreground text-primary-foreground text-center py-2 text-[10px] tracking-[0.25em] uppercase font-medium">
        Complimentary shipping on orders over $5,000 &nbsp;·&nbsp; Free returns within 30 days
      </div>

      <nav className={`sticky top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/96 backdrop-blur-xl border-b border-border shadow-sm py-3" : "bg-white/90 backdrop-blur-md py-4"}`}>
        <div className="container mx-auto px-6 lg:px-8 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <Diamond className="w-5 h-5 text-primary transition-all duration-500 group-hover:rotate-45" />
            <span className="font-display text-2xl font-semibold gold-text tracking-wide">AURUM</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} className={`nav-link ${location.pathname === link.path ? "active" : ""}`}>
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-foreground/50 hover:text-primary transition-colors" aria-label="Search">
              <Search className="w-4 h-4" />
            </button>

            <Link to="/wishlist" className="p-2 text-foreground/50 hover:text-primary transition-colors hidden md:flex relative" aria-label="Wishlist">
              <Heart className="w-4 h-4" />
              <AnimatePresence>
                {totalWishlist > 0 && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-primary text-primary-foreground text-[9px] font-bold rounded-full flex items-center justify-center">
                    {totalWishlist}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            <Link to="/cart" className="p-2 text-foreground/50 hover:text-primary transition-colors relative" aria-label="Cart">
              <ShoppingBag className="w-4 h-4" />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-primary text-primary-foreground text-[9px] font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {user ? (
              <div className="relative hidden md:block ml-1">
                <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 px-3 py-2 rounded-sm hover:bg-secondary transition-all">
                  <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xs font-semibold">
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                  <ChevronDown className={`w-3 h-3 text-muted-foreground transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.97 }} transition={{ duration: 0.18 }}
                      className="absolute right-0 top-full mt-2 w-52 bg-white border border-border rounded-sm shadow-lg z-50 overflow-hidden">
                      <div className="p-3.5 border-b border-border bg-secondary/40">
                        <p className="text-sm font-medium text-foreground">{displayName}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">{user.email}</p>
                      </div>
                      <div className="py-1.5">
                        <Link to="/my-orders" className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors">
                          <Package className="w-3.5 h-3.5" /> My Orders
                        </Link>
                        <Link to="/wishlist" className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors">
                          <Heart className="w-3.5 h-3.5" /> Wishlist
                        </Link>
                        {hasAdminAccess && (
                          <Link to="/admin" className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-primary hover:bg-primary/5 transition-colors">
                            <User className="w-3.5 h-3.5" /> Admin Panel
                          </Link>
                        )}
                        <div className="border-t border-border mt-1 pt-1">
                          <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-destructive hover:bg-destructive/5 transition-colors">
                            <LogOut className="w-3.5 h-3.5" /> Sign Out
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="hidden md:flex items-center gap-1.5 px-4 py-2 border border-primary/30 text-primary text-[11px] tracking-[0.12em] uppercase font-medium rounded-sm hover:bg-primary/5 hover:border-primary/60 transition-all ml-1">
                <User className="w-3.5 h-3.5" /> Sign In
              </Link>
            )}

            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-foreground/50 hover:text-primary transition-colors ml-1" aria-label="Toggle menu">
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <X className="w-5 h-5" />
                  </motion.span>
                ) : (
                  <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <Menu className="w-5 h-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="border-t border-border overflow-hidden">
              <div className="container mx-auto px-6 lg:px-8 py-4">
                <div className="relative max-w-2xl mx-auto">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input ref={searchRef} type="text" placeholder="Search for rings, necklaces, earrings..."
                    value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-secondary/60 border border-border rounded-sm text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary/40 transition-all" />
                  {searchQuery && (
                    <Link to={`/shop?q=${encodeURIComponent(searchQuery)}`} className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-primary hover:underline">
                      Search
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
              className="fixed inset-y-0 right-0 w-72 bg-white z-50 border-l border-border shadow-2xl lg:hidden flex flex-col">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <span className="font-display text-xl gold-text font-semibold tracking-wide">AURUM</span>
                <button onClick={() => setMobileOpen(false)} className="p-1.5 text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-6">
                <div className="flex flex-col gap-1">
                  {navLinks.map((link, i) => (
                    <motion.div key={link.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                      <Link to={link.path} className={`block py-3 text-sm tracking-[0.15em] uppercase font-medium transition-colors border-b border-border/40 ${location.pathname === link.path ? "text-primary" : "text-foreground/60 hover:text-primary"}`}>
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-8 space-y-3">
                  {user ? (
                    <>
                      <div className="flex items-center gap-3 p-3 bg-secondary/60 rounded-sm">
                        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                          {displayName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{displayName}</p>
                          <p className="text-xs text-muted-foreground truncate max-w-[140px]">{user.email}</p>
                        </div>
                      </div>
                      {hasAdminAccess && <Link to="/admin" className="luxury-button w-full text-center block">Admin Panel</Link>}
                      <button onClick={handleLogout} className="w-full py-2.5 border border-destructive/20 text-destructive text-xs tracking-[0.15em] uppercase hover:bg-destructive/5 transition-colors rounded-sm">
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <Link to="/login" className="luxury-button w-full text-center block">Sign In</Link>
                  )}
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
