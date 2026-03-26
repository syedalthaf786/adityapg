import { Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";

const TopBar = () => (
  <div className="college-gradient text-primary-foreground text-sm py-2">
    <div className="container flex flex-wrap justify-between items-center gap-2">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1">
          <Phone className="w-3.5 h-3.5" />
          For Admissions: +91 8008884918
        </span>
        <span className="hidden sm:inline">|</span>
        <span className="hidden sm:inline">College Code: ADTY</span>
      </div>
      <div className="flex items-center gap-3">
        <a href="#" aria-label="Facebook" className="hover:text-college-gold transition-colors"><Facebook className="w-4 h-4" /></a>
        <a href="#" aria-label="LinkedIn" className="hover:text-college-gold transition-colors"><Linkedin className="w-4 h-4" /></a>
        <a href="#" aria-label="Instagram" className="hover:text-college-gold transition-colors"><Instagram className="w-4 h-4" /></a>
      </div>
    </div>
  </div>
);

export default TopBar;
