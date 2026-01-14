import { motion } from "framer-motion";
import { Layout, MessageSquare, Zap, Target, Users, BarChart3 } from "lucide-react";

export default function TrustStrip() {
  const logos = [
    { name: "Acme Corp", icon: Layout },
    { name: "TechFlow", icon: MessageSquare },
    { name: "RapidScale", icon: Zap },
    { name: "FocusLabs", icon: Target },
    { name: "TeamSync", icon: Users },
    { name: "GrowthAI", icon: BarChart3 },
  ];

  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-8">
          <p className="text-sm font-medium text-slate-400">
            Trusted by teams like
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((Logo, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 group cursor-default"
            >
              <Logo.icon className="w-6 h-6 text-slate-800 group-hover:text-primary transition-colors" />
              <span className="font-bold text-lg text-slate-800 group-hover:text-primary transition-colors">{Logo.name}</span>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
           <p className="text-xs text-slate-400 font-mono tracking-wide">
             REAL RESULTS DEPEND ON TRAFFIC + OFFER. THIS FOCUSES ON CLARITY & CONVERSION.
           </p>
        </div>
      </div>
    </section>
  );
}
