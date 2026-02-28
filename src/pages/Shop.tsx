import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown, Grid3X3, LayoutList } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

interface FilterPanelProps {
  category: string;
  setCategory: (c: string) => void;
  priceRange: [number, number];
  setPriceRange: (r: [number, number]) => void;
  sortBy: string;
  setSortBy: (s: string) => void;
  rating: number;
  setRating: (r: number) => void;
}

const FilterPanel = ({ category, setCategory, priceRange, setPriceRange, sortBy, setSortBy, rating, setRating }: FilterPanelProps) => {
  const allCategories = ["All", ...categories];
  const priceMarks = [0, 2500, 5000, 10000, 20000];

  return (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <p className="text-[10px] tracking-[0.2em] uppercase font-medium text-foreground mb-4">Category</p>
        <div className="space-y-1">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`w-full text-left px-3 py-2 text-sm rounded-sm transition-all duration-200 ${
                category === cat
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              }`}
            >
              {cat}
              <span className={`float-right text-xs ${category === cat ? "text-primary" : "text-muted-foreground/60"}`}>
                {cat === "All" ? products.length : products.filter((p) => p.category === cat).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p className="text-[10px] tracking-[0.2em] uppercase font-medium text-foreground mb-4">Price Range</p>
        <div className="space-y-2">
          {[[0, 2500], [2500, 5000], [5000, 10000], [10000, 20000]].map(([min, max]) => (
            <button
              key={`${min}-${max}`}
              onClick={() => setPriceRange([min, max])}
              className={`w-full text-left px-3 py-2 text-sm rounded-sm transition-all ${
                priceRange[0] === min && priceRange[1] === max
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              }`}
            >
              ${min.toLocaleString()} – ${max.toLocaleString()}
            </button>
          ))}
          <button
            onClick={() => setPriceRange([0, 20000])}
            className={`w-full text-left px-3 py-2 text-sm rounded-sm transition-all ${
              priceRange[0] === 0 && priceRange[1] === 20000
                ? "bg-primary/10 text-primary font-medium"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            }`}
          >
            All Prices
          </button>
        </div>
      </div>

      {/* Min Rating */}
      <div>
        <p className="text-[10px] tracking-[0.2em] uppercase font-medium text-foreground mb-4">Min. Rating</p>
        <div className="space-y-1">
          {[4.5, 4, 3.5, 0].map((r) => (
            <button
              key={r}
              onClick={() => setRating(r)}
              className={`w-full text-left px-3 py-2 text-sm rounded-sm transition-all flex items-center gap-2 ${
                rating === r ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              }`}
            >
              {r === 0 ? "All Ratings" : `${r}+ Stars`}
            </button>
          ))}
        </div>
      </div>

      {/* Sort (for mobile) */}
      <div className="lg:hidden">
        <p className="text-[10px] tracking-[0.2em] uppercase font-medium text-foreground mb-4">Sort By</p>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
          className="w-full input-field text-sm">
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
};

const Shop = () => {
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [sortBy, setSortBy] = useState("featured");
  const [rating, setRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    let result = products.filter((p) =>
      (category === "All" || p.category === category) &&
      p.newPrice >= priceRange[0] &&
      p.newPrice <= priceRange[1] &&
      (rating === 0 || p.rating >= rating)
    );
    if (sortBy === "price-low") result = [...result].sort((a, b) => a.newPrice - b.newPrice);
    if (sortBy === "price-high") result = [...result].sort((a, b) => b.newPrice - a.newPrice);
    if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [category, priceRange, sortBy, rating]);

  const resetFilters = () => {
    setCategory("All");
    setPriceRange([0, 20000]);
    setRating(0);
    setSortBy("featured");
  };

  const hasActiveFilters = category !== "All" || priceRange[0] !== 0 || priceRange[1] !== 20000 || rating !== 0;

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <div className="bg-secondary/30 border-b border-border">
        <div className="container mx-auto px-6 lg:px-8 py-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-primary/50" />
              <p className="text-primary text-[10px] tracking-[0.3em] uppercase">Explore</p>
            </div>
            <h1 className="section-heading text-foreground">Our <span className="gold-text italic">Collection</span></h1>
            <p className="text-muted-foreground mt-3 text-sm max-w-md">
              Discover {products.length} exceptional pieces, each crafted with care and artistry.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 py-10">
        <div className="flex gap-10">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-32">
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm font-medium text-foreground">Filters</p>
                {hasActiveFilters && (
                  <button onClick={resetFilters} className="text-xs text-primary hover:underline">Reset all</button>
                )}
              </div>
              <FilterPanel
                category={category} setCategory={setCategory}
                priceRange={priceRange} setPriceRange={setPriceRange}
                sortBy={sortBy} setSortBy={setSortBy}
                rating={rating} setRating={setRating}
              />
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-8 gap-4">
              <div className="flex items-center gap-3">
                <button onClick={() => setShowFilters(true)} className="lg:hidden flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-medium border border-border rounded-sm px-3 py-2 hover:border-primary/40 hover:text-primary transition-colors">
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
                  {hasActiveFilters && <span className="w-4 h-4 bg-primary text-primary-foreground text-[9px] font-bold rounded-full flex items-center justify-center">!</span>}
                </button>
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground font-medium">{filtered.length}</span> products
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Grid/List toggle */}
                <div className="hidden sm:flex items-center border border-border rounded-sm overflow-hidden">
                  <button onClick={() => setViewMode("grid")} className={`p-2 transition-colors ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                    <Grid3X3 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setViewMode("list")} className={`p-2 transition-colors ${viewMode === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                    <LayoutList className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="relative hidden lg:block">
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border border-border rounded-sm pl-3 pr-8 py-2 text-xs text-foreground focus:outline-none focus:border-primary/40 cursor-pointer">
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Active filters pills */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-6">
                {category !== "All" && (
                  <button onClick={() => setCategory("All")} className="flex items-center gap-1.5 text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-sm hover:bg-primary/20 transition-colors">
                    {category} <X className="w-3 h-3" />
                  </button>
                )}
                {(priceRange[0] !== 0 || priceRange[1] !== 20000) && (
                  <button onClick={() => setPriceRange([0, 20000])} className="flex items-center gap-1.5 text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-sm hover:bg-primary/20 transition-colors">
                    ${priceRange[0].toLocaleString()}–${priceRange[1].toLocaleString()} <X className="w-3 h-3" />
                  </button>
                )}
                {rating !== 0 && (
                  <button onClick={() => setRating(0)} className="flex items-center gap-1.5 text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-sm hover:bg-primary/20 transition-colors">
                    {rating}+ Stars <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}

            {/* Products grid */}
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-display text-3xl text-foreground mb-2">No products found</p>
                <p className="text-muted-foreground text-sm mb-6">Try adjusting your filters</p>
                <button onClick={resetFilters} className="ghost-button">Reset Filters</button>
              </div>
            ) : (
              <motion.div
                layout
                className={`grid gap-5 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"}`}
              >
                <AnimatePresence>
                  {filtered.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-foreground/30 backdrop-blur-sm z-40 lg:hidden" onClick={() => setShowFilters(false)} />
            <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.28 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white border-r border-border z-50 overflow-y-auto">
              <div className="flex items-center justify-between px-6 py-5 border-b border-border">
                <p className="font-display text-lg text-foreground">Filters</p>
                <button onClick={() => setShowFilters(false)} className="p-1 text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <FilterPanel
                  category={category} setCategory={setCategory}
                  priceRange={priceRange} setPriceRange={setPriceRange}
                  sortBy={sortBy} setSortBy={setSortBy}
                  rating={rating} setRating={setRating}
                />
                {hasActiveFilters && (
                  <button onClick={resetFilters} className="mt-6 w-full text-center text-sm text-destructive hover:underline">Reset All Filters</button>
                )}
              </div>
              <div className="p-6 border-t border-border">
                <button onClick={() => setShowFilters(false)} className="luxury-button w-full">
                  View {filtered.length} Products
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Shop;
