import { motion } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  { q: "How do I track my order?", a: "Once your order is shipped, you'll receive a tracking number via email. You can also check order status in 'My Orders' section." },
  { q: "What is your return policy?", a: "We offer a 30-day hassle-free return policy. Items must be in original condition with all packaging and certificates." },
  { q: "Are your diamonds certified?", a: "Yes, all our diamonds come with GIA or IGI certification, ensuring quality, authenticity, and ethical sourcing." },
  { q: "Do you offer free shipping?", a: "Yes! We offer free shipping on all orders above $5,000. For orders below that, a flat $299 shipping fee applies." },
  { q: "How do I use a coupon code?", a: "Enter your coupon code during checkout in the 'Coupon code' field and click 'Apply'. The discount will be reflected in your order total." },
  { q: "Can I customize jewelry?", a: "Yes, we offer customization on select pieces. Contact our team via the Contact page for custom orders and consultations." },
  { q: "What payment methods do you accept?", a: "We accept Credit/Debit Cards (Visa, Mastercard, Amex), UPI payments, and Cash on Delivery." },
  { q: "How do I care for my jewelry?", a: "Store pieces separately in soft pouches, avoid contact with chemicals and perfumes, and clean gently with a soft cloth." },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="section-heading gold-text mb-3">Frequently Asked Questions</h1>
          <p className="text-muted-foreground">Everything you need to know about AURUM Jewelry</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass-card overflow-hidden">
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left">
                <span className="text-sm font-medium text-foreground pr-4">{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-primary shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`} />
              </button>
              {openIndex === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="px-5 pb-5">
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
