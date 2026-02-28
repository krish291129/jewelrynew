import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Package, ChevronRight, Clock, Truck, CheckCircle2, XCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const statusIcon: Record<string, any> = {
  Pending: Clock,
  Processing: Package,
  Shipped: Truck,
  Delivered: CheckCircle2,
  Cancelled: XCircle,
};

const statusColor: Record<string, string> = {
  Pending: "text-amber-600 bg-amber-50",
  Processing: "text-blue-600 bg-blue-50",
  Shipped: "text-purple-600 bg-purple-50",
  Delivered: "text-green-600 bg-green-50",
  Cancelled: "text-red-600 bg-red-50",
};

const MyOrders = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<any[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading && !user) { navigate("/login"); return; }
    if (user) fetchOrders();
  }, [user, loading]);

  const fetchOrders = async () => {
    const { data } = await supabase
      .from("orders")
      .select("*, order_items(*)")
      .eq("user_id", user!.id)
      .order("created_at", { ascending: false });
    setOrders(data || []);
    setFetching(false);
  };

  if (loading || fetching) {
    return <div className="min-h-screen pt-32 text-center text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="section-heading gold-text mb-8">My Orders</h1>
        </motion.div>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">No orders yet.</p>
            <Link to="/shop" className="luxury-button inline-block mt-4">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => {
              const Icon = statusIcon[order.status] || Package;
              return (
                <motion.div key={order.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="glass-card p-5 hover-glow">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <p className="text-sm font-mono text-foreground font-medium">{order.order_number}</p>
                      <p className="text-xs text-muted-foreground mt-1">{new Date(order.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full ${statusColor[order.status] || "text-muted-foreground bg-muted"}`}>
                        <Icon className="w-3.5 h-3.5" />
                        {order.status}
                      </span>
                      <span className="text-primary font-bold">${Number(order.total).toLocaleString()}</span>
                    </div>
                  </div>
                  {order.order_items && order.order_items.length > 0 && (
                    <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                      {order.order_items.map((item: any) => (
                        <img key={item.id} src={item.product_image} alt={item.product_name} className="w-12 h-12 rounded-lg object-cover border border-border" />
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
