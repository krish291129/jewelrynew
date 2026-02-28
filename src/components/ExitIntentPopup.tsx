import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check } from "lucide-react";
import { toast } from "sonner";

const DISCOUNT_CODE = "STAY15";

const ExitIntentPopup = () => {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const shown = sessionStorage.getItem("aurumExitShown");
    if (shown) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10) {
        setShow(true);
        sessionStorage.setItem("aurumExitShown", "1");
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };

    // Only attach after 15 seconds on page
    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 15000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(DISCOUNT_CODE);
    setCopied(true);
    toast.success(`Code ${DISCOUNT_CODE} copied to clipboard`);
    setTimeout(() => setCopied(false), 3000);
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-[100]"
            onClick={() => setShow(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-sm mx-4"
          >
            <div className="bg-foreground rounded-sm shadow-2xl overflow-hidden text-center">
              <div className="p-8">
                <button
                  onClick={() => setShow(false)}
                  className="absolute top-3 right-3 w-6 h-6 text-background/40 hover:text-background/70 flex items-center justify-center"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <p className="text-primary text-[10px] tracking-[0.3em] uppercase mb-3">Wait — before you go</p>
                <h2 className="font-display text-4xl font-light text-background mb-2">15% Off</h2>
                <p className="text-background/50 text-sm mb-6">Use this code at checkout for an exclusive discount on your entire order.</p>
                <div className="flex items-center gap-2 bg-background/10 rounded-sm px-4 py-3 mb-6 justify-center">
                  <span className="font-mono text-primary text-lg font-semibold tracking-[0.2em]">{DISCOUNT_CODE}</span>
                  <button onClick={handleCopy} className="ml-2 text-background/50 hover:text-primary transition-colors">
                    {copied ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <a
                  href="/shop"
                  className="luxury-button block"
                  onClick={() => setShow(false)}
                >
                  Shop Now
                </a>
                <button onClick={() => setShow(false)} className="mt-4 text-xs text-background/30 hover:text-background/50 transition-colors">
                  No thanks
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ExitIntentPopup;
