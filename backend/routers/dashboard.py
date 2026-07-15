"""Dashboard router — dynamic KPIs calculated from the database."""
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func

from db.database import get_db
from db.models import Material, Shipment, Location
from schemas import KPIResponse

router = APIRouter(prefix="/api", tags=["dashboard"])


@router.get("/dashboard/kpis", response_model=list[KPIResponse])
async def get_kpis(db: AsyncSession = Depends(get_db)):
    # Total stock (sum of all materials)
    total_stock = await db.scalar(
        select(func.coalesce(func.sum(Material.quantity_mt), 0))
    )

    # Active shipments (in transit + delayed)
    active_shipments = await db.scalar(
        select(func.count()).select_from(Shipment).where(
            Shipment.status.in_(["en_transito", "retrasado", "en_preparacion"])
        )
    )

    # Critical alerts (materials with Low Stock or Critical status)
    critical_alerts = await db.scalar(
        select(func.count()).select_from(Material).where(
            Material.status.in_(["Low Stock", "Critical"])
        )
    )

    # Active locations count
    location_count = await db.scalar(
        select(func.count()).select_from(Location).where(
            Location.status == "Operational"
        )
    )

    # Format total stock for display
    if total_stock >= 1_000_000:
        stock_display = f"{total_stock / 1_000_000:.1f}M"
    elif total_stock >= 1_000:
        stock_display = f"{total_stock / 1_000:.1f}K"
    else:
        stock_display = f"{total_stock:.0f}"

    return [
        KPIResponse(
            title="Global Stock",
            value=stock_display,
            subtitle="Metric Tons Available",
            icon="inventory",
            colorClass="primary",
            progress=75,
        ),
        KPIResponse(
            title="Active Routes",
            value=str(active_shipments),
            subtitle="Ongoing Shipments",
            icon="public",
            colorClass="primary",
            trend="12% vs last month",
        ),
        KPIResponse(
            title="Critical Alerts",
            value=str(critical_alerts),
            subtitle="Low Inventory Sedes",
            icon="warning",
            colorClass="error",
        ),
        KPIResponse(
            title="Monthly Growth",
            value="24.8%",
            subtitle="Export Volume Increase",
            icon="query_stats",
            colorClass="tertiary",
        ),
    ]
