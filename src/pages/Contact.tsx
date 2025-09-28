import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'mustapha@example.com',
      href: 'mailto:mustapha@example.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+234 123 456 7890',
      href: 'tel:+2341234567890',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Lagos, Nigeria',
      href: '#',
    },
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/mustaphamohammed',
      icon: Github,
      username: '@mustaphamohammed',
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/mustaphamohammed',
      icon: Linkedin,
      username: 'in/mustaphamohammed',
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com/mustaphadev',
      icon: Twitter,
      username: '@mustaphadev',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted');
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="bg-hero-gradient bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Have a project in mind or just want to chat? I'd love to hear from you. 
            Let's create something amazing together!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Send me a message</h2>
              <p className="text-muted-foreground">
                Fill out the form below and I'll get back to you as soon as possible.
              </p>
            </div>

            <Card className="p-6 bg-card-gradient border-0 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Project inquiry" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project..."
                    rows={6}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full group">
                  <Send size={16} className="mr-2 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
              <p className="text-muted-foreground">
                You can also reach me directly through any of these channels.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="p-4 bg-card-gradient border-0 shadow-sm hover:shadow-md transition-shadow">
                  <a
                    href={info.href}
                    className={`flex items-center space-x-4 ${info.href === '#' ? 'cursor-default' : 'hover:text-primary transition-colors'}`}
                  >
                    <div className="p-3 bg-tech-badge rounded-lg">
                      <info.icon size={20} className="text-tech-badge-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{info.label}</p>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </a>
                </Card>
              ))}
            </div>

            <div className="pt-8">
              <h3 className="text-xl font-semibold mb-4">Follow me</h3>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <Card key={index} className="p-4 bg-card-gradient border-0 shadow-sm hover:shadow-md transition-shadow">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-4 hover:text-primary transition-colors"
                    >
                      <div className="p-3 bg-tech-badge rounded-lg">
                        <social.icon size={20} className="text-tech-badge-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{social.name}</p>
                        <p className="text-muted-foreground">{social.username}</p>
                      </div>
                    </a>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="p-6 bg-primary/5 border-primary/20">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Available for freelance</h3>
                <p className="text-muted-foreground">
                  I'm currently available for freelance projects and consulting. 
                  Let's discuss how I can help bring your ideas to life.
                </p>
                <Button variant="outline" size="sm">
                  <Mail size={16} className="mr-2" />
                  Hire me
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;