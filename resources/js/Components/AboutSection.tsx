import React from 'react'
import { Award, Clock, Shield, Headphones } from 'lucide-react'
import desertLandscape from '../../assets/pexels-gabriel-garcia-1263144-2403629.jpg'
export default function AboutSection() {
  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-slate-800 leading-tight">
                Exploring The Excitement Of Buggies And Quads
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Nostrum laborum ut est dolorious suscipit eligendi provident facere ipsa laboriosae fuga.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <Award className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2">Quality</h3>
                  <p className="text-gray-600 text-sm">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <Clock className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2">Time</h3>
                  <p className="text-gray-600 text-sm">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <Shield className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2">Safety</h3>
                  <p className="text-gray-600 text-sm">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <Headphones className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2">Support</h3>
                  <p className="text-gray-600 text-sm">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit.
                  </p>
                </div>
              </div>
            </div>

            {/* View More Button */}
            <div className="pt-4">
              
              <button className="px-8 py-3 mt-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-colors duration-200 text-sm">
                VIEW MORE →
              </button>
            </div>
          </div>

          {/* Right Image */}
            <div className="relative flex items-center justify-center">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden shadow-lg bg-white">
              <img
              src={desertLandscape}
              alt="Desert Landscape"
              className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 bg-white/80 px-4 py-2 rounded shadow text-slate-800 font-semibold text-lg">
              Sahara Adventure Awaits
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  )
}
