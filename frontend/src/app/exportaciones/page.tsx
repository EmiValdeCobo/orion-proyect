'use client';
import { useState, useEffect } from 'react';
import { api, type ShipmentData, type ExportRegion, type ExportStats } from '@/services/api';

export default function ExportacionesLogistica() {
  const [shipments, setShipments] = useState<ShipmentData[]>([]);
  const [regions, setRegions] = useState<ExportRegion[]>([]);
  const [stats, setStats] = useState<ExportStats | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const [ship, reg, st] = await Promise.all([
        api.getShipments(),
        api.getExportRegions(),
        api.getExportStats(),
      ]);
      setShipments(ship);
      setRegions(reg);
      setStats(st);
    };
    fetchData();
  }, []);

  return (
    <>
      <div className="mb-xl relative z-10">
        <h1 className="font-headline-lg text-headline-lg font-extrabold text-primary">
          Exportaciones y Logística
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Monitoreo en tiempo real de la cadena de suministro global.
        </p>
      </div>

      {/* KPI Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-lg mb-xl relative z-10">
        <div className="glass-card p-lg rounded-xl">
          <div className="flex justify-between items-start mb-sm">
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
              Volumen Mensual
            </p>
            <span className="material-symbols-outlined text-primary">query_stats</span>
          </div>
          <h3 className="font-headline-lg text-headline-lg font-bold">
            {stats ? stats.volumen_mensual_tons.toLocaleString() : '—'}k Tons
          </h3>
          <div className="flex items-center gap-xs mt-xs text-primary">
            <span className="material-symbols-outlined text-[16px]">trending_up</span>
            <span className="font-label-sm text-label-sm">+{stats?.volumen_change_pct ?? 0}% vs prev month</span>
          </div>
        </div>
        <div className="glass-card p-lg rounded-xl">
          <div className="flex justify-between items-start mb-sm">
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
              En Tránsito
            </p>
            <span className="material-symbols-outlined text-secondary">sailing</span>
          </div>
          <h3 className="font-headline-lg text-headline-lg font-bold">{stats?.en_transito ?? '—'} Units</h3>
          <p className="font-label-sm text-label-sm text-on-surface-variant mt-xs">
            Across {stats?.rutas_globales ?? 0} global routes
          </p>
        </div>
        <div className="glass-card p-lg rounded-xl border-error/30 bg-error-container/5">
          <div className="flex justify-between items-start mb-sm">
            <p className="font-label-sm text-label-sm text-error uppercase tracking-widest">
              Alertas Críticas
            </p>
            <span
              className="material-symbols-outlined text-error"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              warning
            </span>
          </div>
          <h3 className="font-headline-lg text-headline-lg font-bold text-error">
            {stats ? String(stats.alertas_criticas).padStart(2, '0') : '—'} Delayed
          </h3>
          <p className="font-label-sm text-label-sm text-error/80 mt-xs">
            Immediate action required
          </p>
        </div>
        <div className="glass-card p-lg rounded-xl">
          <div className="flex justify-between items-start mb-sm">
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
              Efficiency Rate
            </p>
            <span className="material-symbols-outlined text-tertiary">bolt</span>
          </div>
          <h3 className="font-headline-lg text-headline-lg font-bold">{stats?.efficiency_rate ?? '—'}%</h3>
          <div className="w-full bg-surface-container-high h-1.5 rounded-full mt-md overflow-hidden">
            <div className="bg-tertiary h-full" style={{ width: `${stats?.efficiency_rate ?? 0}%` }}></div>
          </div>
        </div>
      </section>

      {/* Main Content Area: Active Shipments & Dest Regions */}
      <div className="grid grid-cols-12 gap-lg relative z-10">
        {/* Shipments List (Bento Section) */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-lg">
          <div className="glass-card rounded-xl p-lg flex-1">
            <div className="flex justify-between items-center mb-lg">
              <h2 className="font-headline-md text-headline-md font-bold">Cargamentos Activos</h2>
              <button className="font-label-md text-label-md text-primary flex items-center gap-xs hover:underline">
                View All Shipments <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
            <div className="space-y-md">
              {shipments.map((shipment) => {
                const isDelayed = shipment.status === 'retrasado';
                const isPrep = shipment.status === 'en_preparacion';
                const isDelivered = shipment.status === 'entregado';

                let bgClass = 'bg-surface-container-low border-outline-variant hover:border-primary';
                let iconClass = 'bg-primary-container/30 text-primary';
                let iconName = 'local_shipping';
                let statusLabelClass = 'bg-primary-container/30 text-primary';
                let statusLabel = 'En Tránsito';
                let progressClass = 'bg-primary';

                if (isDelayed) {
                  bgClass = 'bg-surface-container-low border-error/40 relative overflow-hidden';
                  iconClass = 'bg-error-container/20 text-error';
                  iconName = 'priority_high';
                  statusLabelClass = 'bg-error/20 text-error font-bold';
                  statusLabel = 'Retrasado';
                  progressClass = 'bg-error';
                } else if (isPrep) {
                  iconClass = 'bg-primary-container/30 text-primary';
                  iconName = 'factory';
                  statusLabelClass = 'bg-surface-container-highest text-on-surface-variant';
                  statusLabel = 'En Preparación';
                } else if (isDelivered) {
                  iconClass = 'bg-emerald-500/20 text-emerald-500';
                  iconName = 'check_circle';
                  statusLabelClass = 'bg-emerald-500/20 text-emerald-500 font-bold';
                  statusLabel = 'Entregado';
                  progressClass = 'bg-emerald-500';
                }

                return (
                  <div key={shipment.id} className={`border rounded-lg p-md transition-all group ${bgClass}`}>
                    {isDelayed && <div className="absolute left-0 top-0 h-full w-1 bg-error"></div>}
                    <div className="flex flex-wrap items-center justify-between gap-md mb-md">
                      <div className="flex items-center gap-md">
                        <div className={`w-12 h-12 rounded flex items-center justify-center ${iconClass}`}>
                          <span className="material-symbols-outlined">{iconName}</span>
                        </div>
                        <div>
                          <p className="font-label-md text-label-md font-bold text-on-surface">{shipment.order_code}</p>
                          <p className="font-label-sm text-label-sm text-on-surface-variant">
                            {shipment.material_name}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className={`px-sm py-xs font-label-sm text-label-sm rounded uppercase ${statusLabelClass}`}>
                          {statusLabel}
                        </span>
                        <p className={`font-label-sm text-label-sm mt-xs ${isDelayed ? 'text-error' : 'text-on-surface-variant'}`}>
                          {isDelayed && shipment.delay_hours
                            ? `ETA: Delayed ${shipment.delay_hours}h`
                            : isPrep
                            ? `Ship date: ${shipment.departure_date || 'TBD'}`
                            : isDelivered
                            ? `Arrived: ${shipment.arrival_date}`
                            : `ETA: ${shipment.arrival_date || 'TBD'}`}
                        </p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-md mb-xs ${isPrep ? 'opacity-50' : ''}`}>
                      <span className="font-label-sm text-label-sm w-20 text-on-surface">{shipment.origin}</span>
                      <div className="flex-1 h-2 bg-surface-container-high rounded-full overflow-hidden flex relative">
                        <div className={`${progressClass} h-full rounded-full ${!isDelayed && !isDelivered && !isPrep ? 'shadow-[0_0_8px_rgba(173,199,247,0.5)]' : ''}`} style={{ width: `${shipment.progress_pct}%` }}></div>
                      </div>
                      <span className="font-label-sm text-label-sm w-20 text-right text-on-surface">{shipment.destination}</span>
                    </div>
                    <div className={`flex justify-between text-[10px] font-label-sm px-20 ${isDelayed ? 'text-error/80' : 'text-on-surface-variant'}`}>
                      {isDelayed && shipment.delay_reason ? (
                        <span>{shipment.delay_reason}</span>
                      ) : (
                        <>
                          <span>Departure</span>
                          <span>{shipment.progress_pct}% complete</span>
                          <span>Destination</span>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Analytics Sidebar (Bento Section) */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-lg">
          {/* Top Destination Regions */}
          <div className="glass-card rounded-xl p-lg">
            <h2 className="font-label-md text-label-md font-bold mb-lg uppercase tracking-widest text-on-surface-variant">
              Destinos Principales
            </h2>
            <div className="space-y-lg">
              {regions.map((region) => (
                <div key={region.id} className="flex items-center gap-md">
                  <div className={`w-10 h-10 rounded-full bg-${region.color_class}-container/20 flex items-center justify-center font-bold text-${region.color_class}`}>
                    {region.code}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-xs">
                      <p className="font-label-md text-label-md text-on-surface">{region.name}</p>
                      <span className="font-label-sm text-label-sm text-on-surface">{region.percentage}%</span>
                    </div>
                    <div className="w-full bg-surface-container-high h-1.5 rounded-full">
                      <div className={`bg-${region.color_class} h-full`} style={{ width: `${region.percentage}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Map Preview */}
          <div className="glass-card rounded-xl overflow-hidden flex flex-col h-64 relative group">
            <div className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-110">
              <img
                className="w-full h-full object-cover"
                alt="Global Logistic Routes Map"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB4KsJcW3Sm38QbTpOPMntW0z6uZPOfMWkgN5wLqdB92Y8AlgBol9wOXsUhGCHfmdX0Vj_kgZWoyHQ7cbU7b1eImw5CZpOh4KjF88-LMxyOjdwJrXcvDUKECA0kSRRlhv7WI8m4hl9J-X0EP9Oco_GPxXKIoQWKYyQ48VrW1GV85UcL5eauR4F9deSK-rLbl0eJI7Zu4GQ_fOQTIqbT6UDmpkdQBAroHceojl2l-bTjWMw6OYItIvt1Q"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
            </div>
            <div className="relative z-10 p-lg mt-auto">
              <h3 className="font-label-md text-label-md font-bold mb-xs text-on-surface">
                Rutas Globales Activas
              </h3>
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                Live satellite tracking system
              </p>
              <button className="mt-md px-md py-sm bg-surface-container-highest/80 backdrop-blur-md rounded-lg font-label-sm text-label-sm border border-outline-variant flex items-center gap-sm text-on-surface hover:bg-surface-variant transition-colors">
                <span className="material-symbols-outlined text-[18px]">map</span>
                Expand Interactive Map
              </button>
            </div>
          </div>

          {/* Export Growth Chart Placeholder */}
          <div className="glass-card rounded-xl p-lg flex-1">
            <div className="flex justify-between items-center mb-md">
              <h2 className="font-label-md text-label-md font-bold uppercase tracking-widest text-on-surface-variant">
                Tendencia Anual
              </h2>
              <span className="material-symbols-outlined text-primary">show_chart</span>
            </div>
            <div className="h-32 flex items-end justify-between gap-xs px-xs">
              <div className="bg-primary/20 hover:bg-primary w-full h-[40%] rounded-t-sm transition-all cursor-pointer"></div>
              <div className="bg-primary/20 hover:bg-primary w-full h-[55%] rounded-t-sm transition-all cursor-pointer"></div>
              <div className="bg-primary/20 hover:bg-primary w-full h-[45%] rounded-t-sm transition-all cursor-pointer"></div>
              <div className="bg-primary/20 hover:bg-primary w-full h-[70%] rounded-t-sm transition-all cursor-pointer"></div>
              <div className="bg-primary/20 hover:bg-primary w-full h-[85%] rounded-t-sm transition-all cursor-pointer"></div>
              <div className="bg-primary/20 hover:bg-primary w-full h-[65%] rounded-t-sm transition-all cursor-pointer"></div>
              <div className="bg-primary w-full h-[95%] rounded-t-sm"></div>
            </div>
            <div className="flex justify-between mt-sm font-label-sm text-label-sm text-on-surface-variant">
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
              <span>Aug</span>
              <span>Sep</span>
              <span>Oct</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
