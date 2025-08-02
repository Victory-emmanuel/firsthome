import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      duration: 0.6,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const services = [
  {
    icon: "🏡",
    title: "First-Time Buyer Guidance",
    description:
      "Comprehensive support designed specifically for first-time homebuyers",
    features: [
      "Step-by-step homebuying education",
      "Market orientation and neighborhood tours",
      "Timeline planning and milestone tracking",
      "First-time buyer program identification",
      "Ongoing support throughout the process",
    ],
    price: "Included with purchase",
  },
  {
    icon: "💰",
    title: "Financial Planning & Mortgage Support",
    description: "Expert guidance on financing your first home purchase",
    features: [
      "Credit score analysis and improvement strategies",
      "Down payment assistance program research",
      "Mortgage pre-approval coordination",
      "Loan option comparison and education",
      "Closing cost estimation and planning",
    ],
    price: "Free consultation",
  },
  {
    icon: "🔍",
    title: "Property Search & Selection",
    description: "Personalized property searches based on your unique needs",
    features: [
      "Custom property search setup",
      "Automated listing alerts",
      "Property showing coordination",
      "Comparative market analysis",
      "Investment potential evaluation",
    ],
    price: "Included with purchase",
  },
  {
    icon: "📋",
    title: "Market Analysis & Research",
    description: "In-depth market insights to inform your buying decisions",
    features: [
      "Neighborhood market reports",
      "Price trend analysis",
      "School district information",
      "Local amenity research",
      "Future development impact assessment",
    ],
    price: "Complimentary",
  },
  {
    icon: "🤝",
    title: "Negotiation & Contract Management",
    description: "Professional representation to secure the best deal",
    features: [
      "Offer strategy development",
      "Contract negotiation",
      "Inspection coordination and negotiation",
      "Appraisal support",
      "Closing preparation",
    ],
    price: "Included with purchase",
  },
  {
    icon: "📄",
    title: "Closing Support & Beyond",
    description: "Complete support through closing and into homeownership",
    features: [
      "Closing document review",
      "Final walkthrough coordination",
      "Moving assistance referrals",
      "Home maintenance education",
      "Ongoing homeowner support",
    ],
    price: "Lifetime support",
  },
];

const process = [
  {
    step: "1",
    title: "Initial Consultation",
    description:
      "We start with a comprehensive consultation to understand your goals, timeline, and budget.",
  },
  {
    step: "2",
    title: "Financial Preparation",
    description:
      "We help you get pre-approved and understand all your financing options.",
  },
  {
    step: "3",
    title: "Property Search",
    description:
      "We search for properties that match your criteria and arrange viewings.",
  },
  {
    step: "4",
    title: "Making an Offer",
    description:
      "When you find 'the one,' we help you craft a competitive offer.",
  },
  {
    step: "5",
    title: "Under Contract",
    description:
      "We guide you through inspections, appraisals, and any negotiations.",
  },
  {
    step: "6",
    title: "Closing & Beyond",
    description:
      "We ensure a smooth closing and provide ongoing support as a homeowner.",
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-first-secondary">
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-12 px-6"
      >
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center mb-16"
          >
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold text-text-primary mb-6"
            >
              Our Services
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl text-text-light max-w-3xl mx-auto"
            >
              Comprehensive real estate services designed specifically for
              first-time homebuyers. We're with you every step of the way.
            </motion.p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full border-0 bg-white hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{service.icon}</div>
                    <h3 className="text-xl font-bold text-text-primary mb-3">
                      {service.title}
                    </h3>
                    <p className="text-text-light mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start space-x-2 text-sm"
                        >
                          <span className="text-first-primary mt-1">✓</span>
                          <span className="text-text-light">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="border-t pt-4">
                      <div className="text-first-primary font-bold">
                        {service.price}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Process Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-4xl font-bold text-text-primary mb-4">
                Our Process
              </h2>
              <p className="text-xl text-text-light">
                A proven 6-step process that makes homebuying simple and
                stress-free
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {process.map((step, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="h-full border-0 bg-white relative overflow-hidden">
                    <CardContent className="p-6">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-first-primary text-white flex items-center justify-center text-xl font-bold">
                        {step.step}
                      </div>
                      <h3 className="text-xl font-bold text-text-primary mb-3 pr-16">
                        {step.title}
                      </h3>
                      <p className="text-text-light leading-relaxed">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="border-0 bg-gradient-to-r from-first-primary to-first-accent text-white">
              <CardContent className="p-12">
                <motion.h2
                  variants={itemVariants}
                  className="text-3xl font-bold mb-4"
                >
                  Ready to Get Started?
                </motion.h2>
                <motion.p
                  variants={itemVariants}
                  className="text-xl mb-8 opacity-90"
                >
                  Schedule your free consultation today and take the first step
                  toward homeownership.
                </motion.p>
                <motion.div
                  variants={itemVariants}
                  className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center"
                >
                  <Button className="bg-white text-first-primary hover:bg-gray-100 px-8 py-3">
                    Schedule Consultation
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-first-primary px-8 py-3"
                  >
                    Call (555) 123-4567
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      <Footer />
    </div>
  );
};

export default ServicesPage;
