import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Target } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Get to know more about my journey in AI/ML
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-left">
            {/* 3D Animated Neural Network */}
            <div className="relative w-full h-96 rounded-2xl shadow-2xl bg-gradient-to-br from-blue-950 via-slate-900 to-emerald-950 overflow-hidden flex items-center justify-center">
              {/* Central Node */}
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full animate-pulse-glow flex items-center justify-center">
                  <div className="w-8 h-8 bg-white rounded-full animate-rotate-3d"></div>
                </div>
                
                {/* Orbiting Nodes */}
                <div className="absolute inset-0 animate-orbit">
                  <div className="w-6 h-6 bg-blue-400 rounded-full animate-pulse"></div>
                </div>
                <div className="absolute inset-0 animate-orbit" style={{animationDelay: '5s'}}>
                  <div className="w-4 h-4 bg-emerald-400 rounded-full animate-pulse"></div>
                </div>
                <div className="absolute inset-0 animate-orbit" style={{animationDelay: '10s'}}>
                  <div className="w-5 h-5 bg-purple-400 rounded-full animate-pulse"></div>
                </div>
              </div>
              
              {/* Background Network Lines */}
              <div className="absolute inset-0 opacity-30">
                <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.8"/>
                    </linearGradient>
                  </defs>
                  <path d="M50,50 Q200,150 350,100" stroke="url(#lineGradient)" strokeWidth="2" className="animate-pulse">
                    <animate attributeName="stroke-dasharray" values="0,1000;1000,0;0,1000" dur="4s" repeatCount="indefinite"/>
                  </path>
                  <path d="M100,300 Q200,150 300,250" stroke="url(#lineGradient)" strokeWidth="2" className="animate-pulse">
                    <animate attributeName="stroke-dasharray" values="0,1000;1000,0;0,1000" dur="5s" repeatCount="indefinite"/>
                  </path>
                  <path d="M50,250 Q200,200 350,300" stroke="url(#lineGradient)" strokeWidth="2" className="animate-pulse">
                    <animate attributeName="stroke-dasharray" values="0,1000;1000,0;0,1000" dur="3s" repeatCount="indefinite"/>
                  </path>
                </svg>
              </div>
              
              {/* Corner Nodes */}
              <div className="absolute top-4 left-4 w-3 h-3 bg-blue-400 rounded-full animate-scale-bounce"></div>
              <div className="absolute top-4 right-4 w-2 h-2 bg-emerald-400 rounded-full animate-scale-bounce" style={{animationDelay: '1s'}}></div>
              <div className="absolute bottom-4 left-4 w-4 h-4 bg-purple-400 rounded-full animate-scale-bounce" style={{animationDelay: '2s'}}></div>
              <div className="absolute bottom-4 right-4 w-3 h-3 bg-orange-400 rounded-full animate-scale-bounce" style={{animationDelay: '1.5s'}}></div>
              
              {/* Data Flow Particles */}
              <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-blue-300 rounded-full animate-ping"></div>
              <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-emerald-300 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
              <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-purple-300 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
            </div>
          </div>
          
          <div className="animate-fade-in-right space-y-6">
            <h3 className="text-3xl font-bold">AI/ML Fresher with Passion for Innovation</h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm a dedicated AI/ML developer with a strong foundation in machine learning algorithms, 
              deep learning frameworks, and generative AI technologies. My journey began with curiosity 
              about how machines can learn and has evolved into building practical solutions.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <GraduationCap className="w-8 h-8 text-blue-500 mb-3" />
                  <h4 className="font-semibold mb-2">Educational Background</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Self-taught AI/ML enthusiast with hands-on project experience
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <Target className="w-8 h-8 text-emerald-500 mb-3" />
                  <h4 className="font-semibold mb-2">Project Focus</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    ML/DL applications, NLP, Computer Vision, and GenAI
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Python
              </span>
              <span className="bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                TensorFlow
              </span>
              <span className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                PyTorch
              </span>
              <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Scikit-learn
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
