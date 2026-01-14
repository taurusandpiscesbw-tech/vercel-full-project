import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  const navBackground = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.9)"]
  );

  const navBorder = useTransform(
    scrollY,
    [0, 50],
    ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.05)"]
  );

  const navBackdropBlur = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(12px)"]
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const NavLinks = () => (
    <>
      <button onClick={() => scrollToSection("packages")} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
        Packages
      </button>
      <button onClick={() => scrollToSection("renewal")} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
        Renewal & Changes
      </button>
      <button onClick={() => scrollToSection("how-it-works")} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
        How it works
      </button>
      <button onClick={() => scrollToSection("simulator")} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
        Simulator
      </button>
      <button onClick={() => scrollToSection("results")} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
        Results
      </button>
      <button onClick={() => scrollToSection("faq")} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
        FAQ
      </button>
    </>
  );

  return (
    <motion.nav
      style={{
        backgroundColor: navBackground,
        borderBottom: `1px solid`,
        borderColor: navBorder,
        backdropFilter: navBackdropBlur,
      }}
      className="fixed top-0 left-0 right-0 z-50 h-16 sm:h-20 flex items-center transition-all duration-300"
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg">
            UX
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900 hidden sm:block">
            Designer Co.
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavLinks />
        </div>

        {/* CTA & Mobile Menu */}
        <div className="flex items-center gap-4">
          <Button 
            className="rounded-full bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 shadow-lg shadow-slate-900/20 transition-all hover:-translate-y-0.5"
            asChild
          >
            <a href="https://t.me/UXDesignerBot" target="_blank" rel="noopener noreferrer">
              Open Telegram Bot
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </Button>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-slate-900">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col gap-6 mt-10">
                  <NavLinks />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
