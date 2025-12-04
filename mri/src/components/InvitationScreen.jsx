import React from 'react';

export default function InvitationScreen({
  fadeIn,
  handleYes,
  moveNoButton,
  yesButtonSize,
  noClickCount,
  noButtonPosition,
  getNoButtonText
}) {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4 relative overflow-hidden transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
      <div className="bg-amber-50 rounded-lg shadow-2xl p-10 max-w-xl w-full relative z-10 border-4 border-gray-700 transform transition-all duration-500" style={{ fontFamily: 'Courier New, monospace' }}>

        <div className="border-b-4 border-gray-600 pb-6 mb-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 transition-all duration-500">
            Para María René
          </h2>
        </div>

        <div className="mb-10 text-gray-900 space-y-5 text-center">
          <p className="text-lg leading-relaxed transition-all duration-500">
            Me estabas platicando que te aburres, sé que es complicado vernos, pero te invito a una cita el día sábado si no estás ocupada.
          </p>
          <div className="my-8 py-6">
            <p className="text-2xl leading-relaxed font-bold text-red-900 transition-all duration-500 animate-pulse">
              ¿Quieres salir conmigo?
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 items-center pt-6">
          <button
            onClick={handleYes}
            style={{ transform: `scale(${yesButtonSize})` }}
            className="bg-gradient-to-r from-red-700 to-red-900 text-white px-10 py-5 rounded-lg text-xl font-bold hover:shadow-2xl transition-all duration-300 border-4 border-red-950 shadow-lg hover:from-red-600 hover:to-red-800"
          >
            Sí, me encantaría
          </button>

          <button
            onClick={moveNoButton}
            style={{
              position: noClickCount > 0 ? 'fixed' : 'relative',
              left: noClickCount > 0 ? `${noButtonPosition.x}px` : 'auto',
              top: noClickCount > 0 ? `${noButtonPosition.y}px` : 'auto',
              transition: 'all 0.3s ease'
            }}
            className="bg-gradient-to-r from-gray-600 to-gray-800 text-white px-10 py-5 rounded-lg text-xl font-bold hover:shadow-2xl transition-all duration-300 border-4 border-gray-900 shadow-lg"
          >
            {getNoButtonText()}
          </button>
        </div>

        {noClickCount > 0 && (
          <div className="mt-8 p-5 bg-red-200 rounded-lg border-4 border-red-900 animate-pulse transition-all duration-500">
            <p className="text-lg text-red-950 font-bold text-center">
              El botón de "Sí" está creciendo... es una señal
            </p>
          </div>
        )}

        <div className="mt-10 pt-6 border-t-4 border-gray-600 text-right transition-all duration-500">
          <p className="text-gray-900 italic text-lg mb-1">
            Con cariño,
          </p>
          <p className="text-gray-900 font-bold text-xl">
            Tu loquito que te adora mucho,
          </p>
          <p className="text-gray-900 font-bold text-xl">
            mujer bella
          </p>
        </div>
      </div>
    </div>
  );
}
