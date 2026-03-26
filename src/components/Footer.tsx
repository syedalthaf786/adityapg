import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";

const quickLinks = [
  { label: "About Us", to: "/about" },
  { label: "MBA", to: "/academics" },
  { label: "MCA", to: "/academics" },
  { label: "Admissions", to: "/admissions" },
  { label: "Placements", to: "/placements" },
  { label: "Contact Us", to: "/contact" },
];

const Footer = () => (
  <footer className="bg-college-dark text-primary-foreground">
    <div className="container py-12">
      <div className="grid md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-display text-xl font-bold mb-1 gold-underline">Reach Us</h3>
          <ul className="mt-8 space-y-3 text-sm text-primary-foreground/80">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-college-gold shrink-0" />
              NFC Nagar , Ghatkesar ,Hydearabad, Telangana - 501301
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-college-gold shrink-0" />
              +91 8008884918/2918
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-college-gold shrink-0" />
              info@adityapg.edu.in
            </li>
          </ul>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Facebook" className="text-primary-foreground/60 hover:text-college-gold transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" aria-label="LinkedIn" className="text-primary-foreground/60 hover:text-college-gold transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" aria-label="Instagram" className="text-primary-foreground/60 hover:text-college-gold transition-colors"><Instagram className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold mb-1 gold-underline">Quick Links</h3>
          <ul className="mt-8 space-y-2 text-sm text-primary-foreground/80">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="hover:text-college-gold transition-colors">→ {link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
<div>
          <h3 className="font-display text-xl font-bold mb-1 gold-underline">Important Links</h3>
          <ul className="mt-8 space-y-2 text-sm text-primary-foreground/80">
            {["NACC", "NIRF", "AICTE", "OU"].map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-college-gold transition-colors">→ {link}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold mb-1 gold-underline">Useful Links</h3>
          <ul className="mt-8 space-y-2 text-sm text-primary-foreground/80">
            {["University Website", "University Notifications", "AICTE Website", "AICTE Scholarship Schemes"].map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-college-gold transition-colors">→ {link}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
    <div className="border-t border-primary-foreground/10 py-4">
      <p className="text-center text-xs text-primary-foreground/50">
        ©2026. Aditya PG College, All Rights Reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
