'use client';
import { useState, useEffect } from 'react';
import { api, type InventoryItem, type InventoryStats, type LocationData } from '@/services/api';

export default function InventarioGlobal() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [stats, setStats] = useState<InventoryStats | null>(null);
  const [locations, setLocations] = useState<LocationData[]>([]);
  const [filterCategory, setFilterCategory] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const [inv, st, locs] = await Promise.all([
        api.getInventory(),
        api.getInventoryStats(),
        api.getLocations(),
      ]);
      setItems(inv);
      setStats(st);
      setLocations(locs);
    };
    fetchData();
  }, []);

  // Refetch inventory when filters change
  useEffect(() => {
    const fetchFiltered = async () => {
      const inv = await api.getInventory({
        category: filterCategory || undefined,
        location: filterLocation || undefined,
        status: filterStatus || undefined,
      });
      setItems(inv);
    };
    fetchFiltered();
  }, [filterCategory, filterLocation, filterStatus]);

  return (
    <>
      {/* Filters and Actions Bar */}
      <div className="bg-surface-container-high/30 backdrop-blur-[12px] p-lg rounded-xl flex flex-col lg:flex-row justify-between items-center gap-lg border border-outline-variant/50">
        <div className="flex flex-wrap items-center gap-md w-full lg:w-auto">
          <div className="flex flex-col gap-xs">
            <span className="font-label-sm text-label-sm text-on-surface-variant">Categoría</span>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm text-label-md text-on-surface focus:border-primary outline-none min-w-[160px]"
            >
              <option value="">Todos los metales</option>
              <option value="Ferrosos">Ferrosos</option>
              <option value="No Ferrosos">No Ferrosos</option>
              <option value="Tierras Raras">Tierras Raras</option>
            </select>
          </div>
          <div className="flex flex-col gap-xs">
            <span className="font-label-sm text-label-sm text-on-surface-variant">Ubicación</span>
            <select
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm text-label-md text-on-surface focus:border-primary outline-none min-w-[160px]"
            >
              <option value="">Todas las sedes</option>
              {locations.map((loc) => (
                <option key={loc.id} value={loc.country}>{loc.country}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-xs">
            <span className="font-label-sm text-label-sm text-on-surface-variant">Estado</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm text-label-md text-on-surface focus:border-primary outline-none min-w-[160px]"
            >
              <option value="">Cualquier estado</option>
              <option value="Optimal">Optimal</option>
              <option value="Low Stock">Low Stock</option>
            </select>
          </div>
        </div>
        <button className="w-full lg:w-auto px-xl py-md bg-primary text-on-primary rounded-lg font-label-md text-label-md font-bold flex items-center justify-center gap-sm glow-hover transition-all">
          <span className="material-symbols-outlined">inventory</span>
          Add New Batch
        </button>
      </div>

      {/* Dashboard Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        <div className="bg-surface-container-low border border-outline-variant p-lg rounded-xl">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
            Total Stock (MT)
          </span>
          <div className="flex items-end justify-between mt-sm">
            <span className="font-headline-lg text-headline-lg text-on-surface">
              {stats ? stats.total_stock_mt.toLocaleString(undefined, {maximumFractionDigits: 0}) : '—'}
            </span>
            <span className="text-primary font-label-sm text-label-sm">
              +{stats?.stock_change_pct ?? 0}%
            </span>
          </div>
        </div>
        <div className="bg-surface-container-low border border-outline-variant p-lg rounded-xl">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
            Global Capacity
          </span>
          <div className="mt-sm space-y-xs">
            <div className="flex justify-between font-label-sm text-label-sm">
              <span>{stats?.capacity_used_pct ?? 0}% Used</span>
              <span>{stats ? stats.max_capacity_mt.toLocaleString(undefined, {maximumFractionDigits: 0}) : '—'} MT Max</span>
            </div>
            <div className="w-full h-2 bg-surface-variant rounded-full overflow-hidden">
              <div className="bg-primary h-full" style={{ width: `${stats?.capacity_used_pct ?? 0}%` }}></div>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-low border border-outline-variant p-lg rounded-xl">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
            Active Alerts
          </span>
          <div className="flex items-end justify-between mt-sm">
            <span className="font-headline-lg text-headline-lg text-error">
              {stats ? String(stats.active_alerts).padStart(2, '0') : '—'}
            </span>
            <span className="text-error font-label-sm text-label-sm">Critical</span>
          </div>
        </div>
        <div className="bg-surface-container-low border border-outline-variant p-lg rounded-xl">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
            Sedes Operativas
          </span>
          <div className="flex items-end justify-between mt-sm">
            <span className="font-headline-lg text-headline-lg text-on-surface">
              {stats ? String(stats.sedes_operativas).padStart(2, '0') : '—'}
            </span>
            <div className="flex -space-x-2">
              {locations.map((loc) => (
                <div key={loc.id} className="w-6 h-6 rounded-full bg-primary-container border border-surface-container-low"></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dense Data Table */}
      <div className="bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden">
        <div className="p-lg border-b border-outline-variant flex justify-between items-center">
          <h2 className="font-headline-md text-headline-md">Inventory Audit</h2>
          <div className="flex gap-sm">
            <button className="p-sm text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">download</span>
            </button>
            <button className="p-sm text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">filter_list</span>
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left zebra-table border-collapse">
            <thead className="bg-surface-container-highest">
              <tr>
                <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase">
                  Material Name
                </th>
                <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase">
                  SKU / ID
                </th>
                <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase text-right">
                  Quantity (MT)
                </th>
                <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase">
                  Warehouse
                </th>
                <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase">
                  Status
                </th>
                <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="font-body-md text-body-md [&>tr:nth-child(even)]:bg-surface-container-lowest/40 [&>tr:hover]:bg-primary/5 transition-colors">
              {items.map((row) => (
                <tr key={row.id} className="group">
                  <td className="px-lg py-md font-semibold text-on-surface">{row.material}</td>
                  <td className="px-lg py-md text-on-surface-variant font-mono">{row.sku}</td>
                  <td
                    className={`px-lg py-md text-right font-mono ${
                      row.status === 'Low Stock' ? 'text-error font-bold' : ''
                    }`}
                  >
                    {row.quantity.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                  </td>
                  <td className="px-lg py-md">{row.location}</td>
                  <td className="px-lg py-md">
                    <span
                      className={`px-sm py-1 rounded font-label-sm text-label-sm uppercase border ${
                        row.status === 'Optimal'
                          ? 'bg-primary-container/20 text-primary border-primary/20'
                          : 'bg-error-container/20 text-error border-error/20'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-lg py-md text-right">
                    <button className="text-on-surface-variant hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Capacity Visualization Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Location Capacity Breakdown */}
        <div className="lg:col-span-2 bg-surface-container-low border border-outline-variant p-lg rounded-xl flex flex-col">
          <h3 className="font-headline-md text-headline-md mb-lg">Capacidad por Sede</h3>
          <div className="space-y-lg grow">
            {locations.map((loc) => {
              const stockInLoc = items
                .filter((i) => i.location.includes(loc.country))
                .reduce((sum, i) => sum + i.quantity, 0);
              const usePct = Math.round((stockInLoc / loc.max_capacity_mt) * 100);
              return (
                <div key={loc.id}>
                  <div className="flex justify-between mb-sm font-label-md text-label-md">
                    <span>{loc.country} ({loc.name.split(' - ')[1] || loc.name})</span>
                    <span className="font-mono">{usePct}%</span>
                  </div>
                  <div className="w-full h-3 bg-surface-variant rounded-full overflow-hidden">
                    <div
                      className={`${usePct > 85 ? 'bg-error' : 'bg-primary'} h-full`}
                      style={{ width: `${usePct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Reports Widget */}
        <div className="bg-surface-container-low border border-outline-variant p-lg rounded-xl flex flex-col">
          <h3 className="font-headline-md text-headline-md mb-lg">Recent Batches</h3>
          <div className="space-y-md">
            {items.slice(0, 3).map((b, i) => (
              <div
                key={b.id}
                className={`flex items-center gap-md ${
                  i < 2 ? 'border-b border-outline-variant pb-md' : ''
                }`}
              >
                <div className="w-10 h-10 rounded bg-tertiary-container/30 flex items-center justify-center text-tertiary">
                  <span className="material-symbols-outlined">local_shipping</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md">{b.material}</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {b.sku}
                  </span>
                </div>
                <span
                  className={`ml-auto font-bold ${
                    b.status === 'Low Stock' ? 'text-error' : 'text-primary'
                  }`}
                >
                  {b.quantity.toLocaleString()} MT
                </span>
              </div>
            ))}
          </div>
          <button className="mt-auto w-full py-sm text-primary font-label-md text-label-md hover:underline">
            View All Movements
          </button>
        </div>
      </div>
    </>
  );
}
