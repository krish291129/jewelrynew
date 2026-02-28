import { Link } from "react-router-dom";
import { ShoppingBag, Star, Heart, Eye } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      className="group bg-white border border-border rounded-sm overflow-hidden hover-lift"
    >
      <Link to={`/product/${product.id}`}>
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-secondary/30">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />

          {/* Badges */}
          {product.discount > 0 && (
            <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[9px] font-semibold px-2.5 py-1 tracking-[0.12em] uppercase rounded-sm">
              -{product.discount}%
            </span>
          )}

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 w-8 h-8 rounded-sm backdrop-blur-sm flex items-center justify-center transition-all duration-200 ${
              wishlisted
                ? "bg-primary/20 text-primary opacity-100"
                : "bg-white/80 text-foreground/50 hover:text-primary opacity-0 group-hover:opacity-100"
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${wishlisted ? "fill-primary" : ""}`} />
          </button>

          {/* Quick View & Add to Cart actions */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
            <div className="flex">
              <Link
                to={`/product/${product.id}`}
                className="flex-1 flex items-center justify-center gap-1.5 bg-white/95 py-3 text-[10px] font-medium tracking-[0.15em] uppercase text-foreground/70 hover:text-primary hover:bg-white transition-colors border-r border-border"
                onClick={(e) => e.stopPropagation()}
              >
                <Eye className="w-3 h-3" /> Quick View
              </Link>
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-1.5 bg-primary py-3 text-[10px] font-medium tracking-[0.15em] uppercase text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <ShoppingBag className="w-3 h-3" /> Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="category-tag mb-1">{product.category}</p>
          <h3 className="font-display text-[17px] text-foreground group-hover:text-primary transition-colors duration-200 leading-snug mb-2">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-2.5 h-2.5 ${i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-border"}`}
              />
            ))}
            <span className="text-[10px] text-muted-foreground ml-1 tracking-wide">({product.reviews})</span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-base font-semibold text-primary">${product.newPrice.toLocaleString()}</span>
            {product.oldPrice > product.newPrice && (
              <span className="text-xs text-muted-foreground/60 line-through">${product.oldPrice.toLocaleString()}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
