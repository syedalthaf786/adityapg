import collegeLogo from "@/assets/logo.png";

const AboutSection = () => (
  <section id="about" className="py-16 bg-card">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-college-gold font-semibold mb-2">Welcome to</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-6 gold-underline">
            ADITYA PG COLLEGE
          </h2>
          <div className="mt-10 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              ADITYA PG COLLEGE is a premier Educational institution, established with a vision to provide
              world-class education in Management and Computer Applications. Spread over a sprawling campus,
              the college is well connected by public transport from every corner of the city.
            </p>
            <p>
              ADITYA PG COLLEGE is affiliated to the University and approved by AICTE at the Central level.
              The college strives towards excellence by imparting essential technical, managerial skills as well
              as a holistic approach towards grooming the students into responsible, worthy citizens of the future.
            </p>
            <a href="#" className="inline-block mt-4 text-college-gold font-semibold hover:underline">
              Read More →
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <img
            src={collegeLogo}
            alt="Aditya PG College Logo"
            className="w-64 h-64 object-contain drop-shadow-lg"
            loading="lazy"
            width={512}
            height={512}
          />
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
