import React, { useState } from "react";
import {
    Car,
    MapPin,
    Camera,
    Mountain,
    Coffee,
    Users,
    Clock,
    Star,
    Calendar,
    Phone,
} from "lucide-react";
import Navbar from "@/Components/Navbar";
import desertImage from "../../assets/pexels-tomas-malik-793526-1703312.jpg"
import { Head } from "@inertiajs/react";
interface Activity {
    id: number;
    title: string;
    description: string;
    fullDescription: string;
    icon: React.ReactNode;
    category: string;
    duration: string;
    rating: number;
    priceRange: string;
    bestTime: string;
    difficulty: "Easy" | "Moderate" | "Challenging";
}


export default function VehicleRentalActivities() {
    const [activeCategory, setActiveCategory] = useState<string>("all");
    const [expandedCard, setExpandedCard] = useState<number | null>(null);

    const activities: Activity[] = [
        {
            id: 1,
            title: "Mountain Adventures",
            description: "Scenic routes and breathtaking views",
            fullDescription:
                "Experience the thrill of mountain driving with winding roads that lead to spectacular viewpoints. Our recommended routes include the Alpine Circuit, Mountain Vista Drive, and the challenging Serpentine Pass. Perfect for photography enthusiasts and nature lovers who want to capture stunning landscapes and wildlife.",
            icon: <Mountain className="w-5 h-5" />,
            category: "adventure",
            duration: "4-8 hours",
            rating: 4.8,
            priceRange: "Free - $50",
            bestTime: "Spring to Fall",
            difficulty: "Moderate",
        },
        {
            id: 2,
            title: "City Photography Tours",
            description: "Urban exploration and architectural photography",
            fullDescription:
                "Navigate through historic districts, modern skylines, and hidden urban gems. Our curated city routes include stops at iconic landmarks, street art locations, and architectural marvels. Ideal for photographers wanting to capture the essence of urban life with convenient parking spots at each location.",
            icon: <Camera className="w-5 h-5" />,
            category: "leisure",
            duration: "3-6 hours",
            rating: 4.6,
            priceRange: "Free - $30",
            bestTime: "Year-round",
            difficulty: "Easy",
        },
        {
            id: 3,
            title: "Business District Access",
            description: "Professional meetings and corporate events",
            fullDescription:
                "Streamline your business travel with direct access to major business districts, conference centers, and corporate headquarters. Our vehicles ensure you arrive professionally and on time, with GPS navigation to premium parking locations and backup routes during peak hours.",
            icon: <Coffee className="w-5 h-5" />,
            category: "business",
            duration: "1-8 hours",
            rating: 4.9,
            priceRange: "Variable",
            bestTime: "Weekdays",
            difficulty: "Easy",
        },
        {
            id: 4,
            title: "Family Weekend Getaways",
            description: "Perfect destinations for family adventures",
            fullDescription:
                "Create lasting memories with family-friendly destinations including theme parks, beaches, national parks, and interactive museums. All routes are planned with rest stops, family restaurants, and entertainment options suitable for all ages. Safety and comfort guaranteed.",
            icon: <Users className="w-5 h-5" />,
            category: "family",
            duration: "1-3 days",
            rating: 4.7,
            priceRange: "$100 - $400",
            bestTime: "Year-round",
            difficulty: "Easy",
        },
        {
            id: 5,
            title: "Coastal Scenic Drives",
            description: "Breathtaking ocean views and seaside experiences",
            fullDescription:
                "Follow stunning coastal highways with panoramic ocean views, charming seaside towns, and pristine beaches. Routes include lighthouse visits, seafood restaurants, and scenic overlooks perfect for sunset viewing. Weather-dependent activities with indoor alternatives provided.",
            icon: <MapPin className="w-5 h-5" />,
            category: "adventure",
            duration: "4-10 hours",
            rating: 4.9,
            priceRange: "$50 - $200",
            bestTime: "Late Spring to Early Fall",
            difficulty: "Easy",
        },
        {
            id: 6,
            title: "Wine Country Tours",
            description: "Vineyard visits and wine tasting experiences",
            fullDescription:
                "Explore renowned wine regions with guided routes to boutique wineries, vineyard tours, and tasting rooms. Includes recommendations for designated drivers, local accommodations, and gourmet dining experiences. Perfect for romantic getaways and group celebrations.",
            icon: <Star className="w-5 h-5" />,
            category: "leisure",
            duration: "6-12 hours",
            rating: 4.8,
            priceRange: "$150 - $500",
            bestTime: "Harvest Season",
            difficulty: "Easy",
        },
    ];

    const categories = [
        { id: "all", label: "All Activities" },
        { id: "adventure", label: "Adventure" },
        { id: "leisure", label: "Leisure" },
        { id: "business", label: "Business" },
        { id: "family", label: "Family" },
    ];

    const filteredActivities =
        activeCategory === "all"
            ? activities
            : activities.filter(
                  (activity) => activity.category === activeCategory
              );

    const toggleCard = (id: number) => {
        setExpandedCard(expandedCard === id ? null : id);
    };

    return (
        <div className="min-h-screen bg-white">
            <Head title="Vehicle Rental Activities" />
            {/* Custom CSS for golden ratio */}
            <style>{`
        .golden-container { max-width: 1200px; }
        .golden-section { aspect-ratio: 1.618; }
      `}</style>

            {/* Header */}
            <Navbar auth={null} />

            {/* Hero Section with Image Placeholder */}
            <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
                <div className="golden-container mx-auto px-6 py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
                        <div className="lg:col-span-3">
                            <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-tight">
                                Your Next
                                <br />
                                <span className="text-gray-600">Adventure</span>
                                <br />
                                Awaits
                            </h1>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
                                Discover amazing activities and destinations
                                after renting your perfect vehicle. From
                                mountain adventures to coastal drives, we've
                                curated the best experiences for every type of
                                traveler.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                <button className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                                    Explore Activities →
                                </button>
                                <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                                    <Phone className="w-4 h-4" />
                                    Call Us: (555) 123-4567
                                </button>
                            </div>
                            <div className="flex items-center gap-8 text-sm text-gray-500">
                                <div className="flex items-center gap-2">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    <span>4.8/5 Rating</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="w-4 h-4" />
                                    <span>10,000+ Happy Customers</span>
                                </div>
                            </div>
                        </div>

                        {/* Image Placeholder */}
                        <div className="lg:col-span-2">
                            <div className="golden-section bg-gray-200 rounded-2xl flex items-center justify-center relative overflow-hidden">
                                {/* <div className="text-center text-gray-500">
                                    <Car className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                                    <p className="text-lg font-medium">
                                        Hero Image
                                    </p>
                                    <p className="text-sm">
                                        Premium Vehicle Adventure
                                    </p>
                                </div> */}
                                <img src={desertImage} alt="Desert Image" />
                                {/* Decorative overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-300/20"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="golden-container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-3xl font-light text-gray-900 mb-2">
                                50+
                            </div>
                            <div className="text-gray-600">Curated Routes</div>
                        </div>
                        <div>
                            <div className="text-3xl font-light text-gray-900 mb-2">
                                15
                            </div>
                            <div className="text-gray-600">Vehicle Types</div>
                        </div>
                        <div>
                            <div className="text-3xl font-light text-gray-900 mb-2">
                                24/7
                            </div>
                            <div className="text-gray-600">Support</div>
                        </div>
                        <div>
                            <div className="text-3xl font-light text-gray-900 mb-2">
                                99%
                            </div>
                            <div className="text-gray-600">Satisfaction</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Activities Section */}
            <section id="activities" className="py-20 bg-gray-50">
                <div className="golden-container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-light text-gray-900 mb-6">
                            Popular Activities
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Whether you're seeking adventure, relaxation, or
                            business efficiency, we have the perfect activity
                            recommendations for your rental experience.
                        </p>
                    </div>

                    {/* Category Filter */}
                    <div className="flex gap-4 mb-12 overflow-x-auto justify-center">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`px-6 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                                    activeCategory === category.id
                                        ? "bg-gray-900 text-white"
                                        : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                                }`}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>

                    {/* Activities Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredActivities.map((activity) => (
                            <div
                                key={activity.id}
                                className="bg-white rounded-2xl p-8 hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-100"
                                onClick={() => toggleCard(activity.id)}
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl">
                                        {activity.icon}
                                    </div>
                                    <div className="flex items-center gap-1 text-sm text-gray-500">
                                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                        <span>{activity.rating}</span>
                                    </div>
                                </div>

                                <h3 className="text-xl font-medium text-gray-900 mb-3">
                                    {activity.title}
                                </h3>

                                <p className="text-gray-600 mb-4 leading-relaxed">
                                    {activity.description}
                                </p>

                                <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 mb-4">
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4" />
                                        <span>{activity.duration}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        <span>{activity.bestTime}</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-900">
                                        {activity.priceRange}
                                    </span>
                                    <span
                                        className={`text-xs px-2 py-1 rounded-full ${
                                            activity.difficulty === "Easy"
                                                ? "bg-green-100 text-green-800"
                                                : activity.difficulty ===
                                                  "Moderate"
                                                ? "bg-yellow-100 text-yellow-800"
                                                : "bg-red-100 text-red-800"
                                        }`}
                                    >
                                        {activity.difficulty}
                                    </span>
                                </div>

                                {expandedCard === activity.id && (
                                    <div className="mt-6 pt-6 border-t border-gray-100">
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {activity.fullDescription}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="golden-container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-light mb-6">
                        Ready to Start Your Journey?
                    </h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        Book your vehicle today and unlock access to our
                        exclusive activity guides and recommendations.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-white text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                            Browse Vehicles
                        </button>
                        <button className="border border-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                            Download Activity Guide
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
