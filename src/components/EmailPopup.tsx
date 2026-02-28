import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Diamond } from "lucide-react";
import { toast } from "sonner";

const EmailPopup = () => {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Show after 8 seconds, only once per session
    const shown = sessionStorage.getItem("aurumPopupShown");
    if (shown) return;
    const timer = setTimeout(() => {
      setShow(true);
      sessionStorage.setItem("aurumPopupShown", "1");
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Welcome to AURUM! Check your inbox for your 15% off code.");
      setShow(false);
    }
  };

  const handleDismiss = () => {
    setShow(false);
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {show && !dismissed && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-[100]"
            onClick={handleDismiss}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-md mx-4"
          >
            <div className="bg-white rounded-sm shadow-2xl overflow-hidden">
              {/* Image header */}
              <div className="relative h-52 bg-foreground">
                <img
                  src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=400&fit=crop"
                  alt="AURUM Jewelry"
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center">
                  <Diamond className="w-5 h-5 text-primary mb-2" />
                  <h2 className="font-display text-3xl font-light text-white leading-tight">
                    15% Off Your<br />First Order
                  </h2>
                </div>
                <button
                  onClick={handleDismiss}
                  className="absolute top-3 right-3 w-7 h-7 bg-white/20 backdrop-blur-sm text-white flex items-center justify-center rounded-sm hover:bg-white/30 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Form */}
              <div className="p-6">
                <p className="text-muted-foreground text-sm text-center mb-5 leading-relaxed">
                  Subscribe to our newsletter and receive an exclusive discount on your first purchase.
                </p>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="input-field text-center"
                  />
                  <button type="submit" className="luxury-button w-full">
                    Claim My 15% Off
                  </button>
                </form>
                <button
                  onClick={handleDismiss}
                  className="w-full text-center text-xs text-muted-foreground/60 hover:text-muted-foreground mt-4 transition-colors"
                >
                  No thanks, I'll pay full price
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default EmailPopup;
