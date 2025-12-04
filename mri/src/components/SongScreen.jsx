import React from 'react';
import { Heart } from 'lucide-react';

export default function SongScreen({ fadeIn }) {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-red-950 via-gray-900 to-black flex items-center justify-center p-4 relative overflow-hidden transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
      {[...Array(20)].map((_, i) => (
        <Heart
          key={i}
          className="absolute text-red-500"
          fill={i % 2 === 0 ? "#dc2626" : "#991b1b"}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${20 + Math.random() * 40}px`,
            height: `${20 + Math.random() * 40}px`,
            opacity: 0.3 + Math.random() * 0.4,
            animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`
          }}
        />
      ))}

      <style>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 0.3;
          }
          25% { 
            transform: translateY(-30px) translateX(15px) rotate(8deg);
            opacity: 0.6;
          }
          50% { 
            transform: translateY(-50px) translateX(-15px) rotate(-8deg);
            opacity: 0.8;
          }
          75% { 
            transform: translateY(-30px) translateX(20px) rotate(5deg);
            opacity: 0.5;
          }
        }
      `}</style>

      <div className="bg-amber-50 rounded-lg shadow-2xl p-12 max-w-xl w-full text-center border-4 border-red-900 relative z-10 transform transition-all duration-500" style={{ fontFamily: 'Courier New, monospace' }}>
        <div className="mb-8">
          <Heart className="w-40 h-40 mx-auto text-red-700 animate-pulse transition-all duration-1000" fill="#991b1b" stroke="#7f1d1d" strokeWidth="3" />
        </div>

        <p className="text-3xl text-gray-900 mb-10 font-bold leading-relaxed transition-all duration-500">
          Esta canción me recuerda a ti
        </p>

        <div className="border-t-4 border-gray-600 pt-8 mt-8 transition-all duration-500">
          <p className="text-lg text-gray-800 italic mb-2">
            Escríbeme...
          </p>
          <p className="text-xl text-gray-900 font-bold">
            Tu loquito que te adora mucho,
          </p>
          <p className="text-xl text-gray-900 font-bold">
            mujer bella
          </p>
        </div>
      </div>
    </div>
  );
}
