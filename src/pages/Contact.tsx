import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => (
  <div className="min-h-screen pt-24">
    <div className="container mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <p className="text-primary text-sm tracking-[0.3em] uppercase mb-2">Get in Touch</p>
        <h1 className="section-heading gold-text">Contact Us</h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Form */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <form className="glass-card p-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider">Name</label>
                <input type="text" className="w-full mt-1 bg-secondary/50 border border-primary/20 rounded px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors" placeholder="Your name" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider">Email</label>
                <input type="email" className="w-full mt-1 bg-secondary/50 border border-primary/20 rounded px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors" placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider">Subject</label>
              <input type="text" className="w-full mt-1 bg-secondary/50 border border-primary/20 rounded px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors" placeholder="How can we help?" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider">Message</label>
              <textarea rows={5} className="w-full mt-1 bg-secondary/50 border border-primary/20 rounded px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none" placeholder="Your message..." />
            </div>
            <button type="submit" className="luxury-button w-full">Send Message</button>
          </form>
        </motion.div>

        {/* Info */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          {[
            { icon: MapPin, title: "Visit Us", text: "123 Luxury Lane, Beverly Hills, CA 90210" },
            { icon: Phone, title: "Call Us", text: "+1 (555) 123-4567" },
            { icon: Mail, title: "Email Us", text: "contact@aurum.com" },
            { icon: Clock, title: "Hours", text: "Mon–Sat: 10AM – 8PM" },
          ].map((item) => (
            <div key={item.title} className="glass-card p-5 flex items-start gap-4 hover-glow">
              <item.icon className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-display text-foreground">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.text}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </div>
);

export default Contact;
