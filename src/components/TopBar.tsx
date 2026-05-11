import { User } from 'firebase/auth';

export default function TopBar({ user }: { user: User }) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-surface/70 backdrop-blur-xl border-b border-white/5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
          <img 
            src={user.photoURL || 'https://via.placeholder.com/40'} 
            alt="Profile" 
            className="w-full h-full object-cover" 
          />
        </div>
        <h1 className="text-xl font-bold font-display tracking-tight text-emerald-400">
          Salud Fit Siglo XXI
        </h1>
      </div>
      <button className="text-on-surface-variant hover:text-white transition-colors">
        <span className="material-symbols-outlined">notifications</span>
      </button>
    </header>
  );
}
