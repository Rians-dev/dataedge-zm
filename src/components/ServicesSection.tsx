import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Code,
  BarChart3,
  GraduationCap,
  Smartphone,
  Database,
  Cpu,
  TrendingUp,
  Users,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      category: "Software Development",
      icon: Code,
      gradient: "from-primary to-primary-light",
      description: "Custom applications and systems that drive your business forward",
      features: [
        "Custom Web & Mobile Apps",
        "ERP/CRM Systems",
        "API Integrations & Automation",
        "Cloud-Based Business Tools"
      ]
    },
    {
      category: "Data Analytics & BI",
      icon: BarChart3,
      gradient: "from-primary to-primary-light",
      description: "Transform your data into actionable business insights",
      features: [
        "Data Cleaning, Modeling, Warehousing",
        "Interactive Dashboards (Power BI, Tableau)",
        "Data Reporting (SQL, Python, Excel)",
        "Predictive Analytics & Machine Learning"
      ]
    },
    {
      category: "Corporate Training",
      icon: GraduationCap,
      gradient: "from-primary to-primary-light",
      description: "Empower your team with cutting-edge data and tech skills",
      features: [
        "Power BI Training (Beginner to Advanced)",
        "Excel for Data Professionals",
        "SQL and Python for Analysts",
        "Custom Upskilling Programs"
      ]
    }
  ];

  const additionalServices = [
    { icon: Smartphone, title: "Mobile-First Solutions", desc: "Responsive apps for all devices" },
    { icon: Database, title: "Data Integration", desc: "Seamless system connections" },
    { icon: Cpu, title: "AI & Automation", desc: "Smart business processes" },
    { icon: TrendingUp, title: "Performance Analytics", desc: "Measure what matters" },
    { icon: Users, title: "Team Training", desc: "Skill development programs" }
  ];

  return (
      <section id="services" className="py-20 bg-gradient-to-br from-background to-secondary/30">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Comprehensive <span className="text-gradient">Digital Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From custom software development to advanced data analytics and professional training,
              we provide end-to-end technology solutions that drive business growth.
            </p>
          </div>

          {/* Main Services Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
                <Card key={service.category} className={`card-hover animate-fade-up group bg-background/60 backdrop-blur-sm border-0 shadow-custom`} style={{ animationDelay: `${index * 0.2}s` }}>
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon size={32} className="text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold">{service.category}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start space-x-3">
                            <CheckCircle className="text-accent-green/80 mt-0.5 group-hover:scale-110 transition-transform duration-200" size={16} />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
            ))}
          </div>

          {/* Additional Services */}
          <div className="bg-gradient-to-r from-primary/5 to-accent-green/5 rounded-3xl p-8 md:p-12">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Extended <span className="text-gradient">Capabilities</span>
              </h3>
              <p className="text-muted-foreground">
                Additional specialized services to meet your unique business needs
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {additionalServices.map((service, index) => (
                  <div
                      key={service.title}
                      className="text-center group cursor-pointer animate-fade-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-12 h-12 mx-auto rounded-xl bg-background shadow-custom flex items-center justify-center mb-3 group-hover:scale-110 group-hover:shadow-custom-md transition-all duration-300">
                      <service.icon size={24} className="text-primary" />
                    </div>
                    <h4 className="font-semibold text-sm mb-1">{service.title}</h4>
                    <p className="text-xs text-muted-foreground">{service.desc}</p>
                  </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-primary to-accent-green rounded-2xl p-8 md:p-12 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Transform Your Business?
              </h3>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                Let's discuss how our solutions can help you achieve your goals. Get a free consultation and custom proposal.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="lg">
                  Schedule Consultation
                </Button>
                <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  View Portfolio
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};

export default ServicesSection;
