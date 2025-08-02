import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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

const blogPosts = [
  {
    id: 1,
    title: "5 Things Every First-Time Buyer Should Know",
    excerpt:
      "Essential tips to help you navigate your first home purchase with confidence and avoid common pitfalls.",
    author: "Sarah Johnson",
    date: "March 15, 2024",
    readTime: "5 min read",
    category: "First-Time Buyers",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Understanding Mortgage Pre-Approval",
    excerpt:
      "Learn the difference between pre-qualification and pre-approval, and why getting pre-approved is crucial.",
    author: "Michael Chen",
    date: "March 12, 2024",
    readTime: "7 min read",
    category: "Financing",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Market Trends: What to Expect in 2024",
    excerpt:
      "Our analysis of current market conditions and predictions for the rest of the year.",
    author: "Emily Rodriguez",
    date: "March 10, 2024",
    readTime: "6 min read",
    category: "Market Analysis",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2e8f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];

const BlogPreview = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-16 px-6 bg-first-secondary"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-4xl font-bold text-text-primary mb-4">
            Latest Insights
          </h2>
          <p className="text-xl text-text-light">
            Expert advice and market updates to help you make informed decisions
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {blogPosts.map((post) => (
            <motion.div key={post.id} variants={itemVariants}>
              <Card className="h-full border-0 bg-white hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                <div className="aspect-video bg-gray-200">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-first-primary/10 text-first-primary text-xs rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-text-light">
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-text-primary mb-3 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-text-light mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-text-light">
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="text-center">
          <Button className="bg-first-primary text-white hover:bg-first-primary/90 px-8 py-3">
            View All Articles
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default BlogPreview;
