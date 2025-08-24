import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGitHubRepos } from "@/hooks/use-github-repos";
import { ExternalLink, Github, Clock, Star } from "lucide-react";

const GITHUB_USERNAME = "Pandey002";

// Featured project data with enhanced descriptions
const featuredProjects = [
  {
    name: "YouTube-Transcript-QA-Agent",
    description: "An intelligent Q&A system that extracts YouTube video transcripts and answers questions using advanced NLP techniques and LLM integration.",
    tags: ["Jupyter Notebook", "NLP", "GenAI", "LLM"],
    featured: true,
    category: "GenAI"
  },
  {
    name: "Customer-Segmentation", 
    description: "Machine learning project for customer segmentation using clustering algorithms like K-means to identify distinct customer groups for targeted marketing.",
    tags: ["Python", "ML", "Clustering", "Analytics"],
    featured: true,
    category: "ML"
  },
  {
    name: "Diabetes-Prediction",
    description: "Healthcare ML web application that predicts diabetes risk based on patient data using supervised learning algorithms with interactive UI.",
    tags: ["Python", "Healthcare ML", "Web App", "Streamlit"],
    featured: true,
    category: "Healthcare"
  },
  {
    name: "Music-Recommendation-System",
    description: "Personalized music recommendation system built with collaborative filtering and content-based algorithms using Google Colab and Streamlit.",
    tags: ["Recommendation", "Streamlit", "ML", "Music"],
    featured: true,
    category: "Recommendation"
  },
  {
    name: "Sentiment-Analysis-on-Movie-Reviews",
    description: "NLP project analyzing sentiment on 50K movie reviews dataset using deep learning techniques and natural language processing.",
    tags: ["Python", "NLP", "Sentiment", "Deep Learning"],
    featured: true,
    category: "NLP"
  }
];

export function ProjectsSection() {
  const { data: repos, isLoading, error } = useGitHubRepos(GITHUB_USERNAME);

  const getProjectInfo = (repoName: string) => {
    return featuredProjects.find(p => p.name === repoName);
  };

  const getLanguageColor = (language: string | null) => {
    const colors: Record<string, string> = {
      "Python": "bg-blue-500",
      "JavaScript": "bg-yellow-500",
      "TypeScript": "bg-blue-600",
      "HTML": "bg-orange-500",
      "CSS": "bg-blue-400",
      "Jupyter Notebook": "bg-orange-600",
    };
    return colors[language || ""] || "bg-gray-500";
  };

  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Explore my AI/ML projects and contributions
          </p>
        </div>
        
        {error && (
          <div className="text-center py-8">
            <p className="text-red-500 dark:text-red-400">
              Failed to load GitHub repositories. Please check your connection.
            </p>
          </div>
        )}
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="h-full">
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-2/3 mb-6" />
                  <div className="flex gap-2 mb-4">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-12" />
                  </div>
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))
          ) : (
            repos?.map((repo) => {
              const projectInfo = getProjectInfo(repo.name);
              const isFeatured = projectInfo?.featured;
              
              return (
                <Card 
                  key={repo.id}
                  className={`h-full group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                    isFeatured ? 'ring-2 ring-blue-500/20 bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-blue-950/20 dark:to-emerald-950/20' : ''
                  }`}
                  data-testid={`project-card-${repo.name}`}
                >
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold group-hover:text-blue-500 transition-colors duration-300 leading-tight">
                        {repo.name.replace(/-/g, ' ')}
                      </h3>
                      <div className="flex items-center gap-2">
                        {isFeatured && (
                          <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                            Featured
                          </Badge>
                        )}
                        <Github className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors duration-300" />
                      </div>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow leading-relaxed">
                      {projectInfo?.description || repo.description || "No description available"}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {repo.language && (
                        <Badge 
                          variant="outline" 
                          className={`${getLanguageColor(repo.language)} text-white border-none`}
                        >
                          {repo.language}
                        </Badge>
                      )}
                      {projectInfo?.tags.slice(1, 4).map((tag) => (
                        <Badge 
                          key={tag} 
                          variant="outline"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                        {repo.stargazers_count > 0 && (
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4" />
                            {repo.stargazers_count}
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {new Date(repo.updated_at).toLocaleDateString()}
                        </div>
                      </div>
                      
                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="text-blue-500 hover:text-blue-600 font-semibold p-0"
                        data-testid={`button-view-project-${repo.name}`}
                      >
                        <a 
                          href={repo.html_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1"
                        >
                          <ExternalLink className="w-4 h-4" />
                          View
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            asChild
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300"
            data-testid="button-view-all-github"
          >
            <a 
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Github className="w-4 h-4" />
              View All Projects on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
