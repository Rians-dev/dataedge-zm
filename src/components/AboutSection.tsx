import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  Eye, 
  Heart, 
  Award, 
  Users, 
  MapPin,
  CheckCircle,
  Lightbulb
} from "lucide-react";
import teamImage from "@/assets/team-collaboration.jpg";

const AboutSection = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We leverage cutting-edge technology to create solutions that drive real business impact."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work closely with our clients as partners, ensuring solutions meet their unique needs."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in everything we deliver, from code quality to client service."
    },
    {
      icon: Heart,
      title: "Empowerment",
      description: "We believe in empowering people and organizations through knowledge and technology."
    }
  ];

  const achievements = [
    { number: "100+", label: "Projects Completed" },
    { number: "50+", label: "Professionals Trained" },
    { number: "25+", label: "Happy Clients" },
    { number: "5+", label: "Years Experience" }
  ];

  const expertise = [
    "Custom Software Development",
    "Data Analytics & Business Intelligence",
    "Power BI & Excel Training",
    "API Integration & Automation",
    "Cloud Solutions",
    "Mobile App Development"
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Bridging the Gap Between <span className="text-gradient">Data & Impact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We are a Lusaka-based technology company passionate about helping organizations 
            across Zambia and Africa unlock the power of software and data.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <div className="space-y-8 animate-slide-right">
            <div>
              <h3 className="text-2xl font-bold mb-4">Our Story</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Founded with a vision to democratize access to technology and data expertise in Africa, 
                Data Edge has grown from a small team of passionate developers and data scientists to 
                a trusted partner for organizations seeking digital transformation.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We combine deep technical expertise with local market knowledge to deliver solutions 
                that are not only cutting-edge but also practical and sustainable for the African context.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-l-4 border-l-primary bg-primary/5">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Target size={24} className="text-primary" />
                    <h4 className="font-bold">Our Mission</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    To empower African organizations with innovative software solutions and data-driven insights 
                    that drive sustainable growth and impact.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary bg-primary/5">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Eye size={24} className="text-primary" />
                    <h4 className="font-bold">Our Vision</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    To be the leading technology partner across Africa, known for transforming businesses 
                    through innovative software and data solutions.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Expertise Tags */}
            <div>
              <h4 className="font-semibold mb-4">Our Expertise</h4>
              <div className="flex flex-wrap gap-2">
                {expertise.map((skill) => (
                  <Badge key={skill} variant="secondary" className="px-3 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-up">
            <div className="rounded-2xl overflow-hidden shadow-custom-lg">
              <img
                src={teamImage}
                alt="Data Edge team collaborating on software development projects"
                className="w-full h-auto object-cover"
              />
            </div>
            
            {/* Location Badge */}
            <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm rounded-lg p-3 shadow-md">
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-accent-green" />
                <span className="text-sm font-medium">Lusaka, Zambia</span>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {achievements.map((achievement, index) => (
            <div 
              key={achievement.label} 
              className="text-center animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                {achievement.number}
              </div>
              <div className="text-sm text-muted-foreground">{achievement.label}</div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Our <span className="text-gradient">Core Values</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do, from client relationships to solution design.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card 
                key={value.title} 
                className={`card-hover text-center bg-background/60 backdrop-blur-sm border-0 shadow-custom animate-fade-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-r from-primary to-accent-green flex items-center justify-center mb-4">
                    <value.icon size={24} className="text-white" />
                  </div>
                  <h4 className="font-bold mb-3">{value.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;