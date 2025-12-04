import React from 'react';
import { Heart } from 'lucide-react';

export default function AcceptedScreen({ fadeIn, goToSong }) {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-red-950 via-gray-900 to-black flex items-center justify-center p-4 transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
      <div className="bg-amber-50 rounded-lg shadow-2xl p-12 max-w-xl w-full text-center border-4 border-red-900 transform transition-all duration-500" style={{ fontFamily: 'Courier New, monospace' }}>
        <div className="mb-8">
          <Heart className="w-32 h-32 mx-auto text-red-700 animate-bounce transition-all duration-500" fill="#991b1b" stroke="#7f1d1d" strokeWidth="3" />
        </div>

        <p className="text-3xl text-gray-900 mb-6 font-bold transition-all duration-500">
          ¡Sabía que dirías que sí!
        </p>
        <p className="text-xl text-gray-800 mb-10 leading-relaxed transition-all duration-500">
          Solo dime si todo está bien, y coordinamos cómo vernos
        </p>

        <div className="mt-10">
          <button
            onClick={goToSong}
            className="bg-gradient-to-r from-red-700 to-red-900 text-white px-10 py-4 rounded-lg text-xl font-bold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border-4 border-red-950 shadow-lg"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
