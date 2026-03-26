import { ReactNode } from "react";
import { Link } from "react-router-dom";

const PageBanner = ({ title, breadcrumb }: { title: string; breadcrumb: string }) => (
  <div className="college-gradient py-14">
    <div className="container text-center">
      <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">{title}</h1>
      <p className="text-primary-foreground/60 mt-2 text-sm">
        <Link to="/" className="hover:text-college-gold transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-college-gold">{breadcrumb}</span>
      </p>
    </div>
  </div>
);

export default PageBanner;
