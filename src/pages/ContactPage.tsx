import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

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

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    preferredContact: "email",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
              Get in Touch
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl text-text-light max-w-3xl mx-auto"
            >
              Ready to start your homebuying journey? We're here to help every
              step of the way.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Card className="border-0 bg-white">
                <CardContent className="p-8">
                  <motion.h2
                    variants={itemVariants}
                    className="text-2xl font-bold text-text-primary mb-6"
                  >
                    Send us a Message
                  </motion.h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-medium text-text-light mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full"
                      />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-medium text-text-light mb-2">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full"
                      />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-medium text-text-light mb-2">
                        Phone Number
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full"
                      />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-medium text-text-light mb-2">
                        Preferred Contact Method
                      </label>
                      <select
                        name="preferredContact"
                        value={formData.preferredContact}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-first-primary focus:border-transparent"
                      >
                        <option value="email">Email</option>
                        <option value="phone">Phone</option>
                        <option value="text">Text Message</option>
                      </select>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-medium text-text-light mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-first-primary focus:border-transparent resize-none"
                        placeholder="Tell us about your homebuying goals, timeline, and any questions you have..."
                      />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <Button
                        type="submit"
                        className="w-full bg-first-primary text-white hover:bg-first-primary/90 py-3"
                      >
                        Send Message
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Office Info */}
              <motion.div variants={itemVariants}>
                <Card className="border-0 bg-white">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-text-primary mb-4">
                      Our Office
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <span className="text-first-primary mt-1">📍</span>
                        <div>
                          <p className="font-medium">123 Main Street</p>
                          <p className="text-text-light">
                            Minneapolis, MN 55401
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-first-primary">📞</span>
                        <p className="text-text-light">(555) 123-4567</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-first-primary">✉️</span>
                        <p className="text-text-light">hello@firsthome.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Office Hours */}
              <motion.div variants={itemVariants}>
                <Card className="border-0 bg-white">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-text-primary mb-4">
                      Office Hours
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-text-light">
                          Monday - Friday:
                        </span>
                        <span className="font-medium">8:00 AM - 7:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-light">Saturday:</span>
                        <span className="font-medium">9:00 AM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-light">Sunday:</span>
                        <span className="font-medium">12:00 PM - 4:00 PM</span>
                      </div>
                    </div>
                    <p className="text-sm text-text-light mt-4">
                      Available by appointment outside regular hours
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Quick Actions */}
              <motion.div variants={itemVariants}>
                <Card className="border-0 bg-white">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-text-primary mb-4">
                      Quick Actions
                    </h3>
                    <div className="space-y-3">
                      <Button className="w-full bg-first-primary text-white hover:bg-first-primary/90">
                        Schedule a Consultation
                      </Button>
                      <Button variant="outline" className="w-full">
                        Download Buyer's Guide
                      </Button>
                      <Button variant="outline" className="w-full">
                        View Current Listings
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Emergency Contact */}
              <motion.div variants={itemVariants}>
                <Card className="border-0 bg-gradient-to-r from-first-primary to-first-accent text-white">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">
                      Need Immediate Help?
                    </h3>
                    <p className="mb-4 opacity-90">
                      For urgent matters or after-hours assistance
                    </p>
                    <Button className="bg-white text-first-primary hover:bg-gray-100">
                      Call Emergency Line: (555) 999-0000
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <Footer />
    </div>
  );
};

export default ContactPage;
