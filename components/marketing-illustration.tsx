export default function MarketingIllustration() {
  return (
    <div className="relative">
      {/* Base shape */}
      <div className="absolute bottom-0 w-full h-3/4 bg-pink-200 rounded-full"></div>

      {/* Computer screen */}
      <div className="relative z-10 bg-white rounded-lg shadow-lg p-2 w-full max-w-md mx-auto">
        <div className="bg-gray-100 rounded-md p-1 mb-2">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-400"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
            <div className="w-2 h-2 rounded-full bg-green-400"></div>
          </div>
        </div>
        <div className="bg-blue-50 p-4 rounded-md flex">
          <div className="w-1/2">
            <div className="bg-red-400 text-white p-2 rounded-md mb-2 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                  clipRule="evenodd"
                />
              </svg>
              Idea
            </div>
            <div className="bg-white p-2 rounded-md">
              <div className="h-2 bg-gray-200 rounded-full mb-2"></div>
              <div className="h-2 bg-gray-200 rounded-full mb-2 w-3/4"></div>
              <div className="h-2 bg-gray-200 rounded-full w-1/2"></div>
            </div>
          </div>
          <div className="w-1/2 pl-2">
            <div className="bg-white p-2 rounded-md mb-2">
              <div className="h-10 bg-red-100 rounded-md mb-2 flex items-center justify-center">
                <div className="w-6 h-6 bg-red-400 rounded-full"></div>
              </div>
              <div className="h-2 bg-gray-200 rounded-full mb-2"></div>
              <div className="h-2 bg-gray-200 rounded-full w-3/4"></div>
            </div>
            <div className="bg-purple-100 p-2 rounded-md flex items-center">
              <div className="w-6 h-6 bg-purple-400 rounded-full text-white flex items-center justify-center text-xs font-bold">
                ?
              </div>
              <div className="ml-2">
                <div className="h-2 bg-purple-200 rounded-full mb-1"></div>
                <div className="h-2 bg-purple-200 rounded-full w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Person sitting */}
      <div className="absolute bottom-10 left-10 z-20">
        <div className="relative">
          <div className="w-12 h-16 bg-blue-500 rounded-t-lg"></div>
          <div className="w-8 h-8 bg-amber-300 rounded-full absolute -top-8 left-2"></div>
          <div className="w-16 h-6 bg-blue-500 absolute -left-2 top-4 rounded-l-full"></div>
          <div className="w-16 h-6 bg-blue-500 absolute -right-2 top-8 rounded-r-full"></div>
          <div className="w-12 h-4 bg-amber-300 absolute top-16 rounded-b-lg"></div>
        </div>
      </div>

      {/* Person standing */}
      <div className="absolute bottom-10 right-20 z-20">
        <div className="relative">
          <div className="w-10 h-20 bg-orange-400 rounded-t-lg"></div>
          <div className="w-8 h-8 bg-amber-300 rounded-full absolute -top-8 left-1"></div>
          <div className="w-12 h-5 bg-orange-400 absolute -left-2 top-4 rounded-l-full"></div>
          <div className="w-12 h-5 bg-orange-400 absolute -right-2 top-8 rounded-r-full"></div>
          <div className="w-5 h-10 bg-amber-300 absolute -bottom-10 left-0 rounded-b-lg"></div>
          <div className="w-5 h-10 bg-amber-300 absolute -bottom-10 right-0 rounded-b-lg"></div>
        </div>
      </div>

      {/* Magnifying glass */}
      <div className="absolute bottom-10 right-0 z-10">
        <div className="relative">
          <div className="w-16 h-16 bg-orange-200 rounded-lg"></div>
          <div className="w-8 h-8 bg-yellow-400 absolute top-4 left-4 rounded-full border-4 border-orange-400"></div>
          <div className="w-4 h-12 bg-orange-400 absolute -bottom-8 -right-2 rotate-45 rounded-full"></div>
        </div>
      </div>

      {/* Plants */}
      <div className="absolute bottom-0 right-0 z-0">
        <div className="w-20 h-32">
          <div className="w-2 h-20 bg-green-600 absolute bottom-0 left-10"></div>
          <div className="w-10 h-6 bg-green-500 absolute bottom-16 left-6 rounded-l-full"></div>
          <div className="w-10 h-6 bg-green-500 absolute bottom-12 left-6 rounded-l-full"></div>
          <div className="w-10 h-6 bg-green-500 absolute bottom-8 left-6 rounded-l-full"></div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 z-0">
        <div className="w-20 h-32">
          <div className="w-2 h-20 bg-green-600 absolute bottom-0 left-10"></div>
          <div className="w-10 h-6 bg-green-500 absolute bottom-16 left-6 rounded-r-full"></div>
          <div className="w-10 h-6 bg-green-500 absolute bottom-12 left-6 rounded-r-full"></div>
          <div className="w-10 h-6 bg-green-500 absolute bottom-8 left-6 rounded-r-full"></div>
        </div>
      </div>

      {/* Clouds */}
      <div className="absolute top-0 right-20 z-0">
        <div className="w-20 h-8 bg-blue-100 rounded-full"></div>
      </div>
      <div className="absolute top-10 right-40 z-0">
        <div className="w-24 h-10 bg-blue-100 rounded-full"></div>
      </div>

      {/* Paper airplane */}
      <div className="absolute top-10 right-10 z-10">
        <div className="w-10 h-10 relative">
          <div className="absolute w-10 h-10 bg-blue-100 rotate-45 transform origin-bottom-left"></div>
          <div className="absolute w-5 h-5 bg-blue-200 rotate-45 transform origin-bottom-left"></div>
        </div>
      </div>
    </div>
  )
}
