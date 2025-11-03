import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, MessageCircle, Clock, Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// ContactCard sub-component for reusability
const ContactCard = ({ icon: Icon, title, details, subtitle, color }: any) => (
    <Card className="card-hover bg-background/60 backdrop-blur-sm animate-fade-up">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center flex-shrink-0`}>
            <Icon size={24} className="text-white" />
          </div>
          <div>
            <h4 className="font-bold mb-1">{title}</h4>
            <p className="text-foreground font-medium">{details}</p>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>
        </div>
      </CardContent>
    </Card>
);

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for your interest. We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", company: "", service: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    { icon: MapPin, title: "Our Location", details: "Lusaka, Zambia", subtitle: "Central Business District", color: "from-primary to-primary-light" },
    { icon: Phone, title: "Phone", details: "+260-779-924964", subtitle: "Mon-Fri 8AM-7PM", color: "from-primary to-primary-light" },
    { icon: Mail, title: "Email", details: "info@dataedge.zm", subtitle: "We reply within 24hrs", color: "from-primary to-primary-light" },
    { icon: MessageCircle, title: "WhatsApp", details: "+260-779-924964", subtitle: "Quick responses", color: "from-primary to-primary-light" }
  ];

  const services = [
    "Software Development",
    "Data Analytics & BI",
    "Power BI Training",
    "Excel Training",
    "SQL & Python Training",
    "Custom Enterprise Solutions",
    "General Inquiry"
  ];

  return (
      <section id="contact" className="py-20 bg-gradient-to-br from-background to-secondary/30">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Let's Build Something <span className="text-gradient">Amazing Together</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to transform your business with technology? Contact us for a free consultation.
            </p>
          </div>

          {/* Form + Info Grid */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Send Us a Message</h3>
                <p className="text-muted-foreground">We’ll get back to you within 24 hours with a detailed response.</p>
              </div>
              <Card className="bg-background/80 backdrop-blur-sm shadow-custom-lg">
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="text-sm font-medium mb-2 block">Full Name *</label>
                        <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Your full name"
                            className="bg-background"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="text-sm font-medium mb-2 block">Email Address *</label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="your.email@company.com"
                            className="bg-background"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="company" className="text-sm font-medium mb-2 block">Company/Organization</label>
                        <Input
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Company name"
                            className="bg-background"
                        />
                      </div>
                      <div>
                        <label htmlFor="service" className="text-sm font-medium mb-2 block">Service Interest</label>
                        <select
                            id="service"
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                          <option value="">Select a service</option>
                          {services.map((service) => (
                              <option key={service} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="text-sm font-medium mb-2 block">Message *</label>
                      <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          placeholder="Tell us about your project or training needs..."
                          rows={4}
                          className="bg-background"
                      />
                    </div>

                    <Button type="submit" variant="hero" size="lg" className="w-full group">
                      <Send size={20} className="mr-2 group-hover:translate-x-1 transition-transform" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
                <p className="text-muted-foreground">Multiple ways to reach us. Choose what works best for you.</p>
              </div>
              <div className="grid gap-4">
                {contactInfo.map((info, index) => (
                    <div key={info.title} style={{ animationDelay: `${index * 0.1}s` }}>
                      <ContactCard {...info} />
                    </div>
                ))}
              </div>

              {/* Business Hours */}
              <Card className="bg-gradient-to-r from-primary/5 to-accent-green/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock size={20} />
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>Mon - Fri</span><span className="font-medium">8:00 AM - 6:00 PM</span></div>
                    <div className="flex justify-between"><span>Saturday</span><span className="font-medium">9:00 AM - 2:00 PM</span></div>
                    <div className="flex justify-between"><span>Sunday</span><span className="font-medium">Closed</span></div>
                  </div>
                  <div className="mt-4 p-3 bg-accent-green/10 rounded-lg">
                    <div className="flex items-center space-x-2 text-sm text-accent-green">
                      <CheckCircle size={16} />
                      <span>Emergency support available 24/7 for existing clients</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card className="overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-secondary to-accent-green-light/20 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={32} className="text-primary mx-auto mb-2" />
                    <p className="font-medium">Interactive Map</p>
                    <p className="text-sm text-muted-foreground">Central Business District, Lusaka</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Call to Action */}
          <section className="px-20 py-20 relative overflow-hidden rounded-2xl">
            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-primary to-accent-green rounded-2xl p-8 md:p-12 text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Need Immediate Assistance?
                </h3>
                <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                  For urgent matters, reach out directly via WhatsApp or call us.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                      variant="secondary"
                      size="lg"
                      className="bg-white/90 text-primary hover:bg-white"
                  >
                    <MessageCircle size={20} className="mr-2" />
                    WhatsApp Chat
                  </Button>
                  <Button
                      variant="outline"
                      size="lg"
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <Phone size={20} className="mr-2" />
                    Call Now
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
  );
};

export default ContactSection;