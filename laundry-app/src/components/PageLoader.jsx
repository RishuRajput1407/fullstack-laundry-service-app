import React from 'react'

const PageLoader = () => (
  <div id="page-loader" className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600 z-50 transition-opacity duration-500">
    <div className="text-center">
      <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4 animate-pulse">
        <div className="text-blue-600 text-3xl rounded-full overflow-hidden">
          <img src="G-logo.jpg" alt="Fresh & Clean" className="w-16 h-16 object-cover" />
        </div>
      </div>
      <h2 className="text-3xl font-bold text-white mb-2">Fresh & Clean</h2>
      <div className="flex gap-2 justify-center">
        <div className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '0.4s' }}></div>
      </div>
    </div>
  </div>
)

export default PageLoader