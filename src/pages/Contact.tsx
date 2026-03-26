import { useState } from "react";
import PageBanner from "@/components/PageBanner";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  { icon: MapPin, title: "Address", lines: ["NFC Nagar , Ghatkesar,", "Hyderabad, Telangana - 501301"] },
  { icon: Phone, title: "Phone", lines: ["+91 8008884918", "+91 8008882918"] },
  { icon: Mail, title: "Email", lines: ["info@adityapg.edu.in", "admissions@adityapg.edu.in"] },
  { icon: Clock, title: "Office Hours", lines: ["Mon - Sat: 9:00 AM - 5:00 PM", "Sunday: Closed"] },
];

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent!", description: "Thank you for reaching out. We will contact you soon." });
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <>
      <PageBanner title="Contact Us" breadcrumb="Contact Us" />

      <section className="py-16 bg-card">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold text-primary gold-underline">Get in Touch</h2>
              <p className="mt-8 text-muted-foreground text-sm">
                Have questions about admissions, programmes, or campus facilities? We're here to help!
              </p>
              <div className="space-y-5 mt-6">
                {contactInfo.map((c) => (
                  <div key={c.title} className="flex gap-4">
                    <div className="w-10 h-10 bg-college-gold/10 rounded-lg flex items-center justify-center shrink-0">
                      <c.icon className="w-5 h-5 text-college-gold" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{c.title}</p>
                      {c.lines.map((line) => (
                        <p key={line} className="text-muted-foreground text-sm">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-college-cream rounded-lg p-8">
                <h3 className="font-display text-2xl font-bold text-primary mb-6">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-college-gold/50"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-college-gold/50"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Phone Number</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-college-gold/50"
                        placeholder="+91 9876543210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Subject *</label>
                      <select
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-college-gold/50"
                      >
                        <option value="">Select subject</option>
                        <option value="admissions">Admissions Inquiry</option>
                        <option value="mba">MBA Programme</option>
                        <option value="mca">MCA Programme</option>
                        <option value="placements">Placements</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-college-gold/50 resize-none"
                      placeholder="Write your message here..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-college-gold text-college-navy font-bold px-8 py-3 rounded-lg hover:brightness-110 transition-all"
                  >
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-80 bg-muted">
        <iframe
          title="Aditya PG College Location"
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d190934.71696794408!2d78.35460416855118!3d17.46457763356483!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb767dbffffffd%3A0xf45b5019bf679071!2sMother%20Teresa%20PG%20College!5e0!3m2!1sen!2sin!4v1774515964547!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
};

export default Contact;
