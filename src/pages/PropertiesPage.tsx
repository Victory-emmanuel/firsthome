import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Property } from "@/types";

// Mock data - in a real app, this would come from an API
const mockProperties: Property[] = [
  {
    id: "1",
    title: "Charming Starter Home",
    price: 285000,
    location: "Maple Grove, MN",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1450,
    images: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
    description: "Perfect first home with modern updates",
    features: ["Updated Kitchen", "Hardwood Floors", "Fenced Yard"],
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
    title: "Modern Condo Downtown",
    price: 320000,
    location: "Downtown Minneapolis, MN",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
    description: "Stylish condo in the heart of the city",
    features: ["City Views", "Granite Counters", "Gym Access"],
    type: "condo",
    status: "available",
    yearBuilt: 2020,
    agent: {
      name: "Michael Chen",
      phone: "(555) 123-4567",
      email: "michael@firsthome.com",
    },
  },
  {
    id: "3",
    title: "Family Townhouse",
    price: 365000,
    location: "Bloomington, MN",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 1800,
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    ],
    description: "Spacious townhouse perfect for growing families",
    features: ["Attached Garage", "Finished Basement", "Patio"],
    type: "townhouse",
    status: "pending",
    yearBuilt: 2019,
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

const PropertiesPage = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [propertyType, setPropertyType] = useState<string>("all");

  const filteredProperties = mockProperties.filter((property) => {
    if (priceRange !== "all") {
      const [min, max] = priceRange.split("-").map(Number);
      if (max && (property.price < min || property.price > max)) return false;
      if (!max && property.price < min) return false;
    }
    if (propertyType !== "all" && property.type !== propertyType) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-first-secondary">
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-12 px-6"
      >
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Available Properties
            </h1>
            <p className="text-xl text-text-light">
              Find your perfect first home from our curated selection
            </p>
          </div>

          {/* Filters */}
          <Card className="mb-8 border-0 bg-white">
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-4 items-center justify-between">
                <div className="flex flex-wrap gap-4">
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-first-primary focus:border-transparent"
                  >
                    <option value="all">All Prices</option>
                    <option value="0-250000">Under $250k</option>
                    <option value="250000-350000">$250k - $350k</option>
                    <option value="350000-500000">$350k - $500k</option>
                    <option value="500000">$500k+</option>
                  </select>

                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-first-primary focus:border-transparent"
                  >
                    <option value="all">All Types</option>
                    <option value="house">Houses</option>
                    <option value="condo">Condos</option>
                    <option value="townhouse">Townhouses</option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    onClick={() => setViewMode("grid")}
                    className="px-4 py-2"
                  >
                    Grid
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    onClick={() => setViewMode("list")}
                    className="px-4 py-2"
                  >
                    List
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={`grid gap-8 ${
              viewMode === "grid"
                ? "md:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1"
            }`}
          >
            {filteredProperties.map((property) => (
              <motion.div key={property.id} variants={itemVariants}>
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </motion.div>

          {filteredProperties.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-text-light">
                No properties found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default PropertiesPage;
