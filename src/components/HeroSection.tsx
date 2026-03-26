import { useState } from "react";
import heroBanner from "@/assets/video.mp4";
import EnquiryForm from "./EnquiryForm";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

const HeroSection = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="relative h-[500px] md:h-[550px] overflow-hidden">
        <video
          src={heroBanner}
          // alt="Aditya PG College Campus"
          className="w-full h-full object-cover"
          width={1920}
          height={1000}
          autoPlay
          muted
          playsInline
        />

        <div className="absolute inset-0 bg-gradient-to-r  to-college-navy/50 flex items-center">
          <div className="container">
            <div className="max-w-2xl space-y-4">
              <span className="inline-block bg-college-gold text-college-navy font-bold px-4 py-1.5 rounded text-sm tracking-wide uppercase">
                Enroll Now
              </span>
              <h2 className="font-display text-4xl md:text-5xl from-college-dark/100 lg:text-6xl font-extrabold text-primary-foreground leading-tight">
                Admission Open
              </h2>
              <p className="text-xl md:text-2xl text-primary-foreground/90 font-light">
                It's a Matter of Learning!
              </p>
              <p className="text-2xl md:text-3xl font-display font-bold text-college-gold">
                MBA & MCA
              </p>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <button className="inline-block mt-4 bg-college-gold text-college-navy font-bold px-8 py-3 rounded hover:brightness-110 transition-all text-lg cursor-pointer">
                    Apply Now
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <div className="text-center mb-4">
                    <h2 className="text-2xl font-display font-bold text-primary">Enquiry Form</h2>
                    <p className="text-muted-foreground text-sm">Fill in your details and we'll get back to you</p>
                  </div>
                  <EnquiryForm onSuccess={() => setOpen(false)} />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-bar">
        <span className="marquee-text text-sm">
          🎓 Admissions are in Progress :: MBA & MCA :: College Code: ADTY :: Contact: +91 8008884918 :: Approved by AICTE & Affiliated to Osmania University 🎓
        </span>
      </div>
    </>
  );
};

export default HeroSection;
