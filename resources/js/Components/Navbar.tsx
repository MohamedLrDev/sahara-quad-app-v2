import React, { useState } from "react";
import { Link } from "@inertiajs/react";

interface NavbarProps {
    auth: {
        user?: {
            name: string;
            email: string;
        };
    } | null;
}
// Navbar Component
function Navbar({ auth }: NavbarProps) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
            <div className="mx-auto flex max-w-7xl min-w-80 items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12 py-4 md:py-6">
                {/* Logo */}
                <Link className="flex items-center" href={route("welcome")}>
                    <div className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 tracking-tight">
                        Sahara
                        <span className="font-normal text-gray-600 ml-1">
                            Adventures
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
                    <a
                        href="#"
                        className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200"
                    >
                        Adventures
                    </a>
                    <a
                        href="#"
                        className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200"
                    >
                        Fleet
                    </a>
                    <a
                        href="#"
                        className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200"
                    >
                        About
                    </a>

                    {auth?.user ? (
                        <Link
                            href={route("dashboard")}
                            className="px-6 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                        >
                            Dashboard
                        </Link>
                    ) : (
                        <div className="flex items-center space-x-4">
                            <Link
                                href={route("login")}
                                className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200"
                            >
                                Log in
                            </Link>
                            <Link
                                href={route("register")}
                                className="px-6 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                            >
                                Get Started
                            </Link>
                        </div>
                    )}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        {isMobileMenuOpen ? (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.5"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.5"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden border-t border-gray-200 bg-white">
                    <div className="px-4 py-6 space-y-4">
                        <a
                            href="#"
                            className="block text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200 py-2"
                        >
                            Adventures
                        </a>
                        <a
                            href="#"
                            className="block text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200 py-2"
                        >
                            Fleet
                        </a>
                        <a
                            href="#"
                            className="block text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200 py-2"
                        >
                            About
                        </a>

                        <div className="pt-4 border-t border-gray-200">
                            {auth?.user ? (
                                <a
                                    href="#"
                                    className="block w-full text-center px-6 py-3 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors duration-200"
                                >
                                    Dashboard
                                </a>
                            ) : (
                                <div className="space-y-3">
                                    <a
                                        href="#"
                                        className="block text-center text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200 py-2"
                                    >
                                        Log in
                                    </a>
                                    <a
                                        href="#"
                                        className="block w-full text-center px-6 py-3 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors duration-200"
                                    >
                                        Get Started
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
export default Navbar;
