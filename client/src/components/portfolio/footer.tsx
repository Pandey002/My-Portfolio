import { Github, Mail, Linkedin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/Pandey002",
      label: "GitHub"
    },
    {
      icon: Linkedin,
      href: "#",
      label: "LinkedIn"
    },
    {
      icon: Mail,
      href: "mailto:hiteshkumarpandey@email.com",
      label: "Email"
    }
  ];

  return (
    <footer className="bg-gray-50 dark:bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent mb-4">
              Hitesh Kumar
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              AI/ML Developer | Building Intelligent Solutions
            </p>
          </div>
          
          <div className="flex justify-center space-x-6 mb-8">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-300"
                  data-testid={`footer-${link.label.toLowerCase()}`}
                >
                  <Icon className="w-6 h-6" />
                </a>
              );
            })}
          </div>
          
          <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
            <p className="text-gray-600 dark:text-gray-400">
              © {currentYear} Hitesh Kumar. Built with passion for AI/ML development.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
