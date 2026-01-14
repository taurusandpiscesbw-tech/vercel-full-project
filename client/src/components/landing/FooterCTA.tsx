import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function FooterCTA() {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 overflow-hidden relative">
      {/* AbstractGlow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/30 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <div className="max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Want the cleanest path to <span className="text-primary-foreground">more qualified enquiries?</span>
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Stop answering the same questions. Start having better conversations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="rounded-full bg-primary hover:bg-primary/90 text-white font-medium px-10 h-14 text-lg shadow-lg shadow-primary/25 hover:-translate-y-1 transition-all"
              asChild
            >
              <a href="https://t.me/UXDesignerBot" target="_blank" rel="noopener noreferrer">
                Open Telegram Bot
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="rounded-full bg-transparent border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white h-14 px-10 text-lg"
              onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
            >
              See packages
            </Button>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} UX Designer Co. All rights reserved.
          </div>
          <div className="flex gap-6">
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
