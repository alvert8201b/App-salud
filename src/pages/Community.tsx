import { motion } from 'motion/react';

export default function Community() {
  const posts = [
    {
      author: 'Alejandro M.',
      role: 'Guerrero HIIT',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      time: 'Hace 2 horas',
      content: '¡Sesión superada hoy en el centro Siglo XXI! 🦾 Nuevo récord personal en peso muerto. Sintiendo el futuro del fitness. ¿Quién se apunta al equipo de las 6AM mañana?',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800',
      kcal: '640 kcal',
      likes: 42,
      comments: 12
    },
    {
      author: 'Elena R.',
      role: 'Experta Plant-Based',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
      time: 'Hace 5 horas',
      content: 'Combustible de recuperación rápida. 🥗 La nutrición es el 80% del juego. Este bol tiene todo lo que necesito para aguantar mi sesión de yoga de la tarde.',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
      tags: ['VEGGIE', 'PROTEÍNA+'],
      likes: 89,
      comments: 24
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex gap-4 items-center">
        <div className="relative flex-grow">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-base">search</span>
          <input 
            type="text" 
            placeholder="Buscar en la comunidad..." 
            className="w-full bg-surface-container-low border-none rounded-2xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <button className="bg-primary text-on-primary p-3 rounded-2xl shadow-lg active:scale-90 transition-transform">
          <span className="material-symbols-outlined">add</span>
        </button>
      </div>

      {/* Leaderboard */}
      <section className="glass-card rounded-3xl p-6 space-y-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined fill-1">leaderboard</span>
            Líderes Siglo XXI
          </h3>
          <span className="text-[10px] font-bold uppercase tracking-widest text-secondary opacity-70">Semanal</span>
        </div>
        <div className="grid grid-cols-3 gap-3 pt-2">
          {[
            { name: 'Alejandro M.', rank: 1, pts: '2.4k pts', img: posts[0].avatar, color: 'border-primary', bgColor: 'bg-primary/5' },
            { name: 'Elena R.', rank: 2, pts: '1.9k pts', img: posts[1].avatar, color: 'border-secondary', bgColor: 'bg-white/5' },
            { name: 'Marcos V.', rank: 3, pts: '1.7k pts', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200', color: 'border-tertiary', bgColor: 'bg-white/5' }
          ].map((u, i) => (
            <div key={i} className={`flex flex-col items-center p-3 rounded-2xl border border-white/5 ${u.bgColor} space-y-2`}>
              <div className="relative">
                <img src={u.img} alt={u.name} className={`w-12 h-12 rounded-full object-cover border-2 ${u.color}`} />
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${u.rank === 1 ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-white'}`}>
                  {u.rank}
                </div>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-bold whitespace-nowrap">{u.name}</p>
                <p className="text-[8px] text-tertiary font-bold tracking-tighter">{u.pts}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Posts */}
      <div className="space-y-6 pb-4">
        {posts.map((post, i) => (
          <motion.article 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-white/5 shadow-xl"
          >
            <div className="p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="text-sm font-bold">{post.author}</h4>
                  <p className="text-[10px] text-on-surface-variant">{post.time} • {post.role}</p>
                </div>
              </div>
              <button className="text-on-surface-variant">
                <span className="material-symbols-outlined">more_horiz</span>
              </button>
            </div>
            
            <div className="relative aspect-square">
              <img src={post.image} alt="Post content" className="w-full h-full object-cover" />
              {post.kcal && (
                <div className="absolute top-4 right-4 glass-card px-3 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-primary">
                  <span className="material-symbols-outlined text-sm fill-1">bolt</span>
                  {post.kcal}
                </div>
              )}
              {post.tags && (
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {post.tags.map((tag, j) => (
                    <span key={j} className="glass-card px-3 py-1 rounded-full text-[10px] font-bold">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="p-5 space-y-4">
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {post.content}
              </p>
              <div className="flex items-center gap-6 pt-2">
                <button className="flex items-center gap-1 text-primary group transition-all">
                  <span className="material-symbols-outlined group-active:scale-125 transition-transform fill-1">front_hand</span>
                  <span className="text-xs font-bold">{post.likes} Choca esos cinco</span>
                </button>
                <button className="flex items-center gap-1 text-on-surface-variant">
                  <span className="material-symbols-outlined">chat_bubble_outline</span>
                  <span className="text-xs font-bold">{post.comments}</span>
                </button>
                <button className="flex items-center gap-1 text-on-surface-variant ml-auto">
                  <span className="material-symbols-outlined">share</span>
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
