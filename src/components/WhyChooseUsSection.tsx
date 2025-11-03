import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  MapPin, 
  Zap, 
  Headphones, 
  Trophy, 
  Shield, 
  Rocket,
  CheckCircle,
  Star
} from "lucide-react";

const WhyChooseUsSection = () => {
  const advantages = [
    {
      icon: MapPin,
      title: "Local Expertise",
      description: "Deep understanding of the Zambian and African business landscape, regulations, and cultural context.",
      color: "from-primary to-primary-light"
    },
    {
      icon: Zap,
      title: "Modern Technology Stack",
      description: "We use cutting-edge tools and frameworks including Power BI, Python, React, and cloud platforms.",
      color: "from-accent-green to-accent-green/80"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Responsive customer support with multiple communication channels including WhatsApp and phone.",
      color: "from-accent-orange to-accent-orange/80"
    },
    {
      icon: Trophy,
      title: "Proven Track Record",
      description: "100+ successful projects delivered across various industries with 99% client satisfaction rate.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Shield,
      title: "Data Security",
      description: "Enterprise-grade security measures and compliance with international data protection standards.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Rocket,
      title: "Rapid Deployment",
      description: "Agile development methodology ensures quick delivery without compromising on quality.",
      color: "from-pink-500 to-pink-600"
    }
  ];

  const testimonialPreview = [
    {
      name: "Sarah Mwamba",
      role: "Operations Manager",
      company: "ZamCorp Industries",
      rating: 5,
      text: "Data Edge transformed our reporting process. Their Power BI dashboards gave us insights we never had before."
    },
    {
      name: "James Phiri",
      role: "IT Director",
      company: "Lusaka Medical Center",
      rating: 5,
      text: "The custom software they built streamlined our patient management system completely. Excellent work!"
    },
    {
      name: "Grace Banda",
      role: "Finance Analyst",
      company: "Mining Solutions Ltd",
      rating: 5,
      text: "The Excel and SQL training was exceptional. My team is now much more efficient with data analysis."
    }
  ];

  const certifications = [
    "Microsoft Power BI Certified",
    "AWS Cloud Solutions",
    "Google Analytics Certified",
    "Tableau Desktop Specialist"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-secondary/30 to-accent-green-light/10">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center space-x-2 bg-accent-orange/10 text-accent-orange px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star size={16} />
            <span>Why Choose Data Edge</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Your Trusted <span className="text-gradient">Technology Partner</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We combine local expertise with global standards to deliver exceptional results 
            that drive your business forward in the digital age.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {advantages.map((advantage, index) => (
            <Card 
              key={advantage.title} 
              className={`card-hover group bg-background/80 backdrop-blur-sm border-0 shadow-custom animate-fade-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${advantage.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <advantage.icon size={28} className="text-white" />
                </div>
                <CardTitle className="text-lg">{advantage.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {advantage.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats and Certifications */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Quick Stats */}
          <div className="bg-gradient-to-r from-primary to-primary-light rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-6">By the Numbers</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-3xl font-bold mb-1">99%</div>
                <div className="text-white/80 text-sm">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">48hrs</div>
                <div className="text-white/80 text-sm">Average Response Time</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">100+</div>
                <div className="text-white/80 text-sm">Projects Delivered</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">5+</div>
                <div className="text-white/80 text-sm">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="bg-background rounded-2xl p-8 shadow-custom">
            <h3 className="text-2xl font-bold mb-6">
              <span className="text-gradient">Certified Expertise</span>
            </h3>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div key={cert} className="flex items-center space-x-3">
                  <CheckCircle size={20} className="text-accent-green" />
                  <span className="font-medium">{cert}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Our team maintains industry certifications to ensure we deliver solutions 
                using the latest best practices and technologies.
              </p>
            </div>
          </div>
        </div>

        {/* Client Testimonials Preview */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              What Our <span className="text-gradient">Clients Say</span>
            </h3>
            <p className="text-muted-foreground">
              Real feedback from organizations we've helped transform through technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonialPreview.map((testimonial, index) => (
              <Card 
                key={testimonial.name} 
                className={`bg-background/80 backdrop-blur-sm border-0 shadow-custom animate-fade-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-accent-orange text-accent-orange" />
                    ))}
                  </div>

                  {/* Testimonial */}
                  <p className="text-muted-foreground italic mb-4 leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="border-t border-border pt-4">
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;