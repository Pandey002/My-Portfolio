import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Brain, BarChart3, Wrench } from "lucide-react";

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Programming",
      icon: Code,
      color: "blue",
      skills: ["Python", "JavaScript", "HTML/CSS"]
    },
    {
      title: "Machine Learning",
      icon: Brain,
      color: "emerald",
      skills: ["TensorFlow", "PyTorch", "Scikit-learn", "LangChain", "RAG"]
    },
    {
      title: "Data Science",
      icon: BarChart3,
      color: "purple",
      skills: ["Pandas", "NumPy", "Matplotlib"]
    },
    {
      title: "Tools",
      icon: Wrench,
      color: "orange",
      skills: ["Git/GitHub", "Jupyter", "Streamlit"]
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: {
        bg: "bg-blue-100 dark:bg-blue-900",
        icon: "text-blue-600 dark:text-blue-400",
        skill: "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
      },
      emerald: {
        bg: "bg-emerald-100 dark:bg-emerald-900",
        icon: "text-emerald-600 dark:text-emerald-400",
        skill: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
      },
      purple: {
        bg: "bg-purple-100 dark:bg-purple-900",
        icon: "text-purple-600 dark:text-purple-400",
        skill: "bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300"
      },
      orange: {
        bg: "bg-orange-100 dark:bg-orange-900",
        icon: "text-orange-600 dark:text-orange-400",
        skill: "bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300"
      }
    };
    return colorMap[color as keyof typeof colorMap];
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Technologies and tools I work with
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            const colors = getColorClasses(category.color);
            
            return (
              <Card 
                key={category.title}
                className="text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                data-testid={`skill-category-${category.title.toLowerCase()}`}
              >
                <CardContent className="p-8">
                  <div className={`w-16 h-16 ${colors.bg} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 ${colors.icon}`} />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                  
                  <div className="space-y-3">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className={`${colors.skill} px-3 py-2 text-sm font-semibold block w-full`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* GitHub Stats */}
        <div className="mt-16 text-center">
          <Card className="inline-block bg-white dark:bg-slate-800 shadow-xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">GitHub Activity</h3>
              <div className="flex flex-col sm:flex-row gap-8 items-center">
                <div className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent">
                    24
                  </div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm">
                    Contributions This Year
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent">
                    14
                  </div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm">
                    Public Repositories
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent">
                    AI/ML
                  </div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm">
                    Focus Area
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
