import React from 'react';

export default function PoemScreen({ fadeIn, continueToInvitation }) {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4 relative overflow-hidden transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
      <div className="bg-amber-50 rounded-lg shadow-2xl p-10 max-w-2xl w-full relative z-10 border-4 border-gray-700 transform transition-all duration-500" style={{ fontFamily: 'Courier New, monospace' }}>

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
