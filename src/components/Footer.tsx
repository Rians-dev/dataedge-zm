import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
  MessageCircle
} from "lucide-react";

const Footer = () => {
  const services = [
    "Custom Software Development",
    "Data Analytics & BI",
    "Power BI Training",
    "Excel Training",
    "SQL & Python Training",
    "API Integration",
    "Cloud Solutions"
  ];

  const company = [
    "About Us",
    "Our Team",
    "Careers",
    "Client Success Stories",
    "Partnership Program",
    "Contact Us"
  ];

  const resources = [
    "Blog & Insights",
    "Free Resources",
    "Course Catalog",
    "Case Studies",
    "Webinars",
    "Documentation",
    "FAQ"
  ];

  const legal = [
    "Privacy Policy",
    "Terms of Service",
    "Cookie Policy",
    "Data Protection",
    "Refund Policy"
  ];

  return (
      <footer className="bg-gradient-to-br from-primary via-primary-dark to-primary-dark text-white relative overflow-hidden">
        {/* Gradient accent elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-accent-green blur-[100px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent-blue blur-[120px]"></div>
        </div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                    <span className="text-white font-bold bg-gradient-to-r from-accent-green to-accent-blue bg-clip-text text-transparent">DE</span>
                  </div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">Data Edge</span>
                </div>
                <p className="text-white/80 leading-relaxed max-w-md">
                  Empowering Africa through Software & Data. We help organizations across Zambia
                  and the region unlock the power of technology and data-driven insights.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 group">
                  <div className="w-8 h-8 rounded-full bg-accent-green/10 flex items-center justify-center group-hover:bg-accent-green/20 transition-colors">
                    <MapPin size={16} className="text-accent-green flex-shrink-0" />
                  </div>
                  <span className="text-white/90 group-hover:text-white transition-colors">Central Business District, Lusaka, Zambia</span>
                </div>
                <div className="flex items-center space-x-3 group">
                  <div className="w-8 h-8 rounded-full bg-accent-green/10 flex items-center justify-center group-hover:bg-accent-green/20 transition-colors">
                    <Phone size={16} className="text-accent-green flex-shrink-0" />
                  </div>
                  <span className="text-white/90 group-hover:text-white transition-colors">+260-77-9924-964</span>
                </div>
                <div className="flex items-center space-x-3 group">
                  <div className="w-8 h-8 rounded-full bg-accent-green/10 flex items-center justify-center group-hover:bg-accent-green/20 transition-colors">
                    <Mail size={16} className="text-accent-green flex-shrink-0" />
                  </div>
                  <span className="text-white/90 group-hover:text-white transition-colors">info@dataedge.zm</span>
                </div>
                <div className="flex items-center space-x-3 group">
                  <div className="w-8 h-8 rounded-full bg-accent-green/10 flex items-center justify-center group-hover:bg-accent-green/20 transition-colors">
                    <MessageCircle size={16} className="text-accent-green flex-shrink-0" />
                  </div>
                  <span className="text-white/90 group-hover:text-white transition-colors">WhatsApp: +260-77-9924-964</span>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold mb-3 text-white">Follow Us</h4>
                <div className="flex space-x-3">
                  {[
                    { icon: Facebook, label: "Facebook", color: "text-blue-400" },
                    { icon: Twitter, label: "Twitter", color: "text-sky-400" },
                    { icon: Linkedin, label: "LinkedIn", color: "text-blue-500" },
                    { icon: Instagram, label: "Instagram", color: "text-pink-500" },
                  ].map((social) => (
                      <a
                          key={social.label}
                          href="#"
                          className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all group backdrop-blur-sm"
                          aria-label={social.label}
                      >
                        <social.icon size={18} className={`group-hover:${social.color} transition-colors`} />
                      </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4 text-white">Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                    <li key={service} className="group">
                      <a href="#" className="text-white/80 hover:text-accent-green transition-colors text-sm flex items-center">
                        <span className="w-1 h-1 rounded-full bg-accent-green mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        {service}
                      </a>
                    </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold mb-4 text-white">Company</h4>
              <ul className="space-y-3">
                {company.map((item) => (
                    <li key={item} className="group">
                      <a href="#" className="text-white/80 hover:text-accent-green transition-colors text-sm flex items-center">
                        <span className="w-1 h-1 rounded-full bg-accent-green mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        {item}
                      </a>
                    </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold mb-4 text-white">Resources</h4>
              <ul className="space-y-3">
                {resources.map((resource) => (
                    <li key={resource} className="group">
                      <a href="#" className="text-white/80 hover:text-accent-green transition-colors text-sm flex items-center">
                        <span className="w-1 h-1 rounded-full bg-accent-green mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        {resource}
                      </a>
                    </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 relative z-10">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-white/80">
                <p>&copy; 2025 Data Edge. All rights reserved.</p>
                <div className="flex items-center space-x-4">
                  {legal.slice(0, 3).map((item, index) => (
                      <span key={item} className="flex items-center">
                    <a href="#" className="hover:text-accent-green transition-colors">
                      {item}
                    </a>
                        {index < 2 && <span className="ml-4 text-white/30">•</span>}
                  </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 text-center">
              <p className="text-sm text-white/60">
                Proudly serving clients across Zambia and the African region. Building the future of technology in Africa.
              </p>
            </div>
          </div>
        </div>
      </footer>
  );
};

export default Footer;