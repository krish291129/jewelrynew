import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";

const OrderSuccess = () => {
  const location = useLocation();
  const { orderId, total } = (location.state as { orderId?: string; total?: number }) || {};

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg mx-auto text-center space-y-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
          >
            <CheckCircle2 className="w-24 h-24 text-primary mx-auto" />
          </motion.div>

          <h1 className="section-heading gold-text">Order Confirmed!</h1>
          <p className="text-muted-foreground">
            Thank you for your purchase. Your order has been placed successfully.
          </p>

          {orderId && (
            <div className="glass-card p-6 space-y-3">
              <div className="flex items-center justify-center gap-2 text-primary">
                <Package className="w-5 h-5" />
                <span className="font-display text-lg">Order Details</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Order ID: <span className="text-foreground font-mono">{orderId}</span>
              </p>
              {total && (
                <p className="text-sm text-muted-foreground">
                  Total: <span className="text-primary font-bold">${total.toLocaleString()}</span>
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                You will receive an email confirmation shortly.
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <Link to="/shop" className="luxury-button inline-flex items-center justify-center gap-2">
              Continue Shopping <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/" className="px-6 py-3 border border-primary/30 text-primary rounded hover:bg-primary/10 transition-colors text-sm tracking-wider uppercase text-center">
              Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderSuccess;
