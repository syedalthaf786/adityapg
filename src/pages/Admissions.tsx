import PageBanner from "@/components/PageBanner";
import { CheckCircle, FileText, Calendar, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  { step: "01", title: "Check Eligibility", desc: "Ensure you meet the minimum qualification requirements for MBA/MCA programmes." },
  { step: "02", title: "Fill Application", desc: "Complete the online application form with accurate personal and academic details." },
  { step: "03", title: "Submit Documents", desc: "Upload required documents including mark sheets, ID proof, and photographs." },
  { step: "04", title: "Admission Confirmation", desc: "Upon verification, receive your admission letter and complete fee payment." },
];

const eligibility = [
  { programme: "MBA", qualification: "Any Graduate with minimum 50% marks", entrance: "ICET / MAT / CMAT / CAT", duration: "2 Years (4 Semesters)" },
  { programme: "MCA", qualification: "Any Graduate with Mathematics at 10+2 or Graduation level", entrance: "ICET / NIMCET", duration: "2 Years (4 Semesters)" },
];

const faqs = [
  { q: "What is the last date for admissions?", a: "Admissions are open until all seats are filled. We recommend applying early to secure your seat." },
  { q: "Is hostel facility available?", a: "Yes, separate hostel facilities are available for boys and girls with all modern amenities." },
  { q: "Are scholarships available?", a: "Yes, we offer merit-based scholarships and also facilitate government scholarship schemes for eligible students." },
  { q: "What is the fee structure?", a: "Please contact our admissions office at +91 9876543210 for detailed fee structure information." },
];

const Admissions = () => (
  <>
    <PageBanner title="Admissions" breadcrumb="Admissions" />

    {/* Admission Process */}
    <section className="py-16 bg-card">
      <div className="container text-center">
        <h2 className="font-display text-3xl font-bold text-primary mb-2">Admission Process</h2>
        <p className="text-muted-foreground mb-12 max-w-xl mx-auto">Follow these simple steps to secure your admission at Aditya PG College</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.step} className="relative p-6 bg-college-cream rounded-lg">
              <span className="text-5xl font-display font-extrabold text-college-gold/20 absolute top-3 right-4">{s.step}</span>
              <CheckCircle className="w-8 h-8 text-college-gold mb-3" />
              <h4 className="font-display text-lg font-bold text-primary mb-2">{s.title}</h4>
              <p className="text-muted-foreground text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Eligibility */}
    <section className="py-16 bg-college-cream">
      <div className="container">
        <h2 className="font-display text-3xl font-bold text-primary mb-8 text-center">Eligibility Criteria</h2>
        <div className="max-w-4xl mx-auto overflow-x-auto">
          <table className="w-full bg-card rounded-lg shadow-md overflow-hidden">
            <thead>
              <tr className="college-gradient text-primary-foreground">
                <th className="px-6 py-4 text-left font-display">Programme</th>
                <th className="px-6 py-4 text-left font-display">Qualification</th>
                <th className="px-6 py-4 text-left font-display">Entrance Exam</th>
                <th className="px-6 py-4 text-left font-display">Duration</th>
              </tr>
            </thead>
            <tbody>
              {eligibility.map((e) => (
                <tr key={e.programme} className="border-b border-border">
                  <td className="px-6 py-4 font-bold text-primary">{e.programme}</td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{e.qualification}</td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{e.entrance}</td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{e.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    {/* Documents Required */}
    <section className="py-16 bg-card">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-8 h-8 text-college-gold" />
              <h3 className="font-display text-2xl font-bold text-primary">Documents Required</h3>
            </div>
            <ul className="space-y-3 text-muted-foreground">
              {[
                "SSC / 10th Mark Sheet",
                "Intermediate / 12th Mark Sheet",
                "Degree Certificate & Consolidated Marks Memo",
                "Transfer Certificate (TC)",
                "Migration Certificate",
                "ICET / Entrance Exam Score Card",
                "Aadhar Card / ID Proof",
                "Passport Size Photographs (6 nos)",
                "Caste Certificate (if applicable)",
                "Income Certificate",
              ].map((doc) => (
                <li key={doc} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-college-gold shrink-0" />
                  {doc}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-8 h-8 text-college-gold" />
              <h3 className="font-display text-2xl font-bold text-primary">Important Dates</h3>
            </div>
            <div className="space-y-4">
              {[
                { event: "Application Start Date", date: "March 2026" },
                { event: "Last Date for Application", date: "August 2026" },
                { event: "Counselling Dates", date: "July - September 2026" },
                { event: "Classes Commence", date: "September 2026" },
              ].map((d) => (
                <div key={d.event} className="flex justify-between items-center bg-college-cream p-4 rounded-lg">
                  <span className="text-sm font-medium text-foreground">{d.event}</span>
                  <span className="text-sm font-bold text-college-gold">{d.date}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 college-gradient rounded-lg text-center">
              <p className="text-primary-foreground font-display text-lg font-bold mb-2">Apply Now!</p>
              <p className="text-primary-foreground/70 text-sm mb-4">Admissions are in progress for 2026-27</p>
              <Link
                to="/contact"
                className="inline-block bg-college-gold text-college-navy font-bold px-6 py-2.5 rounded hover:brightness-110 transition-all text-sm"
              >
                Contact Admissions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* FAQs */}
    <section className="py-16 bg-college-cream">
      <div className="container max-w-3xl">
        <div className="flex items-center gap-3 justify-center mb-10">
          <HelpCircle className="w-8 h-8 text-college-gold" />
          <h2 className="font-display text-3xl font-bold text-primary">FAQs</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-card rounded-lg p-6 shadow-sm">
              <h4 className="font-display font-bold text-primary mb-2">{faq.q}</h4>
              <p className="text-muted-foreground text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Admissions;
