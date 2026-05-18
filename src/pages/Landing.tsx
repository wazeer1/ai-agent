import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle,
  Zap,
  Shield,
  Rocket,
  Code,
  Users,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { systemConfig } from "@/config/systemConfig";

const features = [
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Lightning Fast",
    description:
      "Built with Vite for instant hot reloading and optimized builds.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Type Safe",
    description:
      "Full TypeScript support with strict type checking throughout.",
  },
  {
    icon: <Code className="h-6 w-6" />,
    title: "Modern Stack",
    description: "React 19, Redux Toolkit, Zustand, and Tailwind CSS 4.1.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Production Ready",
    description: "Complete authentication, routing, and state management.",
  },
];

const technologies = [
  { name: "React 19", description: "Latest React with Server Components" },
  { name: "Vite 7.x", description: "Next-generation build tool" },
  { name: "TypeScript", description: "Type-safe development" },
  { name: "Tailwind CSS 4.1", description: "Utility-first CSS framework" },
  { name: "Redux Toolkit", description: "Predictable state management" },
  { name: "React Router v7", description: "Declarative routing" },
];

export default function Landing() {
  const { isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted ">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <img src={systemConfig.logo} alt={systemConfig.name} className="w-10 objectfit-contain"/>
              <span className="text-xl font-bold">{systemConfig.name}</span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a
                href="#tech-stack"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Tech Stack
              </a>
              <a
                href="#demo"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Demo
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-md hover:bg-accent transition-colors"
                title="Toggle theme"
              >
                {theme === "dark" ? "🌙" : "🌞"}
              </button>

              {isAuthenticated ? (
                <Button asChild>
                  <Link to="/dashboard">Dashboard</Link>
                </Button>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" asChild>
                    <Link to="/auth/login">Sign In</Link>
                  </Button>
                  <Button asChild>
                    <Link to="/auth/signup" className="text-primary-foreground">Get Started</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-6">
                <div className="flex items-center space-x-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                  <Star className="h-4 w-4" />
                  <span>Production Ready</span>
                </div>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
                Modern React Boilerplate
                <span className="block text-primary">Built for 2025</span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 mx-auto">
                A comprehensive, production-ready React boilerplate with the
                latest technologies. Get started building your next project in
                minutes, not hours.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <Button size="lg" asChild>
                  <Link to="/auth/signup" className="flex items-center text-primary-foreground">
                    Start Building
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                <Button variant="outline" size="lg" asChild>
                  <Link to="/demo">View Demo</Link>
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">50+</div>
                  <div className="text-sm text-muted-foreground">
                    Components
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">
                    TypeScript
                  </div>
                  <div className="text-sm text-muted-foreground">Type Safe</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">
                    PWA Ready
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Mobile First
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Everything You Need
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Built with modern best practices and the latest technologies
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="text-primary mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section id="tech-stack" className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Modern Tech Stack
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Built with the latest and greatest technologies
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {technologies.map((tech, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-4 bg-card border border-border rounded-lg"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-foreground">
                      {tech.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {tech.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <Rocket className="h-12 w-12 text-primary-foreground mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-primary-foreground mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-primary-foreground/90 mb-8">
                Join thousands of developers building amazing applications with
                our boilerplate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="lg" asChild>
                  <Link to="/auth/signup" className="text-primary-foreground flex items-center">
                    Create Account
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  asChild
                >
                  <Link to="/demo">Try Demo</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Zap className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">React Boilerplate</span>
              </div>
              <p className="text-muted-foreground mb-4">
                A modern, production-ready React boilerplate built with the
                latest technologies.
              </p>
              <div className="text-sm text-muted-foreground">
                © 2025 React Boilerplate. All rights reserved.
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#features"
                    className="hover:text-foreground transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#tech-stack"
                    className="hover:text-foreground transition-colors"
                  >
                    Tech Stack
                  </a>
                </li>
                <li>
                  <a
                    href="/demo"
                    className="hover:text-foreground transition-colors"
                  >
                    Demo
                  </a>
                </li>
                <li>
                  <a
                    href="/docs"
                    className="hover:text-foreground transition-colors"
                  >
                    Documentation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="/about"
                    className="hover:text-foreground transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    className="hover:text-foreground transition-colors"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="hover:text-foreground transition-colors"
                  >
                    Terms
                  </a>
                </li>
                <li>
                  <a
                    href="/support"
                    className="hover:text-foreground transition-colors"
                  >
                    Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
