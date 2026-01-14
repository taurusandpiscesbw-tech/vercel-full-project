import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, MousePointerClick, MessageSquare } from "lucide-react";

type VisitorType = "browsing" | "comparing" | "ready";

const recommendations = {
  browsing: {
    title: "One-Page Funnel UX Design",
    price: "$980",
    reason: "Visitors need structure and clarity before they can even consider buying. A polished one-page funnel builds authority.",
    icon: MousePointerClick,
    color: "bg-blue-500",
  },
  comparing: {
    title: "UX-First Telegram Bot Funnel",
    price: "$2,500",
    reason: "They have specific questions. A bot answers them instantly 24/7, filtering out tire-kickers and nurturing intent.",
    icon: MessageSquare,
    color: "bg-purple-500",
  },
  ready: {
    title: "Funnel Page + Telegram Bot System",
    price: "$3,800",
    reason: "Capture high intent with a frictionless flow. The page validates the offer, the bot closes the deal or books the call.",
    icon: Bot,
    color: "bg-indigo-600",
  },
};

export default function DecisionSimulator() {
  const [visitorType, setVisitorType] = useState<VisitorType>("comparing");

  return (
    <section id="simulator" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Controls */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Decision Path Simulator</h2>
              <p className="text-slate-500 text-lg">
                See which package fits your current traffic stage. Select a visitor mindset:
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {[
                { id: "browsing", label: "Just browsing", icon: "👀" },
                { id: "comparing", label: "Comparing options", icon: "⚖️" },
                { id: "ready", label: "Ready to buy", icon: "💳" },
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setVisitorType(type.id as VisitorType)}
                  className={`relative p-4 rounded-xl text-left transition-all duration-300 border-2 flex items-center gap-4 ${
                    visitorType === type.id
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-2xl">{type.icon}</span>
                  <span className={`font-semibold text-lg ${visitorType === type.id ? "text-primary" : "text-slate-700"}`}>
                    {type.label}
                  </span>
                  {visitorType === type.id && (
                    <motion.div
                      layoutId="active-indicator"
                      className="absolute right-4 w-3 h-3 rounded-full bg-primary"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Recommendation Card */}
          <div className="lg:col-span-7">
            <div className="relative h-auto min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={visitorType}
                  initial={{ opacity: 0, x: 20, rotate: 1 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: -20, rotate: -1 }}
                  transition={{ duration: 0.4 }}
                  className="lg:absolute inset-0"
                >
                  <div className="h-full min-h-[400px] bg-slate-900 rounded-3xl p-8 md:p-12 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
                    
                    {/* Abstract bg shapes */}
                    <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] opacity-20 ${recommendations[visitorType].color}`} />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full blur-[60px] opacity-5" />

                    <div className="relative z-10">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-6 backdrop-blur-sm border border-white/10">
                         Recommended Path
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold mb-2">
                        {recommendations[visitorType].title}
                      </h3>
                      <p className="text-2xl text-primary font-bold mb-6">
                        {recommendations[visitorType].price}
                      </p>
                      <p className="text-lg text-slate-300 leading-relaxed">
                        {recommendations[visitorType].reason}
                      </p>
                    </div>

                    <div className="relative z-10 pt-8">
                       <Button 
                        size="lg" 
                        className="w-full sm:w-auto rounded-full bg-white text-slate-900 hover:bg-slate-100"
                        asChild
                      >
                        <a href="https://t.me/UXDesignerBot" target="_blank" rel="noopener noreferrer">
                          Get recommendation in Telegram
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </a>
                      </Button>
                    </div>

                    {/* Icon Watermark */}
                    <div className="absolute bottom-8 right-8 opacity-10">
                       {(() => {
                          const Icon = recommendations[visitorType].icon;
                          return <Icon className="w-48 h-48" />;
                       })()}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
