import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Package, ShoppingCart, Users, BarChart3,
  Plus, Edit, Trash2, Eye, TrendingUp, DollarSign, Box, UserCheck,
  ChevronLeft, LogOut, Search, Bell, Settings, X, Save, Loader2, Tag
} from "lucide-react";
import { products as staticProducts, type Product } from "@/data/products";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const AdminPanel = () => {
  const { user, isAdmin, isProductManager, isDelivery, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [adminProducts, setAdminProducts] = useState<Product[]>([...staticProducts]);

  useEffect(() => {
    if (!loading && !user) { navigate("/login"); return; }
    if (!loading && user && !isAdmin && !isProductManager && !isDelivery) {
      toast.error("Access denied");
      navigate("/");
    }
  }, [user, loading, isAdmin, isProductManager, isDelivery]);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    navigate("/");
  };

  const handleDeleteProduct = useCallback((id: string) => {
    setAdminProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success("Product deleted");
  }, []);

  const handleUpdateProduct = useCallback((updated: Product) => {
    setAdminProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    toast.success("Product updated");
  }, []);

  const handleAddProduct = useCallback((product: Product) => {
    setAdminProducts((prev) => [...prev, product]);
    toast.success("Product added");
  }, []);

  // Determine available tabs based on role
  const allTabs = [
    { icon: LayoutDashboard, label: "Dashboard", key: "dashboard", roles: ["admin"] },
    { icon: Package, label: "Products", key: "products", roles: ["admin", "product_manager"] },
    { icon: ShoppingCart, label: "Orders", key: "orders", roles: ["admin", "delivery"] },
    { icon: Users, label: "Customers", key: "customers", roles: ["admin"] },
    { icon: BarChart3, label: "Analytics", key: "analytics", roles: ["admin"] },
    { icon: Tag, label: "Coupons", key: "coupons", roles: ["admin"] },
    { icon: Settings, label: "Settings", key: "settings", roles: ["admin"] },
  ];

  const visibleTabs = allTabs.filter((t) => {
    if (isAdmin) return true;
    if (isProductManager && t.roles.includes("product_manager")) return true;
    if (isDelivery && t.roles.includes("delivery")) return true;
    return false;
  });

  // Set default tab based on role
  useEffect(() => {
    if (isDelivery && !isAdmin) setActiveTab("orders");
    else if (isProductManager && !isAdmin) setActiveTab("products");
  }, [isDelivery, isProductManager, isAdmin]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading...</div>;

  const roleLabel = isAdmin ? "Main Admin" : isProductManager ? "Product Manager" : isDelivery ? "Delivery Partner" : "Staff";

  return (
    <div className="min-h-screen flex bg-muted/30">
      {/* Sidebar */}
      <motion.aside animate={{ width: sidebarCollapsed ? 72 : 260 }} className="fixed left-0 top-0 bottom-0 bg-card border-r border-border z-50 flex flex-col shadow-sm">
        <div className="p-4 border-b border-border flex items-center justify-between">
          {!sidebarCollapsed && <span className="font-display text-lg font-bold gold-text">AURUM</span>}
          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground">
            <ChevronLeft className={`w-4 h-4 transition-transform ${sidebarCollapsed ? "rotate-180" : ""}`} />
          </button>
        </div>
        {!sidebarCollapsed && (
          <div className="px-4 py-3 border-b border-border">
            <p className="text-xs text-primary font-medium uppercase tracking-wider">{roleLabel}</p>
          </div>
        )}
        <nav className="flex-1 py-4 px-2 space-y-1">
          {visibleTabs.map((item) => (
            <button key={item.key} onClick={() => setActiveTab(item.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${activeTab === item.key ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}>
              <item.icon className="w-5 h-5 shrink-0" />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-border space-y-1">
          <Link to="/" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-all">
            <Eye className="w-5 h-5 shrink-0" />{!sidebarCollapsed && <span>View Store</span>}
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-all">
            <LogOut className="w-5 h-5 shrink-0" />{!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </motion.aside>

      <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? "ml-[72px]" : "ml-[260px]"}`}>
        <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-xl border-b border-border px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-foreground capitalize">{activeTab}</h1>
            <p className="text-xs text-muted-foreground">Welcome, {roleLabel}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">
              {user?.email?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="p-6">
          {activeTab === "dashboard" && isAdmin && <DashboardView />}
          {activeTab === "products" && <ProductsView products={adminProducts} onDelete={handleDeleteProduct} onUpdate={handleUpdateProduct} onAdd={handleAddProduct} />}
          {activeTab === "orders" && <OrdersView canEditStatus={isAdmin || isDelivery} />}
          {activeTab === "customers" && isAdmin && <CustomersView />}
          {activeTab === "analytics" && isAdmin && <AnalyticsView />}
          {activeTab === "coupons" && isAdmin && <CouponsView />}
          {activeTab === "settings" && isAdmin && <SettingsView />}
        </div>
      </main>
    </div>
  );
};

/* ==================== DASHBOARD ==================== */
const DashboardView = () => {
  const [stats, setStats] = useState({ revenue: 0, orders: 0, customers: 0 });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const { data: orders } = await supabase.from("orders").select("total, status, order_number, created_at, address_snapshot");
    const { count: customerCount } = await supabase.from("profiles").select("id", { count: "exact", head: true });
    
    const revenue = orders?.reduce((s, o) => s + Number(o.total), 0) || 0;
    setStats({ revenue, orders: orders?.length || 0, customers: customerCount || 0 });
    setRecentOrders((orders || []).slice(0, 5));
  };

  const statCards = [
    { icon: DollarSign, label: "Total Revenue", value: `$${stats.revenue.toLocaleString()}` },
    { icon: ShoppingCart, label: "Total Orders", value: stats.orders.toString() },
    { icon: Users, label: "Customers", value: stats.customers.toString() },
    { icon: Box, label: "Products", value: staticProducts.length.toString() },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-5 hover-glow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h3 className="font-display text-lg text-foreground mb-4">Recent Orders</h3>
        {recentOrders.length === 0 ? (
          <p className="text-sm text-muted-foreground">No orders yet.</p>
        ) : (
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.order_number} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-sm text-foreground font-medium">{order.order_number}</p>
                  <p className="text-xs text-muted-foreground">{(order.address_snapshot as any)?.full_name || "Customer"}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-primary font-medium">${Number(order.total).toLocaleString()}</p>
                  <StatusBadge status={order.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  const colors: Record<string, string> = {
    Pending: "text-amber-700 bg-amber-50 border-amber-200",
    Processing: "text-blue-700 bg-blue-50 border-blue-200",
    Shipped: "text-purple-700 bg-purple-50 border-purple-200",
    Delivered: "text-green-700 bg-green-50 border-green-200",
    Cancelled: "text-red-700 bg-red-50 border-red-200",
  };
  return <span className={`text-xs px-2 py-0.5 rounded-full border ${colors[status] || "text-muted-foreground bg-muted"}`}>{status}</span>;
};

/* ==================== PRODUCTS ==================== */
interface ProductsViewProps {
  products: Product[];
  onDelete: (id: string) => void;
  onUpdate: (product: Product) => void;
  onAdd: (product: Product) => void;
}

const ProductsView = ({ products, onDelete, onUpdate, onAdd }: ProductsViewProps) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Product>>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [newProduct, setNewProduct] = useState({ name: "", category: "Necklaces", newPrice: 0, oldPrice: 0, description: "", stockCount: 10 });

  const startEdit = (p: Product) => { setEditingId(p.id); setEditForm({ name: p.name, newPrice: p.newPrice, oldPrice: p.oldPrice, stockCount: p.stockCount, category: p.category }); };
  const saveEdit = (p: Product) => {
    const oldP = editForm.oldPrice || p.oldPrice;
    const newP = editForm.newPrice || p.newPrice;
    onUpdate({ ...p, ...editForm, discount: oldP > 0 ? Math.round((oldP - newP) / oldP * 100) : 0 });
    setEditingId(null);
  };
  const handleAdd = () => {
    const id = `prod-${Date.now()}`;
    const discount = newProduct.oldPrice > 0 ? Math.round((newProduct.oldPrice - newProduct.newPrice) / newProduct.oldPrice * 100) : 0;
    onAdd({ id, ...newProduct, discount, rating: 4.5, reviews: 0, images: ["https://images.unsplash.com/photo-1515562141589-67f0d569b986?w=600&h=600&fit=crop"], inStock: true, tags: [], featured: false });
    setShowAddModal(false);
    setNewProduct({ name: "", category: "Necklaces", newPrice: 0, oldPrice: 0, description: "", stockCount: 10 });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{products.length} products</p>
        <button onClick={() => setShowAddModal(true)} className="luxury-button flex items-center gap-2 text-xs py-2 px-4">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <AnimatePresence>
        {showAddModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="relative glass-card p-6 w-full max-w-md space-y-4 z-10">
              <div className="flex items-center justify-between"><h3 className="font-display text-lg text-primary">Add Product</h3><button onClick={() => setShowAddModal(false)}><X className="w-5 h-5 text-muted-foreground" /></button></div>
              <input value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} placeholder="Product Name" className="input-field" />
              <select value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} className="input-field">
                {["Necklaces", "Rings", "Earrings", "Bracelets", "Pendants", "Watches"].map((c) => <option key={c}>{c}</option>)}
              </select>
              <textarea value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} placeholder="Description" rows={3} className="input-field" />
              <div className="grid grid-cols-3 gap-3">
                <div><label className="text-xs text-muted-foreground block mb-1">Old Price</label><input type="number" value={newProduct.oldPrice || ""} onChange={(e) => setNewProduct({ ...newProduct, oldPrice: Number(e.target.value) })} className="input-field" /></div>
                <div><label className="text-xs text-muted-foreground block mb-1">New Price</label><input type="number" value={newProduct.newPrice || ""} onChange={(e) => setNewProduct({ ...newProduct, newPrice: Number(e.target.value) })} className="input-field" /></div>
                <div><label className="text-xs text-muted-foreground block mb-1">Stock</label><input type="number" value={newProduct.stockCount} onChange={(e) => setNewProduct({ ...newProduct, stockCount: Number(e.target.value) })} className="input-field" /></div>
              </div>
              <button onClick={handleAdd} disabled={!newProduct.name || !newProduct.newPrice} className="luxury-button w-full disabled:opacity-50"><Plus className="w-4 h-4 inline mr-2" />Add Product</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {deleteConfirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="relative glass-card p-6 w-full max-w-sm text-center space-y-4 z-10">
              <Trash2 className="w-12 h-12 text-destructive mx-auto" />
              <h3 className="font-display text-lg text-foreground">Delete Product?</h3>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 border border-border rounded-lg text-sm">Cancel</button>
                <button onClick={() => { onDelete(deleteConfirm); setDeleteConfirm(null); }} className="flex-1 py-2.5 bg-destructive text-destructive-foreground rounded-lg text-sm">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left text-xs text-muted-foreground uppercase tracking-wider py-3 px-4">Product</th>
              <th className="text-left text-xs text-muted-foreground uppercase tracking-wider py-3 px-4 hidden md:table-cell">Category</th>
              <th className="text-left text-xs text-muted-foreground uppercase tracking-wider py-3 px-4">Price</th>
              <th className="text-left text-xs text-muted-foreground uppercase tracking-wider py-3 px-4 hidden lg:table-cell">Stock</th>
              <th className="text-left text-xs text-muted-foreground uppercase tracking-wider py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4">
                  {editingId === p.id ? (
                    <input value={editForm.name || ""} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="input-field max-w-[200px]" />
                  ) : (
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                      <span className="text-sm text-foreground font-medium">{p.name}</span>
                    </div>
                  )}
                </td>
                <td className="py-3 px-4 text-sm text-muted-foreground hidden md:table-cell">
                  {editingId === p.id ? (
                    <select value={editForm.category || p.category} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })} className="input-field">
                      {["Necklaces", "Rings", "Earrings", "Bracelets", "Pendants", "Watches"].map((c) => <option key={c}>{c}</option>)}
                    </select>
                  ) : p.category}
                </td>
                <td className="py-3 px-4">
                  {editingId === p.id ? (
                    <input type="number" value={editForm.newPrice || ""} onChange={(e) => setEditForm({ ...editForm, newPrice: Number(e.target.value) })} className="input-field w-24" />
                  ) : <span className="text-sm text-primary font-medium">${p.newPrice.toLocaleString()}</span>}
                </td>
                <td className="py-3 px-4 text-sm text-muted-foreground hidden lg:table-cell">
                  {editingId === p.id ? (
                    <input type="number" value={editForm.stockCount ?? p.stockCount} onChange={(e) => setEditForm({ ...editForm, stockCount: Number(e.target.value) })} className="input-field w-20" />
                  ) : p.stockCount}
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1">
                    {editingId === p.id ? (
                      <>
                        <button onClick={() => saveEdit(p)} className="p-1.5 rounded-lg hover:bg-primary/10 text-primary"><Save className="w-4 h-4" /></button>
                        <button onClick={() => setEditingId(null)} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground"><X className="w-4 h-4" /></button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => startEdit(p)} className="p-1.5 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => setDeleteConfirm(p.id)} className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ==================== ORDERS ==================== */
const OrdersView = ({ canEditStatus }: { canEditStatus: boolean }) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    const { data } = await supabase.from("orders").select("*, order_items(*)").order("created_at", { ascending: false });
    setOrders(data || []);
    setLoading(false);
  };

  const updateStatus = async (orderId: string, newStatus: string) => {
    await supabase.from("orders").update({ status: newStatus }).eq("id", orderId);
    toast.success(`Order updated to ${newStatus}`);
    fetchOrders();
  };

  const filtered = filter === "All" ? orders : orders.filter((o) => o.status === filter);
  const statuses = ["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 flex-wrap">
        {statuses.map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-all ${filter === s ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-primary"}`}>
            {s}
          </button>
        ))}
      </div>

      {loading ? <p className="text-muted-foreground text-sm">Loading...</p> : filtered.length === 0 ? <p className="text-muted-foreground text-sm">No orders found.</p> : (
        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left text-xs text-muted-foreground uppercase py-3 px-4">Order</th>
                <th className="text-left text-xs text-muted-foreground uppercase py-3 px-4 hidden md:table-cell">Customer</th>
                <th className="text-left text-xs text-muted-foreground uppercase py-3 px-4">Total</th>
                <th className="text-left text-xs text-muted-foreground uppercase py-3 px-4">Status</th>
                <th className="text-left text-xs text-muted-foreground uppercase py-3 px-4 hidden lg:table-cell">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id} className="border-b border-border/50 hover:bg-muted/20">
                  <td className="py-3 px-4 text-sm font-medium text-foreground">{order.order_number}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground hidden md:table-cell">{(order.address_snapshot as any)?.full_name || "—"}</td>
                  <td className="py-3 px-4 text-sm text-primary font-medium">${Number(order.total).toLocaleString()}</td>
                  <td className="py-3 px-4">
                    {canEditStatus ? (
                      <select value={order.status} onChange={(e) => updateStatus(order.id, e.target.value)}
                        className="text-xs px-2 py-1 rounded-lg border border-border bg-background text-foreground">
                        {["Pending", "Processing", "Shipped", "Delivered", "Cancelled"].map((s) => <option key={s}>{s}</option>)}
                      </select>
                    ) : <StatusBadge status={order.status} />}
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground hidden lg:table-cell">{new Date(order.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

/* ==================== CUSTOMERS ==================== */
const CustomersView = () => {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchCustomers(); }, []);

  const fetchCustomers = async () => {
    const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
    setCustomers(data || []);
    setLoading(false);
  };

  if (loading) return <p className="text-muted-foreground text-sm">Loading...</p>;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{customers.length} registered customers</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {customers.map((c) => (
          <div key={c.id} className="glass-card p-5 hover-glow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                {c.full_name?.charAt(0)?.toUpperCase() || "U"}
              </div>
              <div className="flex-1">
                <h4 className="text-foreground font-medium">{c.full_name || "Unnamed"}</h4>
                <p className="text-xs text-muted-foreground">{c.phone || "No phone"}</p>
                <p className="text-xs text-muted-foreground mt-1">Joined {new Date(c.created_at).toLocaleDateString()}</p>
              </div>
              <UserCheck className="w-4 h-4 text-primary" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== ANALYTICS ==================== */
const AnalyticsView = () => {
  const categories = [
    { name: "Necklaces", sales: 42, revenue: 89500 },
    { name: "Rings", sales: 38, revenue: 72000 },
    { name: "Earrings", sales: 28, revenue: 45000 },
    { name: "Bracelets", sales: 22, revenue: 38000 },
    { name: "Pendants", sales: 18, revenue: 32000 },
    { name: "Watches", sales: 12, revenue: 28000 },
  ];
  const maxSales = Math.max(...categories.map((c) => c.sales));

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <h3 className="font-display text-lg text-foreground mb-6">Sales by Category</h3>
        <div className="space-y-4">
          {categories.map((cat, i) => (
            <div key={cat.name} className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground w-24">{cat.name}</span>
              <div className="flex-1 bg-muted rounded-full h-8 overflow-hidden relative">
                <motion.div initial={{ width: 0 }} animate={{ width: `${(cat.sales / maxSales) * 100}%` }} transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="h-full bg-gradient-to-r from-primary/80 to-primary rounded-full flex items-center justify-end pr-3">
                  <span className="text-xs text-primary-foreground font-medium">{cat.sales}</span>
                </motion.div>
              </div>
              <span className="text-sm text-foreground w-20 text-right">${(cat.revenue / 1000).toFixed(0)}k</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ==================== COUPONS ==================== */
const CouponsView = () => {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchCoupons(); }, []);

  const fetchCoupons = async () => {
    const { data } = await supabase.from("coupons").select("*").order("created_at", { ascending: false });
    setCoupons(data || []);
    setLoading(false);
  };

  if (loading) return <p className="text-muted-foreground text-sm">Loading...</p>;

  return (
    <div className="space-y-4">
      <h3 className="font-display text-lg text-foreground">Active Coupons</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((c) => (
          <div key={c.id} className="glass-card p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-lg font-bold text-primary">{c.code}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${c.is_active ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                {c.is_active ? "Active" : "Inactive"}
              </span>
            </div>
            <p className="text-sm text-foreground">{c.discount_percent}% off</p>
            <p className="text-xs text-muted-foreground">Min order: ${Number(c.min_order).toLocaleString()}</p>
            {c.expires_at && <p className="text-xs text-muted-foreground">Expires: {new Date(c.expires_at).toLocaleDateString()}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== SETTINGS ==================== */
const SettingsView = () => (
  <div className="max-w-2xl space-y-6">
    <div className="glass-card p-6 space-y-4">
      <h3 className="font-display text-lg text-foreground">Store Settings</h3>
      {[{ label: "Store Name", value: "AURUM Jewelry" }, { label: "Currency", value: "USD ($)" }].map((field) => (
        <div key={field.label}>
          <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">{field.label}</label>
          <input defaultValue={field.value} className="input-field" />
        </div>
      ))}
    </div>
    <button className="luxury-button">Save Settings</button>
  </div>
);

export default AdminPanel;
