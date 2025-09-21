import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl min-w-80 mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-2xl font-light text-gray-900 tracking-tight mb-4">
              Sahara
              <span className="font-normal text-gray-600 ml-1">Adventures</span>
            </div>
            <p className="text-gray-600 font-light max-w-md leading-relaxed">
              Premium desert quad experiences with expert guides and top-quality equipment for unforgettable adventures.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-4">Adventures</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-light">Desert Tours</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-light">Sunset Rides</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-light">Group Packages</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-4">Contact</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-light">Book Now</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-light">Support</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-light">Location</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t border-gray-200 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-500 font-light">
            © 2024 Sahara Adventures. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
