import { Button } from "@/components/ui/button";
import {
  ArrowRight, Play, Zap, Globe, TrendingUp,
  Users, Code, Database, ShieldCheck, BarChart2,
  Smartphone, Server, Cloud, Globe2, Briefcase,
  Fingerprint,
  ServerCog,
  Activity,
  BarChart3
} from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import partner1 from "@/assets/hero-image.jpg";
import partner2 from "@/assets/hero-image.jpg";
import partner3 from "@/assets/hero-image.jpg";
import partner4 from "@/assets/hero-image.jpg";
import partner5 from "@/assets/hero-image.jpg";

const HeroSection = () => {
  return (
      <>
        {/* Hero Section - Redesigned */}
        <section id="home" className="relative min-h-screen flex items-center bg-gradient-to-br from-background via-secondary/20 to-accent-green-light/10 overflow-hidden">
          {/* Background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent"></div>
          </div>

          <div className="container mx-auto px-4 py-20 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Hero Content */}
              <div className="space-y-8 animate-slide-right">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                <span className="text-gradient bg-gradient-to-r from-primary to-accent-green bg-clip-text text-transparent">
                  Digital Solutions
                </span>{' '}
                  for Business Growth
                </h1>

                <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                  We build custom software and data solutions that drive efficiency,
                  innovation, and growth for organizations across Zambia and beyond.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button variant="hero" size="lg" className="group px-8">
                    Get Started
                    <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button variant="outline" size="lg" className="group px-8">
                    <Play size={20} className="mr-2 group-hover:scale-110 transition-transform" />
                    Watch Overview
                  </Button>
                </div>

                {/* Trust Indicators */}
                <div className="flex flex-wrap items-center gap-8 pt-8">
                  <div className="flex items-center space-x-3 bg-background/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
                    <div className="flex -space-x-3">
                      {[1, 2, 3].map((item) => (
                          <div
                              key={item}
                              className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/20 to-accent-green/20 border-2 border-background ring-2 ring-primary/10"
                          ></div>
                      ))}
                    </div>
                    <span className="text-sm font-medium">100+ Happy Clients</span>
                  </div>

                  <div className="flex items-center space-x-2 bg-background/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
                    <Globe size={16} className="text-primary" />
                    <span className="text-sm font-medium">Pan-African Presence</span>
                  </div>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative animate-fade-up">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/50">
                  <img
                      src={heroImage}
                      alt="Data Edge team working on software development"
                      className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solutions Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Tailored Solutions for African Challenges</h2>
              <p className="text-lg text-muted-foreground">
                We understand the unique challenges African organizations face and build solutions specifically designed for your context.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Database className="text-accent-green h-8 w-8" />,
                  title: "Data Analytics",
                  description: "Transform raw data into actionable insights with our advanced analytics platforms.",
                  stats: "50+ dashboards deployed"
                },
                {
                  icon: <Code className="text-primary h-8 w-8" />,
                  title: "Custom Software",
                  description: "Bespoke applications designed to solve your specific operational challenges.",
                  stats: "100+ projects delivered"
                },
                {
                  icon: <Users className="text-accent-orange h-8 w-8" />,
                  title: "Training Programs",
                  description: "Capacity building for your team in modern software and data practices.",
                  stats: "500+ professionals trained"
                },
                {
                  icon: <Smartphone className="text-blue-500 h-8 w-8" />,
                  title: "Mobile Solutions",
                  description: "Reach your audience anywhere with our cross-platform mobile applications.",
                  stats: "20+ mobile apps developed"
                },
                {
                  icon: <Cloud className="text-purple-500 h-8 w-8" />,
                  title: "Cloud Migration",
                  description: "Secure, scalable cloud solutions tailored to African infrastructure needs.",
                  stats: "30+ migrations completed"
                },
                {
                  icon: <ShieldCheck className="text-green-600 h-8 w-8" />,
                  title: "Cyber Security",
                  description: "Protect your digital assets with our comprehensive security solutions.",
                  stats: "Zero breaches to date"
                }
              ].map((solution, index) => (
                  <div key={index} className="bg-muted/30 p-6 rounded-xl border border-border/50 hover:border-primary/30 transition-all group">
                    <div className="bg-background p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                      {solution.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{solution.title}</h3>
                    <p className="text-muted-foreground mb-4">{solution.description}</p>
                    <p className="text-sm text-primary font-medium">{solution.stats}</p>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section className="py-20 bg-gradient-to-br from-white via-accent-green/5 to-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Impact Across Sectors</h2>
              <p className="text-lg text-muted-foreground">
                See how we've helped organizations like yours achieve digital transformation.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* National Patient Biometrics System */}
              <div className="bg-background rounded-xl overflow-hidden shadow-lg border border-border/50">
                <div className="h-48 bg-gradient-to-r from-primary/10 to-accent-green/10"></div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <Fingerprint className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Healthcare</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">National Patient Biometrics System</h3>
                  <p className="text-muted-foreground mb-4">
                    Developed a centralized biometric system enabling secure patient identification using fingerprints.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-primary">Read Case Study →</div>
                    <div className="text-xs px-2 py-1 bg-accent-green/10 text-accent-green rounded">
                      +100% ID Accuracy
                    </div>
                  </div>
                </div>
              </div>

              {/* SmartCare Plus Integration */}
              <div className="bg-background rounded-xl overflow-hidden shadow-lg border border-border/50">
                <div className="h-48 bg-gradient-to-r from-accent-orange/10 to-primary/10"></div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <ServerCog className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Health Informatics</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">SmartCare Plus Integration</h3>
                  <p className="text-muted-foreground mb-4">
                    Facilitated secure electronic health information exchange between SmartCare Plus and diagnostic labs.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-primary">Read Case Study →</div>
                    <div className="text-xs px-2 py-1 bg-accent-orange/10 text-accent-orange rounded">
                      +50% Data Flow Efficiency
                    </div>
                  </div>
                </div>
              </div>

              {/* Mining Loader Maintenance System */}
              <div className="bg-background rounded-xl overflow-hidden shadow-lg border border-border/50">
                <div className="h-48 bg-gradient-to-r from-primary/10 to-accent-blue/10"></div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <Activity className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Mining</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Loader Maintenance Dashboard</h3>
                  <p className="text-muted-foreground mb-4">
                    Built a data-driven dashboard for tracking MTTR and MTBF of mining loaders to improve uptime.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-primary">Read Case Study →</div>
                    <div className="text-xs px-2 py-1 bg-accent-blue/10 text-accent-blue rounded">
                      -40% Downtime
                    </div>
                  </div>
                </div>
              </div>

              {/* Unified Mining Data Warehouse */}
              <div className="bg-background rounded-xl overflow-hidden shadow-lg border border-border/50">
                <div className="h-48 bg-gradient-to-r from-accent-green/10 to-primary/10"></div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Mining Analytics</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Unified Mining Data Warehouse</h3>
                  <p className="text-muted-foreground mb-4">
                    Integrated multiple data streams into a centralized warehouse for performance tracking and analytics.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-primary">Read Case Study →</div>
                    <div className="text-xs px-2 py-1 bg-accent-green/10 text-accent-green rounded">
                      +300% Insight Depth
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                View All Case Studies
              </Button>
            </div>
          </div>
        </section>

        {/*/!* Testimonials Section *!/*/}
        {/*<section className="py-20 bg-background">*/}
        {/*  <div className="container mx-auto px-4">*/}
        {/*    <div className="text-center max-w-3xl mx-auto mb-16">*/}
        {/*      <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>*/}
        {/*      <p className="text-lg text-muted-foreground">*/}
        {/*        Don't just take our word for it - hear from organizations we've partnered with.*/}
        {/*      </p>*/}
        {/*    </div>*/}

        {/*    <div className="grid md:grid-cols-3 gap-8">*/}
        {/*      {[*/}
        {/*        {*/}
        {/*          quote: "Data Edge transformed our data management systems, saving us thousands of hours annually.",*/}
        {/*          author: "Dr. Sarah Mwale",*/}
        {/*          role: "Director, National Health Institute",*/}
        {/*          rating: 5*/}
        {/*        },*/}
        {/*        {*/}
        {/*          quote: "Their training program equipped our team with skills we use daily to make data-driven decisions.",*/}
        {/*          author: "James Banda",*/}
        {/*          role: "CTO, AgriTech Zambia",*/}
        {/*          rating: 5*/}
        {/*        },*/}
        {/*        {*/}
        {/*          quote: "The custom software solution has streamlined our operations beyond what we imagined possible.",*/}
        {/*          author: "Natalie Chisenga",*/}
        {/*          role: "Operations Manager, FinCorp",*/}
        {/*          rating: 5*/}
        {/*        }*/}
        {/*      ].map((testimonial, index) => (*/}
        {/*          <div key={index} className="bg-muted/30 p-8 rounded-xl border border-border/50">*/}
        {/*            <div className="flex mb-4">*/}
        {/*              {[...Array(testimonial.rating)].map((_, i) => (*/}
        {/*                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />*/}
        {/*              ))}*/}
        {/*            </div>*/}
        {/*            <blockquote className="text-lg italic mb-6">*/}
        {/*              "{testimonial.quote}"*/}
        {/*            </blockquote>*/}
        {/*            <div>*/}
        {/*              <p className="font-semibold">{testimonial.author}</p>*/}
        {/*              <p className="text-sm text-muted-foreground">{testimonial.role}</p>*/}
        {/*            </div>*/}
        {/*          </div>*/}
        {/*      ))}*/}
        {/*    </div>*/}
        {/*  </div>*/}
        {/*</section>*/}

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-accent-green/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-background rounded-2xl p-8 md:p-12 shadow-lg border border-border/50">
              <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Organization?</h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Whether you need a custom solution, data expertise, or team training, we're here to help.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button size="lg" className="px-8">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="lg" className="px-8">
                    Book Consultation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
  );
};

export default HeroSection;