import PageBanner from "@/components/PageBanner";
import techFestImg from "@/assets/hero-banner.jpg";
import manageImg from "@/assets/mba-course.jpg";
import sportsImg from "@/assets/mca-course.jpg";
import culturalImg from "@/assets/mba1.jpeg";
import { Building, Dumbbell, Utensils, Wifi, BookOpen, Bus, Shield, Music, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const facilities = [
  { icon: Building, title: "Hostel", desc: "Separate hostel facilities for boys and girls with AC/non-AC rooms, 24/7 security, and warden supervision." },
  { icon: Utensils, title: "Cafeteria", desc: "Hygienic and spacious cafeteria serving nutritious vegetarian and non-vegetarian meals." },
  { icon: Dumbbell, title: "Sports & Gym", desc: "Indoor and outdoor sports facilities including cricket, volleyball, badminton, and a well-equipped gymnasium." },
  { icon: Wifi, title: "Wi-Fi Campus", desc: "Entire campus is Wi-Fi enabled with high-speed internet access for students and faculty." },
  { icon: BookOpen, title: "Library", desc: "Well-stocked library with 10,000+ books, national and international journals, and digital resources." },
  { icon: Bus, title: "Transport", desc: "College bus facility covering major routes across the city for comfortable commuting." },
  { icon: Shield, title: "Security", desc: "Round-the-clock CCTV surveillance and security personnel ensuring a safe campus environment." },
  { icon: Music, title: "Cultural Activities", desc: "Regular cultural events, fests, and celebrations to nurture artistic talents of students." },
];

const events = [
  { title: "Annual Tech Fest - TECHNOVATE", date: "February 2026", desc: "A two-day technology festival featuring coding competitions, hackathons, tech talks, and exhibitions.", image: techFestImg },
  { title: "Management Conclave", date: "March 2026", desc: "Industry leaders share insights on current business trends, leadership, and management strategies.", image: manageImg },
  { title: "Sports Meet - ADITYA CUP", date: "January 2026", desc: "Inter-college sports tournament featuring cricket, volleyball, basketball, and athletics.", image: sportsImg },
  { title: "Cultural Fest - ADITYA UTSAV", date: "December 2025", desc: "Grand cultural celebration with music, dance, drama, and various art competitions.", image: culturalImg },
];

const CampusLife = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 2;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + itemsPerView >= events.length ? 0 : prev + itemsPerView));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - itemsPerView < 0 ? Math.floor((events.length - 1) / itemsPerView) * itemsPerView : prev - itemsPerView));
  };

  const visibleEvents = events.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <>
      <PageBanner title="Campus Life" breadcrumb="Campus Life" />

      <section className="py-16 bg-card">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold text-primary mb-2">Campus Facilities</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
            Our campus provides a vibrant and conducive environment for learning, growth, and overall development.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((f) => (
              <div key={f.title} className="p-6 bg-college-cream rounded-lg hover:shadow-lg transition-shadow text-left">
                <f.icon className="w-10 h-10 text-college-gold mb-4" />
                <h4 className="font-display text-lg font-bold text-primary mb-2">{f.title}</h4>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-college-cream">
        <div className="container">
          <h2 className="font-display text-3xl font-bold text-primary mb-10 text-center">Events & Activities</h2>
          <div className="relative max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {visibleEvents.map((e) => (
                <div key={e.title} className="bg-card rounded-lg p-6 shadow-md border-l-4 border-college-gold">
                  <img src={e.image} alt={e.title} className="w-full h-40 object-cover rounded-md mb-4" />
                  <span className="text-xs font-semibold text-college-gold">{e.date}</span>
                  <h4 className="font-display text-lg font-bold text-primary mt-1 mb-2">{e.title}</h4>
                  <p className="text-muted-foreground text-sm">{e.desc}</p>
                </div>
              ))}
            </div>
            <button 
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-college-gold text-college-navy p-3 rounded-full shadow-lg hover:brightness-110"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-college-gold text-college-navy p-3 rounded-full shadow-lg hover:brightness-110"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 college-gradient">
        <div className="container text-center max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">Student Clubs & Committees</h2>
          <p className="text-primary-foreground/70 mb-8">Join various clubs and committees to enhance your skills beyond academics.</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Coding Club", "Business Club", "Literary Club", "Photography Club", "NSS", "Sports Committee", "Cultural Committee", "Placement Committee"].map((club) => (
              <span key={club} className="px-4 py-2 bg-primary-foreground/10 text-primary-foreground text-sm rounded-full border border-primary-foreground/20">
                {club}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default CampusLife;
