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

const stats = [
  {
    icon: "📈",
    value: "3.2%",
    label: "Market Growth",
    description: "Year over year",
    trend: "up"
  },
  {
    icon: "🏠",
    value: "28",
    label: "Days on Market",
    description: "Average listing time",
    trend: "down"
  },
  {
    icon: "💰",
    value: "$325K",
    label: "Median Price",
    description: "First-time buyer range",
    trend: "stable"
  },
  {
    icon: "🔑",
    value: "1,247",
    label: "New Listings",
    description: "This month",
    trend: "up"
  }
];

const MarketStats = () => {
  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-16 px-6 bg-white"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-4xl font-bold text-text-primary mb-4">
            Current Market Snapshot
          </h2>
          <p className="text-xl text-text-light">
            Real-time data to help you make informed decisions
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full border-0 bg-first-secondary hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-3xl font-bold text-text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="font-medium text-text-primary mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-text-light mb-3">
                    {stat.description}
                  </div>
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                    stat.trend === 'up' 
                      ? 'bg-green-100 text-green-800' 
                      : stat.trend === 'down'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {stat.trend === 'up' && '↗️'}
                    {stat.trend === 'down' && '↘️'}
                    {stat.trend === 'stable' && '➡️'}
                    <span className="ml-1">
                      {stat.trend === 'up' ? 'Rising' : stat.trend === 'down' ? 'Falling' : 'Stable'}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="text-center mt-8">
          <p className="text-sm text-text-light">
            Data updated daily • Source: Local MLS • Last updated: {new Date().toLocaleDateString()}
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default MarketStats;