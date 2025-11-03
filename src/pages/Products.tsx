import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Calendar, Users, Database, BarChart3, ShoppingCart, FileText, Wrench, Building } from "lucide-react";

const Products = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Analytics Platform",
      description: "Complete e-commerce solution with advanced analytics dashboard for tracking sales, inventory, and customer behavior.",
      category: "Web Application",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
      status: "Completed",
      year: "2024",
      client: "Retail Plus Zambia",
      features: ["Real-time Analytics", "Payment Integration", "Inventory Management", "Customer Portal"],
      icon: ShoppingCart,
      image: "/placeholder.svg"
    },
    {
      id: 2,
      title: "NGO Impact Reporting System",
      description: "Comprehensive reporting system for NGOs to track project impact, manage beneficiaries, and generate donor reports.",
      category: "Data Management",
      technologies: ["Python", "Django", "Power BI", "MySQL"],
      status: "Completed",
      year: "2024",
      client: "Hope Foundation",
      features: ["Impact Tracking", "Beneficiary Management", "Automated Reports", "Donor Dashboard"],
      icon: BarChart3,
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "University Student Management System",
      description: "Complete student information system with enrollment, grading, and academic progress tracking capabilities.",
      category: "ERP System",
      technologies: ["Vue.js", "Laravel", "MySQL", "Redis"],
      status: "In Progress",
      year: "2024",
      client: "University of Zambia",
      features: ["Student Portal", "Grade Management", "Course Scheduling", "Fee Management"],
      icon: Building,
      image: "/placeholder.svg"
    },
    {
      id: 4,
      title: "Hospital Management System",
      description: "Integrated healthcare management system for patient records, appointment scheduling, and billing.",
      category: "Healthcare",
      technologies: ["Angular", "Spring Boot", "Oracle", "Docker"],
      status: "Completed",
      year: "2023",
      client: "Lusaka General Hospital",
      features: ["Patient Records", "Appointment System", "Billing Integration", "Medical Reports"],
      icon: FileText,
      image: "/placeholder.svg"
    },
    {
      id: 5,
      title: "Supply Chain Analytics Dashboard",
      description: "Real-time supply chain monitoring and analytics platform for manufacturing companies.",
      category: "Business Intelligence",
      technologies: ["Power BI", "SQL Server", "Azure", "Python"],
      status: "Completed",
      year: "2023",
      client: "Zambia Sugar Company",
      features: ["Supply Chain Tracking", "Predictive Analytics", "Cost Optimization", "Vendor Management"],
      icon: Database,
      image: "/placeholder.svg"
    },
    {
      id: 6,
      title: "Mobile Banking Solution",
      description: "Secure mobile banking application with transaction processing and account management features.",
      category: "Mobile App",
      technologies: ["React Native", "Node.js", "MongoDB", "AWS"],
      status: "In Progress",
      year: "2024",
      client: "Community Bank Zambia",
      features: ["Secure Transactions", "Account Management", "Bill Payments", "Fund Transfers"],
      icon: Wrench,
      image: "/placeholder.svg"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-success text-white";
      case "In Progress": return "bg-warning text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent-cyan/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 text-gradient">
              Our Project Portfolio
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Discover how we've helped organizations across Zambia and Africa transform their operations 
              through innovative software solutions and data-driven insights.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Database className="w-4 h-4 mr-2" />
                15+ Projects Delivered
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Users className="w-4 h-4 mr-2" />
                50+ Clients Served
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Calendar className="w-4 h-4 mr-2" />
                3+ Years Experience
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => {
              const IconComponent = project.icon;
              return (
                <Card key={project.id} className="card-hover group">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <Badge className={getStatusColor(project.status)}>
                        {project.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Client</p>
                        <p className="text-sm font-semibold">{project.client}</p>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Category</p>
                        <Badge variant="outline">{project.category}</Badge>
                      </div>

                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Technologies</p>
                        <div className="flex flex-wrap gap-1">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Key Features</p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {project.features.slice(0, 3).map((feature) => (
                            <li key={feature} className="flex items-center">
                              <div className="w-1 h-1 bg-accent-cyan rounded-full mr-2"></div>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t">
                        <span className="text-sm text-muted-foreground">{project.year}</span>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="h-8 px-3">
                            <ExternalLink className="w-3 h-3 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-20 py-20 relative overflow-hidden rounded-2xl">
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-accent-green rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help transform your business with custom software solutions and data analytics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Request a Consultation
              </Button>
              <Button
                  variant="outline"
                  size="lg"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                View Our Services
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;