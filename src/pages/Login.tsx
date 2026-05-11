import { motion } from 'motion/react';

export default function Login({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface px-6 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-tertiary/10 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 text-center space-y-8 max-w-sm"
      >
        <div className="space-y-4">
          <h1 className="text-4xl font-bold font-display tracking-tight text-white">
            Bienvenido a <br />
            <span className="text-emerald-400">Salud Fit Siglo XXI</span>
          </h1>
          <p className="text-on-surface-variant text-lg">
            Tu dosis de inspiración personalizada para un bienestar integral.
          </p>
        </div>

        <button
          onClick={onLogin}
          className="w-full flex items-center justify-center gap-3 bg-white text-black py-4 px-6 rounded-2xl font-bold hover:bg-gray-100 transition-transform active:scale-95 shadow-xl"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-6 h-6" />
          Continuar con Google
        </button>

        <p className="text-xs text-on-surface-variant/50">
          Al continuar, aceptas nuestros términos y condiciones.
        </p>
      </motion.div>
    </div>
  );
}
