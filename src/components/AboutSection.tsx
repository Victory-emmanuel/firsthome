import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

const AboutSection = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-20 px-6 bg-white"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
              About FirstHome
            </h2>
            <p className="text-lg text-text-light leading-relaxed">
              For over a decade, FirstHome has been dedicated to making
              homeownership accessible for first-time buyers. We understand that
              purchasing your first home is one of life's biggest decisions, and
              we're here to guide you every step of the way.
            </p>
            <p className="text-lg text-text-light leading-relaxed">
              Our team of experienced professionals combines deep market
              knowledge with genuine care for our clients, ensuring you find not
              just a house, but your perfect home.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-first-primary">
                  500+
                </div>
                <div className="text-text-light">Happy Families</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-first-primary">10+</div>
                <div className="text-text-light">Years Experience</div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="relative">
            <div className="w-full h-96 rounded-2xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional real estate team discussing home buying process with clients in modern office setting"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;
