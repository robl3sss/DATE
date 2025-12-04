import React, { useState, useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';
import loveSong from '../assets/love.mp3';

export default function DateInvitation() {
  const [isOpen, setIsOpen] = useState(false);
  const [stage, setStage] = useState('music'); // 👈 PRIMERA PANTALLA: activar música
  const [fadeIn, setFadeIn] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noClickCount, setNoClickCount] = useState(0);
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [musicStarted, setMusicStarted] = useState(false);
  const audioRef = useRef(null); // usaremos Audio() en JS, no <audio> del DOM

  useEffect(() => {
    setFadeIn(true);
  }, [stage]);

  const startMusic = () => {
    if (!musicStarted) {
      if (!audioRef.current) {
        const audio = new Audio(loveSong);
        audio.loop = true;
        audioRef.current = audio;
      }
      audioRef.current.currentTime = 0;
      audioRef.current
        .play()
        .then(() => {
          setMusicStarted(true);
          setFadeIn(false);
          setTimeout(() => setStage('envelope'), 300);
        })
        .catch((e) => {
          console.log('Audio play failed:', e);
        });
    } else {
      // si ya estaba sonando, solo pasamos al sobre
      setFadeIn(false);
      setTimeout(() => setStage('envelope'), 300);
    }
  };

  const openEnvelope = () => {
    setIsOpen(true);
    setTimeout(() => {
      setFadeIn(false);
      setTimeout(() => setStage('poem'), 300);
    }, 800);
  };

  const continueToInvitation = () => {
    setFadeIn(false);
    setTimeout(() => setStage('invitation'), 300);
  };

  const moveNoButton = () => {
    const newX = Math.random() * (window.innerWidth - 200);
    const newY = Math.random() * (window.innerHeight - 100);
    setNoButtonPosition({ x: newX, y: newY });
    setNoClickCount((prev) => prev + 1);
    setYesButtonSize((prev) => prev + 0.3);
  };

  const handleYes = () => {
    setFadeIn(false);
    setTimeout(() => setStage('accepted'), 300);
  };

  const goToSong = () => {
    setFadeIn(false);
    setTimeout(() => setStage('song'), 300);
  };

  const getNoButtonText = () => {
    if (noClickCount === 0) return 'No';
    if (noClickCount === 1) return 'Estás segura?';
    if (noClickCount === 2) return 'Piénsaloooo...';
    if (noClickCount === 3) return 'Alaaa siii?';
    return 'Te extraño';
  };

  // 0) Pantalla de activar música
  if (stage === 'music') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex flex-col items-center justify-center p-6">
        <div className="text-center mb-10">
          <h1 className="text-white text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Courier New, monospace' }}>
            Antes de comenzar...
          </h1>
          <p className="text-gray-300 text-lg max-w-xl" style={{ fontFamily: 'Courier New, monospace' }}>
            Toca el botón para activar la música
            <br />
            y luego te voy a enseñar algo muy especial que hice para ti.
          </p>
        </div>

        <button
          onClick={startMusic}
          className="bg-gradient-to-r from-red-700 to-red-900 text-white px-10 py-5 rounded-2xl text-2xl font-bold border-4 border-red-950 shadow-2xl hover:scale-105 hover:from-red-600 hover:to-red-800 transition-all duration-300"
          style={{ fontFamily: 'Courier New, monospace' }}
        >
          Activar música
        </button>
      </div>
    );
  }

  // 1) Pantalla 1: Sobre cerrado
  if (stage === 'envelope') {
    return (
      <div
        className={`min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4 transition-opacity duration-700 ${
          fadeIn ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="relative">
          <div
            onClick={openEnvelope}
            className="cursor-pointer transform hover:scale-105 transition-all duration-500"
          >
            <div
              className={`relative w-96 h-64 transition-all duration-700 ${
                isOpen ? 'translate-y-4' : ''
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg shadow-2xl border-4 border-red-900 transition-all duration-500"></div>

              <div
                className={`absolute top-0 left-0 right-0 h-36 bg-gradient-to-br from-gray-600 to-gray-800 origin-top transition-all duration-1000 shadow-xl border-l-4 border-r-4 border-red-900 ${
                  isOpen ? 'rotate-x-180' : ''
                }`}
                style={{
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                  transformStyle: 'preserve-3d',
                }}
              ></div>

              <div
                className={`absolute inset-0 bg-amber-50 m-5 rounded transition-all duration-1000 border-2 border-gray-500 ${
                  isOpen ? 'translate-y-[-120px] shadow-2xl' : 'translate-y-0'
                }`}
              >
                <div className="p-6 text-center flex flex-col items-center justify-center h-full relative">
                  <Heart
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 text-red-300 opacity-20 transition-all duration-500"
                    fill="#dc2626"
                  />
                  <p
                    className="text-gray-900 font-bold text-2xl mb-2 relative z-10 transition-all duration-500"
                    style={{ fontFamily: 'Courier New, monospace', letterSpacing: '0.05em' }}
                  >
                    Tienes un mensaje
                  </p>
                  <p
                    className="text-gray-800 font-bold text-xl relative z-10 transition-all duration-500"
                    style={{ fontFamily: 'Courier New, monospace', letterSpacing: '0.05em' }}
                  >
                    de tu loquito...
                  </p>
                </div>
              </div>
            </div>
          </div>

          {!isOpen && (
            <p
              className="text-center mt-10 text-red-400 text-xl font-bold animate-bounce"
              style={{ fontFamily: 'Courier New, monospace' }}
            >
              Haz clic para abrir la carta
            </p>
          )}
        </div>
      </div>
    );
  }

  // 2) Pantalla 2: Poema con imagen
  if (stage === 'poem') {
    return (
      <div
        className={`min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4 relative overflow-hidden transition-opacity duration-700 ${
          fadeIn ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="bg-amber-50 rounded-lg shadow-2xl p-10 max-w-2xl w-full relative z-10 border-4 border-gray-700 transform transition-all duration-500"
          style={{ fontFamily: 'Courier New, monospace' }}
        >
          <div className="flex justify-center mb-8">
            <img
              src="https://i.imgur.com/cztm7yU.jpeg"
              alt="Pareja estilo Tim Burton"
              className="w-80 h-auto opacity-90 rounded-lg border-4 border-gray-600 shadow-xl transform hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="border-b-4 border-gray-600 pb-6 mb-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 transition-all duration-500">
              María René
            </h2>
          </div>

          <div className="text-gray-900 space-y-5 text-lg leading-relaxed">
            <p className="transition-all duration-500 hover:text-red-900">
              Mujer bella desde su risa hasta sus colochos, esa mezcla perfecta que me calma y me mueve el corazón al mismo tiempo.
            </p>
            <p className="transition-all duration-500 hover:text-red-900">
              Y tu forma de ser… tan única, tan tuya, tan especial, es lo que termina de enamorarme. Hay algo en cómo hablas, cómo miras, cómo sientes, que simplemente me gana.
            </p>
            <p className="transition-all duration-500 hover:text-red-900">
              Tú… tú no sabes cuánto significas para mí. Tus ojos hermosos hablan sin decir nada, y esos colochos que caen tan suaves parecen hechos para que uno se quede mirándote un poquito más.
            </p>
            <p className="transition-all duration-500 hover:text-red-900">
              Yo quiero verte feliz, y sé que todo estará bien, porque todo lo que siento, lo que pienso y lo que sueño contigo se lo dejo a Dios. Él sabe lo que guardo por ti y lo que pongo en sus manos para verte sonreír.
            </p>
            <p className="transition-all duration-500 hover:text-red-900">
              Aquí estaré siempre: para hacerte sonreír en tus días malos, para acompañarte en los difíciles, para recordarte que eres una mujer capaz de todo. Y yo, con todo mi corazón, estaré para ser tu apoyo.
            </p>
            <p className="italic font-bold transition-all duration-500 hover:text-red-900">
              Te adoro y te quiero, te voy a querer tanto como pueda, te voy a querer mientras tú me lo permitas, y un poquito más si tu corazón me deja.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <button
              onClick={continueToInvitation}
              className="bg-gradient-to-r from-red-700 to-red-900 text-white px-10 py-4 rounded-lg text-xl font-bold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border-4 border-red-950 shadow-lg"
            >
              Continuar
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3) Pantalla 3: Invitación a la cita
  if (stage === 'invitation') {
    return (
      <div
        className={`min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4 relative overflow-hidden transition-opacity duration-700 ${
          fadeIn ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="bg-amber-50 rounded-lg shadow-2xl p-10 max-w-xl w-full relative z-10 border-4 border-gray-700 transform transition-all duration-500"
          style={{ fontFamily: 'Courier New, monospace' }}
        >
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
                transition: 'all 0.3s ease',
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
            <p className="text-gray-900 italic text-lg mb-1">Con cariño,</p>
            <p className="text-gray-900 font-bold text-xl">
              Tu loquito que te adora mucho,
            </p>
            <p className="text-gray-900 font-bold text-xl">mujer bella</p>
          </div>
        </div>
      </div>
    );
  }

  // 4) Pantalla 4: Aceptación
  if (stage === 'accepted') {
    return (
      <div
        className={`min-h-screen bg-gradient-to-br from-red-950 via-gray-900 to-black flex items-center justify-center p-4 transition-opacity duration-700 ${
          fadeIn ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="bg-amber-50 rounded-lg shadow-2xl p-12 max-w-xl w-full text-center border-4 border-red-900 transform transition-all duration-500"
          style={{ fontFamily: 'Courier New, monospace' }}
        >
          <div className="mb-8">
            <Heart
              className="w-32 h-32 mx-auto text-red-700 animate-bounce transition-all duration-500"
              fill="#991b1b"
              stroke="#7f1d1d"
              strokeWidth="3"
            />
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

  // 5) Pantalla 5: Canción con corazones
  if (stage === 'song') {
    return (
      <div
        className={`min-h-screen bg-gradient-to-br from-red-950 via-gray-900 to-black flex items-center justify-center p-4 relative overflow-hidden transition-opacity duration-700 ${
          fadeIn ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-red-500"
            fill={i % 2 === 0 ? '#dc2626' : '#991b1b'}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
              opacity: 0.3 + Math.random() * 0.4,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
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

        <div
          className="bg-amber-50 rounded-lg shadow-2xl p-12 max-w-xl w-full text-center border-4 border-red-900 relative z-10 transform transition-all duration-500"
          style={{ fontFamily: 'Courier New, monospace' }}
        >
          <div className="mb-8">
            <Heart
              className="w-40 h-40 mx-auto text-red-700 animate-pulse transition-all duration-1000"
              fill="#991b1b"
              stroke="#7f1d1d"
              strokeWidth="3"
            />
          </div>

          <p className="text-3xl text-gray-900 mb-10 font-bold leading-relaxed transition-all duration-500">
            Esta canción me recuerda a ti
          </p>

          <div className="border-t-4 border-gray-600 pt-8 mt-8 transition-all duration-500">
            <p className="text-lg text-gray-800 italic mb-2">Escríbeme...</p>
            <p className="text-xl text-gray-900 font-bold">
              Tu loquito que te adora mucho,
            </p>
            <p className="text-xl text-gray-900 font-bold">mujer bella</p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}


