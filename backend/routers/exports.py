"""Exports router — shipments, regions, and export statistics."""
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from sqlalchemy.orm import selectinload

from db.database import get_db
from db.models import Shipment, Material, ExportRegion
from schemas import ShipmentResponse, ExportRegionResponse, ExportStatsResponse

router = APIRouter(prefix="/api", tags=["exports"])


@router.get("/exports", response_model=list[ShipmentResponse])
async def get_exports(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Shipment)
        .options(selectinload(Shipment.material))
        .order_by(Shipment.id)
    )
    shipments = result.scalars().all()

    return [
        ShipmentResponse(
            id=s.id,
            order_code=s.order_code,
            material_name=f"{s.material.name} • {s.weight_kg:.0f}kg",
            weight_kg=s.weight_kg,
            origin=s.origin,
            destination=s.destination,
            status=s.status,
            progress_pct=s.progress_pct,
            departure_date=s.departure_date,
            arrival_date=s.arrival_date,
            delay_hours=s.delay_hours,
            delay_reason=s.delay_reason,
        )
        for s in shipments
    ]


@router.get("/exports/regions", response_model=list[ExportRegionResponse])
async def get_export_regions(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(ExportRegion).order_by(ExportRegion.percentage.desc())
    )
    regions = result.scalars().all()

    return [
        ExportRegionResponse(
            id=r.id,
            code=r.code,
            name=r.name,
            percentage=r.percentage,
            color_class=r.color_class,
        )
        for r in regions
    ]


@router.get("/exports/stats", response_model=ExportStatsResponse)
async def get_export_stats(db: AsyncSession = Depends(get_db)):
    # Total weight of active shipments (in transit)
    volumen = await db.scalar(
        select(func.coalesce(func.sum(Shipment.weight_kg), 0))
        .where(Shipment.status.in_(["en_transito", "retrasado", "en_preparacion"]))
    )

    # Count in transit
    en_transito = await db.scalar(
        select(func.count()).select_from(Shipment)
        .where(Shipment.status.in_(["en_transito", "retrasado", "en_preparacion"]))
    )

    # Delayed shipments (critical alerts)
    alertas = await db.scalar(
        select(func.count()).select_from(Shipment)
        .where(Shipment.status == "retrasado")
    )

    # Unique routes (distinct origin-destination pairs)
    rutas = await db.scalar(
        select(func.count(func.distinct(Shipment.origin + Shipment.destination)))
        .select_from(Shipment)
        .where(Shipment.status.in_(["en_transito", "retrasado", "en_preparacion"]))
    )

    return ExportStatsResponse(
        volumen_mensual_tons=round(volumen / 1000, 1) if volumen else 0,
        volumen_change_pct=12.5,  # Would come from historical comparison
        en_transito=en_transito,
        rutas_globales=rutas,
        alertas_criticas=alertas,
        efficiency_rate=94.2,  # Would come from delivery metrics
    )
