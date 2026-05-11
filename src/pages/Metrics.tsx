import { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, useAdvancedMarkerRef, Pin } from '@vis.gl/react-google-maps';
import { motion, AnimatePresence } from 'motion/react';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY' && API_KEY !== 'MY_GOOGLE_MAPS_KEY';

const LOCATIONS = [
  { 
    id: 'gym-1', 
    name: 'Siglo XXI Wellness Center', 
    type: 'gym', 
    lat: 40.4168, 
    lng: -3.7038, 
    rating: 4.8, 
    reviews: 124, 
    distance: '1.2 km', 
    time: '15 min', 
    occupancy: 'Media',
    isOpen: true
  },
  { 
    id: 'rest-1', 
    name: 'Bio-Vital Bowls', 
    type: 'restaurant', 
    lat: 40.4200, 
    lng: -3.7000, 
    rating: 4.9, 
    reviews: 86, 
    distance: '0.8 km', 
    time: '10 min', 
    occupancy: 'Baja',
    isOpen: true
  },
  { 
    id: 'route-1', 
    name: 'Ruta del Río', 
    type: 'route', 
    lat: 40.4100, 
    lng: -3.7100, 
    rating: 4.7, 
    reviews: 210, 
    distance: '2.5 km', 
    time: '30 min', 
    occupancy: 'Alta',
    isOpen: true
  }
];

export default function Metrics() {
  const [selectedPlace, setSelectedPlace] = useState<typeof LOCATIONS[0] | null>(LOCATIONS[0]);

  if (!hasValidKey) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center p-6 space-y-4">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined text-4xl text-primary">map</span>
        </div>
        <h2 className="text-xl font-bold font-display">Clave de Google Maps requerida</h2>
        <p className="text-sm text-on-surface-variant max-w-xs">
          Para ver el mapa interactivo y descubrir rutas y centros, debes configurar tu clave de API en los secretos del proyecto.
        </p>
        <div className="text-left bg-surface-container-high p-4 rounded-xl text-xs space-y-2 border border-white/5 shadow-inner">
          <p><strong>1.</strong> Obtén una clave en Google Cloud Console.</p>
          <p><strong>2.</strong> En AI Studio, ve a <strong>Ajustes (⚙️)</strong> → <strong>Secrets</strong>.</p>
          <p><strong>3.</strong> Añade <code>GOOGLE_MAPS_PLATFORM_KEY</code> con tu clave.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative -mx-5 -mt-24 h-screen overflow-hidden">
      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          defaultCenter={{ lat: 40.4168, lng: -3.7038 }}
          defaultZoom={14}
          mapId="SaludFitMap"
          colorScheme="DARK"
          gestureHandling="greedy"
          disableDefaultUI={true}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="w-full h-full"
        >
          {LOCATIONS.map((loc) => (
            <LocationMarker 
              key={loc.id} 
              place={loc} 
              isSelected={selectedPlace?.id === loc.id}
              onClick={() => setSelectedPlace(loc)} 
            />
          ))}
        </Map>
      </APIProvider>

      {/* Floating Info Overlay (Simulated activity) */}
      <div className="absolute top-28 left-4 right-4 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-3 rounded-2xl flex items-center gap-3 shadow-2xl max-w-sm pointer-events-auto border-emerald-400/20"
        >
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-on-primary">
            AM
          </div>
          <div className="flex-grow">
            <p className="text-[10px] font-bold"><strong>Alex M.</strong> acaba de completar esta ruta</p>
            <p className="text-[8px] opacity-60">Hace 2 min • 5.2 km 🔥</p>
          </div>
        </motion.div>
      </div>

      {/* Details Bottom Sheet */}
      <AnimatePresence>
        {selectedPlace && (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="absolute bottom-20 left-0 w-full z-40"
          >
            <div className="mx-4 glass-card rounded-t-[32px] p-6 pb-12 shadow-[0_-20px_50px_rgba(0,0,0,0.3)] border-white/10 ring-1 ring-white/5">
              <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-6" />
              
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold font-display">{selectedPlace.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="flex text-emerald-400">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`material-symbols-outlined text-sm ${i < Math.floor(selectedPlace.rating) ? 'fill-1' : ''}`}>
                          star
                        </span>
                      ))}
                    </span>
                    <span className="text-xs text-on-surface-variant">{selectedPlace.rating} ({selectedPlace.reviews} reseñas)</span>
                  </div>
                </div>
                {selectedPlace.isOpen && (
                  <div className="bg-emerald-400/10 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    Abierto ahora
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3 mb-8">
                {[
                  { label: 'Distancia', value: selectedPlace.distance, icon: 'distance' },
                  { label: 'Llegada', value: selectedPlace.time, icon: 'timer' },
                  { label: 'Ocupación', value: selectedPlace.occupancy, icon: 'group' },
                ].map((stat, i) => (
                  <div key={i} className="bg-surface-container-low p-3 rounded-2xl text-center space-y-1 border border-white/5 shadow-inner">
                    <span className="material-symbols-outlined text-emerald-400 text-lg">{stat.icon}</span>
                    <p className="text-[8px] uppercase font-bold opacity-50">{stat.label}</p>
                    <p className="text-xs font-bold">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                <motion.button 
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-primary text-on-primary py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                >
                  <span className="material-symbols-outlined text-xl">share</span>
                  Compartir con la Comunidad
                </motion.button>
                <motion.button 
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white/5 border border-primary/30 text-primary py-4 rounded-2xl font-bold hover:bg-white/10 transition-colors"
                >
                  Cómo llegar
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LocationMarker({ place, isSelected, onClick }: { 
  place: typeof LOCATIONS[0], 
  isSelected: boolean,
  onClick: () => void 
}) {
  const icon = place.type === 'gym' ? 'fitness_center' : place.type === 'restaurant' ? 'restaurant' : 'directions_run';
  const color = place.type === 'gym' ? '#ffb3af' : place.type === 'restaurant' ? '#b2cad3' : '#54d7f3';

  return (
    <AdvancedMarker
      position={{ lat: place.lat, lng: place.lng }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <div className="flex flex-col items-center group">
        <motion.div 
          animate={{ 
            scale: isSelected ? 1.2 : 1,
            y: isSelected ? -5 : 0 
          }}
          className={`
            relative w-12 h-12 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300
            ${isSelected ? 'ring-4 ring-white/30' : 'ring-2 ring-white/10'}
          `}
          style={{ backgroundColor: color }}
        >
          <span className="material-symbols-outlined text-surface text-2xl fill-1">
            {icon}
          </span>
          {isSelected && (
            <motion.div 
              layoutId="glow"
              className="absolute inset-0 rounded-full blur-xl opacity-50"
              style={{ backgroundColor: color }}
            />
          )}
        </motion.div>
        <span className={`
          mt-2 px-3 py-1 glass-card rounded-full text-[10px] font-bold shadow-2xl
          ${isSelected ? 'bg-white/90 text-surface backdrop-blur-none' : 'text-white'}
        `}>
          {place.name}
        </span>
      </div>
    </AdvancedMarker>
  );
}
