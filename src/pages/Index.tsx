import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Users, Award, ArrowRight, CheckCircle } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroEvents from "@/assets/hero-events.jpg";

const stats = [
  { number: "500+", label: "Students Trained" },
  { number: "50+", label: "Events Managed" },
  { number: "95%", label: "Placement Rate" },
  { number: "3+", label: "Years Experience" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero min-h-[85vh] flex items-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(175_55%_40%/0.15),transparent_60%)]" />
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6 border border-accent/30">
                DigiTekEra Foundation
              </span>
              <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6">
                Empowering Futures Through{" "}
                <span className="text-accent">Digital Innovation</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl leading-relaxed font-body">
                Education with technology & world-class event management — building careers and creating unforgettable experiences.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/edutech"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-accent text-accent-foreground font-heading font-semibold text-sm shadow-elevated hover:shadow-card transition-all duration-300 hover:scale-105"
                >
                  Explore Courses <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-heading font-semibold text-sm hover:bg-primary-foreground/10 transition-all duration-300"
                >
                  Our Events
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-16 z-20 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="bg-card rounded-xl p-6 text-center shadow-elevated"
              >
                <div className="font-heading text-3xl font-bold text-secondary">{stat.number}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeading
            badge="Our Services"
            title="What We Do"
            subtitle="DigiTekEra Foundation serves two dynamic verticals — EduTech and Event Management — delivering excellence in education and experiences."
          />

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            {/* EduTech Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow duration-300"
            >
              <img src="https://media.istockphoto.com/id/1429635007/photo/female-instructor-teaching-mature-adult-students-in-the-classroom.jpg?s=612x612&w=0&k=20&c=Mkj-j8vYpwEZgtj5ErI7S96i7eZipowr2D4tMIw1vyE=" alt="EduTech - Digital education courses" className="w-full h-72 object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
              <div className="absolute bottom-0 p-8">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="w-5 h-5 text-accent" />
                  <span className="text-accent font-semibold text-sm">EduTech</span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-primary-foreground mb-2">Education With Technology</h3>
                <p className="text-primary-foreground/80 text-sm mb-4">Digital Marketing, Digital Influencer & Media Editor certification courses with paid internships.</p>
                <Link
                  to="/edutech"
                  className="inline-flex items-center gap-2 text-accent text-sm font-semibold group-hover:gap-3 transition-all"
                >
                  View Courses <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Events Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow duration-300"
            >
              <img src={heroEvents} alt="Event Management - Corporate events" className="w-full h-72 object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
              <div className="absolute bottom-0 p-8">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-5 h-5 text-accent" />
                  <span className="text-accent font-semibold text-sm">Events</span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-primary-foreground mb-2">Event Management</h3>
                <p className="text-primary-foreground/80 text-sm mb-4">Corporate events, award functions, conferences, and school functions.</p>
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 text-accent text-sm font-semibold group-hover:gap-3 transition-all"
                >
                  Explore Events <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            badge="Why DigiTekEra"
            title="Why Choose Us?"
            subtitle="We combine practical learning with industry experience, ensuring every student and client achieves measurable success."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: GraduationCap, title: "Industry-Led Training", desc: "Courses designed by digital marketing professionals with real-world expertise." },
              { icon: Users, title: "Paid Internships", desc: "Earn while you learn with guaranteed stipend-based live internships." },
              { icon: Calendar, title: "End-to-End Events", desc: "From concept to execution, we deliver flawless event experiences." },
              { icon: Award, title: "Certified Programs", desc: "Receive industry-recognized certifications upon course completion." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-secondary" />
                </div>
                <h4 className="font-heading font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="gradient-hero rounded-2xl p-12 md:p-16 text-center"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Start Your Digital Journey?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
              Whether you want to upskill in digital marketing or plan a world-class event, DigiTekEra Foundation is your trusted partner.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-accent text-accent-foreground font-heading font-semibold shadow-elevated hover:scale-105 transition-transform"
            >
              Get In Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
