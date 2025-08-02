import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToGuide = () => {
    const guideSection = document.getElementById("buyers-guide");
    if (guideSection) {
      guideSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="bg-first-secondary py-20 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-text-primary leading-tight">
              Your First Home is Closer Than You Think
            </h1>

            <p className="text-xl text-text-light leading-relaxed">
              Buying your first home can feel overwhelming. We're here to guide
              you through every single step, from understanding your budget to
              getting the keys.
            </p>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={scrollToGuide}
                className="bg-first-primary text-white hover:bg-first-primary/90 text-lg px-8 py-6 rounded-lg"
              >
                Start Your Journey
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="w-full max-w-md h-96 rounded-2xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Beautiful modern home exterior with landscaped front yard representing the dream of homeownership"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
