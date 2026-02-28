import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Shield, Truck, RotateCcw } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

const trustItems = [
  { icon: Shield, text: "Secure Checkout" },
  { icon: Truck, text: "Free Shipping over $5k" },
  { icon: RotateCcw, text: "30-Day Returns" },
];

const Cart = () => {
  const { items, updateQuantity, removeFromCart, subtotal, deliveryCharge, total } = useCart();
  const { user } = useAuth();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-sm">
          <ShoppingBag className="w-14 h-14 text-muted-foreground/25 mx-auto" />
          <div>
            <h1 className="font-display text-4xl text-foreground mb-2">Your Cart is Empty</h1>
            <p className="text-muted-foreground text-sm">Discover our exquisite collection and find something you love.</p>
          </div>
          <Link to="/shop" className="luxury-button inline-flex items-center gap-2">Continue Shopping <ArrowRight className="w-4 h-4" /></Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="bg-secondary/30 border-b border-border">
        <div className="container mx-auto px-6 lg:px-8 py-14">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-px bg-primary/50" />
              <p className="text-primary text-[10px] tracking-[0.3em] uppercase">Review Order</p>
            </div>
            <h1 className="section-heading text-foreground">Shopping <span className="gold-text italic">Cart</span></h1>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            <AnimatePresence>
              {items.map((item, i) => (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30, height: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-white border border-border rounded-sm p-4 flex gap-4"
                >
                  <Link to={`/product/${item.product.id}`} className="w-24 h-24 rounded-sm overflow-hidden shrink-0 bg-secondary/30">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="category-tag mb-0.5">{item.product.category}</p>
                        <Link to={`/product/${item.product.id}`} className="font-display text-lg text-foreground hover:text-primary transition-colors leading-snug">
                          {item.product.name}
                        </Link>
                      </div>
                      <button onClick={() => removeFromCart(item.product.id)} className="p-1.5 text-muted-foreground/50 hover:text-destructive transition-colors shrink-0">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-border rounded-sm">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors rounded-l-sm">
                          <Minus className="w-3 h-3 text-foreground" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-foreground">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors rounded-r-sm">
                          <Plus className="w-3 h-3 text-foreground" />
                        </button>
                      </div>
                      <span className="font-display text-lg text-primary">${(item.product.newPrice * item.quantity).toLocaleString()}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <Link to="/shop" className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors tracking-[0.1em] uppercase mt-2">
              <ArrowRight className="w-3.5 h-3.5 rotate-180" /> Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="bg-white border border-border rounded-sm p-6 sticky top-28">
              <h3 className="font-display text-xl text-foreground mb-6">Order Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal ({items.length} items)</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery</span>
                  <span className={deliveryCharge === 0 ? "text-green-600 font-medium" : ""}>{deliveryCharge === 0 ? "Free" : `$${deliveryCharge}`}</span>
                </div>
                {deliveryCharge === 0 && (
                  <p className="text-[10px] text-green-600 tracking-wide">✓ You qualify for complimentary shipping</p>
                )}
                <div className="border-t border-border pt-3 flex justify-between text-foreground font-semibold">
                  <span>Total</span>
                  <span className="font-display text-xl text-primary">${total.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {user ? (
                  <Link to="/checkout" className="luxury-button w-full flex items-center justify-center gap-2">
                    Proceed to Checkout <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <div className="space-y-2">
                    <Link to="/login" className="luxury-button w-full flex items-center justify-center gap-2">
                      Sign In to Checkout
                    </Link>
                    <Link to="/checkout" className="ghost-button w-full flex items-center justify-center gap-2 text-xs">
                      Continue as Guest
                    </Link>
                  </div>
                )}
              </div>

              {/* Trust badges */}
              <div className="mt-6 pt-5 border-t border-border">
                <div className="grid grid-cols-3 gap-2">
                  {trustItems.map(({ icon: Icon, text }) => (
                    <div key={text} className="flex flex-col items-center gap-1.5 text-center">
                      <Icon className="w-3.5 h-3.5 text-primary/60" />
                      <span className="text-[9px] text-muted-foreground leading-tight">{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment logos */}
              <div className="mt-4 flex items-center justify-center gap-2">
                {["VISA", "MC", "AMEX", "PayPal"].map((brand) => (
                  <span key={brand} className="text-[9px] font-medium tracking-wider text-muted-foreground border border-border px-1.5 py-0.5 rounded-sm">
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
