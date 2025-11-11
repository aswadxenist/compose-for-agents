import React, { useState } from 'react';

function App() {
  const [balance] = useState('4.58');
  const [currentSlide, setCurrentSlide] = useState(0);

  const mainServices = [
    { name: 'Mohon', icon: '📱' },
    { name: 'Aliran tunai', icon: '📊' },
    { name: 'Pindah', icon: '✈️' },
    { name: 'Semua kad', icon: '💳' }
  ];

  const featuredServices = [
    { name: 'Goal City', icon: '⚽', badge: 'NEW' },
    { name: 'BUDI95', icon: '🏛️', badge: 'PUMP' },
    { name: 'EV Charging', icon: '🔌', badge: '' },
    { name: 'Travel Coins', icon: '💰', badge: '' }
  ];

  const myServices = [
    { name: 'Reload', icon: '📱', color: 'bg-blue-100' },
    { name: 'Insurance', icon: '🛡️', color: 'bg-green-100' },
    { name: 'RFID', icon: '📡', color: 'bg-orange-100' },
    { name: 'Send Money', icon: '💸', color: 'bg-purple-100' }
  ];

  const banners = [
    { id: 1, text: 'Satu aplikasi untuk SEMUA stesen minyak', bg: 'bg-blue-600' },
    { id: 2, text: 'Earn rewards with every transaction', bg: 'bg-purple-600' },
    { id: 3, text: 'Pay bills and save more', bg: 'bg-green-600' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Status Bar */}
      <div className="bg-blue-600 text-white px-4 py-2 flex justify-between items-center text-sm">
        <span className="font-semibold">7:11</span>
        <div className="flex items-center gap-2">
          <span>4G</span>
          <span>57%</span>
        </div>
      </div>

      {/* Header Section */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white px-4 pt-4 pb-8 rounded-b-3xl">
        {/* Country Selector */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <span className="text-2xl">🇲🇾</span>
            <span className="font-medium">Malaysia</span>
            <span className="text-xs">▼</span>
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center text-2xl relative">
            👤
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
              3
            </span>
          </div>
        </div>

        {/* Balance Display */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-lg">✓</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-4xl font-bold">RM {balance}</span>
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-lg">👁️</span>
              </div>
            </div>
          </div>
          <button className="text-sm flex items-center gap-1 text-white/90">
            Lihat butiran baki →
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-medium text-sm flex items-center gap-2 shadow-lg">
            + Tambah nilai
          </button>
          <button className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-medium text-sm flex items-center gap-2">
            Transaksi →
          </button>
        </div>
      </div>

      {/* Main Services */}
      <div className="bg-white mx-4 -mt-4 rounded-2xl shadow-lg p-4 mb-4">
        <div className="grid grid-cols-4 gap-4">
          {mainServices.map((service, index) => (
            <button key={index} className="flex flex-col items-center gap-2 p-2 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl">
                {service.icon}
              </div>
              <span className="text-xs text-gray-700 text-center">{service.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Promotional Cards */}
      <div className="px-4 mb-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-4 flex items-center gap-3">
            <div className="text-3xl">🌱</div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                <span className="bg-yellow-400 text-yellow-900 text-xs px-2 py-0.5 rounded-full font-bold">RM</span>
              </div>
              <p className="text-sm font-semibold text-gray-800">Jom tambah duit</p>
              <p className="text-xs text-gray-600">Mula dari RM10 sahaja</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 flex items-center gap-3">
            <div className="text-3xl">🎁</div>
            <div>
              <p className="text-sm font-semibold text-gray-800">GOrewards</p>
              <p className="text-lg font-bold text-blue-600">55 mata</p>
            </div>
          </div>
        </div>
      </div>

      {/* Banner Carousel */}
      <div className="px-4 mb-4">
        <div className="relative overflow-hidden rounded-2xl">
          <div 
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {banners.map((banner) => (
              <div key={banner.id} className="w-full flex-shrink-0">
                <div className={`${banner.bg} p-6 rounded-2xl text-white min-h-[180px] flex flex-col justify-center`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">🏛️</span>
                    <span className="text-2xl">🏛️</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{banner.text}</h3>
                  <div className="w-32 h-32 bg-white/20 rounded-lg absolute right-4 bottom-4 flex items-center justify-center">
                    <span className="text-4xl">📱</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-3">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  currentSlide === index ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Featured Services */}
      <div className="px-4 mb-4">
        <h2 className="text-lg font-bold text-gray-800 mb-3">Disyorkan</h2>
        <div className="grid grid-cols-4 gap-3">
          {featuredServices.map((service, index) => (
            <button key={index} className="flex flex-col items-center gap-2 relative">
              {service.badge && (
                <span className={`absolute -top-1 -right-1 text-xs px-2 py-0.5 rounded-full font-bold z-10 ${
                  service.badge === 'NEW' ? 'bg-red-500 text-white' : 'bg-pink-500 text-white'
                }`}>
                  {service.badge}
                </span>
              )}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                {service.icon}
              </div>
              <span className="text-xs text-gray-700 text-center">{service.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* My Services */}
      <div className="px-4 mb-20">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-gray-800">Kegemaran Saya</h2>
          <button className="text-blue-600 font-semibold text-sm">Edit</button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {myServices.map((service, index) => (
            <button key={index} className="flex flex-col items-center gap-2">
              <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center text-3xl shadow-md`}>
                {service.icon}
              </div>
              <span className="text-xs text-gray-700 text-center">{service.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 safe-area-bottom">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button className="flex flex-col items-center gap-1 text-blue-600">
            <div className="text-2xl">🏠</div>
            <span className="text-xs font-medium">Utama</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500">
            <div className="text-2xl">🛒</div>
            <span className="text-xs">Lazada</span>
          </button>
          <button className="flex flex-col items-center gap-1 -mt-6">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg">
              📷
            </div>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500">
            <div className="text-2xl">💰</div>
            <span className="text-xs">GOfinance</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500">
            <div className="text-2xl">📍</div>
            <span className="text-xs">Near Me</span>
          </button>
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-4 w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-lg flex items-center justify-center text-white text-2xl z-50 animate-bounce">
        💬
      </button>
    </div>
  );
}

export default App;
