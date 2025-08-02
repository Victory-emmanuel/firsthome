import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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

const faqs = [
  {
    question: "How much do I need for a down payment?",
    answer: "Down payment requirements vary by loan type. Conventional loans typically require 3-20%, FHA loans as little as 3.5%, and VA loans may require 0% down. We'll help you explore all options and find programs that work for your situation."
  },
  {
    question: "What credit score do I need to buy a home?",
    answer: "While credit score requirements vary by lender and loan type, most conventional loans require a minimum score of 620, while FHA loans may accept scores as low as 580. We work with lenders who specialize in helping first-time buyers with various credit situations."
  },
  {
    question: "How long does the home buying process take?",
    answer: "From start to finish, the home buying process typically takes 30-60 days once you're pre-approved and find a home. However, getting pre-approved and finding the right property can take additional time depending on your specific needs and market conditions."
  },
  {
    question: "What are closing costs and how much should I expect?",
    answer: "Closing costs typically range from 2-5% of the home's purchase price and include fees for appraisal, inspection, title insurance, and other services. We'll provide a detailed estimate early in the process so you can budget accordingly."
  },
  {
    question: "Should I get pre-approved before looking at homes?",
    answer: "Absolutely! Pre-approval shows sellers you're a serious buyer and gives you a clear understanding of your budget. It also speeds up the process once you find the right home. We can connect you with trusted lenders who specialize in first-time buyer programs."
  },
  {
    question: "What's the difference between pre-qualification and pre-approval?",
    answer: "Pre-qualification is an informal estimate based on basic financial information, while pre-approval involves a thorough review of your finances and credit. Pre-approval carries more weight with sellers and gives you a more accurate picture of what you can afford."
  },
  {
    question: "Do I need a real estate agent to buy a home?",
    answer: "While not legally required, having an experienced agent is highly recommended, especially for first-time buyers. We provide expert guidance, market knowledge, negotiation skills, and handle the complex paperwork - all at no cost to you as the buyer."
  },
  {
    question: "What happens if the home inspection reveals problems?",
    answer: "If issues are discovered during inspection, you have several options: request repairs, ask for a credit toward closing costs, negotiate a lower price, or walk away from the deal. We'll help you evaluate the findings and negotiate the best outcome."
  }
];

const FAQ = () => {
  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-16 px-6 bg-white"
    >
      <div className="container mx-auto max-w-4xl">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-4xl font-bold text-text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-text-light">
            Get answers to common first-time homebuyer questions
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="bg-first-secondary rounded-lg border border-gray-100 px-6"
              >
                <AccordionTrigger className="text-lg font-medium text-text-primary hover:text-first-primary text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-text-light leading-relaxed pt-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div variants={itemVariants} className="text-center mt-12">
          <p className="text-text-light mb-4">
            Still have questions? We're here to help!
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <button className="bg-first-primary text-white px-6 py-3 rounded-lg hover:bg-first-primary/90 transition-colors">
              Schedule a Call
            </button>
            <button className="border border-first-primary text-first-primary px-6 py-3 rounded-lg hover:bg-first-primary hover:text-white transition-colors">
              Send a Message
            </button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FAQ;