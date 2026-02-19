import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight, Star } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroEvents from "@/assets/hero-events.jpg";
import weddingEvent from "@/assets/wedding-event.jpg";
import corporateEvent from "@/assets/corporate-event.jpg";

const eventTypes = [
  {
    title: "Corporate Events",
    image: corporateEvent,
    desc: "From product launches to annual conferences, we deliver polished corporate experiences that strengthen your brand and engage your audience.",
    features: ["Conferences & Summits", "Product Launches", "Team Building Events", "Gala Dinners"],
  },
  {
    title: "Award Functions",
    image: heroEvents,
    desc: "Grand award ceremonies that celebrate achievement with elegance. Complete stage design, AV production, and seamless coordination.",
    features: ["Stage Design", "AV Production", "Celebrity Management", "Red Carpet Setup"],
  },
  {
    title: "Luxury Weddings",
    image: weddingEvent,
    desc: "Dream weddings brought to life with meticulous planning, exquisite décor, and flawless execution that creates unforgettable memories.",
    features: ["Destination Weddings", "Theme Decoration", "Catering Management", "Entertainment"],
  },
];

const processSteps = [
  { step: "01", title: "Define Objectives", desc: "Clearly define event goals, target audience, and success metrics." },
  { step: "02", title: "Budget & Planning", desc: "Detailed budgeting, timeline creation, and resource allocation." },
  { step: "03", title: "Logistics & Vendors", desc: "Venue selection, vendor coordination, and operational planning." },
  { step: "04", title: "Marketing & Promotion", desc: "Strategic promotion to maximize attendance and engagement." },
  { step: "05", title: "Flawless Execution", desc: "On-site management ensuring every detail runs perfectly." },
  { step: "06", title: "Post-Event Review", desc: "Feedback collection, ROI analysis, and improvement insights." },
];

const Events = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-4 border border-accent/30">
              Event Management
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Creating Unforgettable Experiences
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              From intimate gatherings to grand celebrations, we bring creative vision and flawless execution to every event we manage.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeading
            badge="Our Expertise"
            title="Events We Manage"
            subtitle="Every event is meticulously planned and executed with precision, creativity, and attention to detail."
          />

          <div className="space-y-16">
            {eventTypes.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "md:direction-rtl" : ""}`}
              >
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <img
                    src={event.image}
                    alt={event.title}
                    className="rounded-2xl shadow-elevated w-full h-80 object-cover"
                    loading="lazy"
                  />
                </div>
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">{event.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{event.desc}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {event.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm text-foreground">
                        <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            badge="Our Process"
            title="How We Work"
            subtitle="Our proven 6-step process ensures every event is planned, executed, and reviewed for maximum impact."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-all duration-300"
              >
                <span className="font-heading text-3xl font-bold text-secondary/20">{item.step}</span>
                <h4 className="font-heading font-semibold text-foreground mt-2 mb-2">{item.title}</h4>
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
              Plan Your Next Event With Us
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
              Let's create an event that exceeds expectations and leaves a lasting impression on every attendee.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-accent text-accent-foreground font-heading font-semibold shadow-elevated hover:scale-105 transition-transform"
            >
              Get a Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Events;
