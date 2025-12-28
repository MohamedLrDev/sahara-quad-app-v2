import React from "react";
import backgroundImage from "../../assets/pexels-zakaria-hanif-755378-12533711.jpg";
import quadImage from "../../assets/pngegg.png";
import { Link } from "@inertiajs/react";

export default function Hero() {
    return (
        <div className="relative py-5 min-h-screen flex items-center justify-center bg-gray-50">
            {/* Background Image Placeholder */}
            <div className="absolute inset-0 bg-gray-100">
                {/* Replace this div with your background image */}
                {/* <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-sm font-light">
          [Background Image Placeholder]
        </div> */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-sm font-light">
                    <img
                        src={backgroundImage}
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-6xl mx-auto px-8 lg:px-12">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Text Content */}
                    <div className="space-y-8">
                        <div className="space-y-6">
                            <h1 className="text-6xl lg:text-7xl font-light text-white leading-tight tracking-tight">
                                Sahara
                                <span className="block font-normal ">
                                    Adventures
                                </span>
                            </h1>

                            <p className="text-xl text-white font-light max-w-lg leading-relaxed">
                                Discover the desert with premium quad
                                experiences and guided adventures
                            </p>
                        </div>

                        {/* CTA Button */}
                        <div className="pt-4">
                            <Link
                                href={route("vehicle.ra")}
                                className="group px-8 py-4 bg-gray-900 text-white font-medium rounded-none hover:bg-gray-800 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                            >
                                Explore Adventures
                                <span className="inline-block ml-2 transform group-hover:translate-x-1 transition-transform duration-200">
                                    →
                                </span>
                            </Link>
                        </div>
                    </div>

                    {/* Vehicle Placeholder */}
                    <div className="flex justify-center lg:justify-end">
                        <div className="relative">
                            {/* Main vehicle placeholder */}
                            <div className="w-82 h-56 flex items-center justify-center">
                                <img src={quadImage} alt="" />
                            </div>

                            {/* Minimal accent */}
                            {/* <div className="absolute -top-2 -right-2 w-4 h-4 bg-gray-900"></div> */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Minimal stats */}
            {/* <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
                <div className="flex items-center space-x-12 text-gray-100 text-sm font-light">
                    <div>500+ Adventures</div>
                    <div className="w-px h-4 bg-gray-300"></div>
                    <div>Premium Fleet</div>
                    <div className="w-px h-4 bg-gray-300"></div>
                    <div>Expert Guides</div>
                </div>
            </div> */}
        </div>
    );
}
