import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Property } from "@/types";

// Mock property data - in a real app, this would be fetched based on the ID
const mockProperty: Property = {
  id: "1",
  title: "Charming Starter Home in Maple Grove",
  price: 285000,
  location: "Maple Grove, MN",
  bedrooms: 3,
  bathrooms: 2,
  sqft: 1450,
  images: [
    "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  ],
  description:
    "This beautiful starter home offers the perfect blend of comfort and style. Recently updated with modern finishes throughout, this property features an open-concept living area, updated kitchen with stainless steel appliances, and a private backyard perfect for entertaining.",
  features: [
    "Updated Kitchen with Stainless Steel Appliances",
    "Hardwood Floors Throughout",
    "Fenced Backyard",
    "Two-Car Garage",
    "Central Air Conditioning",
    "Walk-in Closets",
    "Laundry Room",
    "Energy Efficient Windows",
  ],
  type: "house",
  status: "available",
  yearBuilt: 2018,
  lotSize: "0.25 acres",
  garage: 2,
  agent: {
    name: "Sarah Johnson",
    phone: "(555) 123-4567",
    email: "sarah@firsthome.com",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  },
};

const PropertyDetailsPage = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);

  // In a real app, you'd fetch the property based on the ID
  const property = mockProperty;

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
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-2">
              {property.title}
            </h1>
            <p className="text-xl text-text-light mb-4">{property.location}</p>
            <div className="text-3xl font-bold text-first-primary">
              ${property.price.toLocaleString()}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <Card className="border-0 bg-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="aspect-video bg-gray-200 mb-4">
                    <img
                      src={property.images[selectedImage]}
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex gap-2 overflow-x-auto">
                      {property.images.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImage(index)}
                          className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                            selectedImage === index
                              ? "border-first-primary"
                              : "border-gray-200"
                          }`}
                        >
                          <img
                            src={image}
                            alt={`View ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Property Details */}
              <Card className="border-0 bg-white">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Property Details
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-text-light">Bedrooms:</span>
                        <span className="font-medium">{property.bedrooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-light">Bathrooms:</span>
                        <span className="font-medium">
                          {property.bathrooms}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-light">Square Feet:</span>
                        <span className="font-medium">
                          {property.sqft.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-text-light">Year Built:</span>
                        <span className="font-medium">
                          {property.yearBuilt}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-light">Lot Size:</span>
                        <span className="font-medium">{property.lotSize}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-light">Garage:</span>
                        <span className="font-medium">
                          {property.garage} cars
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-xl font-bold text-text-primary mb-3">
                      Description
                    </h3>
                    <p className="text-text-light leading-relaxed">
                      {property.description}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Features */}
              <Card className="border-0 bg-white">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">
                    Features & Amenities
                  </h2>
                  <div className="grid md:grid-cols-2 gap-3">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className="text-first-primary">✓</span>
                        <span className="text-text-light">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Agent Card */}
              <Card className="border-0 bg-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-text-primary mb-4">
                    Your Agent
                  </h3>
                  <div className="text-center mb-4">
                    <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-3"></div>
                    <div className="font-bold text-text-primary">
                      {property.agent.name}
                    </div>
                    <div className="text-text-light text-sm">
                      First-Time Buyer Specialist
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-first-primary">📞</span>
                      <span className="text-text-light">
                        {property.agent.phone}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-first-primary">✉️</span>
                      <span className="text-text-light">
                        {property.agent.email}
                      </span>
                    </div>
                  </div>
                  <div className="mt-6 space-y-3">
                    <Button className="w-full bg-first-primary text-white hover:bg-first-primary/90">
                      Schedule Viewing
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-first-primary text-first-primary hover:bg-first-primary hover:text-white"
                    >
                      Contact Agent
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Mortgage Calculator */}
              <Card className="border-0 bg-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-text-primary mb-4">
                    Estimate Your Payment
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-light mb-1">
                        Down Payment
                      </label>
                      <input
                        type="number"
                        placeholder="$25,000"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-first-primary focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-light mb-1">
                        Interest Rate (%)
                      </label>
                      <input
                        type="number"
                        placeholder="6.5"
                        step="0.1"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-first-primary focus:border-transparent"
                      />
                    </div>
                    <Button className="w-full bg-first-primary text-white hover:bg-first-primary/90">
                      Calculate Payment
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PropertyDetailsPage;
