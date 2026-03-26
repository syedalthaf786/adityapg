import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import collegeLogo from "@/assets/logo.png";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Admissions", to: "/admissions" },
  { label: "Academics", to: "/academics" },
  { label: "Campus Life", to: "/campus-life" },
  { label: "Placements", to: "/placements" },
  { label: "Contact Us", to: "/contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="bg-card shadow-md sticky top-0 z-50">
      <div className="container flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src={collegeLogo} alt="Aditya PG College" className="h-16 w-14 object-contain" />
          <div>
            <span className="font-display text-xl font-bold text-primary leading-tight block">ADITYA PG COLLEGE</span>
            <span className="text-xs text-muted-foreground">Approved by AICTE &amp; Affiliated to Osmania University</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`px-3 py-2 text-sm font-semibold transition-colors ${
                location.pathname === item.to
                  ? "text-college-gold"
                  : "text-foreground hover:text-college-gold"
              }`}
            >
              {item.label.toUpperCase()}
            </Link>
          ))}
        </nav>

        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t bg-card pb-4">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`block px-6 py-3 text-sm font-semibold transition-colors ${
                location.pathname === item.to
                  ? "text-college-gold bg-muted"
                  : "text-foreground hover:bg-muted"
              }`}
              onClick={() => setOpen(false)}
            >
              {item.label.toUpperCase()}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
