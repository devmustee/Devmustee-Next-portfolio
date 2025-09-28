import { Code, Database, Globe, Smartphone, Server, Zap } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const About = () => {
  const skills = [
    { name: 'React/Next.js', level: 95, icon: Globe },
    { name: 'Node.js', level: 90, icon: Server },
    { name: 'JavaScript/TypeScript', level: 95, icon: Code },
    { name: 'MongoDB', level: 85, icon: Database },
    { name: 'Mobile Development', level: 75, icon: Smartphone },
    { name: 'Performance Optimization', level: 80, icon: Zap },
  ];

  const experience = [
    {
      title: 'Senior Fullstack Developer',
      company: 'Tech Solutions Inc.',
      period: '2022 - Present',
      description: 'Lead development of enterprise web applications using React, Node.js, and MongoDB. Mentored junior developers and implemented best practices.',
    },
    {
      title: 'Frontend Developer',
      company: 'Digital Agency',
      period: '2021 - 2022',
      description: 'Developed responsive web applications and mobile apps. Collaborated with design teams to create pixel-perfect user interfaces.',
    },
    {
      title: 'Junior Developer',
      company: 'StartUp Hub',
      period: '2020 - 2021',
      description: 'Built MVPs and prototypes for various startups. Gained experience in rapid development and agile methodologies.',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="bg-hero-gradient bg-clip-text text-transparent">Me</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I'm a passionate fullstack developer with over 3 years of experience building 
            modern web applications. I love solving complex problems and creating 
            intuitive user experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Biography */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">My Journey</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                My journey into web development started during my engineering studies, 
                where I discovered my passion for creating digital solutions that make 
                a real impact. What began as curiosity quickly evolved into a career 
                focused on building scalable, user-centric applications.
              </p>
              <p>
                I specialize in the JavaScript ecosystem, with deep expertise in React, 
                Next.js, Node.js, and MongoDB. I believe in writing clean, maintainable 
                code and following best practices to ensure long-term project success.
              </p>
              <p>
                When I'm not coding, you'll find me contributing to open-source projects, 
                learning new technologies, or sharing knowledge with the developer community. 
                I'm always excited to take on new challenges and push the boundaries of 
                what's possible on the web.
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Technical Skills</h2>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <skill.icon size={20} className="text-primary" />
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Professional Experience</h2>
          <div className="space-y-6">
            {experience.map((job, index) => (
              <Card key={index} className="p-6 bg-card-gradient border-0 shadow-sm">
                <div className="space-y-3">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold">{job.title}</h3>
                    <span className="text-sm text-muted-foreground">{job.period}</span>
                  </div>
                  <h4 className="text-primary font-medium">{job.company}</h4>
                  <p className="text-muted-foreground">{job.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;