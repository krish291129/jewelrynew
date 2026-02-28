import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, CreditCard, MapPin, Check, ShieldCheck, Loader2, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Address {
  id?: string;
  full_name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pin_code: string;
  country: string;
}

const emptyAddr: Address = { full_name: "", phone: "", street: "", city: "", state: "", pin_code: "", country: "" };

interface StepDotProps {
  num: number;
  label: string;
  current: number;
}

const StepDot = ({ num, label, current }: StepDotProps) => (
  <div className="flex flex-col items-center gap-1">
    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
      current > num ? "bg-primary text-primary-foreground" :
      current === num ? "bg-primary text-primary-foreground" :
      "bg-border text-muted-foreground"
    }`}>
      {current > num ? <Check className="w-3.5 h-3.5" /> : num}
    </div>
    <span className={`text-[9px] tracking-[0.15em] uppercase ${current === num ? "text-primary" : "text-muted-foreground"}`}>{label}</span>
  </div>
);

const Checkout = () => {
  const { items, subtotal, deliveryCharge, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [address, setAddress] = useState<Address>(emptyAddr);
  const [savedAddresses, setSavedAddresses] = useState<Address[]>([]);
  const [usingSaved, setUsingSaved] = useState(true);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    if (user) loadAddresses();
  }, [user]);

  const loadAddresses = async () => {
    if (!user) return;
    const { data } = await supabase.from("addresses").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
    if (data && data.length > 0) {
      setSavedAddresses(data as Address[]);
      setAddress(data[0] as Address);
      setUsingSaved(true);
    } else {
      setUsingSaved(false);
    }
  };

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    const { data } = await supabase.from("coupons").select("*").eq("code", couponCode.toUpperCase()).eq("is_active", true).single();
    if (!data) { toast.error("Invalid coupon code"); return; }
    if (subtotal < Number(data.min_order)) { toast.error(`Minimum order $${data.min_order} required`); return; }
    if (data.expires_at && new Date(data.expires_at) < new Date()) { toast.error("Coupon has expired"); return; }
    const disc = Math.round(subtotal * Number(data.discount_percent) / 100);
    setDiscount(disc);
    toast.success(`${data.discount_percent}% discount applied — saving $${disc}`);
  };

  const finalTotal = total - discount;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-display text-3xl text-foreground mb-4">Nothing to checkout</h1>
        <Link to="/shop" className="luxury-button">Continue Shopping</Link>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    if (!address.full_name || !address.phone || !address.street || !address.city) {
      toast.error("Please complete all required address fields");
      return;
    }
    setPlacing(true);
    try {
      const orderNumber = `AUR-${Date.now().toString(36).toUpperCase()}`;
      if (user) {
        await supabase.from("orders").insert({
          user_id: user.id,
          order_number: orderNumber,
          items: items as any,
          total: finalTotal,
          status: "pending",
          payment_method: paymentMethod,
          address: address as any,
        });
      }
      clearCart();
      toast.success(`Order confirmed! ${orderNumber}`);
      navigate("/order-success", { state: { orderId: orderNumber, total: finalTotal } });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to place order";
      toast.error(message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="bg-secondary/30 border-b border-border">
        <div className="container mx-auto px-6 lg:px-8 py-14">
          <Link to="/cart" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors mb-4 tracking-[0.1em] uppercase">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Cart
          </Link>
          <h1 className="section-heading text-foreground">Secure <span className="gold-text italic">Checkout</span></h1>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 py-10">
        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <StepDot num={1} label="Address" current={step} />
          <div className={`w-12 h-px ${step > 1 ? "bg-primary" : "bg-border"} transition-colors`} />
          <StepDot num={2} label="Payment" current={step} />
          <div className={`w-12 h-px ${step > 2 ? "bg-primary" : "bg-border"} transition-colors`} />
          <StepDot num={3} label="Review" current={step} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Steps */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Address */}
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} className="bg-white border border-border rounded-sm p-6 space-y-5">
                  <h3 className="font-display text-2xl text-foreground flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" /> Delivery Address
                  </h3>

                  {savedAddresses.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-3">Saved Addresses</p>
                      {savedAddresses.map((addr, i) => (
                        <button key={i} onClick={() => { setAddress(addr); setUsingSaved(true); }}
                          className={`w-full text-left p-4 rounded-sm border transition-all ${(address as Address & { id?: string }).id === (addr as Address & { id?: string }).id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}>
                          <p className="text-sm font-medium text-foreground">{addr.full_name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{addr.street}, {addr.city} {addr.state}</p>
                        </button>
                      ))}
                      <button onClick={() => { setAddress(emptyAddr); setUsingSaved(false); }} className="text-xs text-primary hover:underline mt-2 block">
                        + Use a new address
                      </button>
                    </div>
                  )}

                  {(!usingSaved || savedAddresses.length === 0) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { key: "full_name", label: "Full Name", placeholder: "Jane Smith", required: true },
                        { key: "phone", label: "Phone Number", placeholder: "+1 555 000 0000", required: true },
                        { key: "street", label: "Street Address", placeholder: "123 Park Avenue", required: true, full: true },
                        { key: "city", label: "City", placeholder: "New York", required: true },
                        { key: "state", label: "State / Province", placeholder: "NY" },
                        { key: "pin_code", label: "ZIP / Postal Code", placeholder: "10001" },
                        { key: "country", label: "Country", placeholder: "United States" },
                      ].map((field) => (
                        <div key={field.key} className={(field as { full?: boolean }).full ? "sm:col-span-2" : ""}>
                          <label className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-1.5 block">
                            {field.label} {field.required && <span className="text-destructive">*</span>}
                          </label>
                          <input
                            value={(address as Record<string, string>)[field.key] || ""}
                            onChange={(e) => setAddress({ ...address, [field.key]: e.target.value })}
                            placeholder={field.placeholder}
                            className="input-field"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <button onClick={() => setStep(2)} className="luxury-button w-full mt-2">
                    Continue to Payment
                  </button>
                </motion.div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} className="bg-white border border-border rounded-sm p-6 space-y-5">
                  <h3 className="font-display text-2xl text-foreground flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-primary" /> Payment Method
                  </h3>
                  <div className="space-y-2">
                    {[
                      { id: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, American Express" },
                      { id: "paypal", label: "PayPal", desc: "Pay securely with your PayPal account" },
                      { id: "cod", label: "Cash on Delivery", desc: "Pay when your order arrives" },
                    ].map((method) => (
                      <button key={method.id} onClick={() => setPaymentMethod(method.id)}
                        className={`w-full flex items-center gap-4 p-4 rounded-sm border transition-all text-left ${paymentMethod === method.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}>
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${paymentMethod === method.id ? "border-primary" : "border-muted-foreground/40"}`}>
                          {paymentMethod === method.id && <div className="w-2 h-2 rounded-full bg-primary" />}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{method.label}</p>
                          <p className="text-xs text-muted-foreground">{method.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                  {paymentMethod === "card" && (
                    <div className="space-y-3 pt-2">
                      <input placeholder="Card number" className="input-field" />
                      <div className="grid grid-cols-2 gap-3">
                        <input placeholder="MM / YY" className="input-field" />
                        <input placeholder="CVV" className="input-field" type="password" />
                      </div>
                      <input placeholder="Name on card" className="input-field" />
                    </div>
                  )}
                  <div className="flex gap-3 pt-2">
                    <button onClick={() => setStep(1)} className="ghost-button flex-1">Back</button>
                    <button onClick={() => setStep(3)} className="luxury-button flex-1">Review Order</button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} className="space-y-4">
                  <div className="bg-white border border-border rounded-sm p-5">
                    <h3 className="font-display text-lg text-foreground mb-3">Delivery Address</h3>
                    <p className="text-sm font-medium text-foreground">{address.full_name}</p>
                    <p className="text-sm text-muted-foreground">{address.street}, {address.city} {address.state} {address.pin_code}</p>
                    <p className="text-sm text-muted-foreground">{address.phone}</p>
                  </div>
                  <div className="bg-white border border-border rounded-sm p-5">
                    <h3 className="font-display text-lg text-foreground mb-4">Order Items</h3>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.product.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                          <img src={item.product.images[0]} alt={item.product.name} className="w-12 h-12 rounded-sm object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-foreground font-medium truncate">{item.product.name}</p>
                            <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                          </div>
                          <span className="text-sm text-primary font-medium">${(item.product.newPrice * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep(2)} className="ghost-button flex-1">Back</button>
                    <button onClick={handlePlaceOrder} disabled={placing} className="luxury-button flex-1 flex items-center justify-center gap-2 disabled:opacity-60">
                      {placing ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                      Place Order
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Summary */}
          <div>
            <div className="bg-white border border-border rounded-sm p-6 sticky top-28">
              <h3 className="font-display text-xl text-foreground mb-5">Order Summary</h3>
              <div className="space-y-2 mb-4">
                {items.slice(0, 3).map((item) => (
                  <div key={item.product.id} className="flex items-center gap-2.5">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-9 h-9 rounded-sm object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-foreground truncate">{item.product.name}</p>
                      <p className="text-[10px] text-muted-foreground">×{item.quantity}</p>
                    </div>
                    <span className="text-xs text-foreground font-medium">${(item.product.newPrice * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                {items.length > 3 && <p className="text-xs text-muted-foreground">+{items.length - 3} more items</p>}
              </div>

              <div className="border-t border-border pt-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span><span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className={deliveryCharge === 0 ? "text-green-600" : ""}>{deliveryCharge === 0 ? "Free" : `$${deliveryCharge}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Coupon Discount</span><span>-${discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="border-t border-border pt-2 flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="font-display text-lg text-primary">${finalTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="input-field flex-1 py-2 text-xs"
                />
                <button onClick={applyCoupon} className="px-3 py-2 border border-primary/30 text-primary text-xs hover:bg-primary/5 transition-colors rounded-sm whitespace-nowrap">
                  Apply
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-border space-y-2">
                {[
                  { icon: ShieldCheck, text: "256-bit SSL encryption" },
                  { icon: Truck, text: "Free shipping on this order" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
