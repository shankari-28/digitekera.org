import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import facebookIcon from "@/assets/facebook.png";
import instagramIcon from "@/assets/instagram.png";
import threadsIcon from "@/assets/threads.png";
import youtubeIcon from "@/assets/youtube.png";
import twitterIcon from "@/assets/twitter.png";
import linkedinIcon from "@/assets/linkedin.png";
import telegramIcon from "@/assets/telegram.png";
import whatsappIcon from "@/assets/whatsapp.png";
import nitiLogo from "@/assets/niti.png";
import msmeLogo from "@/assets/msme.png";
import isoLogo from "@/assets/iso.png";
import cashfreeLogo from "@/assets/cashfree.png";

const Footer = () => {
  return (
    <footer className="gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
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

          {/* Socials */}
          <div className="-ml-20">
            <h4 className="font-heading text-lg font-semibold mb-4">Follow Us</h4>
            <div className="grid grid-cols-4 gap-3 w-fit">
              <a href="https://www.facebook.com/digitekera" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src={facebookIcon} alt="Facebook" className="h-12 object-contain" />
              </a>
              <a href="https://www.instagram.com/digitekera" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src={instagramIcon} alt="Instagram" className="h-12 object-contain" />
              </a>
              <a href="https://www.threads.com/@digitekera" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src={threadsIcon} alt="Threads" className="h-12 object-contain" />
              </a>
              <a href="https://www.youtube.com/@digitekera" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src={youtubeIcon} alt="YouTube" className="h-12 object-contain" />
              </a>
              <a href="https://x.com/digitekera" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src={twitterIcon} alt="Twitter" className="h-12 object-contain" />
              </a>
              <a href="https://www.linkedin.com/company/digitekera" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src={linkedinIcon} alt="LinkedIn" className="h-12 object-contain" />
              </a>
              <a href="https://t.me/digitekera" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src={telegramIcon} alt="Telegram" className="h-12 object-contain" />
              </a>
              <a href="https://whatsapp.com/channel/0029Vb6vTWd9xVJX8dgPBn40" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src={whatsappIcon} alt="WhatsApp" className="h-12 object-contain" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3 mb-6">
              <a href="mailto:digitekerafoundation@gmail.com" className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors text-sm">
                <Mail className="w-4 h-4 flex-shrink-0" />
                digitekerafoundation@gmail.com
              </a>
              <a href="tel:7397786796" className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors text-sm">
                <Phone className="w-4 h-4 flex-shrink-0" />
                7397 786 796
              </a>
            </div>
            
            {/* Logos */}
            <div className="flex gap-3 flex-wrap">
              <img src={nitiLogo} alt="NITI" className="h-12 object-contain" />
              <img src={msmeLogo} alt="MSME" className="h-12 object-contain" />
              <img src={isoLogo} alt="ISO" className="h-12 object-contain" />
              <img src={cashfreeLogo} alt="Cashfree" className="h-12 object-contain" />
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="text-center text-primary-foreground/50 text-sm mb-6">
            <p>© {new Date().getFullYear()} DigiTekEra Foundation. All rights reserved.</p>
          </div>
          
          {/* Legal Links */}
          <div className="border-t border-primary-foreground/20 pt-6 flex flex-wrap justify-center gap-6">
            <Link
              to="/legal#privacy"
              className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
            >
              Privacy Policy
            </Link>
            <Link
              to="/legal#terms"
              className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
            >
              Terms & Conditions
            </Link>
            <Link
              to="/legal#disclaimer"
              className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
            >
              Disclaimer
            </Link>
            <Link
              to="/legal#refund"
              className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
