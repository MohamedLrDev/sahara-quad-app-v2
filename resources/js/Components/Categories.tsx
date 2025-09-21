import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card";
import quadCategoryImage from "../../assets/pexels-tima-miroshnichenko-5976712.jpg";
import buggyCategoryImage from "../../assets/pexels-jdgromov-13252283.jpg";

export default function Categories() {
  return (
    <div className="bg-gray-50 px-4 py-12">
      <h1 className="text-center font-bold text-4xl mb-12 text-slate-800">
        Categories
      </h1>

      <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
        {/* Quad card */}
        <Card className="bg-white border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          {/* Image placeholder */}
          <img
            src={quadCategoryImage}
            alt="Quad placeholder"
            className="w-full h-48 object-cover rounded-t"
          />

          <CardHeader className="pb-2">
            <CardTitle className="text-2xl font-bold text-slate-800">
              Quad Bikes
            </CardTitle>
            <CardDescription className="text-gray-600 text-base">
              Powerful all-terrain vehicles
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-700 text-sm leading-relaxed">
                Premium quad experiences for desert adventures.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                  4x4
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                  All-Terrain
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                  High Power
                </span>
              </div>
              <button className="w-full mt-4 bg-slate-800 hover:bg-slate-700 text-white py-2 px-6 rounded font-semibold transition-colors duration-200 text-sm">
                Explore →
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Buggies card */}
        <Card className="bg-white border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          {/* Image placeholder */}
          <img
            src={buggyCategoryImage}
            alt="Buggy placeholder"
            className="w-full h-48 object-cover rounded-t"
          />

          <CardHeader className="pb-2">
            <CardTitle className="text-2xl font-bold text-slate-800">
              Buggies
            </CardTitle>
            <CardDescription className="text-gray-600 text-base">
              Lightweight off-road rides
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-700 text-sm leading-relaxed">
                Thrilling buggies designed for speed and agility.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                  Lightweight
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                  Fast
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                  Agile
                </span>
              </div>
              <button className="w-full mt-4 bg-slate-800 hover:bg-slate-700 text-white py-2 px-6 rounded font-semibold transition-colors duration-200 text-sm">
                Explore →
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
