'use client';
import { useState, useEffect } from 'react';
import { api, type LocationData, type LocationsSummary } from '@/services/api';

export default function SedesInternacionales() {
  const [locations, setLocations] = useState<LocationData[]>([]);
  const [summary, setSummary] = useState<LocationsSummary | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const [locs, sum] = await Promise.all([
        api.getLocations(),
        api.getLocationsSummary(),
      ]);
      setLocations(locs);
      setSummary(sum);
    };
    fetchData();
  }, []);

  return (
    <>
      {/* Global Map Visualization Section */}
      <section className="relative w-full h-[320px] rounded-3xl overflow-hidden bg-surface-container-low border border-outline-variant">
        <div className="absolute inset-0 z-0"></div>
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div
            className="w-full max-w-5xl h-full relative opacity-80"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBq-izaSuEXwNxz8Wv1HVYZ2j5be6OaQDOIUyMIv7xDrYjk_owOdsYsKma6FeJM6OZPP8oq7pSgWCuP1tMkned_0wfC1kyXvGsHFYqkJXLuEWtBqponEckaxzGfHaFJo-6WnNfEf7hknAzL8RXK4iYtSOb76NKA1flxQn2Dng3W8CIrvB4dDrMCp7DtnIgd6hLYGpdW-r1RBNRNEHT7Xfeox1arsDwWdfifFudmbrsnv1gzQocuASQaKg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Dynamic Map Pointers based on Latitude/Longitude */}
            {locations.map((loc) => {
              // Convert lat/long to approximate CSS percentages (simplified projection)
              // This is a naive conversion for demonstration; a real map uses a mapping library.
              // Assuming map bounds: lat 70 to -60, lon -130 to 130
              const top = `${((70 - loc.latitude) / 130) * 100}%`;
              const left = `${((loc.longitude + 130) / 260) * 100}%`;
              return (
                <div
                  key={loc.id}
                  className="absolute flex flex-col items-center group cursor-pointer"
                  style={{ top, left }}
                >
                  <div className="w-3 h-3 bg-primary rounded-full active-dot"></div>
                  <span className="mt-2 font-label-sm text-label-sm bg-surface-container px-sm rounded border border-primary/40 text-primary uppercase">
                    {loc.country}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="absolute top-lg left-lg z-20">
          <div className="glass-card px-lg py-md rounded-xl">
            <h3 className="font-label-md text-label-md text-primary uppercase tracking-widest mb-xs">
              Red Operativa
            </h3>
            <p className="font-headline-md text-headline-md font-bold text-on-surface">Conexión Global</p>
          </div>
        </div>
      </section>

      {/* Headquarters Cards (Bento/Asymmetric Style) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {locations.map((loc, index) => {
          // Cycle through some colors based on index
          const colors = ['bg-emerald-400', 'bg-emerald-400', 'bg-tertiary'];
          const colorClass = colors[index % colors.length];

          return (
            <div key={loc.id} className="glass-card rounded-3xl p-lg flex flex-col group hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex justify-between items-start mb-lg">
                <div className="space-y-xs">
                  <h2 className="font-headline-md text-headline-md font-extrabold flex items-center gap-sm">
                    {loc.country}
                    <span className={`w-2 h-2 ${colorClass} rounded-full`}></span>
                  </h2>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    {loc.hub_type}
                  </p>
                </div>
                <span className="material-symbols-outlined text-primary text-[32px] opacity-40 group-hover:opacity-100 transition-opacity">
                  {loc.icon}
                </span>
              </div>
              <div className="space-y-md flex-1">
                <div className="flex items-center justify-between p-md bg-surface-variant/30 rounded-xl">
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined text-on-surface-variant">inventory_2</span>
                    <span className="font-body-md text-body-md">Total Stock</span>
                  </div>
                  <span className="font-headline-md text-headline-md text-primary">
                    {loc.total_stock_mt.toLocaleString()} TN
                  </span>
                </div>
                <div className="flex items-center justify-between p-md bg-surface-variant/30 rounded-xl">
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined text-on-surface-variant">local_shipping</span>
                    <span className="font-body-md text-body-md">Active Shipments</span>
                  </div>
                  <span className="font-headline-md text-headline-md text-on-surface">
                    {loc.active_shipments}
                  </span>
                </div>
                <div className="flex items-center gap-md mt-lg pt-lg border-t border-outline-variant/30">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden">
                    {loc.manager_avatar_url ? (
                      <img
                        className="w-full h-full object-cover"
                        alt="Site Manager"
                        src={loc.manager_avatar_url}
                      />
                    ) : (
                      <span className="material-symbols-outlined text-secondary">person</span>
                    )}
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">Site Manager</p>
                    <p className="font-label-md text-label-md font-bold text-on-surface">{loc.site_manager}</p>
                  </div>
                </div>
              </div>
              <button className="mt-xl w-full py-md rounded-xl border border-primary text-primary font-bold hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-sm">
                View Details
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Footer Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-md">
        <div className="bg-surface-container-high p-lg rounded-xl border border-outline-variant flex flex-col items-center justify-center text-center">
          <p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">Consolidado Global</p>
          <p className="font-headline-lg text-headline-lg font-black text-primary">
            {summary ? summary.consolidado_global_mt.toLocaleString() : '—'} TN
          </p>
        </div>
        <div className="bg-surface-container-high p-lg rounded-xl border border-outline-variant flex flex-col items-center justify-center text-center">
          <p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">En Tránsito</p>
          <p className="font-headline-lg text-headline-lg font-black text-on-surface">
            {summary?.en_transito ?? '—'}
          </p>
        </div>
        <div className="bg-surface-container-high p-lg rounded-xl border border-outline-variant flex flex-col items-center justify-center text-center">
          <p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">Eficiencia Operativa</p>
          <p className="font-headline-lg text-headline-lg font-black text-tertiary">
            {summary?.eficiencia_operativa ?? '—'}%
          </p>
        </div>
        <div className="bg-surface-container-high p-lg rounded-xl border border-outline-variant flex flex-col items-center justify-center text-center">
          <p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">Alertas Activas</p>
          <p className="font-headline-lg text-headline-lg font-black text-error">
            {summary ? String(summary.alertas_activas).padStart(2, '0') : '—'}
          </p>
        </div>
      </div>
    </>
  );
}
