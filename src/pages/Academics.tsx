import PageBanner from "@/components/PageBanner";
import { Button } from "@/components/ui/button";
import mbaCourse from "@/assets/mba1.jpeg";
import mcaCourse from "@/assets/mca1.jpeg";
import libraryImg from "@/assets/library.jpg";
import labImg from "@/assets/computerlab.jpg";
import classroomImg from "@/assets/smart class rooms.jpeg";
import researchImg from "@/assets/research.jpg";
import { BookOpen, Clock, GraduationCap, Briefcase, FileText, Download } from "lucide-react";

const programmes = [
  {
    title: "MBA",
    subtitle: "Master of Business Administration",
    image: mbaCourse,
    duration: "2 Years (4 Semesters)",
    eligibility: "Any Graduate with 50% marks",
    specializations: ["Marketing", "Finance", "Human Resources", "Information Technology"],
    description: "The MBA programme is designed to develop competent management professionals with strong analytical, decision-making, and leadership skills. The curriculum integrates theoretical knowledge with practical applications through case studies, industry projects, and internships.",
    highlights: [
      "Industry-oriented curriculum updated regularly",
      "Guest lectures by corporate leaders",
      "Summer internship with leading organizations",
      "Live projects and case study methodology",
      "Personality development & soft skills training",
    ],
    // syllabus: [
    //   { semester: "Semester I", subjects: ["Management Principles", "Organizational Behavior", "Business Economics", "Quantitative Techniques", "Financial Accounting"] },
    //   { semester: "Semester II", subjects: ["Marketing Management", "Financial Management", "Human Resource Management", "Operations Research", "Business Communication"] },
    //   { semester: "Semester III", subjects: ["Strategic Management", "Business Ethics", "Elective I", "Elective II", "Summer Internship Project"] },
    //   { semester: "Semester IV", subjects: ["Business Policy", "Elective III", "Elective IV", "Major Project", "Comprehensive Viva"] },
    // ],
    prevQuestions: "/docs/mba-previous-questions.pdf",
  },
  {
    title: "MCA",
    subtitle: "Master of Computer Applications",
    image: mcaCourse,
    duration: "2 Years (4 Semesters)",
    eligibility: "Any Graduate with Maths at 10+2 / Graduation",
    specializations: ["Software Engineering", "Data Science", "Cloud Computing", "Artificial Intelligence"],
    description: "The MCA programme is designed to produce skilled IT professionals equipped with latest technologies. Students gain expertise in software development, database management, networking, and emerging technologies through hands-on training.",
    highlights: [
      "Well-equipped computer labs with latest software",
      "Hands-on training in cutting-edge technologies",
      "Industry certification programs",
      "Hackathons and coding competitions",
      "Real-world project development experience",
    ],
    // syllabus: [
    //   { semester: "Semester I", subjects: ["Computer Fundamentals", "C Programming", "Discrete Mathematics", "Digital Electronics", "Internet Fundamentals"] },
    //   { semester: "Semester II", subjects: ["Data Structures", "Operating Systems", "Database Management Systems", "Object Oriented Programming", "Software Engineering"] },
    //   { semester: "Semester III", subjects: ["Java Programming", "Computer Networks", "Web Technologies", "Python Programming", "Mini Project"] },
    //   { semester: "Semester IV", subjects: ["Cloud Computing", "Artificial Intelligence", "Major Project", "Comprehensive Viva", "Elective"] },
    // ],
    prevQuestions: "/docs/mca-previous-questions.pdf",
  },
];

const Academics = () => (
  <>
    <PageBanner title="Academics" breadcrumb="Academics" />

    <section className="py-16 bg-card">
      <div className="container text-center">
        <h2 className="font-display text-3xl font-bold text-primary mb-2">Our Programmes</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-14">
          We offer two-year full-time Post Graduate programmes designed to meet industry standards and produce competent professionals.
        </p>
      </div>
    </section>

    {programmes.map((prog, i) => (
      <section key={prog.title} className={`py-16 ${i % 2 === 0 ? "bg-college-cream" : "bg-card"}`}>
        <div className="container">
          <div className={`grid md:grid-cols-2 gap-12 items-start ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
            <div className={i % 2 !== 0 ? "md:order-2" : ""}>
              <img
                src={prog.image}
                alt={prog.title}
                className="w-full h-full object-cover rounded-lg shadow-lg"
                loading="lazy"
                width={640}
                height={640}
              />
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-2 bg-card p-3 rounded-lg shadow-sm">
                  <Clock className="w-5 h-5 text-college-gold shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="text-sm font-semibold text-foreground">{prog.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-card p-3 rounded-lg shadow-sm">
                  <GraduationCap className="w-5 h-5 text-college-gold shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Eligibility</p>
                    <p className="text-sm font-semibold text-foreground">{prog.eligibility}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={i % 2 !== 0 ? "md:order-1" : ""}>
              <p className="text-college-gold font-semibold text-sm mb-1">{prog.subtitle}</p>
              <h3 className="font-display text-3xl font-bold text-primary mb-4 gold-underline">{prog.title}</h3>
              <p className="mt-8 text-muted-foreground leading-relaxed mb-6">{prog.description}</p>

              <h4 className="font-display text-lg font-bold text-primary mb-3 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-college-gold" /> Specializations
              </h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {prog.specializations.map((s) => (
                  <span key={s} className="px-3 py-1 bg-college-gold/10 text-college-gold text-xs font-semibold rounded-full border border-college-gold/20">
                    {s}
                  </span>
                ))}
              </div>

              <h4 className="font-display text-lg font-bold text-primary mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-college-gold" /> Programme Highlights
              </h4>
              <ul className="space-y-2">
                {prog.highlights.map((h) => (
                  <li key={h} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-college-gold mt-1">✓</span> {h}
                  </li>
                ))}
              </ul>

              {/* Syllabus Section */}
              <div className="mt-8">
                <h4 className="font-display text-lg font-bold text-primary mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-college-gold" /> Syllabus
                </h4>
                             </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mt-6">
                <Button variant="outline" className="border-college-gold text-college-gold hover:bg-college-gold hover:text-college-navy">
                  <Download className="w-4 h-4 mr-2" /> Download Syllabus
                </Button>
                <Button className="bg-college-gold text-college-navy hover:brightness-110">
                  <FileText className="w-4 h-4 mr-2" /> Previous Questions
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    ))}

    {/* Facilities */}
    <section className="py-16 college-gradient">
      <div className="container text-center">
        <h2 className="font-display text-3xl font-bold text-primary-foreground mb-10">Academic Facilities</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Digital Library", desc: "10,000+ books, journals, and e-resources", image: libraryImg },
            { title: "Computer Labs", desc: "300+ systems with latest software and internet", image: labImg },
            { title: "Smart Classrooms", desc: "ICT-enabled classrooms with projectors", image: classroomImg },
            { title: "Research Center", desc: "Dedicated space for research and development", image: researchImg },
          ].map((f) => (
            <div key={f.title} className="bg-primary-foreground/10 rounded-lg p-6 backdrop-blur-sm">
              <img src={f.image} alt={f.title} className="w-full h-32 object-cover rounded-md mb-4" />
              <h4 className="font-display text-lg font-bold text-primary-foreground mb-2">{f.title}</h4>
              <p className="text-primary-foreground/70 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Academics;
