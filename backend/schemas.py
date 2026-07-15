"""Pydantic response schemas for the API."""
from pydantic import BaseModel
from typing import Optional
from datetime import date


# ─── Dashboard ────────────────────────────────────────────────────
class KPIResponse(BaseModel):
    title: str
    value: str
    subtitle: str
    icon: str
    colorClass: str
    progress: Optional[float] = None
    trend: Optional[str] = None


# ─── Inventory ────────────────────────────────────────────────────
class InventoryItemResponse(BaseModel):
    id: int
    material: str
    sku: str
    quantity: float
    location: str
    category: str
    status: str
    unit_value_usd: float


class InventoryStatsResponse(BaseModel):
    total_stock_mt: float
    stock_change_pct: float
    capacity_used_pct: float
    max_capacity_mt: float
    active_alerts: int
    sedes_operativas: int


# ─── Locations ────────────────────────────────────────────────────
class LocationResponse(BaseModel):
    id: int
    name: str
    country: str
    hub_type: str
    latitude: float
    longitude: float
    max_capacity_mt: float
    site_manager: str
    manager_avatar_url: Optional[str] = None
    icon: str
    status: str
    total_stock_mt: float
    active_shipments: int


class LocationsSummaryResponse(BaseModel):
    consolidado_global_mt: float
    en_transito: int
    eficiencia_operativa: float
    alertas_activas: int


# ─── Exports ──────────────────────────────────────────────────────
class ShipmentResponse(BaseModel):
    id: int
    order_code: str
    material_name: str
    weight_kg: float
    origin: str
    destination: str
    status: str
    progress_pct: int
    departure_date: Optional[date] = None
    arrival_date: Optional[date] = None
    delay_hours: Optional[int] = 0
    delay_reason: Optional[str] = None


class ExportRegionResponse(BaseModel):
    id: int
    code: str
    name: str
    percentage: float
    color_class: str


class ExportStatsResponse(BaseModel):
    volumen_mensual_tons: float
    volumen_change_pct: float
    en_transito: int
    rutas_globales: int
    alertas_criticas: int
    efficiency_rate: float
