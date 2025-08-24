import { Button } from "@/components/ui/button";
import { Download, Mail, Code, Brain, Bot, Zap, Cpu, Database } from "lucide-react";

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const targetPosition = element.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    }
  };

  const downloadResume = () => {
    // TODO: Implement actual resume download
    alert("Resume download would be implemented here. Please contact me directly for my latest resume.");
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Particles */}
        <div className="particle-field">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 20}s`,
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
              }}
            />
          ))}
        </div>
        
        {/* Tech Icons */}
        <div className="absolute top-20 left-10 animate-float">
          <Bot className="w-16 h-16 text-blue-500 opacity-20" />
        </div>
        <div className="absolute bottom-20 right-10 animate-float-delayed">
          <Brain className="w-16 h-16 text-emerald-500 opacity-20" />
        </div>
        <div className="absolute top-32 right-20 animate-float">
          <Zap className="w-12 h-12 text-yellow-500 opacity-15" />
        </div>
        <div className="absolute bottom-32 left-20 animate-float-delayed">
          <Cpu className="w-14 h-14 text-purple-500 opacity-15" />
        </div>
        <div className="absolute top-2/3 left-1/4 animate-float">
          <Database className="w-10 h-10 text-orange-500 opacity-15" />
        </div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-1/4 left-1/3 transform rotate-45">
          <div className="w-8 h-8 border-2 border-blue-400 opacity-20 animate-rotate-3d"></div>
        </div>
        <div className="absolute bottom-1/4 right-1/3 transform rotate-12">
          <div className="w-6 h-6 bg-gradient-to-r from-emerald-400 to-blue-400 opacity-20 animate-pulse-glow rounded-full"></div>
        </div>
        <div className="absolute top-1/2 right-1/5 transform -rotate-12">
          <div className="w-4 h-12 bg-gradient-to-b from-purple-400 to-pink-400 opacity-15 animate-scale-bounce"></div>
        </div>
        
        {/* Glowing Dots */}
        <div className="absolute top-1/2 left-1/4 animate-pulse">
          <div className="w-3 h-3 bg-blue-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute top-1/3 right-1/4 animate-pulse delay-1000">
          <div className="w-2 h-2 bg-emerald-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-1/3 left-1/2 animate-pulse delay-500">
          <div className="w-2 h-2 bg-purple-400 rounded-full opacity-60"></div>
        </div>
        
        {/* Circuit Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 800 600" fill="none">
            <defs>
              <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6"/>
                <stop offset="50%" stopColor="#10b981"/>
                <stop offset="100%" stopColor="#8b5cf6"/>
              </linearGradient>
            </defs>
            <path d="M100,100 L200,100 L200,200 L400,200" stroke="url(#circuitGradient)" strokeWidth="1" opacity="0.5">
              <animate attributeName="stroke-dasharray" values="0,1000;1000,0;0,1000" dur="8s" repeatCount="indefinite"/>
            </path>
            <path d="M600,150 L500,150 L500,300 L300,300" stroke="url(#circuitGradient)" strokeWidth="1" opacity="0.5">
              <animate attributeName="stroke-dasharray" values="0,1000;1000,0;0,1000" dur="10s" repeatCount="indefinite"/>
            </path>
            <circle cx="200" cy="200" r="3" fill="url(#circuitGradient)" opacity="0.7">
              <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite"/>
            </circle>
            <circle cx="500" cy="150" r="3" fill="url(#circuitGradient)" opacity="0.7">
              <animate attributeName="r" values="3;6;3" dur="3s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent">
              Hitesh Kumar
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-600 dark:text-gray-400 font-medium">
            AI/ML Developer | Machine Learning Enthusiast | Python Developer
          </p>
          
          <p className="text-lg mb-12 max-w-3xl mx-auto text-gray-700 dark:text-gray-300 leading-relaxed">
            Passionate about creating intelligent solutions through Machine Learning, Deep Learning, and Generative AI. 
            Building innovative projects that solve real-world problems.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => scrollToSection("projects")}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 group"
              data-testid="button-view-work"
            >
              <Code className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              View My Work
            </Button>
            
            <Button
              onClick={() => scrollToSection("contact")}
              variant="outline"
              className="border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2"
              data-testid="button-contact"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </Button>
            
            <Button
              onClick={downloadResume}
              variant="ghost"
              className="text-gray-600 dark:text-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2"
              data-testid="button-download-resume"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
