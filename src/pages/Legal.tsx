import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

const Legal = () => {
  const sections = [
    { id: "privacy", label: "Privacy Policy" },
    { id: "terms", label: "Terms & Conditions" },
    { id: "disclaimer", label: "Disclaimer" },
    { id: "refund", label: "Refund Policy" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero min-h-[50vh] flex items-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(175_55%_40%/0.15),transparent_60%)]" />
        <div className="container mx-auto px-4 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Legal Information
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl">
              Privacy policies, terms & conditions, disclaimers, and refund information for Digitekera Foundation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sticky Navigation */}
      <div className="sticky top-[73px] bg-background/95 backdrop-blur-sm border-b border-border z-40">
        <div className="container mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto py-4">
            {sections.map((section) => (
              <Link
                key={section.id}
                to={`#${section.id}`}
                className="whitespace-nowrap px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:text-accent text-muted-foreground hover:bg-accent/10"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById(section.id);
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                {section.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        {/* Privacy Policy */}
        <section id="privacy" className="mb-16 scroll-mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl font-bold text-foreground mb-2">
              DIGITEKERA FOUNDATION
            </h2>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
              PRIVACY POLICY
            </h3>
            <p className="text-muted-foreground mb-4">
              <strong>Effective Date: 26-02-2026</strong>
            </p>

            <p className="text-foreground mb-6 leading-relaxed">
              Digitekera Foundation ("Foundation", "we", "our", or "us") is a Section 8 registered company engaged in Education with Technology, offering online and offline training programs in Digital Influencing, Digital Marketing, and Media Editing, along with Event Management services including Corporate Events and Award Functions.
            </p>

            <p className="text-foreground mb-6 leading-relaxed">
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, enroll in our courses, attend our events, or interact with our services.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              1.1 Information We Collect
            </h4>
            <p className="text-foreground mb-4">We may collect the following information:</p>
            <ul className="list-disc list-inside space-y-2 text-foreground mb-6 ml-4">
              <li>Personal details (Name, Email, Phone Number, Address)</li>
              <li>Educational and professional information</li>
              <li>Payment and transaction details</li>
              <li>Course participation records</li>
              <li>Internship performance data</li>
              <li>Event participation details</li>
              <li>Technical information such as IP address, browser, device type</li>
            </ul>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              1.2 How We Use Information
            </h4>
            <p className="text-foreground mb-4">We use collected information to:</p>
            <ul className="list-disc list-inside space-y-2 text-foreground mb-6 ml-4">
              <li>Process course registrations and event bookings</li>
              <li>Deliver training and internship programs</li>
              <li>Provide certification and internship documentation</li>
              <li>Facilitate stipend disbursement during internship</li>
              <li>Communicate updates, schedules, and announcements</li>
              <li>Improve our services and training quality</li>
              <li>Maintain internal records and compliance</li>
            </ul>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              1.3 Information Sharing
            </h4>
            <p className="text-foreground mb-4">We do not sell personal information. Information may be shared with:</p>
            <ul className="list-disc list-inside space-y-2 text-foreground mb-6 ml-4">
              <li>Payment gateways</li>
              <li>Internship or employment partner entity Digitekera Solutions Pvt Ltd</li>
              <li>Regulatory authorities when legally required</li>
              <li>Technology and service providers supporting operations</li>
            </ul>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              1.4 Data Security
            </h4>
            <p className="text-foreground mb-6">
              We implement reasonable administrative and technical safeguards to protect user data. However, no digital transmission is completely secure.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              1.5 Data Retention
            </h4>
            <p className="text-foreground mb-6">
              We retain data for operational, legal, and academic record purposes as required.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              1.6 User Rights
            </h4>
            <p className="text-foreground mb-6">
              Users may request correction or update of their information by contacting us.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              1.7 Changes to Policy
            </h4>
            <p className="text-foreground mb-6">
              We reserve the right to update this policy at any time.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              1.8 Contact
            </h4>
            <div className="text-foreground space-y-2 mb-6">
              <p className="font-semibold">Digitekera Foundation</p>
              <p>DigiTekEra Solutions Pvt. Ltd.</p>
              <p>DigiTekEra Foundation</p>
              <p className="mt-4">
                <strong>Email:</strong> <br />
                digitekerasolutions@gmail.com<br />
                digitekerafoundation@gmail.com<br />
                info@digitekera.com
              </p>
              <p className="mt-2">
                <strong>Website:</strong> <br />
                www.digitekera.com<br />
                www.digitekera.org
              </p>
              <p className="mt-2">
                <strong>Phone:</strong> +91-7397 786 796
              </p>
            </div>
          </motion.div>
        </section>

        <hr className="my-16 border-border" />

        {/* Terms & Conditions */}
        <section id="terms" className="mb-16 scroll-mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl font-bold text-foreground mb-2">
              DIGITEKERA FOUNDATION
            </h2>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
              TERMS AND CONDITIONS
            </h3>
            <p className="text-muted-foreground mb-6">
              <strong>Effective Date: 26-02-2026</strong>
            </p>

            <p className="text-foreground mb-6 leading-relaxed">
              These Terms and Conditions govern enrollment in courses, internship participation, event engagement, and use of services offered by Digitekera Foundation.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              2.1 Eligibility
            </h4>
            <p className="text-foreground mb-6">
              Participants must provide accurate information during registration and comply with program requirements.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              2.2 Course Structure
            </h4>
            <ul className="list-disc list-inside space-y-2 text-foreground mb-6 ml-4">
              <li>Total duration: 6 months</li>
              <li>First 3 months: Training period</li>
              <li>Next 3 months: Stipend‑based internship</li>
            </ul>
            <p className="text-foreground mb-6">
              The internship stipend amount, if applicable, shall be communicated separately.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              2.3 Attendance & Participation
            </h4>
            <p className="text-foreground mb-6">
              Participants must maintain required attendance, assignment completion, and performance standards.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              2.4 Internship Allocation
            </h4>
            <p className="text-foreground mb-4">
              Internship opportunities are provided subject to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground mb-6 ml-4">
              <li>Successful completion of training</li>
              <li>Performance evaluation</li>
              <li>Availability of roles</li>
            </ul>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              2.5 Employment Opportunity
            </h4>
            <p className="text-foreground mb-4">
              After completion of training and internship, participants may be considered for roles in Digitekera Solutions Pvt Ltd based on:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground mb-6 ml-4">
              <li>Skill competency</li>
              <li>Professional conduct</li>
              <li>Performance metrics</li>
              <li>Organizational requirements</li>
            </ul>
            <p className="text-foreground mb-6">
              Employment is not guaranteed but opportunity for consideration is provided.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              2.6 Certification
            </h4>
            <p className="text-foreground mb-6">
              Certification will be issued upon successful completion of program requirements.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              2.7 Code of Conduct
            </h4>
            <p className="text-foreground mb-6">
              Participants must maintain professional conduct. Misconduct may result in suspension or termination without refund.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              2.8 Intellectual Property
            </h4>
            <p className="text-foreground mb-6">
              All course materials remain property of Digitekera Foundation and cannot be redistributed.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              2.9 Event Management Services
            </h4>
            <p className="text-foreground mb-4">For corporate events and award functions:</p>
            <ul className="list-disc list-inside space-y-2 text-foreground mb-6 ml-4">
              <li>Scope, pricing, and deliverables are defined in service agreements</li>
              <li>Third‑party vendor delays or force majeure are not the Foundation's liability</li>
            </ul>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              2.10 Limitation of Liability
            </h4>
            <p className="text-foreground mb-6">
              Digitekera Foundation shall not be liable for indirect losses, career outcomes, or external employment decisions.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              2.11 Modification
            </h4>
            <p className="text-foreground mb-6">
              Terms may be updated periodically.
            </p>
          </motion.div>
        </section>

        <hr className="my-16 border-border" />

        {/* Disclaimer */}
        <section id="disclaimer" className="mb-16 scroll-mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl font-bold text-foreground mb-2">
              DIGITEKERA FOUNDATION
            </h2>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
              DISCLAIMER NOTICE
            </h3>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              3.1 Educational Purpose
            </h4>
            <p className="text-foreground mb-6">
              All training programs are designed for educational and skill‑development purposes only.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              3.2 Career Outcomes
            </h4>
            <p className="text-foreground mb-6">
              While Digitekera Foundation provides training, internship exposure, and potential employment consideration, it does not guarantee job placement, income level, or career success.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              3.3 Internship Stipend
            </h4>
            <p className="text-foreground mb-6">
              Internship stipends, if applicable, are performance‑based and subject to program policies.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              3.4 Third‑Party Platforms
            </h4>
            <p className="text-foreground mb-6">
              Training may involve third‑party tools or platforms. The Foundation is not responsible for their policies or service interruptions.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              3.5 Event Management Disclaimer
            </h4>
            <p className="text-foreground mb-6">
              Event outcomes may be influenced by external vendors, venue availability, logistics, and unforeseen circumstances.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              3.6 Information Accuracy
            </h4>
            <p className="text-foreground mb-6">
              We strive for accuracy but do not warrant completeness of information across materials.
            </p>
          </motion.div>
        </section>

        <hr className="my-16 border-border" />

        {/* Refund Policy */}
        <section id="refund" className="mb-16 scroll-mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl font-bold text-foreground mb-2">
              REFUND POLICY
            </h2>
            <p className="text-muted-foreground mb-6">
              <strong>Effective Date: 26-02-2026</strong>
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              4.1 No Refund Policy
            </h4>
            <p className="text-foreground mb-4">
              All fees paid towards course enrollment, training, internship programs, and related services are non‑refundable under any circumstances.
            </p>
            <p className="text-foreground mb-4">This includes but is not limited to:</p>
            <ul className="list-disc list-inside space-y-2 text-foreground mb-6 ml-4">
              <li>Voluntary withdrawal</li>
              <li>Absenteeism</li>
              <li>Change of personal circumstances</li>
              <li>Performance‑based removal</li>
              <li>Disciplinary action</li>
            </ul>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              4.2 Transfer Policy
            </h4>
            <p className="text-foreground mb-6">
              Fee transfer to another individual or batch is not permitted unless approved by management.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              4.3 Exceptional Cases
            </h4>
            <p className="text-foreground mb-6">
              In rare cases of program cancellation by Digitekera Foundation, management may decide appropriate remedies.
            </p>

            <h4 className="font-heading text-xl font-semibold text-foreground mb-4 mt-8">
              4.4 Event Management Refunds
            </h4>
            <p className="text-foreground mb-6">
              Event service payments follow agreement‑based cancellation clauses and vendor commitments.
            </p>
          </motion.div>
        </section>
      </div>
    </Layout>
  );
};

export default Legal;
