import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Minus, Plus, ShoppingBag, Heart, ChevronLeft, Check, Shield, Truck, RotateCcw, ChevronDown } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import ProductCard from "@/components/ProductCard";
import { toast } from "sonner";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const AccordionItem = ({ title, children, defaultOpen = false }: AccordionItemProps) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className="text-sm font-medium text-foreground tracking-wide">{title}</span>
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-sm text-muted-foreground leading-relaxed">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const mockReviews = [
  { id: 1, name: "Emily C.", rating: 5, date: "Jan 2025", comment: "Absolutely breathtaking. The craftsmanship exceeded my every expectation. I'll cherish this forever." },
  { id: 2, name: "Michael T.", rating: 5, date: "Dec 2024", comment: "Bought this as an anniversary gift. My wife cried tears of joy. Worth every penny." },
  { id: 3, name: "Sophia L.", rating: 4, date: "Nov 2024", comment: "Beautiful piece, delivered faster than expected. The packaging itself is a work of art." },
];

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user } = useAuth();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const wishlisted = product ? isInWishlist(product.id) : false;

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="section-heading text-foreground mb-4">Product Not Found</h1>
        <Link to="/shop" className="luxury-button">Back to Shop</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    if (!user) {
      toast.info("Please sign in to checkout");
      navigate("/login");
    } else {
      navigate("/checkout");
    }
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Breadcrumb */}
      <div className="container mx-auto px-6 lg:px-8 pt-8 pb-6">
        <nav className="flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Image gallery */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="relative aspect-square overflow-hidden rounded-sm bg-secondary/30 mb-3 group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </AnimatePresence>
              {product.discount > 0 && (
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-[9px] font-semibold px-2.5 py-1 tracking-[0.12em] uppercase rounded-sm">
                  -{product.discount}%
                </span>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2.5">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-sm overflow-hidden border-2 transition-all duration-200 ${selectedImage === i ? "border-primary" : "border-transparent opacity-50 hover:opacity-80"}`}>
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="space-y-7">
            <div>
              <p className="category-tag mb-2">{product.category}</p>
              <h1 className="font-display text-4xl md:text-5xl font-light text-foreground leading-tight">{product.name}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-border"}`} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{product.rating} · {product.reviews} reviews</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 pb-2 border-b border-border">
              <span className="font-display text-3xl text-primary">${product.newPrice.toLocaleString()}</span>
              {product.oldPrice > product.newPrice && (
                <span className="text-muted-foreground line-through text-lg">${product.oldPrice.toLocaleString()}</span>
              )}
              {product.discount > 0 && (
                <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded-sm">
                  Save ${(product.oldPrice - product.newPrice).toLocaleString()}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>

            {/* Features list */}
            <ul className="space-y-2">
              {["Ethically sourced materials", "Certified gemstones", "Handcrafted by master artisans", "Lifetime warranty included"].map((feat) => (
                <li key={feat} className="flex items-center gap-2.5 text-sm text-foreground/80">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                  {feat}
                </li>
              ))}
            </ul>

            {/* Stock */}
            <div className="flex items-center gap-2 text-sm">
              <span className={`w-2 h-2 rounded-full ${product.inStock ? "bg-green-500" : "bg-destructive"}`} />
              <span className="text-foreground font-medium">{product.inStock ? "In Stock" : "Out of Stock"}</span>
              {product.inStock && <span className="text-muted-foreground">— {product.stockCount} available</span>}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-5">
              <span className="text-xs tracking-[0.15em] uppercase font-medium text-muted-foreground">Quantity</span>
              <div className="flex items-center border border-border rounded-sm">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-9 h-9 flex items-center justify-center hover:bg-secondary transition-colors rounded-l-sm">
                  <Minus className="w-3.5 h-3.5 text-foreground" />
                </button>
                <span className="w-10 text-center text-sm font-medium text-foreground">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))} className="w-9 h-9 flex items-center justify-center hover:bg-secondary transition-colors rounded-r-sm">
                  <Plus className="w-3.5 h-3.5 text-foreground" />
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3">
              <button onClick={handleAddToCart} className="luxury-button flex-1 flex items-center justify-center gap-2">
                <ShoppingBag className="w-4 h-4" /> Add to Cart
              </button>
              <button
                onClick={handleToggleWishlist}
                className={`w-12 h-12 border rounded-sm flex items-center justify-center transition-all duration-200 ${
                  wishlisted ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/40 text-muted-foreground hover:text-primary"
                }`}
              >
                <Heart className={`w-4.5 h-4.5 ${wishlisted ? "fill-primary" : ""}`} />
              </button>
            </div>

            <button onClick={handleBuyNow} className="ghost-button w-full">
              Buy Now
            </button>

            {/* Trust strip */}
            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-border">
              {[
                { icon: Shield, text: "Lifetime Warranty" },
                { icon: Truck, text: "Free Shipping" },
                { icon: RotateCcw, text: "30-Day Returns" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-1.5 text-center">
                  <Icon className="w-4 h-4 text-primary/70" />
                  <span className="text-[10px] text-muted-foreground tracking-wide">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Accordion Section */}
        <div className="mt-16 max-w-2xl">
          <AccordionItem title="Shipping & Delivery" defaultOpen>
            <p>Complimentary express shipping on all orders over $5,000. Standard delivery takes 3–5 business days. We ship to over 40 countries worldwide. All pieces are insured and arrive in our signature AURUM gift packaging.</p>
          </AccordionItem>
          <AccordionItem title="Returns & Exchanges">
            <p>We offer a 30-day return policy on all unworn items in their original condition. Pieces must be accompanied by their certificate of authenticity. Please contact our client services team to initiate a return. Custom and engraved pieces cannot be returned.</p>
          </AccordionItem>
          <AccordionItem title="Care Instructions">
            <p>Store your AURUM piece in the provided pouch, away from direct sunlight and moisture. Clean gently with a soft cloth. Avoid contact with perfumes, lotions, and harsh chemicals. We recommend bringing fine jewelry in for professional cleaning every 12 months.</p>
          </AccordionItem>
          <AccordionItem title="Certification & Authenticity">
            <p>Every AURUM piece comes with a certificate of authenticity and, where applicable, a gemstone grading report from a recognized gemological laboratory (GIA, IGI, or equivalent). Our metals are hallmarked and tested for purity.</p>
          </AccordionItem>
        </div>

        {/* Reviews */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl text-foreground">Client Reviews <span className="text-muted-foreground text-lg font-light">({product.reviews})</span></h2>
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{product.rating}/5</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {mockReviews.map((review) => (
              <div key={review.id} className="bg-white border border-border rounded-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="text-[10px] text-muted-foreground">{review.date}</span>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed italic mb-3">"{review.comment}"</p>
                <p className="text-xs font-medium text-foreground">{review.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-24">
            <div className="flex items-center gap-3 mb-10">
              <span className="w-8 h-px bg-primary/50" />
              <h2 className="font-display text-2xl text-foreground">You May Also <span className="gold-text italic">Love</span></h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
