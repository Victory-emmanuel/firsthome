import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

const NewsletterSignup = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    setIsSubscribed(true);
    setEmail("");
  };

  if (isSubscribed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="text-4xl mb-4">🎉</div>
        <h3 className="text-xl font-bold text-text-primary mb-2">
          Welcome to FirstHome!
        </h3>
        <p className="text-text-light">
          You'll receive our latest market insights and homebuying tips.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-16 px-6 bg-gradient-to-r from-first-primary to-first-accent"
    >
      <div className="container mx-auto max-w-4xl">
        <Card className="border-0 bg-white/95 backdrop-blur">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Stay Informed About the Market
            </h2>
            <p className="text-text-light mb-6 max-w-2xl mx-auto">
              Get weekly market updates, new listings, and expert homebuying tips 
              delivered straight to your inbox.
            </p>
            
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1"
              />
              <Button 
                type="submit"
                className="bg-first-primary text-white hover:bg-first-primary/90 px-8"
              >
                Subscribe
              </Button>
            </form>
            
            <p className="text-xs text-text-light mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
};

export default NewsletterSignup;