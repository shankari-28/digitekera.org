import { motion } from "framer-motion";
import { Target, Eye, Heart, Users } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import aboutTeam from "@/assets/about-team.jpg";

const About = () => {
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
              About Us
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Bridging Education & Experience
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              DigiTekEra Foundation is committed to empowering individuals with cutting-edge digital skills and delivering exceptional event experiences that leave lasting impressions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Image & Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img src={aboutTeam} alt="DigiTekEra Foundation team" className="rounded-2xl shadow-elevated w-full object-cover" loading="lazy" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Founded with a vision to democratize digital education, DigiTekEra Foundation has been at the forefront of transforming how individuals learn and grow in the digital age. Our certification programs are designed to equip students with practical, industry-ready skills.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Beyond education, we bring the same passion and precision to event management — from grand corporate functions and award ceremonies to luxury weddings and school celebrations. Every event we manage is a testament to our commitment to excellence.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                At DigiTekEra, we don't just teach or plan — we create experiences that transform careers and celebrate milestones.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading badge="Our Foundation" title="Mission, Vision & Values" />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Our Mission",
                desc: "To provide accessible, high-quality digital education with real-world internship experience, empowering individuals to thrive in the digital economy.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                desc: "To be a leading foundation that bridges the gap between digital skill development and industry opportunities, creating a future-ready workforce.",
              },
              {
                icon: Heart,
                title: "Our Values",
                desc: "Innovation, integrity, inclusivity, and excellence drive everything we do — from classroom learning to the grandest event stage.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-8 shadow-card text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
