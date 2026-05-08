import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import { useEffect } from 'react';
import L from 'leaflet';

// Fix default Leaflet marker icon URLs
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const issIcon = L.divIcon({
  className: 'iss-custom-marker',
  html: `<div style="
    width:40px;height:40px;
    background:rgba(224, 82, 82, 0.2);
    border:2px solid #e05252;
    border-radius:50%;
    display:flex;align-items:center;justify-content:center;
    box-shadow: 0 0 15px rgba(224, 82, 82, 0.5);
    position: relative;
  ">
    <div style="width: 12px; height: 12px; background: #e05252; border-radius: 50%;"></div>
    <div style="position: absolute; font-size: 20px; top: -10px; right: -10px;">🛰️</div>
  </div>`,
  iconSize:   [40, 40],
  iconAnchor: [20, 20],
});

function MapFollower({ lat, lng }) {
  const map = useMap();
  useEffect(() => {
    if (lat != null && lng != null && lat !== 0 && lng !== 0) {
      map.panTo([lat, lng], { animate: true, duration: 1.5 });
    }
  }, [lat, lng, map]);
  return null;
}

export default function ISSMap({ positions, loading, error, nearestPlace, currentSpeed, lastUpdated, theme }) {
  const currentPos = positions[positions.length - 1];
  const lat = currentPos?.latitude ?? 0;
  const lng = currentPos?.longitude ?? 0;

  // Filter valid coordinates for the path
  const pathCoordinates = (positions || [])
    .filter(p => p && p.latitude != null && p.longitude != null)
    .map(p => [p.latitude, p.longitude]);

  const hasValidPos = lat !== 0 || lng !== 0;

  return (
    <div className={`flex flex-col h-full rounded-xl overflow-hidden border transition-all ${
      theme === 'light' ? 'bg-white border-cream-400' : 'bg-slate-950 border-slate-800'
    }`}>
      {/* Map Container */}
      <div className="relative h-[350px] w-full">
        {(loading && pathCoordinates.length === 0) && (
          <div className={`absolute inset-0 z-[1000] flex items-center justify-center ${theme === 'light' ? 'bg-cream-100/80' : 'bg-slate-950/80'}`}>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 border-4 border-coral-500 border-t-transparent rounded-full animate-spin" />
              <span className={`text-sm font-bold ${theme === 'light' ? 'text-navy-900' : 'text-cream-100'}`}>Connecting to ISS...</span>
            </div>
          </div>
        )}
        
        <MapContainer
          center={[lat || 0, lng || 0]}
          zoom={3}
          minZoom={2}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
          zoomControl={true}
          attributionControl={true}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url={theme === 'light' 
              ? "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            }
          />
          
          {hasValidPos && (
            <>
              <MapFollower lat={lat} lng={lng} />
              {pathCoordinates.length > 0 && (
                <Polyline 
                  positions={pathCoordinates} 
                  color="#e05252" 
                  weight={3} 
                  opacity={0.8} 
                />
              )}
              <Marker position={[lat, lng]} icon={issIcon}>
                <Popup className="iss-popup">
                  <div className={`p-1 min-w-[180px] ${theme === 'light' ? 'text-navy-900' : 'text-cream-100'}`}>
                    <h3 className={`font-bold border-b pb-1 mb-2 flex items-center gap-2 ${theme === 'light' ? 'text-navy-900 border-cream-400' : 'text-white border-slate-700'}`}>
                      <span className="text-lg">🛰️</span> ISS Current Position
                    </h3>
                    <div className={`space-y-1.5 text-xs ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                      <div className="flex justify-between">
                        <span className="font-medium">Latitude:</span>
                        <span className={`font-bold ${theme === 'light' ? 'text-navy-900' : 'text-white'}`}>{lat.toFixed(4)}°</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Longitude:</span>
                        <span className={`font-bold ${theme === 'light' ? 'text-navy-900' : 'text-white'}`}>{lng.toFixed(4)}°</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Speed:</span>
                        <span className="text-coral-500 font-bold">{currentSpeed ? `${currentSpeed.toFixed(0)} km/h` : '...'}</span>
                      </div>
                      <div className={`pt-1 border-t ${theme === 'light' ? 'border-cream-100' : 'border-slate-800'}`}>
                        <span className="font-medium block mb-0.5">Nearest Place:</span>
                        <span className={`font-semibold ${theme === 'light' ? 'text-navy-900' : 'text-white'}`}>{nearestPlace}</span>
                      </div>
                      <div className="pt-1 text-[10px] text-slate-400 flex items-center gap-1">
                        <span>🕒</span> {lastUpdated ? lastUpdated.toLocaleTimeString() : '...'}
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            </>
          )}
        </MapContainer>

        {/* Live Indicator Overlay */}
        <div className="absolute top-4 right-4 z-[1000]">
          <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm border transition-all ${
            theme === 'light' ? 'bg-white border-cream-400' : 'bg-slate-900 border-slate-800'
          } ${
            error ? 'text-red-500' : (theme === 'light' ? 'text-green-600' : 'text-green-400')
          }`}>
            <span className={`w-2 h-2 rounded-full ${error ? 'bg-red-500 animate-pulse' : 'bg-green-600 animate-pulse'}`}></span>
            {error ? 'Connection Lost' : 'Live Tracking'}
          </div>
        </div>
      </div>
    </div>
  );
}
