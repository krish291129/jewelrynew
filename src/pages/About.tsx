import { motion } from "framer-motion";
import { Gem, Award, Users, Globe } from "lucide-react";

const stats = [
  { icon: Gem, value: "10,000+", label: "Pieces Crafted" },
  { icon: Award, value: "28+", label: "Years of Excellence" },
  { icon: Users, value: "50,000+", label: "Happy Customers" },
  { icon: Globe, value: "30+", label: "Countries Served" },
];

const About = () => (
  <div className="min-h-screen pt-24">
    <div className="container mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-primary text-sm tracking-[0.3em] uppercase mb-2">Our Story</p>
        <h1 className="section-heading gold-text mb-6">The Art of Luxury</h1>
        <p className="text-muted-foreground leading-relaxed">
          Since 1995, AURUM has been synonymous with exceptional craftsmanship and timeless elegance. 
          Each piece in our collection is meticulously handcrafted by master artisans, using only the finest 
          ethically sourced materials and precious stones.
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 text-center hover-glow"
          >
            <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
            <p className="text-2xl font-bold gold-text">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Values */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto text-center">
        <h2 className="font-display text-2xl text-foreground mb-4">Our Promise</h2>
        <p className="text-muted-foreground leading-relaxed">
          Every AURUM creation carries our promise of authenticity, quality, and timeless beauty. 
          We believe that luxury should be an experience — from the moment you discover a piece 
          to the lifetime of joy it brings.
        </p>
      </motion.div>
    </div>
  </div>
);

export default About;
