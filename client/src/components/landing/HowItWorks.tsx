import { motion } from "framer-motion";
import { Search, Map, Zap } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "Clarify offer & audience",
      description: "We strip away the jargon and confusion to focus on exactly what you solve and for whom.",
    },
    {
      icon: Map,
      title: "Design the decision path",
      description: "Whether it's a high-converting page or an automated chat flow, we map the perfect route.",
    },
    {
      icon: Zap,
      title: "Convert with less follow-up",
      description: "Automate the repetitive Q&A so you only speak to qualified leads ready to buy.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How it works</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            A simple three-step process to reclaim your time.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative text-center group"
            >
              <div className="w-16 h-16 mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Step {index + 1}: {step.title}
              </h3>
              <p className="text-slate-500 leading-relaxed px-4">
                {step.description}
              </p>

              {/* Connector Line (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-[2px] bg-slate-200 -z-10 translate-x-[50%]" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
