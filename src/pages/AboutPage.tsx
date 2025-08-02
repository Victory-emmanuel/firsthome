import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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

const team = [
  {
    name: "Sarah Johnson",
    title: "Founder & Lead Agent",
    experience: "12 years",
    specialties: ["First-Time Buyers", "Investment Properties"],
    bio: "Sarah founded FirstHome with a mission to make homeownership accessible to everyone. She's helped over 500 families find their perfect first home.",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    phone: "(555) 123-4567",
    email: "sarah@firsthome.com",
  },
  {
    name: "Michael Chen",
    title: "Senior Real Estate Agent",
    experience: "8 years",
    specialties: ["Condos", "Urban Properties"],
    bio: "Michael specializes in urban properties and has extensive knowledge of the Minneapolis market. He's passionate about helping young professionals find their ideal home.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    phone: "(555) 123-4568",
    email: "michael@firsthome.com",
  },
  {
    name: "Emily Rodriguez",
    title: "Real Estate Agent",
    experience: "5 years",
    specialties: ["Family Homes", "Suburban Properties"],
    bio: "Emily focuses on helping growing families find spacious homes in great school districts. She's a mother of two and understands what families need.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    phone: "(555) 123-4569",
    email: "emily@firsthome.com",
  },
];

const values = [
  {
    icon: "🏠",
    title: "Accessibility",
    description:
      "We believe everyone deserves the opportunity to own a home, regardless of their background or financial situation.",
  },
  {
    icon: "🤝",
    title: "Trust",
    description:
      "We build lasting relationships based on honesty, transparency, and putting our clients' interests first.",
  },
  {
    icon: "📚",
    title: "Education",
    description:
      "We empower our clients with knowledge, ensuring they understand every step of the homebuying process.",
  },
  {
    icon: "💪",
    title: "Support",
    description:
      "From pre-approval to closing and beyond, we provide comprehensive support throughout your homeownership journey.",
  },
];

const stats = [
  { number: "500+", label: "Families Helped" },
  { number: "12", label: "Years Experience" },
  { number: "98%", label: "Client Satisfaction" },
  { number: "45", label: "Days Average Close" },
];

const AboutPage = () => {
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
              About FirstHome
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl text-text-light max-w-3xl mx-auto"
            >
              We're dedicated to making homeownership accessible and achievable
              for first-time buyers across the Twin Cities.
            </motion.p>
          </motion.div>

          {/* Our Story */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div variants={itemVariants}>
                <h2 className="text-4xl font-bold text-text-primary mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-text-light leading-relaxed">
                  <p>
                    Founded in 2012, FirstHome was born from a simple belief:
                    everyone deserves the opportunity to own their first home.
                    Our founder, Sarah Johnson, experienced firsthand the
                    challenges of being a first-time buyer and was determined to
                    create a better experience for others.
                  </p>
                  <p>
                    What started as a small team of passionate real estate
                    professionals has grown into the Twin Cities' premier
                    first-time buyer specialist agency. We've helped over 500
                    families achieve their dream of homeownership, and we're
                    just getting started.
                  </p>
                  <p>
                    Today, we continue to innovate and improve our services,
                    always keeping our clients' needs at the center of
                    everything we do. From our comprehensive buyer education
                    programs to our extensive network of trusted lenders and
                    service providers, we're committed to making your homebuying
                    journey as smooth and successful as possible.
                  </p>
                </div>
              </motion.div>
              <motion.div variants={itemVariants}>
                <div className="aspect-video bg-gray-200 rounded-lg">
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="FirstHome Office"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* Stats */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="border-0 bg-white text-center">
                    <CardContent className="p-6">
                      <div className="text-4xl font-bold text-first-primary mb-2">
                        {stat.number}
                      </div>
                      <div className="text-text-light">{stat.label}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Our Values */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-4xl font-bold text-text-primary mb-4">
                Our Values
              </h2>
              <p className="text-xl text-text-light">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="h-full border-0 bg-white text-center">
                    <CardContent className="p-6">
                      <div className="text-4xl mb-4">{value.icon}</div>
                      <h3 className="text-xl font-bold text-text-primary mb-3">
                        {value.title}
                      </h3>
                      <p className="text-text-light leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Our Team */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-4xl font-bold text-text-primary mb-4">
                Meet Our Team
              </h2>
              <p className="text-xl text-text-light">
                Experienced professionals dedicated to your success
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="h-full border-0 bg-white">
                    <CardContent className="p-6">
                      <div className="text-center mb-4">
                        <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover rounded-full"
                          />
                        </div>
                        <h3 className="text-xl font-bold text-text-primary">
                          {member.name}
                        </h3>
                        <p className="text-first-primary font-medium">
                          {member.title}
                        </p>
                        <p className="text-sm text-text-light">
                          {member.experience} experience
                        </p>
                      </div>

                      <p className="text-text-light mb-4 leading-relaxed text-sm">
                        {member.bio}
                      </p>

                      <div className="mb-4">
                        <h4 className="font-medium text-text-primary mb-2">
                          Specialties:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {member.specialties.map((specialty, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 bg-first-secondary text-first-primary text-xs rounded"
                            >
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <span className="text-first-primary">📞</span>
                          <span className="text-text-light">
                            {member.phone}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-first-primary">✉️</span>
                          <span className="text-text-light">
                            {member.email}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* CTA Section */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Card className="border-0 bg-gradient-to-r from-first-primary to-first-accent text-white">
              <CardContent className="p-12 text-center">
                <motion.h2
                  variants={itemVariants}
                  className="text-3xl font-bold mb-4"
                >
                  Ready to Start Your Journey?
                </motion.h2>
                <motion.p
                  variants={itemVariants}
                  className="text-xl mb-8 opacity-90"
                >
                  Let our experienced team guide you to your perfect first home.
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
                    View Properties
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.section>
        </div>
      </motion.div>

      <Footer />
    </div>
  );
};

export default AboutPage;
