import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

const testimonials = [
  {
    name: "Sarah & Mike Johnson",
    location: "Austin, TX",
    text: "FirstHome made our dream of homeownership a reality. Their team guided us through every step and helped us find the perfect starter home within our budget.",
    rating: 5
  },
  {
    name: "Emily Chen",
    location: "Denver, CO",
    text: "As a first-time buyer, I was overwhelmed by the process. The FirstHome team was patient, knowledgeable, and made everything so much easier to understand.",
    rating: 5
  },
  {
    name: "David & Lisa Rodriguez",
    location: "Phoenix, AZ",
    text: "We couldn't be happier with our experience. From the initial consultation to closing day, FirstHome exceeded our expectations at every turn.",
    rating: 5
  }
];

const TestimonialsSection = () => {
  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-20 px-6 bg-white"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-text-light">
            Real stories from families who found their first home with us
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-0 bg-first-secondary">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-first-primary text-xl">★</span>
                    ))}
                  </div>
                  <p className="text-text-light mb-6 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="border-t pt-4">
                    <div className="font-bold text-text-primary">{testimonial.name}</div>
                    <div className="text-text-light text-sm">{testimonial.location}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TestimonialsSection;