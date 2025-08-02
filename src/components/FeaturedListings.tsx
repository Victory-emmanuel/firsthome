import { motion } from "framer-motion";
import PropertyCard from "./PropertyCard";
import { Property } from "@/types";

const FeaturedListings = () => {
  const properties: Property[] = [
    {
      id: "1",
      title: "Charming Starter Home",
      price: 375000,
      location: "123 Maple Street, Suburban Heights",
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1450,
      images: [
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      ],
      description:
        "Perfect first home with modern updates and great neighborhood",
      features: [
        "Updated Kitchen",
        "Hardwood Floors",
        "Fenced Yard",
        "Two-Car Garage",
      ],
      type: "house",
      status: "available",
      yearBuilt: 2018,
      agent: {
        name: "Sarah Johnson",
        phone: "(555) 123-4567",
        email: "sarah@firsthome.com",
      },
    },
    {
      id: "2",
      title: "Modern Family Home",
      price: 425000,
      location: "456 Oak Avenue, Green Valley",
      bedrooms: 4,
      bathrooms: 2.5,
      sqft: 1750,
      images: [
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      ],
      description: "Spacious family home with modern amenities",
      features: [
        "Open Floor Plan",
        "Master Suite",
        "Large Backyard",
        "Granite Counters",
      ],
      type: "house",
      status: "pending",
      yearBuilt: 2020,
      agent: {
        name: "Michael Chen",
        phone: "(555) 123-4567",
        email: "michael@firsthome.com",
      },
    },
    {
      id: "3",
      title: "Cozy Riverside Home",
      price: 325000,
      location: "789 Pine Road, Riverside Commons",
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1200,
      images: [
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      ],
      description: "Charming home with river views and peaceful setting",
      features: ["River Views", "Updated Kitchen", "Deck", "Fireplace"],
      type: "house",
      status: "available",
      yearBuilt: 2017,
      agent: {
        name: "Emily Rodriguez",
        phone: "(555) 123-4567",
        email: "emily@firsthome.com",
      },
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
            Homes Perfect for Starting Out
          </h2>
          <p className="text-xl text-text-light">
            Discover beautiful, affordable homes in welcoming communities
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {properties.map((property) => (
            <motion.div key={property.id} variants={itemVariants}>
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="text-center mt-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-first-accent text-text-primary px-8 py-4 rounded-lg text-lg font-medium hover:bg-first-accent/90 transition-colors"
          >
            View All Properties
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FeaturedListings;
