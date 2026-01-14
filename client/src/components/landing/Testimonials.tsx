import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Course Creator",
      initials: "SJ",
      text: "I used to spend 2 hours a day answering the same 'is this for me?' questions. The bot now handles 90% of that.",
      metric: "↓ 38% fewer repetitive questions"
    },
    {
      name: "Mike Chen",
      role: "SaaS Founder",
      initials: "MC",
      text: "The landing page structure just makes sense. We saw a bump in conversions immediately after the redesign.",
      metric: "↑ 22% more qualified leads"
    },
    {
      name: "Elena Rodriguez",
      role: "Consultant",
      initials: "ER",
      text: "My calendar used to be full of tire-kickers. Now I only get calls from people who actually understand my offer.",
      metric: "↓ 6 hrs/week manual replies"
    }
  ];

  return (
    <section id="results" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Real results from clearer paths</h2>
          <p className="text-slate-500">
             Illustrative examples. Results vary based on your specific traffic.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-none shadow-sm h-full flex flex-col bg-white">
                <CardContent className="p-8 flex-grow">
                   <div className="mb-6">
                      <span className="inline-block px-3 py-1 bg-green-50 text-green-700 text-sm font-semibold rounded-full border border-green-100">
                        {t.metric}
                      </span>
                   </div>
                   <p className="text-slate-600 mb-6 leading-relaxed">
                     "{t.text}"
                   </p>
                   <div className="flex items-center gap-4 mt-auto">
                     <Avatar className="h-10 w-10 border border-slate-100">
                       <AvatarFallback className="bg-slate-100 text-slate-600 text-sm font-bold">
                         {t.initials}
                       </AvatarFallback>
                     </Avatar>
                     <div>
                       <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                       <div className="text-slate-500 text-xs">{t.role}</div>
                     </div>
                   </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
