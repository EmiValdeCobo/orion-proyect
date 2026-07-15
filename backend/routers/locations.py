"""Locations router — hub sites with aggregate statistics."""
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func

from db.database import get_db
from db.models import Location, Material, Shipment
from schemas import LocationResponse, LocationsSummaryResponse

router = APIRouter(prefix="/api", tags=["locations"])


@router.get("/locations", response_model=list[LocationResponse])
async def get_locations(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Location))
    locations = result.scalars().all()

    response = []
    for loc in locations:
        # Total stock for this location
        stock = await db.scalar(
            select(func.coalesce(func.sum(Material.quantity_mt), 0))
            .where(Material.location_id == loc.id)
        )

        # Active shipments for this location's materials
        active = await db.scalar(
            select(func.count())
            .select_from(Shipment)
            .join(Material, Shipment.material_id == Material.id)
            .where(
                Material.location_id == loc.id,
                Shipment.status.in_(["en_transito", "retrasado", "en_preparacion"]),
            )
        )

        response.append(
            LocationResponse(
                id=loc.id,
                name=loc.name,
                country=loc.country,
                hub_type=loc.hub_type,
                latitude=loc.latitude,
                longitude=loc.longitude,
                max_capacity_mt=loc.max_capacity_mt,
                site_manager=loc.site_manager,
                manager_avatar_url=loc.manager_avatar_url,
                icon=loc.icon,
                status=loc.status,
                total_stock_mt=stock,
                active_shipments=active,
            )
        )

    return response


@router.get("/locations/summary", response_model=LocationsSummaryResponse)
async def get_locations_summary(db: AsyncSession = Depends(get_db)):
    # Consolidado global
    consolidado = await db.scalar(
        select(func.coalesce(func.sum(Material.quantity_mt), 0))
    )

    # En tránsito (all active shipments)
    en_transito = await db.scalar(
        select(func.count()).select_from(Shipment).where(
            Shipment.status.in_(["en_transito", "retrasado", "en_preparacion"])
        )
    )

    # Alertas (low stock materials)
    alertas = await db.scalar(
        select(func.count()).select_from(Material).where(
            Material.status.in_(["Low Stock", "Critical"])
        )
    )

    return LocationsSummaryResponse(
        consolidado_global_mt=consolidado,
        en_transito=en_transito,
        eficiencia_operativa=98.4,  # Would come from historical metrics
        alertas_activas=alertas,
    )
