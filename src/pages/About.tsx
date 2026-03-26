import collegeLogo from "@/assets/logo.png";
import heroBannerImg from "@/assets/campus/1.jpg";
import mbaImg from "@/assets/campus/2.jpg";
import mcaImg from "@/assets/campus/3.jpg";

import { useState } from "react";
import { Link } from "react-router-dom";
import { Target, Eye, BookOpen, Users, Award, Lightbulb, ChevronLeft, ChevronRight } from "lucide-react";

const values = [
  { icon: BookOpen, title: "Academic Excellence", desc: "Rigorous curriculum designed to meet industry demands and academic standards." },
  { icon: Users, title: "Holistic Development", desc: "Nurturing well-rounded individuals through co-curricular and extracurricular activities." },
  { icon: Award, title: "Industry Readiness", desc: "Preparing students with practical skills and industry exposure for career success." },
  { icon: Lightbulb, title: "Innovation", desc: "Encouraging creative thinking and research-driven learning approaches." },
];
const carouselImages = [
  { src: heroBannerImg, alt: "Campus Placement Drive" },
  { src: mbaImg, alt: "Corporate Training Session" },
  { src: mcaImg, alt: "Tech Interview Preparation" },
];
const About = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  return (
    <>
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={carouselImages[currentIndex].src} 
            alt={carouselImages[currentIndex].alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 " />
        </div>
        
        <div className="relative container h-full flex flex-col justify-center items-center text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            About Us
          </h1>
          <p className="text-primary-foreground/80 text-sm">
            <Link to="/" className="hover:text-college-gold transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-college-gold">About</span>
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

      <section className="py-16 bg-card">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-college-gold font-semibold mb-2">Who We Are</p>
              <h2 className="font-display text-3xl font-bold text-primary mb-6 gold-underline">
                About Aditya PG College
              </h2>
              <div className="mt-10 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  ADITYA PG COLLEGE is a premier Educational institution, established with a vision to provide
                  world-class education in Management and Computer Applications. Spread over a sprawling campus,
                  the college is well connected by public transport from every corner of the city.
                </p>
                <p>
                  The college is affiliated to the University and approved by AICTE at the Central level.
                  We strive towards excellence by imparting essential technical, managerial skills as well
                  as a holistic approach towards grooming students into responsible, worthy citizens of the future.
                </p>
                <p>
                  With state-of-the-art infrastructure, experienced faculty, and a strong focus on placements,
                  Aditya PG College has emerged as one of the most sought-after institutions in the region
                  for post-graduate education.
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <img src={collegeLogo} alt="Aditya PG College" className="w-64 h-64 object-contain drop-shadow-lg" loading="lazy" width={512} height={512} />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-college-cream">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-card rounded-lg p-8 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-8 h-8 text-college-gold" />
                <h3 className="font-display text-2xl font-bold text-primary">Our Vision</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To be a nationally recognized institution of higher learning, committed to providing quality education,
                fostering innovation, and producing industry-ready professionals who contribute meaningfully to society.
              </p>
            </div>
            <div className="bg-card rounded-lg p-8 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-8 h-8 text-college-gold" />
                <h3 className="font-display text-2xl font-bold text-primary">Our Mission</h3>
              </div>
              <ul className="text-muted-foreground leading-relaxed space-y-2">
                <li>• To impart quality education through innovative teaching methodologies</li>
                <li>• To develop industry-relevant skills and competencies in students</li>
                <li>• To foster research, creativity, and entrepreneurial thinking</li>
                <li>• To build strong industry-academia partnerships for better placements</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-card">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold text-primary mb-10">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="p-6 rounded-lg bg-college-cream hover:shadow-lg transition-shadow">
                <v.icon className="w-10 h-10 text-college-gold mx-auto mb-4" />
                <h4 className="font-display text-lg font-bold text-primary mb-2">{v.title}</h4>
                <p className="text-muted-foreground text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  </>
)};

export default About;
