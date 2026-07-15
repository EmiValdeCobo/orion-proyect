/**
 * Orion API Service Layer — fetches real data from the FastAPI backend.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// ─── Types ──────────────────────────────────────────────────────────

export interface KPI {
  title: string;
  value: string;
  subtitle: string;
  icon: string;
  colorClass: string;
  progress?: number;
  trend?: string;
}

export interface InventoryItem {
  id: number;
  material: string;
  sku: string;
  quantity: number;
  location: string;
  category: string;
  status: string;
  unit_value_usd: number;
}

export interface InventoryStats {
  total_stock_mt: number;
  stock_change_pct: number;
  capacity_used_pct: number;
  max_capacity_mt: number;
  active_alerts: number;
  sedes_operativas: number;
}

export interface LocationData {
  id: number;
  name: string;
  country: string;
  hub_type: string;
  latitude: number;
  longitude: number;
  max_capacity_mt: number;
  site_manager: string;
  manager_avatar_url: string | null;
  icon: string;
  status: string;
  total_stock_mt: number;
  active_shipments: number;
}

export interface LocationsSummary {
  consolidado_global_mt: number;
  en_transito: number;
  eficiencia_operativa: number;
  alertas_activas: number;
}

export interface ShipmentData {
  id: number;
  order_code: string;
  material_name: string;
  weight_kg: number;
  origin: string;
  destination: string;
  status: string;
  progress_pct: number;
  departure_date: string | null;
  arrival_date: string | null;
  delay_hours: number;
  delay_reason: string | null;
}

export interface ExportRegion {
  id: number;
  code: string;
  name: string;
  percentage: number;
  color_class: string;
}

export interface ExportStats {
  volumen_mensual_tons: number;
  volumen_change_pct: number;
  en_transito: number;
  rutas_globales: number;
  alertas_criticas: number;
  efficiency_rate: number;
}

// ─── Fetch Helper ───────────────────────────────────────────────────

async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    console.error(`API error: ${res.status} ${res.statusText} for ${path}`);
    throw new Error(`API error: ${res.status}`);
  }
  return res.json();
}

// ─── API Methods ────────────────────────────────────────────────────

export const api = {
  // Dashboard
  getDashboardKpis: (): Promise<KPI[]> =>
    apiFetch('/api/dashboard/kpis'),

  getRecentInventory: (): Promise<InventoryItem[]> =>
    apiFetch('/api/inventory/recent'),

  // Inventory
  getInventory: (filters?: {
    category?: string;
    location?: string;
    status?: string;
  }): Promise<InventoryItem[]> => {
    const params = new URLSearchParams();
    if (filters?.category) params.set('category', filters.category);
    if (filters?.location) params.set('location', filters.location);
    if (filters?.status) params.set('status', filters.status);
    const qs = params.toString();
    return apiFetch(`/api/inventory${qs ? `?${qs}` : ''}`);
  },

  getInventoryStats: (): Promise<InventoryStats> =>
    apiFetch('/api/inventory/stats'),

  // Locations
  getLocations: (): Promise<LocationData[]> =>
    apiFetch('/api/locations'),

  getLocationsSummary: (): Promise<LocationsSummary> =>
    apiFetch('/api/locations/summary'),

  // Exports
  getShipments: (): Promise<ShipmentData[]> =>
    apiFetch('/api/exports'),

  getExportRegions: (): Promise<ExportRegion[]> =>
    apiFetch('/api/exports/regions'),

  getExportStats: (): Promise<ExportStats> =>
    apiFetch('/api/exports/stats'),
};
