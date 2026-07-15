"""Inventory router — materials from the database with filtering."""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from sqlalchemy.orm import selectinload

from db.database import get_db
from db.models import Material, Category, Location
from schemas import InventoryItemResponse, InventoryStatsResponse

router = APIRouter(prefix="/api", tags=["inventory"])


@router.get("/inventory", response_model=list[InventoryItemResponse])
async def get_inventory(
    category: str = Query(None, description="Filter by category name"),
    location: str = Query(None, description="Filter by location country"),
    status: str = Query(None, description="Filter by status"),
    db: AsyncSession = Depends(get_db),
):
    query = (
        select(Material)
        .join(Category, Material.category_id == Category.id)
        .join(Location, Material.location_id == Location.id)
        .options(selectinload(Material.category), selectinload(Material.location))
    )

    if category:
        query = query.where(Category.name == category)
    if location:
        query = query.where(Location.country == location)
    if status:
        query = query.where(Material.status == status)

    result = await db.execute(query)
    materials = result.scalars().all()

    return [
        InventoryItemResponse(
            id=m.id,
            material=m.name,
            sku=m.sku,
            quantity=m.quantity_mt,
            location=f"{m.location.country} ({m.location.name.split(' - ')[1] if ' - ' in m.location.name else m.location.name})",
            category=m.category.name,
            status=m.status,
            unit_value_usd=m.unit_value_usd,
        )
        for m in materials
    ]


@router.get("/inventory/stats", response_model=InventoryStatsResponse)
async def get_inventory_stats(db: AsyncSession = Depends(get_db)):
    # Total stock
    total_stock = await db.scalar(
        select(func.coalesce(func.sum(Material.quantity_mt), 0))
    )

    # Max capacity across all locations
    max_capacity = await db.scalar(
        select(func.coalesce(func.sum(Location.max_capacity_mt), 1))
    )

    # Active alerts (Low Stock + Critical)
    active_alerts = await db.scalar(
        select(func.count()).select_from(Material).where(
            Material.status.in_(["Low Stock", "Critical"])
        )
    )

    # Active locations
    sedes = await db.scalar(
        select(func.count()).select_from(Location).where(
            Location.status == "Operational"
        )
    )

    capacity_pct = round((total_stock / max_capacity) * 100, 1) if max_capacity else 0

    return InventoryStatsResponse(
        total_stock_mt=total_stock,
        stock_change_pct=4.2,  # Would be calculated from historical data
        capacity_used_pct=capacity_pct,
        max_capacity_mt=max_capacity,
        active_alerts=active_alerts,
        sedes_operativas=sedes,
    )


@router.get("/inventory/recent", response_model=list[InventoryItemResponse])
async def get_recent_inventory(db: AsyncSession = Depends(get_db)):
    """Returns the most recent inventory items for the dashboard table."""
    query = (
        select(Material)
        .options(selectinload(Material.category), selectinload(Material.location))
        .order_by(Material.id.desc())
        .limit(5)
    )
    result = await db.execute(query)
    materials = result.scalars().all()

    return [
        InventoryItemResponse(
            id=m.id,
            material=m.name,
            sku=m.sku,
            quantity=m.quantity_mt,
            location=f"{m.location.country} ({m.location.name.split(' - ')[1] if ' - ' in m.location.name else m.location.name})",
            category=m.category.name,
            status=m.status,
            unit_value_usd=m.unit_value_usd,
        )
        for m in materials
    ]
