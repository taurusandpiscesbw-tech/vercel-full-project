import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, GitBranch, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-slate-50 to-white rounded-full blur-3xl opacity-60" />
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.3, 0.5, 0.3] 
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            x: [0, 20, 0],
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-100/30 rounded-full blur-[80px]" 
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wide mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Built for solo founders & small teams
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6 text-balance">
              Turn confused enquiries into <span className="text-primary">qualified decisions.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-500 mb-8 leading-relaxed max-w-lg text-balance">
              UX Designer Co. builds Stripe-clean landing pages and Telegram bot flows that filter, guide, and convert — so you spend less time answering the same questions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                size="lg" 
                className="rounded-full bg-primary hover:bg-primary/90 text-white font-medium px-8 h-12 shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5"
                asChild
              >
                <a href="https://t.me/UXDesignerBot" target="_blank" rel="noopener noreferrer">
                  Open Telegram Bot
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="rounded-full border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 h-12 px-8"
                onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See packages
              </Button>
            </div>

            <div className="flex items-center gap-6 text-sm text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                Clear scope
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                Fast turnaround
              </div>
            </div>
          </motion.div>

          {/* Right Content - Mock UI */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* The Mock Card */}
            <div className="relative z-10 bg-white rounded-2xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden max-w-md mx-auto lg:mx-0">
              {/* Fake Browser Header */}
              <div className="h-10 bg-slate-50 border-b border-slate-100 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <div className="ml-4 flex-1 h-5 bg-white rounded-md border border-slate-200" />
              </div>
              
              <div className="p-6">
                {/* Chat UI Elements */}
                <div className="space-y-4">
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 }}
                    className="flex gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="bg-slate-50 p-3 rounded-2xl rounded-tl-none border border-slate-100 text-sm text-slate-600 max-w-[80%]">
                      Hi there! Looking to improve your conversions?
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5 }}
                    className="flex gap-3 justify-end"
                  >
                    <div className="bg-primary p-3 rounded-2xl rounded-tr-none text-sm text-white max-w-[80%] shadow-lg shadow-primary/20">
                      Yes, but I spend too much time on repetitive DMs.
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0" />
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2.2 }}
                    className="flex gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white">
                      <GitBranch className="w-4 h-4" />
                    </div>
                    <div className="bg-slate-50 p-3 rounded-2xl rounded-tl-none border border-slate-100 text-sm text-slate-600 max-w-[80%]">
                      I can help filter that. Would you like to see how a bot funnel works?
                    </div>
                  </motion.div>
                  
                  {/* Interactive Button in Mock */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3 }}
                    className="flex justify-center pt-2"
                  >
                     <div className="px-4 py-2 bg-slate-900 text-white text-xs font-medium rounded-lg shadow-lg cursor-default">
                        Start Decision Flow
                     </div>
                  </motion.div>
                </div>
              </div>

              {/* Decorative Funnel Overlay - Visible on Mobile now */}
              <div className="absolute top-1/2 right-4 -translate-y-1/2 sm:-right-12 bg-white/90 backdrop-blur shadow-xl border border-slate-100 p-4 rounded-xl z-20 sm:block max-w-[140px] sm:max-w-none">
                 <div className="flex flex-col items-center gap-2">
                    <div className="w-full sm:w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                       <motion.div 
                         animate={{ width: ["0%", "100%"] }}
                         transition={{ duration: 2, repeat: Infinity }}
                         className="h-full bg-green-500"
                       />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center">Conversion Path</span>
                 </div>
              </div>
            </div>
            
            {/* Background Blob for Mock */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 rounded-2xl blur-xl -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
