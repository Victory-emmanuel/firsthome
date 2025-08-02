import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      duration: 0.6
    }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const services = [
  {
    icon: "🏡",
    title: "First-Time Buyer Guidance",
    description: "Comprehensive support for first-time homebuyers, from pre-approval to closing."
  },
  {
    icon: "💰",
    title: "Financial Planning",
    description: "Expert advice on mortgages, down payments, and budgeting for your new home."
  },
  {
    icon: "🔍",
    title: "Property Search",
    description: "Personalized property searches based on your needs, budget, and preferences."
  },
  {
    icon: "📋",
    title: "Market Analysis",
    description: "Detailed market insights to help you make informed decisions about your purchase."
  },
  {
    icon: "🤝",
    title: "Negotiation Support",
    description: "Professional negotiation to ensure you get the best deal on your dream home."
  },
  {
    icon: "📄",
    title: "Closing Assistance",
    description: "Complete support through the closing process, making it smooth and stress-free."
  }
];

const ServicesSection = () => {
  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-20 px-6 bg-first-secondary"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Our Services
          </h2>
          <p className="text-xl text-text-light">
            Comprehensive real estate services designed for first-time homebuyers
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-0 bg-white">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-text-light leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ServicesSection;