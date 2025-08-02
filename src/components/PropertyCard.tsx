import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Property } from "@/types";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.3 }}>
      <Card className="h-full border-0 bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className="relative">
          <div className="aspect-video bg-gray-200 overflow-hidden">
            <img
              src={
                property.images[0] ||
                "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              }
              alt={property.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-4 left-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                property.status === "available"
                  ? "bg-green-100 text-green-800"
                  : property.status === "pending"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {property.status.charAt(0).toUpperCase() +
                property.status.slice(1)}
            </span>
          </div>
          <div className="absolute top-4 right-4">
            <span className="bg-first-primary text-white px-3 py-1 rounded-full text-sm font-bold">
              ${property.price.toLocaleString()}
            </span>
          </div>
        </div>

        <CardContent className="p-6">
          <h3 className="text-xl font-bold text-text-primary mb-2 line-clamp-2">
            {property.title}
          </h3>
          <p className="text-text-light mb-4 flex items-center">
            <span className="mr-2">📍</span>
            {property.location}
          </p>

          <div className="grid grid-cols-3 gap-4 mb-4 text-center">
            <div>
              <div className="font-bold text-text-primary">
                {property.bedrooms}
              </div>
              <div className="text-xs text-text-light">Bedrooms</div>
            </div>
            <div>
              <div className="font-bold text-text-primary">
                {property.bathrooms}
              </div>
              <div className="text-xs text-text-light">Bathrooms</div>
            </div>
            <div>
              <div className="font-bold text-text-primary">
                {property.sqft.toLocaleString()}
              </div>
              <div className="text-xs text-text-light">Sq Ft</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {property.features.slice(0, 2).map((feature, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-first-secondary text-first-primary text-xs rounded"
              >
                {feature}
              </span>
            ))}
            {property.features.length > 2 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                +{property.features.length - 2} more
              </span>
            )}
          </div>

          <div className="space-y-2">
            <Link to={`/property/${property.id}`}>
              <Button className="w-full bg-first-primary text-white hover:bg-first-primary/90">
                View Details
              </Button>
            </Link>
            <div className="text-center text-sm text-text-light">
              Contact: {property.agent.name}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PropertyCard;
