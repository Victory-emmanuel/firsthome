import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Property } from "@/types";

interface PropertyComparisonProps {
  properties: Property[];
}

const PropertyComparison = ({ properties }: PropertyComparisonProps) => {
  const [selectedProperties, setSelectedProperties] = useState<Property[]>([]);

  const addToComparison = (property: Property) => {
    if (selectedProperties.length < 3 && !selectedProperties.find(p => p.id === property.id)) {
      setSelectedProperties([...selectedProperties, property]);
    }
  };

  const removeFromComparison = (propertyId: string) => {
    setSelectedProperties(selectedProperties.filter(p => p.id !== propertyId));
  };

  if (selectedProperties.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-text-light mb-4">
          Select up to 3 properties to compare side by side
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {properties.slice(0, 6).map((property) => (
            <Card key={property.id} className="border-0 bg-white cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-4" onClick={() => addToComparison(property)}>
                <div className="aspect-video bg-gray-200 rounded mb-3">
                  <img 
                    src={property.images[0]} 
                    alt={property.title}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <h4 className="font-bold text-text-primary mb-1 text-sm">{property.title}</h4>
                <p className="text-first-primary font-bold">${property.price.toLocaleString()}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-text-primary">
          Property Comparison ({selectedProperties.length}/3)
        </h3>
        <Button 
          variant="outline" 
          onClick={() => setSelectedProperties([])}
          className="text-text-light"
        >
          Clear All
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedProperties.map((property) => (
          <Card key={property.id} className="border-0 bg-white">
            <CardContent className="p-6">
              <div className="relative mb-4">
                <div className="aspect-video bg-gray-200 rounded">
                  <img 
                    src={property.images[0]} 
                    alt={property.title}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <button
                  onClick={() => removeFromComparison(property.id)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                >
                  ×
                </button>
              </div>

              <h4 className="font-bold text-text-primary mb-2">{property.title}</h4>
              <p className="text-first-primary font-bold text-xl mb-4">
                ${property.price.toLocaleString()}
              </p>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-light">Location:</span>
                  <span className="font-medium">{property.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light">Bedrooms:</span>
                  <span className="font-medium">{property.bedrooms}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light">Bathrooms:</span>
                  <span className="font-medium">{property.bathrooms}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light">Square Feet:</span>
                  <span className="font-medium">{property.sqft.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light">Year Built:</span>
                  <span className="font-medium">{property.yearBuilt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light">Price/Sq Ft:</span>
                  <span className="font-medium">${Math.round(property.price / property.sqft)}</span>
                </div>
              </div>

              <Button className="w-full mt-4 bg-first-primary text-white hover:bg-first-primary/90">
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}

        {/* Add more properties slot */}
        {selectedProperties.length < 3 && (
          <Card className="border-2 border-dashed border-gray-300 bg-gray-50">
            <CardContent className="p-6 flex items-center justify-center h-full">
              <div className="text-center">
                <div className="text-4xl mb-4">➕</div>
                <p className="text-text-light">Add another property to compare</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => setSelectedProperties([])}
                >
                  Choose Properties
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </motion.div>
  );
};

export default PropertyComparison;