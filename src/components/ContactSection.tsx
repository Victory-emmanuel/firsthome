import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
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

const ContactSection = () => {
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
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-text-light">
            Get in touch with our team of first-time buyer specialists
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div variants={itemVariants}>
            <Card className="h-full border-0 bg-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-text-primary mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-first-primary text-xl">📞</span>
                    <div>
                      <div className="font-medium text-text-primary">Phone</div>
                      <div className="text-text-light">(555) 123-4567</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-first-primary text-xl">✉️</span>
                    <div>
                      <div className="font-medium text-text-primary">Email</div>
                      <div className="text-text-light">hello@firsthome.com</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-first-primary text-xl">📍</span>
                    <div>
                      <div className="font-medium text-text-primary">Office</div>
                      <div className="text-text-light">123 Main Street<br />Suite 100<br />Your City, ST 12345</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-first-primary text-xl">🕒</span>
                    <div>
                      <div className="font-medium text-text-primary">Hours</div>
                      <div className="text-text-light">Mon-Fri: 9AM-6PM<br />Sat: 10AM-4PM<br />Sun: By Appointment</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="h-full border-0 bg-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-text-primary mb-6">Get Started Today</h3>
                <div className="space-y-6">
                  <p className="text-text-light">
                    Ready to take the first step toward homeownership? Our team is here to help you navigate the process with confidence.
                  </p>
                  <div className="space-y-4">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button className="w-full bg-first-primary text-white hover:bg-first-primary/90 py-3">
                        Schedule a Free Consultation
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button variant="outline" className="w-full border-first-primary text-first-primary hover:bg-first-primary hover:text-white py-3">
                        Download Buyer's Guide
                      </Button>
                    </motion.div>
                  </div>
                  <div className="text-center text-sm text-text-light">
                    Or call us directly at (555) 123-4567
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default ContactSection;