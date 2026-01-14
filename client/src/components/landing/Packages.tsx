import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Packages() {
  const packages = [
    {
      title: "One-Page Funnel UX Design",
      price: "$980",
      description: "Best if your offer is simple, people need clearer direction, and conversations aren't the main issue yet.",
      features: [
        "Landing page UX structure",
        "Section flow strategy",
        "Copy polish & hierarchy",
        "Mobile-first layout",
        "Clear CTA placement"
      ],
      highlight: false
    },
    {
      title: "UX-First Telegram Bot Funnel",
      price: "$2,500",
      description: "Best if people DM similar questions, conversations drain your time, and decisions happen inside chats.",
      features: [
        "Telegram bot decision flow",
        "Scripts & quick replies",
        "Handoff logic (Bot -> Human)",
        "Basic tracking events",
        "Automated qualification"
      ],
      highlight: true
    },
    {
      title: "Funnel Page + Telegram Bot System",
      price: "$3,800",
      description: "Best if you already have traffic, want fewer but better enquiries, and want clarity before conversations.",
      features: [
        "Full funnel page design",
        "Complete Telegram bot system",
        "Event tracking setup",
        "Optimization checklist",
        "Conversion strategy session"
      ],
      highlight: false
    }
  ];

  return (
    <section id="packages" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-slate-50/50 skew-y-1 transform origin-top-left -z-10" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
          <p className="text-slate-500 text-lg">
            Choose the path that fits your current bottleneck.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`relative h-full flex flex-col transition-all duration-300 ${pkg.highlight ? 'border-primary shadow-2xl shadow-primary/10 scale-105 z-10' : 'border-slate-200 hover:border-slate-300 hover:shadow-lg'}`}>
                {pkg.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                  </div>
                )}
                
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl font-bold text-slate-900 mb-2">{pkg.title}</CardTitle>
                  <div className="text-3xl font-bold text-slate-900 mb-4">{pkg.price}</div>
                  <CardDescription className="text-slate-500 leading-relaxed">
                    {pkg.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="p-8 pt-0 flex-grow">
                  <div className="w-full h-[1px] bg-slate-100 my-6" />
                  <ul className="space-y-4">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                        <Check className="w-5 h-5 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter className="p-8 pt-0">
                  <Button 
                    className={`w-full h-12 rounded-lg font-medium transition-all ${pkg.highlight ? 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20' : 'bg-slate-900 hover:bg-slate-800 text-white'}`}
                    asChild
                  >
                    <a href="https://t.me/UXDesignerBot" target="_blank" rel="noopener noreferrer">
                      Start in Telegram
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center bg-slate-50 border border-slate-200 rounded-2xl p-8 max-w-2xl mx-auto">
          <p className="text-slate-900 font-medium mb-6 text-lg">
            Not sure? The bot recommends the best option in 60 seconds.
          </p>
          <Button variant="outline" className="border-slate-300 text-slate-700 hover:text-slate-900" asChild>
            <a href="https://t.me/UXDesignerBot" target="_blank" rel="noopener noreferrer">
               Open Telegram Bot
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
