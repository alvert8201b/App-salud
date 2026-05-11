import { cn } from '../lib/utils';

type Tab = 'home' | 'community' | 'metrics' | 'profile';

export default function BottomBar({ activeTab, setActiveTab }: { activeTab: Tab, setActiveTab: (tab: Tab) => void }) {
  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'home', label: 'Inicio', icon: 'home' },
    { id: 'community', label: 'Comunidad', icon: 'groups' },
    { id: 'metrics', label: 'Métricas', icon: 'monitoring' },
    { id: 'profile', label: 'Perfil', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 px-4 pb-6 pt-2 bg-surface/80 backdrop-blur-xl border-t border-white/5">
      <div className="max-w-md mx-auto flex justify-between items-center h-16">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex flex-col items-center justify-center transition-all duration-300 rounded-2xl px-4 py-2",
              activeTab === tab.id 
                ? "text-emerald-400 bg-emerald-400/10 scale-110 shadow-[0_0_20px_rgba(52,211,153,0.1)]" 
                : "text-on-surface-variant hover:text-emerald-300"
            )}
          >
            <span className={cn(
              "material-symbols-outlined text-2xl",
              activeTab === tab.id && "fill-1"
            )}>
              {tab.icon}
            </span>
            <span className="text-[10px] font-medium font-display uppercase tracking-wider mt-1">
              {tab.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
