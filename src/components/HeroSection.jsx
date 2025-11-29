import React from 'react';
import ronaldo from '../assets/ronaldo.jpg'

const HeroSection = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-6 p-6 bg-white rounded-lg shadow-md">
      {/* Main Headline Section */}
      <div className="lg:w-2/3">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Todays Headlines</h2>
        <div className="relative rounded-lg overflow-hidden shadow-lg">
          <img
            src={ronaldo}// Replace with your actual image
            alt="Main Headline"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6 text-white">
            <span className="text-sm font-semibold bg-red-600 px-2 py-1 rounded-full mb-2 inline-block">CONGRESS</span>
            <h3 className="text-xl font-semibold mb-2">Dems see one last chance to boost public support for impeachment</h3>
            <div className="flex items-center justify-between text-sm text-gray-200">
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                  <span>1.5M</span>
                </div>
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM10 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM14 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6z" />
                  </svg>
                  <span>35k</span>
                </div>
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                  <span>35k</span>
                </div>
              </div>
              <button className="flex items-center bg-green-500 px-3 py-1 rounded-full text-white text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Saved to pocket
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sports News Section */}
      <div className="lg:w-1/3">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Sports News</h2>
          <a href="#" className="text-blue-600 text-sm font-semibold">See all</a>
        </div>
        <div className="space-y-4">
          {/* Sports Card 1 */}
          <div className="flex items-center bg-gray-50 p-4 rounded-lg shadow-sm">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mr-4">
              {/* Team Logos */}
              <span className="text-xs font-semibold text-gray-600">VS</span>
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-gray-700">Tottenham Hotspur</span>
                <span className="font-bold text-gray-800">0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Real Madrid FC</span>
                <span className="font-bold text-gray-800">2</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">Get statistics for the Real Madrid vs. Tottenham Hotspur 2019 Audi Cup, Semifinals football match now.</p>
            </div>
          </div>

          {/* Sports Card 2 */}
          <div className="flex items-center bg-gray-50 p-4 rounded-lg shadow-sm">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mr-4">
              {/* Team Logos */}
              <span className="text-xs font-semibold text-gray-600">VS</span>
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-gray-700">Manchester United</span>
                <span className="font-bold text-gray-800">0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Leicester City</span>
                <span className="font-bold text-gray-800">2</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">Get statistics for Manchester United vs. Leicester City 2019 Audi Cup, Semifinals football match now.</p>
            </div>
          </div>

            <div className="flex items-center bg-gray-50 p-4 rounded-lg shadow-sm">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mr-4">
              {/* Team Logos */}
              <span className="text-xs font-semibold text-gray-600">VS</span>
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-gray-700">Tottenham Hotspur</span>
                <span className="font-bold text-gray-800">0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Real Madrid FC</span>
                <span className="font-bold text-gray-800">2</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">Get statistics for the Real Madrid vs. Tottenham Hotspur 2019 Audi Cup, Semifinals football match now.</p>
            </div>
          </div>

          {/* Sports Card 2 */}
          <div className="flex items-center bg-gray-50 p-4 rounded-lg shadow-sm">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mr-4">
              {/* Team Logos */}
              <span className="text-xs font-semibold text-gray-600">VS</span>
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-gray-700">Manchester United</span>
                <span className="font-bold text-gray-800">0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Leicester City</span>
                <span className="font-bold text-gray-800">2</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">Get statistics for Manchester United vs. Leicester City 2019 Audi Cup, Semifinals football match now.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;