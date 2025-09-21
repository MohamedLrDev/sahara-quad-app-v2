import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/Components/ui/card';

const VehicleShowcase = () => {
  const vehicles = [
    {
      id: 1,
      title: "Vehicle Title",
      type: "Vehicle Type",
      image: "200 × 200"
    },
    {
      id: 2,
      title: "Vehicle Title",
      type: "Vehicle Type", 
      image: "200 × 200"
    },
    {
      id: 3,
      title: "Vehicle Title",
      type: "Vehicle Type",
      image: "200 × 200"
    },
    {
      id: 4,
      title: "Vehicle Title",
      type: "Vehicle Type",
      image: "200 × 200"
    },
    
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Vehicles</h1>
        <div className="flex justify-center space-x-6 text-sm">
          <button className="text-gray-600 hover:text-gray-900 underline">
            New Arrivals
          </button>
          <button className="text-gray-600 hover:text-gray-900">
            Recommended
          </button>
          <button className="text-gray-600 hover:text-gray-900">
            Most Views
          </button>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {vehicles.map((vehicle) => (
          <Card key={vehicle.id} className="group hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="p-0">
              {/* Placeholder Image */}
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
                {vehicle.image}
              </div>
            </CardHeader>
            
            <CardContent className="p-4">
              <CardTitle className="text-lg font-semibold text-gray-900 mb-1">
                {vehicle.title}
              </CardTitle>
              <p className="text-sm text-gray-500">
                {vehicle.type}
              </p>
            </CardContent>
            
            <CardFooter className="p-4 pt-0 flex gap-2">
              <button className="flex-1 bg-gray-700 hover:bg-gray-800 text-white text-sm font-medium py-2 px-4 rounded transition-colors">
                Rent Now
              </button>
              <button className="flex-1 bg-gray-600 hover:bg-gray-700 text-white text-sm font-medium py-2 px-4 rounded transition-colors">
                Add to cart
              </button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VehicleShowcase;