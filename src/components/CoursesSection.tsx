import mbaCourse from "@/assets/mba1.jpeg";
import mcaCourse from "@/assets/mca1.jpeg";

const courses = [
  {
    title: "MBA",
    subtitle: "Master of Business Administration",
    image: mbaCourse,
    description:
      "A two-year full-time Post Graduate programme focusing on leadership, strategy, marketing, finance, and entrepreneurship.",
  },
  {
    title: "MCA",
    subtitle: "Master of Computer Applications",
    image: mcaCourse,
    description:
      "A two-year full-time Post Graduate programme focusing on software development, data science, AI, and modern technologies.",
  },
];

const CoursesSection = () => (
  <section id="courses" className="py-16 bg-college-cream">
    <div className="container text-center">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">Courses Offered</h2>
      <p className="text-muted-foreground mb-4">MBA / MCA Programme</p>
      <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
        The MBA/MCA programmes offered by the College are two-year full-time Post Graduate programmes
        consisting of four semesters.
      </p>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {courses.map((course) => (
          <div
            key={course.title}
            className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
          >
            <div className="h-57 overflow-hidden">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                width={620}
                height={620}
              />
            </div>
            <div className="p-6 text-left">
              <h3 className="font-display text-2xl font-bold text-primary">{course.title}</h3>
              <p className="text-college-gold font-semibold text-sm mb-3">{course.subtitle}</p>
              <p className="text-muted-foreground text-sm">{course.description}</p>
              <a href="/academics" className="inline-block mt-4 text-sm font-semibold text-college-gold hover:underline">
                Learn More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CoursesSection;
