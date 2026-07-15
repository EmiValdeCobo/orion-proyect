'use client';
import { useEffect, useState } from 'react';
import { api, type KPI, type InventoryItem } from '@/services/api';

export default function Dashboard() {
  const [kpis, setKpis] = useState<KPI[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setKpis(await api.getDashboardKpis());
      setInventory(await api.getRecentInventory());
    };
    fetchData();
  }, []);

  return (
    <>
      {/* KPI Row */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        {kpis.map((kpi, idx) => (
          <div
            key={idx}
            className={`bg-surface-container-low p-lg border ${
              kpi.colorClass === 'error' ? 'border-error/20' : 'border-outline-variant'
            } rounded-xl ${
              kpi.colorClass === 'error' ? 'glow-pink' : 'glow-blue'
            } transition-all group`}
          >
            <div className="flex justify-between items-start mb-md">
              <div className={`p-sm bg-${kpi.colorClass}/10 rounded-lg`}>
                <span className={`material-symbols-outlined text-${kpi.colorClass}`}>
                  {kpi.icon}
                </span>
              </div>
              <span
                className={`text-${kpi.colorClass} text-[10px] font-bold tracking-widest uppercase`}
              >
                {kpi.title}
              </span>
            </div>
            <div className="space-y-xs">
              <h3
                className={`text-display-lg font-display-lg ${
                  kpi.colorClass === 'error' ? 'text-error' : 'text-on-surface'
                }`}
              >
                {kpi.value}
              </h3>
              <p className="text-label-md font-label-md text-on-surface-variant">
                {kpi.subtitle}
              </p>
            </div>
            {kpi.progress !== undefined && (
              <div className="mt-lg h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className={`h-full bg-${kpi.colorClass}`} style={{ width: `${kpi.progress}%` }}></div>
              </div>
            )}
            {kpi.trend && (
              <div className={`mt-lg flex items-center gap-sm text-${kpi.colorClass}`}>
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span className="text-label-sm font-label-sm">{kpi.trend}</span>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Data Visualization Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Main Chart Card */}
        <div className="lg:col-span-2 bg-surface-container-low p-lg border border-outline-variant rounded-xl flex flex-col">
          <div className="flex justify-between items-center mb-xl">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface">Export Comparison</h2>
              <p className="text-label-md font-label-md text-on-surface-variant">
                Volume in Metric Tons (MT) by Country
              </p>
            </div>
            <div className="flex gap-sm">
              <button className="px-md py-xs text-label-sm font-label-sm bg-surface-container-highest text-on-surface rounded border border-outline-variant">
                This Year
              </button>
              <button className="px-md py-xs text-label-sm font-label-sm text-on-surface-variant hover:text-on-surface transition-colors">
                Last Year
              </button>
            </div>
          </div>
          <div className="flex-1 flex items-end justify-between gap-xl px-lg py-md">
            {/* Chart Bars - Hardcoded for UI demo as per Stitch */}
            {[
              { country: 'Guatemala', amount: '450k MT', h: '85%' },
              { country: 'Panamá', amount: '310k MT', h: '62%' },
              { country: 'España', amount: '520k MT', h: '94%' },
            ].map((bar) => (
              <div key={bar.country} className="flex-1 flex flex-col items-center gap-md group">
                <div className="w-full flex items-end gap-xs h-64 relative">
                  <div className="w-full bg-primary/20 h-full absolute bottom-0 rounded-t border-t border-x border-primary/40 group-hover:bg-primary/30 transition-all"></div>
                  <div
                    className="w-full bg-primary relative rounded-t transition-all duration-700 ease-out group-hover:brightness-110"
                    style={{ height: bar.h }}
                  ></div>
                </div>
                <div className="text-center">
                  <span className="block font-label-md text-label-md text-on-surface">{bar.country}</span>
                  <span className="block text-label-sm font-label-sm text-primary">{bar.amount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Materials Card */}
        <div className="bg-surface-container-low p-lg border border-outline-variant rounded-xl">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-lg">Top Materials</h2>
          <div className="space-y-lg">
            {[
              { name: 'Iron Ore', percent: 42 },
              { name: 'Copper Cathodes', percent: 31 },
              { name: 'Aluminum Ingots', percent: 18 },
              { name: 'Nickel Concentrates', percent: 9 },
            ].map((mat) => (
              <div key={mat.name} className="space-y-sm">
                <div className="flex justify-between items-center text-label-md font-label-md">
                  <span className="text-on-surface">{mat.name}</span>
                  <span className="text-on-surface-variant">{mat.percent}%</span>
                </div>
                <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${mat.percent}%` }}></div>
                </div>
              </div>
            ))}
            <div className="pt-md mt-md border-t border-outline-variant/30 text-center">
              <button className="text-primary font-label-md text-label-md hover:underline">
                View Detailed Analytics
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Inventory Table Section */}
      <section className="bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden">
        <div className="px-lg py-md border-b border-outline-variant flex justify-between items-center">
          <h2 className="font-headline-md text-headline-md text-on-surface">Reciente del Inventario</h2>
          <div className="flex items-center gap-md">
            <div className="flex items-center gap-xs text-label-sm font-label-sm text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-primary"></span> Optimal
            </div>
            <div className="flex items-center gap-xs text-label-sm font-label-sm text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-error"></span> Bajo Stock
            </div>
            <button className="p-sm text-on-surface-variant hover:text-on-surface">
              <span className="material-symbols-outlined text-sm">filter_list</span>
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-high border-b border-outline-variant">
                <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                  Material
                </th>
                <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                  Quantity (MT)
                </th>
                <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                  Sede
                </th>
                <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                  Status
                </th>
                <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {inventory.map((item) => (
                <tr key={item.id} className="zebra-row hover:bg-primary-container/10 transition-colors">
                  <td className="px-lg py-md font-body-md text-body-md text-on-surface">{item.material}</td>
                  <td
                    className={`px-lg py-md font-body-md text-body-md ${
                      item.status === 'Low Stock' ? 'text-error' : 'text-on-surface'
                    }`}
                  >
                    {item.quantity.toLocaleString()}
                  </td>
                  <td className="px-lg py-md font-body-md text-body-md text-on-surface-variant">
                    {item.location}
                  </td>
                  <td className="px-lg py-md">
                    <span
                      className={`px-sm py-1 text-[10px] font-bold uppercase rounded border ${
                        item.status === 'Low Stock'
                          ? 'bg-error/10 text-error border-error/20'
                          : 'bg-primary/10 text-primary border-primary/20'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-lg py-md text-right">
                    <button className="text-on-surface-variant hover:text-primary">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-lg py-sm border-t border-outline-variant flex justify-between items-center">
          <span className="text-label-sm font-label-sm text-on-surface-variant">
            Mostrando {inventory.length} de 128 materiales
          </span>
          <div className="flex gap-sm">
            <button className="p-xs text-on-surface-variant hover:text-primary disabled:opacity-30" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="p-xs text-on-surface-variant hover:text-primary">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
