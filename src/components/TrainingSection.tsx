import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  Clock,
  Users,
  Award,
  Download,
  BookOpen,
  TrendingUp,
  Code,
  BarChart3,
  FileSpreadsheet,
  GraduationCap
} from "lucide-react";
import trainingImage from "@/assets/training-session.jpg";

const TrainingSection = () => {
  const [activeTab, setActiveTab] = useState("power-bi");

  const courses = {
    "power-bi": {
      title: "Power BI Training",
      icon: BarChart3,
      color: "from-accent-orange to-accent-orange/80",
      levels: [
        {
          name: "Beginner to Intermediate",
          duration: "3 Months",
          price: "ZMW 2,500",
          description: "Master the fundamentals of Power BI desktop, data modeling, and basic visualizations",
          features: [
            "Introduction to Power BI Desktop",
            "Data Import and Transformation",
            "Creating Basic Visualizations",
            "Building Interactive Dashboards",
            "Publishing and Sharing Reports"
          ]
        },
        {
          name: "Advanced Power BI",
          duration: "2 days",
          price: "ZMW 2,000",
          description: "Advanced DAX functions, complex data modeling, and enterprise-level reporting",
          features: [
            "Advanced DAX Calculations",
            "Complex Data Modeling",
            "Performance Optimization",
            "Advanced Analytics Features",
            "Enterprise Deployment"
          ]
        }
      ]
    },
    "excel": {
      title: "Excel for Data Professionals",
      icon: FileSpreadsheet,
      color: "from-accent-green to-accent-green/80",
      levels: [
        {
          name: "Excel Data Analysis",
          duration: "2 Months",
          price: "ZMW 1,800",
          description: "Advanced Excel techniques for data analysis, pivot tables, and automation",
          features: [
            "Advanced Formulas and Functions",
            "Pivot Tables and Charts",
            "Data Validation and Cleaning",
            "Conditional Formatting",
            "Basic VBA for Automation"
          ]
        },
        {
          name: "Excel for Business Intelligence",
          duration: "1 day",
          price: "ZMW 1,200",
          description: "Connect Excel to external data sources and create business intelligence solutions",
          features: [
            "Power Query Data Connections",
            "Excel Power Pivot",
            "Creating Dynamic Dashboards",
            "Data Model Relationships",
            "Publishing to SharePoint"
          ]
        }
      ]
    },
    "programming": {
      title: "SQL & Python for Analysts",
      icon: Code,
      color: "from-primary to-primary-light",
      levels: [
        {
          name: "SQL Fundamentals",
          duration: "3 Months",
          price: "ZMW 2,200",
          description: "Learn SQL from basics to advanced queries for data analysis",
          features: [
            "Database Fundamentals",
            "Writing SQL Queries",
            "Joins and Subqueries",
            "Aggregate Functions",
            "Stored Procedures Basics"
          ]
        },
        {
          name: "Python for Data Analysis",
          duration: "4 Months",
          price: "ZMW 3,000",
          description: "Use Python libraries like Pandas, NumPy, and Matplotlib for data analysis",
          features: [
            "Python Programming Basics",
            "Pandas for Data Manipulation",
            "NumPy for Numerical Computing",
            "Matplotlib for Visualization",
            "Introduction to Machine Learning"
          ]
        }
      ]
    }
  };

  const upcomingSchedule = [
    {
      course: "Power BI Beginner",
      date: "March 15-17, 2025",
      time: "9:00 AM - 5:00 PM",
      location: "Data Edge Training Center, Lusaka",
      spots: 8
    },
    {
      course: "Excel Data Analysis",
      date: "March 22-23, 2025",
      time: "9:00 AM - 5:00 PM",
      location: "Data Edge Training Center, Lusaka",
      spots: 12
    },
    {
      course: "SQL Fundamentals",
      date: "April 5-7, 2025",
      time: "9:00 AM - 5:00 PM",
      location: "Data Edge Training Center, Lusaka",
      spots: 15
    }
  ];

  const corporateTraining = [
    "Custom curriculum tailored to your organization",
    "On-site training at your location",
    "Flexible scheduling (weekends, evenings)",
    "Group discounts for 5+ participants",
    "Post-training support and consultation",
    "Digital certificates and materials included"
  ];

  return (
    <section id="training" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Empower Your Team with <span className="text-gradient">Data Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transform your workforce with hands-on training programs designed for the modern data-driven workplace.
            From Power BI to Python, we offer comprehensive courses that deliver immediate value.
          </p>
        </div>

        {/* Training Courses */}
        <div className="mb-20">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              {Object.entries(courses).map(([key, course]) => (
                <TabsTrigger key={key} value={key} className="text-sm font-medium">
                  <course.icon size={16} className="mr-2" />
                  {course.title}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(courses).map(([key, course]) => (
              <TabsContent key={key} value={key}>
                <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-3">{course.title}</h3>
                      <p className="text-muted-foreground">
                        Comprehensive training programs designed to build practical skills
                        that you can apply immediately in your work environment.
                      </p>
                    </div>

                    <div className="grid gap-4">
                      {course.levels.map((level, index) => (
                        <Card key={level.name} className="card-hover bg-background/60 backdrop-blur-sm">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-lg">{level.name}</CardTitle>
                              <Badge variant="secondary" className="bg-accent-green/10 text-accent-green">
                                {level.price}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <div className="flex items-center space-x-1">
                                <Clock size={14} />
                                <span>{level.duration}</span>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-muted-foreground mb-4">{level.description}</p>
                            <ul className="space-y-1 text-sm">
                              {level.features.slice(0, 3).map((feature) => (
                                <li key={feature} className="flex items-center space-x-2">
                                  <div className="w-1 h-1 rounded-full bg-accent-green"></div>
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <img
                      src={trainingImage}
                      alt="Professional training session at Data Edge"
                      className="w-full h-auto object-cover rounded-2xl shadow-custom-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-2xl"></div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Upcoming Schedule */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-6">
              Upcoming <span className="text-gradient">Training Schedule</span>
            </h3>
            <div className="space-y-4">
              {upcomingSchedule.map((session, index) => (
                <Card key={session.course} className="card-hover animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-lg">{session.course}</h4>
                      <Badge variant="outline" className="text-accent-green border-accent-green">
                        {session.spots} spots left
                      </Badge>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Calendar size={16} />
                        <span>{session.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock size={16} />
                        <span>{session.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users size={16} />
                        <span>{session.location}</span>
                      </div>
                    </div>
                    <div className="flex justify-end mt-4">
                      <Button variant="accent" size="sm">
                        Book Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6">
              Corporate <span className="text-gradient">Training</span>
            </h3>
            <Card className="bg-gradient-to-br from-primary/5 to-accent-green/5">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {corporateTraining.map((feature) => (
                    <div key={feature} className="flex items-start space-x-3">
                      <Award size={16} className="text-accent-green mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-6 border-t border-border mt-6">
                  <Button variant="hero" className="w-full mb-3">
                    Request Corporate Training
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <Download size={16} className="mr-2" />
                    Download Brochure
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="relative rounded-2xl p-8 md:p-12 overflow-hidden">
            {/* background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent-green to-accent-blue"></div>

            {/* subtle radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.15),transparent_70%)]"></div>

            {/* content */}
            <div className="relative z-10 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Skill Up Your Team?
              </h3>
              <p className="mb-8 max-w-2xl mx-auto text-white/90">
                Join hundreds of professionals who have enhanced their careers through our training
                programs. Get started today with a free consultation.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                    variant="secondary"
                    size="lg"
                    className="bg-white/90 text-primary hover:bg-white"
                >
                  Schedule Free Consultation
                </Button>

                <Button
                    variant="secondary"
                    size="lg"
                    className="bg-white/90 text-primary hover:bg-white"
                >
                  View All Courses
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrainingSection;