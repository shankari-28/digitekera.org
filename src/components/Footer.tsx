import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              Digi<span className="text-accent">Tek</span>Era
            </h3>
            <p className="text-primary-foreground/70 font-body leading-relaxed">
              Empowering futures through digital education and world-class event management. DigiTekEra Foundation bridges the gap between learning and industry experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "EduTech", path: "/edutech" },
                { label: "Events", path: "/events" },
                { label: "Contact Us", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:digitekerafoundation@gmail.com" className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors text-sm">
                <Mail className="w-4 h-4 flex-shrink-0" />
                digitekerafoundation@gmail.com
              </a>
              <a href="tel:7397786796" className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors text-sm">
                <Phone className="w-4 h-4 flex-shrink-0" />
                7397 786 796
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/50 text-sm">
          <p>© {new Date().getFullYear()} DigiTekEra Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
