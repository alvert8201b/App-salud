import { User } from 'firebase/auth';
import { motion } from 'motion/react';

export default function Profile({ user, onLogout }: { user: User, onLogout: () => void }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <h2 className="text-3xl font-bold font-display">Mi Perfil</h2>

      <div className="flex flex-col items-center gap-4 py-8">
        <div className="relative">
          <img 
            src={user.photoURL || 'https://via.placeholder.com/120'} 
            alt="Profile" 
            className="w-32 h-32 rounded-full object-cover border-4 border-primary/20 p-1 shadow-2xl"
          />
          <button className="absolute bottom-0 right-0 bg-primary text-on-primary p-2 rounded-full shadow-lg">
            <span className="material-symbols-outlined text-sm">edit</span>
          </button>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-bold font-display">{user.displayName}</h3>
          <p className="text-on-surface-variant">{user.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {[
          { icon: 'settings', label: 'Configuración', desc: 'Preferencias, privacidad y seguridad' },
          { icon: 'notifications', label: 'Notificaciones', desc: 'Alertas de actividad y comunidad' },
          { icon: 'health_and_safety', label: 'Datos de Salud', desc: 'Sincronización con otros dispositivos' },
          { icon: 'help', label: 'Ayuda y Soporte', desc: 'Preguntas frecuentes y soporte técnico' },
        ].map((item, i) => (
          <button key={i} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:bg-white/15 transition-colors text-left group">
            <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">{item.icon}</span>
            </div>
            <div className="flex-grow">
              <h4 className="font-bold">{item.label}</h4>
              <p className="text-xs text-on-surface-variant">{item.desc}</p>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
          </button>
        ))}
      </div>

      <button 
        onClick={onLogout}
        className="w-full bg-error-container/20 text-error border border-error/20 py-4 rounded-2xl font-bold hover:bg-error/10 transition-colors flex items-center justify-center gap-2"
      >
        <span className="material-symbols-outlined">logout</span>
        Cerrar Sesión
      </button>

      <div className="text-center pb-8 opacity-20">
        <p className="text-[10px] uppercase font-bold tracking-[0.2em]">Salud Fit Siglo XXI v1.0</p>
      </div>
    </div>
  );
}
