import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <section className="space-y-1">
        <h2 className="text-3xl font-bold font-display flex items-center gap-2">
           ¡Hola, Guerrero!
        </h2>
        <p className="text-on-surface-variant">Tu dosis de inspiración personalizada para hoy.</p>
      </section>

      {/* Tip of the Day */}
      <motion.section 
        whileHover={{ scale: 1.02 }}
        className="relative h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-2xl group"
      >
        <img 
          src="https://images.unsplash.com/photo-1610873167013-2dd675d30ef4?auto=format&fit=crop&q=80&w=1200" 
          alt="Smoothie" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 space-y-4">
          <div className="inline-flex items-center px-3 py-1 bg-primary text-on-primary rounded-full text-xs font-bold gap-1">
            <span className="material-symbols-outlined text-sm">bolt</span>
            CONSEJO DEL DÍA
          </div>
          <h3 className="text-3xl font-bold font-display leading-tight">Hidratación Inteligente</h3>
          <p className="text-on-surface-variant max-w-sm line-clamp-2">
            No esperes a tener sed. Beber agua con electrolitos naturales como el limón mejora tu rendimiento.
          </p>
          <div className="flex items-center gap-2 text-primary font-bold group-hover:translate-x-2 transition-transform">
            <span>Leer más</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </div>
        </div>
      </motion.section>

      {/* Weekly Tips */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xl font-bold font-display">Consejos Semanales</h3>
          <button className="text-primary text-sm font-bold">Ver todos</button>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
          {[
            { 
              title: 'Nutrición Celular', 
              desc: 'Añade semillas de chía a tu desayuno para obtener omega-3 sostenido.',
              icon: 'restaurant',
              color: 'bg-emerald-400/10 text-emerald-400',
              read: '4 min'
            },
            { 
              title: 'Pausa Consciente', 
              desc: 'La técnica 4-7-8 reduce el cortisol de inmediato. ¡Pruébala ahora!',
              icon: 'psychology',
              color: 'bg-blue-400/10 text-blue-400',
              read: '2 min'
            },
            { 
              title: 'Micro-entrenos', 
              desc: '10 minutos de movilidad articular cada mañana resetean tu postura.',
              icon: 'fitness_center',
              color: 'bg-orange-400/10 text-orange-400',
              read: '5 min'
            }
          ].map((tip, i) => (
            <div key={i} className="flex-shrink-0 w-64 glass-card rounded-3xl p-6 space-y-4 flex flex-col justify-between hover:bg-white/15 transition-colors">
              <div className="space-y-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tip.color}`}>
                  <span className="material-symbols-outlined text-3xl">{tip.icon}</span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-lg">{tip.title}</h4>
                  <p className="text-on-surface-variant text-sm line-clamp-2">{tip.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-primary text-xs font-bold opacity-80">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span>{tip.read} de lectura</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Metrics Row */}
      <section className="grid grid-cols-2 gap-4">
        {[
          { label: 'BPM Media', value: '72', icon: 'favorite', color: 'text-primary' },
          { label: 'Sueño', value: '7.5h', icon: 'bedtime', color: 'text-tertiary' },
          { label: 'Pasos Hoy', value: '8.4k', icon: 'footprint', color: 'text-secondary' },
          { label: 'kcal', value: '420', icon: 'local_fire_department', color: 'text-error' },
        ].map((stat, i) => (
          <div key={i} className="glass-card rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-1 border-white/5">
            <span className={`material-symbols-outlined mb-1 ${stat.color}`}>{stat.icon}</span>
            <span className={`text-2xl font-bold font-display ${stat.color}`}>{stat.value}</span>
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-50">{stat.label}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
