import { GraduationCap, Users, Award, Building } from "lucide-react";

const stats = [
  { icon: GraduationCap, value: "1500+", label: "Alumni" },
  { icon: Users, value: "50+", label: "Expert Faculty" },
  { icon: Award, value: "95%", label: "Placement Rate" },
  { icon: Building, value: "15+", label: "Years of Excellence" },
];

const StatsSection = () => (
  <section className="college-gradient py-14">
    <div className="container">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <stat.icon className="w-10 h-10 text-college-gold mx-auto mb-3" />
            <p className="font-display text-3xl font-bold text-primary-foreground">{stat.value}</p>
            <p className="text-primary-foreground/70 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
