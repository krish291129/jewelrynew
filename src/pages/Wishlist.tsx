import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const Wishlist = () => {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <Heart className="w-16 h-16 text-primary/30 mx-auto" />
          <h1 className="section-heading text-foreground">Your Wishlist is Empty</h1>
          <p className="text-muted-foreground">Save your favorite pieces for later.</p>
          <Link to="/shop" className="luxury-button inline-flex items-center gap-2">
            Browse Collection <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="section-heading gold-text mb-2">My Wishlist</h1>
          <p className="text-muted-foreground mb-8">{items.length} saved {items.length === 1 ? "item" : "items"}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card overflow-hidden hover-glow group"
            >
              <Link to={`/product/${product.id}`}>
                <div className="relative aspect-square overflow-hidden">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
                    -{product.discount}%
                  </span>
                </div>
              </Link>
              <div className="p-4">
                <Link to={`/product/${product.id}`}>
                  <p className="text-xs text-primary/70 uppercase tracking-widest mb-1">{product.category}</p>
                  <h3 className="font-display text-lg text-foreground group-hover:text-primary transition-colors">{product.name}</h3>
                </Link>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-bold text-primary">${product.newPrice.toLocaleString()}</span>
                  <span className="text-sm text-muted-foreground line-through">${product.oldPrice.toLocaleString()}</span>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => {
                      addToCart(product);
                      toast.success(`${product.name} added to cart`);
                    }}
                    className="flex-1 luxury-button flex items-center justify-center gap-2 text-xs py-2.5 px-3"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Cart
                  </button>
                  <button
                    onClick={() => {
                      removeFromWishlist(product.id);
                      toast.success("Removed from wishlist");
                    }}
                    className="p-2.5 border border-destructive/30 text-destructive rounded hover:bg-destructive/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
