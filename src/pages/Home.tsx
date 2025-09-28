import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import profileImage from '@/assets/profile-image.jpg';

const Home = () => {
  const quickStats = [
    { label: 'Years Experience', value: '3+' },
    { label: 'Projects Completed', value: '25+' },
    { label: 'Technologies', value: '10+' },
    { label: 'Happy Clients', value: '15+' },
  ];

  const techStack = [
    'React', 'Next.js', 'Node.js', 'MongoDB', 'TypeScript', 'Express'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block">
                  <span className="px-4 py-2 bg-tech-badge text-tech-badge-foreground rounded-full text-sm font-medium">
                    👋 Hello, I'm
                  </span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold">
                  <span className="bg-hero-gradient bg-clip-text text-transparent">
                    Mustapha
                  </span>
                  <br />
                  <span className="text-foreground">Mohammed</span>
                </h1>
                <h2 className="text-xl md:text-2xl text-muted-foreground font-medium">
                  Fullstack JavaScript Developer
                </h2>
                <p className="text-lg text-muted-foreground max-w-md">
                  I craft modern web applications with cutting-edge technologies, 
                  focusing on user experience and scalable solutions.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="group">
                  <Link to="/projects">
                    View My Work
                    <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg">
                  <Download size={16} className="mr-2" />
                  Download CV
                </Button>
              </div>

              <div className="flex gap-4">
                <Button variant="ghost" size="sm" asChild>
                  <a href="https://github.com/mustaphamohammed" target="_blank" rel="noopener noreferrer">
                    <Github size={20} />
                  </a>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <a href="https://linkedin.com/in/mustaphamohammed" target="_blank" rel="noopener noreferrer">
                    <Linkedin size={20} />
                  </a>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <a href="mailto:mustapha@example.com">
                    <Mail size={20} />
                  </a>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="relative w-80 h-80 mx-auto">
                <div className="absolute inset-0 bg-hero-gradient rounded-full opacity-20 blur-3xl"></div>
                <img
                  src={profileImage}
                  alt="Mustapha Mohammed"
                  className="relative w-full h-full object-cover rounded-full border-4 border-background shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {quickStats.map((stat, index) => (
              <Card key={index} className="p-6 text-center bg-card-gradient border-0 shadow-sm">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Preview */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-bold mb-8">Technologies I Love</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-tech-badge text-tech-badge-foreground rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-8">
            <Button asChild variant="outline">
              <Link to="/about">Learn More About Me</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;