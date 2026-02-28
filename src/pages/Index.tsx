import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Gem, Shield, Truck, RotateCcw, Sparkles, Crown, Star, Tag, Copy, Check, Award, Users, Globe } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface TrustFeature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}

const features: TrustFeature[] = [
  { icon: Gem, title: "Certified Gems", desc: "Every stone authenticated & certified" },
  { icon: Shield, title: "Lifetime Warranty", desc: "Quality guaranteed forever" },
  { icon: Truck, title: "Free Shipping", desc: "On orders above $5,000" },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day hassle-free returns" },
];

interface CategoryItem {
  name: string;
  image: string;
  count: number;
}

const categoryItems: CategoryItem[] = [
  { name: "Necklaces", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop", count: 24 },
  { name: "Rings", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=500&fit=crop", count: 18 },
  { name: "Earrings", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop", count: 15 },
  { name: "Bracelets", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=500&fit=crop", count: 12 },
  { name: "Watches", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=500&fit=crop", count: 8 },
];

interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
}

const testimonials: Testimonial[] = [
  { name: "Sarah M.", role: "New York", text: "The diamond necklace I received exceeded every expectation. The craftsmanship is impeccable — it truly is a piece of art.", rating: 5, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face" },
  { name: "James R.", role: "Los Angeles", text: "Perfect anniversary gift. My wife was speechless. The quality and attention to detail is unlike anything I've seen.", rating: 5, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face" },
  { name: "Priya K.", role: "London", text: "AURUM's attention to detail is remarkable. Every piece feels genuinely unique and special. I'm a customer for life.", rating: 5, image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=80&h=80&fit=crop&crop=face" },
];

interface StatItem {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}

const stats: StatItem[] = [
  { icon: Award, value: "28+", label: "Years of Excellence" },
  { icon: Users, value: "50K+", label: "Happy Clients" },
  { icon: Globe, value: "40+", label: "Countries Served" },
  { icon: Gem, value: "100%", label: "Certified Gems" },
];

const instagramImages: string[] = [
  "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1515562141589-67f0d569b986?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=300&h=300&fit=crop",
];

const Index = () => {
  const featured = products.filter((p) => p.featured).slice(0, 6);
  const bestSellers = products.slice(0, 4);
  const [coupons, setCoupons] = useState<{ id: string; code: string; discount_percent: number; min_order: number }[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    supabase.from("coupons").select("*").eq("is_active", true).then(({ data }) => {
      if (data) setCoupons(data as typeof coupons);
    });
  }, []);

  const copyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success(`Code ${code} copied`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <HeroSlider />

      {/* Trust Badges */}
      <div className="border-y border-border bg-white">
        <div className="container mx-auto px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-4 px-6 first:pl-0 last:pr-0"
            >
              <div className="w-10 h-10 rounded-sm bg-primary/8 flex items-center justify-center shrink-0">
                <f.icon className="w-4.5 h-4.5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground tracking-wide">{f.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Coupon Banner */}
      {coupons.length > 0 && (
        <section className="bg-secondary/50 border-b border-border py-6">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <Tag className="w-4 h-4 text-primary" />
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-foreground">Exclusive Offers</p>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {coupons.map((c) => (
                <motion.div key={c.id} initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                  className="bg-white border border-border p-4 min-w-[200px] flex-shrink-0 rounded-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display text-2xl text-primary font-medium">{c.discount_percent}% OFF</span>
                    <button onClick={() => copyCoupon(c.code)} className="p-1 text-muted-foreground hover:text-primary transition-colors">
                      {copiedCode === c.code ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div className="font-mono text-sm bg-secondary px-3 py-1.5 rounded-sm text-center text-foreground font-semibold tracking-widest">{c.code}</div>
                  <p className="text-[10px] text-muted-foreground mt-2 tracking-wide">Min. order ${Number(c.min_order).toLocaleString()}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="container mx-auto px-6 lg:px-8 py-24">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary/50" />
            <p className="text-primary text-[10px] tracking-[0.3em] uppercase">Browse Collections</p>
            <span className="w-8 h-px bg-primary/50" />
          </div>
          <h2 className="section-heading text-foreground">Shop by <span className="gold-text italic">Category</span></h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categoryItems.map((cat, i) => (
            <motion.div key={cat.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <Link to="/shop" className="block group overflow-hidden rounded-sm relative aspect-[3/4] bg-secondary">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-display text-lg font-light text-white">{cat.name}</p>
                  <p className="text-white/60 text-[10px] tracking-[0.15em] uppercase mt-0.5">{cat.count} pieces</p>
                </div>
                <div className="absolute inset-0 ring-1 ring-inset ring-white/0 group-hover:ring-primary/30 transition-all duration-300" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-secondary/30 py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-primary/50" />
                <p className="text-primary text-[10px] tracking-[0.3em] uppercase">Curated Selection</p>
              </div>
              <h2 className="section-heading text-foreground">Featured <span className="gold-text italic">Collection</span></h2>
            </div>
            <Link to="/shop" className="ghost-button shrink-0">
              View All <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </Link>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-foreground py-20">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x divide-background/10">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center px-4">
                <stat.icon className="w-5 h-5 text-primary mx-auto mb-3 opacity-70" />
                <p className="font-display text-4xl font-light text-background mb-1">{stat.value}</p>
                <p className="text-background/40 text-xs tracking-[0.15em] uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="container mx-auto px-6 lg:px-8 py-24">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary/50" />
            <p className="text-primary text-[10px] tracking-[0.3em] uppercase">Most Loved</p>
            <span className="w-8 h-px bg-primary/50" />
          </div>
          <h2 className="section-heading text-foreground">Best <span className="gold-text italic">Sellers</span></h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestSellers.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Split Banner - Story */}
      <section className="bg-secondary/20 py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1493514789931-586cb221d7a7?w=800&h=600&fit=crop"
              alt="AURUM atelier"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-foreground/10" />
          </div>
          <div className="flex items-center px-8 md:px-16 py-16 lg:py-24 bg-white">
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-primary/50" />
                <p className="text-primary text-[10px] tracking-[0.3em] uppercase">Our Heritage</p>
              </div>
              <h2 className="section-heading text-foreground mb-6">
                Crafted with <span className="gold-text italic">Passion</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Since 1995, AURUM has been creating exceptional jewelry that tells stories. Each piece is handcrafted in our Beverly Hills atelier by master artisans who have dedicated their lives to the pursuit of perfection.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We source only the finest materials — conflict-free diamonds, ethically mined gemstones, and precious metals — to ensure that every AURUM piece is not only beautiful, but conscientiously made.
              </p>
              <Link to="/about" className="ghost-button">
                Our Story <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-6 lg:px-8 py-24">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary/50" />
            <p className="text-primary text-[10px] tracking-[0.3em] uppercase">Client Stories</p>
            <span className="w-8 h-px bg-primary/50" />
          </div>
          <h2 className="section-heading text-foreground">What Our <span className="gold-text italic">Clients Say</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              className="bg-white border border-border rounded-sm p-8 hover-lift">
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/70 text-sm leading-relaxed mb-6 italic font-light">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <img src={t.image} alt={t.name} className="w-9 h-9 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  <p className="text-[10px] text-muted-foreground tracking-wide">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="pb-24">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <p className="text-primary text-[10px] tracking-[0.3em] uppercase mb-3">Follow Our Journey</p>
            <h2 className="section-heading text-foreground mb-2">#AURUMJewelry</h2>
            <p className="text-muted-foreground text-sm">@aurum_jewelry</p>
          </motion.div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {instagramImages.map((src, i) => (
              <motion.a key={i} href="#" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="relative aspect-square overflow-hidden rounded-sm group block">
                <img src={src} alt={`Instagram ${i + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="relative py-28 overflow-hidden bg-foreground">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1515562141589-67f0d569b986?w=1600&h=600&fit=crop" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative container mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-xl mx-auto text-center">
            <Crown className="w-8 h-8 text-primary mx-auto mb-5 opacity-80" />
            <h2 className="section-heading text-background mb-4">
              Experience <span className="gold-text italic">True Luxury</span>
            </h2>
            <p className="text-background/50 mb-8 text-sm leading-relaxed">
              Join our exclusive membership for early access to new collections, private previews, and members-only offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-transparent border border-background/20 rounded-sm px-4 py-3 text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-primary/60 transition-colors"
              />
              <button className="luxury-button whitespace-nowrap">Join Now</button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
