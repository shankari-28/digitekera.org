import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle, Clock, IndianRupee, Briefcase, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import digitalInfluencer from "@/assets/digital-influencer.jpg";
import digitalMarketing from "@/assets/digital-marketing.jpg";
import mediaEditor from "@/assets/media-editor.jpg";
import edutecBanner from "@/assets/edutecbanner.png";

const courses = [
  {
    title: "Digital Influencer",
    image: digitalInfluencer,
    fees: "₹1,00,000",
    duration: "3 Months Certification + 3 Months Live Internship",
    stipend: "₹15,000/month",
    highlights: [
      "Personal brand building strategies",
      "Content creation & storytelling",
      "Social media growth hacking",
      "Influencer marketing campaigns",
      "Video production & editing",
      "Live project experience",
    ],
    featured: true,
  },
  {
    title: "Digital Marketing",
    image: digitalMarketing,
    fees: "₹50,000",
    duration: "3 Months Certification + 3 Months Live Internship",
    stipend: "₹10,000/month",
    highlights: [
      "SEO & SEM mastery",
      "Social media marketing",
      "Google Ads & Meta Ads",
      "Email marketing automation",
      "Analytics & reporting",
      "Live client projects",
    ],
    featured: false,
  },
  {
    title: "Media Editor",
    image: mediaEditor,
    fees: "₹30,000",
    duration: "3 Months Certification + 3 Months Live Internship",
    stipend: "₹6,000/month",
    highlights: [
      "Video editing (Premiere Pro)",
      "Motion graphics (After Effects)",
      "Photo editing & retouching",
      "Audio editing & mixing",
      "Color grading techniques",
      "Portfolio development",
    ],
    featured: false,
  },
];

const EduTech = () => {
  return (
    <Layout>
      {/* Hero */}
      <section
        className="py-20"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0.15) 100%), url(${edutecBanner})`,
          backgroundSize: "cover",
          backgroundPosition: "center 70%",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-4 border border-accent/30">
              EduTech
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Education With Technology
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Industry-recognized certification courses with guaranteed paid internships. Learn from experts, work on live projects, and kickstart your digital career.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeading
            badge="Our Courses"
            title="Certification Programs"
            subtitle="Each course includes hands-on training, industry mentorship, and a paid live internship to give you real-world experience."
          />

          <div className="grid lg:grid-cols-3 gap-8">
            {courses.map((course, i) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 bg-card ${
                  course.featured ? "ring-2 ring-accent relative" : ""
                }`}
              >
                {course.featured && (
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full gradient-accent text-accent-foreground text-xs font-bold">
                    Most Popular
                  </div>
                )}
                <img src={course.image} alt={`${course.title} course`} className="w-full h-52 object-cover" loading="lazy" />
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-foreground mb-4">{course.title}</h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm">
                      <IndianRupee className="w-4 h-4 text-secondary flex-shrink-0" />
                      <span className="text-foreground font-semibold">{course.fees}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Clock className="w-4 h-4 text-secondary flex-shrink-0" />
                      <span className="text-muted-foreground">{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Briefcase className="w-4 h-4 text-secondary flex-shrink-0" />
                      <span className="text-accent font-semibold">Stipend: {course.stipend}</span>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4">
                    <h4 className="text-sm font-semibold text-foreground mb-3">What You'll Learn</h4>
                    <ul className="space-y-2">
                      {course.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/contact"
                    className={`mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-heading font-semibold text-sm transition-all duration-300 hover:scale-[1.02] ${
                      course.featured
                        ? "gradient-accent text-accent-foreground shadow-elevated"
                        : "bg-primary text-primary-foreground"
                    }`}
                  >
                    Enroll Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship info */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            badge="Earn While You Learn"
            title="Paid Live Internship"
            subtitle="Every course includes a 3-month live internship where you work on real projects with actual clients."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Real Client Projects", desc: "Work on campaigns and projects for actual businesses and brands." },
              { title: "Monthly Stipend", desc: "Earn a stipend throughout your internship period while building your portfolio." },
              { title: "Industry Mentorship", desc: "Get guided by experienced professionals who help shape your career path." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-card"
              >
                <h4 className="font-heading font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EduTech;
