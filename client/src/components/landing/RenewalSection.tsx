import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function RenewalSection() {
  const cards = [
    {
      title: "Annual Renewal & Overhaul",
      price: "USD $680 / year",
      description: "A once-yearly reset to keep everything current and owned.",
      features: [
        "Domain renewal (1 domain)",
        "Hosting + SSL continuity (12 months)",
        "One planned site overhaul (once per year)",
        "Performance + broken link check",
        "Final QA pass"
      ],
      subFeatures: [
        "• content refresh",
        "• section reordering",
        "• visual cleanup",
        "• mobile optimization check"
      ],
      note: "The overhaul is delivered as one planned update, not spread throughout the year.",
      cta: "Request renewal",
      link: "https://wa.me/6598890336?text=I%20would%20like%20to%20renew%20my%20UX%20Page%20Domain"
    },
    {
      title: "Minor Changes (As Needed)",
      price: "USD $80 per request",
      description: "For small updates outside the annual overhaul. Batch requests encouraged.",
      features: [
        "1–2 small edits per request (submitted together)",
        "Text edits, button link updates, image swaps",
        "Same-layout content replacements",
        "Typical turnaround: 3–5 business days"
      ],
      note: "Requests submitted together count as one change.",
      cta: "Request a change",
      link: "https://wa.me/6598890336?text=I%20would%20like%20to%20request%20a%20minor%20change%20for%20my%20UX%20Page"
    }
  ];

  return (
    <section id="renewal" className="py-24 bg-white border-t border-slate-100 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-slate-50/50 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Annual Renewal & Changes</h2>
          <p className="text-slate-500 text-lg">
            No unlimited edits. No retainers. Clear scope, billed only when changes are requested.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 bg-white">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl font-bold text-slate-900 mb-2">{card.title}</CardTitle>
                  <div className="text-2xl font-bold text-primary mb-4">{card.price}</div>
                  <CardDescription className="text-slate-500 leading-relaxed text-base">
                    {card.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="p-8 pt-0 flex-grow">
                  <div className="w-full h-[1px] bg-slate-100 my-6" />
                  <ul className="space-y-4 mb-6">
                    {card.features.map((feature, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          {feature}
                          {/* Nested list for the overhaul items if present */}
                          {i === 2 && card.subFeatures && (
                            <ul className="mt-2 space-y-1 pl-1">
                              {card.subFeatures.map((sub, j) => (
                                <li key={j} className="text-slate-500 text-xs">{sub}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-slate-400 italic">
                    {card.note}
                  </p>
                </CardContent>
                
                <CardFooter className="p-8 pt-0">
                  <Button 
                    variant="outline"
                    className="w-full h-12 rounded-lg font-medium bg-white hover:bg-slate-50 border-slate-200 text-slate-900 hover:text-primary transition-all group"
                    asChild
                  >
                    <a href={card.link} target="_blank" rel="noopener noreferrer">
                      {card.cta}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
