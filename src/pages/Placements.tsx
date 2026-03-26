import { useState } from "react";
import StatsSection from "@/components/StatsSection";
import heroBannerImg from "@/assets/placements/1.jpg";
import mbaImg from "@/assets/placements/2.jpg";
import mcaImg from "@/assets/placements/3.jpg";
import student1Img from "@/assets/mba1.jpeg";
import student2Img from "@/assets/mca1.jpeg";
import tcs from "@/assets/company/tcs.png";
import infosys from "@/assets/company/2.jpg";
import wipro from "@/assets/company/3.png";
import hcl from "@/assets/company/4.png";
import tech from "@/assets/company/5.png";
import cognizant from "@/assets/company/6.png";
import deloite from "@/assets/company/7.svg";
import Accenture from "@/assets/company/9.png";
import Capgemini from "@/assets/company/10.png";
import Amazon from "@/assets/company/11.png";
import IBM from "@/assets/company/12.png";
import Oracle from "@/assets/company/13.jpg";
import Mindtree from "@/assets/company/13.png";
import Hexaware from "@/assets/company/14.png";
import Mphasis from "@/assets/company/15.svg";
import HDFCBank from "@/assets/company/16.jpg";
import ICICIBank from "@/assets/company/17.png";
import AxisBank from "@/assets/company/18.png";
import { TrendingUp, Building2, Users, Star, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

const carouselImages = [
  { src: heroBannerImg, alt: "Campus Placement Drive" },
  { src: mbaImg, alt: "Corporate Training Session" },
  { src: mcaImg, alt: "Tech Interview Preparation" },
];

const recruiters = [
  { name: "TCS", logo: tcs },
  { name: "Infosys", logo: infosys },
  { name: "Wipro", logo: wipro },
  { name: "HCL Technologies", logo: hcl },
  { name: "Tech Mahindra", logo: tech },
  { name: "Cognizant", logo: cognizant },
  { name: "Deloitte", logo: deloite },
  { name: "Accenture", logo:Accenture },
  { name: "Capgemini", logo: Capgemini },
  { name: "Amazon", logo: Amazon },
  { name: "IBM", logo: IBM },
  { name: "Oracle", logo: Oracle },
  { name: "Mindtree", logo: Mindtree },
  { name: "Hexaware", logo: Hexaware },
  { name: "Mphasis", logo: Mphasis },
  { name: "HDFC Bank", logo: HDFCBank },
  { name: "ICICI Bank", logo: ICICIBank },
  { name: "Axis Bank", logo: AxisBank },
];

const placementHighlights = [
  { icon: TrendingUp, title: "Highest Package", value: "₹12 LPA", desc: "Top package offered in campus placements" },
  { icon: Building2, title: "Recruiting Companies", value: "50+", desc: "Leading companies visit for campus recruitment" },
  { icon: Users, title: "Students Placed", value: "95%", desc: "Consistent placement rate over the years" },
  { icon: Star, title: "Average Package", value: "₹5.5 LPA", desc: "Average salary package for our graduates" },
];

const testimonials = [
  { name: "Priya Sharma", batch: "MBA 2024", company: "Deloitte", quote: "Aditya PG College provided me with excellent exposure and training. The placement cell worked tirelessly to connect us with top companies.", image: student1Img, video: null },
  { name: "Rahul Kumar", batch: "MCA 2024", company: "TCS", quote: "The technical training and soft skills development at Aditya PG College gave me the confidence to crack interviews at top IT companies.", image: student2Img, video: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { name: "Sneha Reddy", batch: "MBA 2023", company: "HDFC Bank", quote: "The industry-oriented curriculum and mock interview sessions were extremely helpful in securing my dream job.", image: student1Img, video: null },
];

const Placements = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  return (
    <>
      {/* Banner Carousel */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={carouselImages[currentIndex].src} 
            alt={carouselImages[currentIndex].alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-college-navy/70" />
        </div>
        
        <div className="relative container h-full flex flex-col justify-center items-center text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Training & Placements
          </h1>
          <p className="text-primary-foreground/80 text-sm">
            <Link to="/" className="hover:text-college-gold transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-college-gold">Placements</span>
          </p>
        </div>

        {/* Navigation Buttons */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-college-gold/80 text-college-navy p-3 rounded-full shadow-lg hover:bg-college-gold transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-college-gold/80 text-college-navy p-3 rounded-full shadow-lg hover:bg-college-gold transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {carouselImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-colors ${
                idx === currentIndex ? "bg-college-gold" : "bg-primary-foreground/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Highlights */}
      <section className="py-16 bg-card">
        <div className="container">
          <h2 className="font-display text-3xl font-bold text-primary mb-10 text-center">Placement Highlights</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {placementHighlights.map((h) => (
              <div key={h.title} className="text-center p-6 bg-college-cream rounded-lg">
                <h.icon className="w-10 h-10 text-college-gold mx-auto mb-3" />
                <p className="font-display text-3xl font-bold text-primary">{h.value}</p>
                <p className="font-semibold text-foreground text-sm mt-1">{h.title}</p>
                <p className="text-muted-foreground text-xs mt-1">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Training */}
      <section className="py-16 bg-card">
        <div className="container max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-primary mb-6 text-center">Training Programs</h2>
          <p className="text-muted-foreground text-center mb-10 max-w-2xl mx-auto">
            Our dedicated Training & Placement cell organizes comprehensive training programs throughout the academic year.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Aptitude Training", desc: "Quantitative aptitude, logical reasoning, and verbal ability training by expert trainers." },
              { title: "Technical Training", desc: "Programming languages, databases, web technologies, and emerging tech stacks." },
              { title: "Soft Skills", desc: "Communication skills, group discussions, presentation skills, and business etiquette." },
              { title: "Mock Interviews", desc: "Regular mock interviews conducted by HR professionals from leading companies." },
              { title: "Resume Building", desc: "Professional resume writing workshops and LinkedIn profile optimization sessions." },
              { title: "Industry Certifications", desc: "Facilitation of industry-recognized certifications from Microsoft, AWS, Google, and more." },
            ].map((t) => (
              <div key={t.title} className="flex gap-4 p-4 bg-college-cream rounded-lg">
                <div className="w-1 bg-college-gold rounded-full shrink-0" />
                <div>
                  <h4 className="font-display font-bold text-primary mb-1">{t.title}</h4>
                  <p className="text-muted-foreground text-sm">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruiters */}
      <section className="py-16 bg-college-cream">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold text-primary mb-10">Our Recruiters</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {recruiters.map((r) => (
              <div key={r.name} className="bg-card rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow flex items-center justify-center">
                <img src={r.logo} alt={r.name} className="w-full h-12 object-contain grayscale hover:grayscale-0 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-card">
        <div className="container">
          <h2 className="font-display text-3xl font-bold text-primary mb-10 text-center">Student Testimonials</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <div key={t.name} className="p-6 bg-college-cream rounded-lg">
                {t.video ? (
                  <div className="relative mb-4 rounded-lg overflow-hidden">
                    <iframe
                      src={t.video}
                      title={`${t.name} video testimonial`}
                      className="w-full aspect-video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="relative mb-4 rounded-lg overflow-hidden">
                    <img src={t.image} alt={t.name} className="w-full h-48 object-cover" />
                    {t.video && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <Play className="w-12 h-12 text-white" />
                      </div>
                    )}
                  </div>
                )}
                <p className="text-muted-foreground text-sm italic mb-4">"{t.quote}"</p>
                <p className="font-display font-bold text-primary">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.batch} • Placed at {t.company}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Placements;
