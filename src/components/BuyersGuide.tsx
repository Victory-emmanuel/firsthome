import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const BuyersGuide = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.section 
      id="buyers-guide"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-20 px-6 bg-first-secondary"
    >
      <div className="container mx-auto max-w-4xl">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Your Step-by-Step Guide to Homeownership
          </h2>
          <p className="text-xl text-text-light">
            We break down the home buying process into simple, manageable steps
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="step-1" className="bg-white rounded-lg border border-gray-100 px-6">
              <AccordionTrigger className="text-lg font-medium text-text-primary hover:text-first-primary">
                Step 1: Understanding Your Budget
              </AccordionTrigger>
              <AccordionContent className="text-text-light leading-relaxed pt-4">
                Before you start looking at homes, it's crucial to understand what you can afford. 
                This means checking your credit score, calculating how much you can put down, and 
                getting pre-qualified for a mortgage. Don't worry - we'll help you understand each 
                of these terms and walk you through the process step by step.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step-2" className="bg-white rounded-lg border border-gray-100 px-6">
              <AccordionTrigger className="text-lg font-medium text-text-primary hover:text-first-primary">
                Step 2: The House Hunt
              </AccordionTrigger>
              <AccordionContent className="text-text-light leading-relaxed pt-4">
                Start by making a "needs vs. wants" list. What features are absolute must-haves? 
                What would be nice but aren't deal-breakers? When viewing properties, bring this 
                list and take notes. Don't be afraid to ask questions about the neighborhood, 
                utilities, and any concerns you might have.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step-3" className="bg-white rounded-lg border border-gray-100 px-6">
              <AccordionTrigger className="text-lg font-medium text-text-primary hover:text-first-primary">
                Step 3: Making an Offer
              </AccordionTrigger>
              <AccordionContent className="text-text-light leading-relaxed pt-4">
                When you find "the one," you'll make an offer that includes the price you're willing 
                to pay, any conditions (like a home inspection), and your timeline. Your agent will 
                help you determine a competitive offer price based on comparable homes in the area. 
                Remember, there might be some back-and-forth negotiation.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step-4" className="bg-white rounded-lg border border-gray-100 px-6">
              <AccordionTrigger className="text-lg font-medium text-text-primary hover:text-first-primary">
                Step 4: From Offer to Closing Day
              </AccordionTrigger>
              <AccordionContent className="text-text-light leading-relaxed pt-4">
                Once your offer is accepted, several important things happen: a home inspection 
                to check for any issues, an appraisal to confirm the home's value, and final 
                mortgage approval. On closing day, you'll sign the paperwork, get your keys, 
                and officially become a homeowner! We'll be there to guide you through each step.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default BuyersGuide;