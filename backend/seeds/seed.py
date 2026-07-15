"""
Seed script — populates the database with realistic data matching the Orion frontend UI.
Run with: python -m seeds.seed
"""
import asyncio
import os
import sys
from datetime import date

# Ensure we can import from the backend root
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from dotenv import load_dotenv
load_dotenv()

from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from db.base import Base
from db.models import Category, Location, Material, Shipment, ExportRegion

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql+asyncpg://orion:orion_secret_2026@localhost:5432/orion_inventory"
)


async def seed():
    engine = create_async_engine(DATABASE_URL, echo=True)
    async_session = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

    async with async_session() as session:
        # Check if data already exists
        from sqlalchemy import select, func
        count = await session.scalar(select(func.count()).select_from(Category))
        if count and count > 0:
            print("⚠️  Database already seeded. Skipping.")
            await engine.dispose()
            return

        # ─── Categories ───────────────────────────────────────────
        cat_ferroso = Category(name="Ferrosos", type="ferroso")
        cat_no_ferroso = Category(name="No Ferrosos", type="no_ferroso")
        cat_tierra_rara = Category(name="Tierras Raras", type="tierra_rara")
        session.add_all([cat_ferroso, cat_no_ferroso, cat_tierra_rara])
        await session.flush()
        print("✅ Categories seeded")

        # ─── Locations ────────────────────────────────────────────
        loc_guatemala = Location(
            name="Guatemala - Main Hub",
            country="Guatemala",
            hub_type="Hub Regional Centroamérica",
            latitude=14.6349,
            longitude=-90.5069,
            max_capacity_mt=15000.0,
            site_manager="Carlos Mendoza",
            manager_avatar_url="https://lh3.googleusercontent.com/aida-public/AB6AXuC5pJghVIjPUH_fUEaF5-82Ct-xtwZ04Iet45E2Dfrfh7kgDFzba_DpNJwFk_dd3rba3lif9yw7oNGade5kLxPLiPxtuwtYq1_SbrBfssH-MhPwDYQn9DgmSq2nG6eL9mk4iyDqEg5X_LztMqCR82z8eAt3e-qNU5s8l9JyWiDFUNfJmyvm1naZya0GqsqoWqopkWhdYgC1L68KRY6Gyr5-i65vlPA3x4iajEPeTBgch0GgJu87TRyHQw",
            icon="south_america",
            status="Operational",
        )
        loc_panama = Location(
            name="Panamá - Port Terminal",
            country="Panamá",
            hub_type="Hub Estratégico Interoceánico",
            latitude=9.0765,
            longitude=-79.5197,
            max_capacity_mt=35000.0,
            site_manager="Isabel Vargas",
            manager_avatar_url="https://lh3.googleusercontent.com/aida-public/AB6AXuAbsttMQwXu-JR_b2uBPUf7ypMjW3rxKvoSOkDHuyii8Vha87ZDeSaSVih7zglgpdYVc7Ag932JipdFw-kiCCxlzMwJOVqPyTefIPaltcf4DNLVDNwjJqs-LkrjDtEAI_Vw1KliZj1-1XyPqzr9za0ky8n7EPmI0dH9BXXZAeUX4eZ9Vu-4LGLpxFg8Rgz5I1S1ywIfsVsM6HLWgD7PbszK5ds4mk8HFrfdEkL4XWepzz8IUzObUH66gA",
            icon="sailing",
            status="Operational",
        )
        loc_espana = Location(
            name="España - Valencia Facility",
            country="España",
            hub_type="Hub Logístico Europeo",
            latitude=39.4699,
            longitude=-0.3763,
            max_capacity_mt=25000.0,
            site_manager="Fernando Ruiz",
            manager_avatar_url="https://lh3.googleusercontent.com/aida-public/AB6AXuDTcoIxkB-Bmg01r6BmXKOJC6SJSSTeoFIC8_jwLgJs9YgzQowTLGr3qnc052V0Bp2Y1dYMktCo9vO2a0bVZOhf-ZwCZ6UEX55id6fK2Svhu6Xq2TDs_d8GpPhedHsg3pWFAfp7ceca7OpCrqFhKD-hExno_oROdisknwGFYpMS_sSRjJMZPe9FqblXnmdwXn1AmnVWGeu0pB0BluC7F4GjcQo26r5pwbHewb_p_MSITSgUolzOUh7tsw",
            icon="public",
            status="Operational",
        )
        session.add_all([loc_guatemala, loc_panama, loc_espana])
        await session.flush()
        print("✅ Locations seeded")

        # ─── Materials ────────────────────────────────────────────
        materials_data = [
            # Guatemala materials
            Material(name="Iron Ore (High Grade)", sku="FE-GUA-001", category_id=cat_ferroso.id, location_id=loc_guatemala.id, quantity_mt=4500.0, unit_value_usd=120.0, status="Optimal"),
            Material(name="Aluminum Ingots", sku="AL-GUA-029", category_id=cat_no_ferroso.id, location_id=loc_guatemala.id, quantity_mt=3100.0, unit_value_usd=2350.0, status="Optimal"),
            Material(name="Steel Rods", sku="ST-GUA-110", category_id=cat_ferroso.id, location_id=loc_guatemala.id, quantity_mt=2100.0, unit_value_usd=85.0, status="Optimal"),
            Material(name="Nickel Concentrates", sku="NI-GUA-055", category_id=cat_no_ferroso.id, location_id=loc_guatemala.id, quantity_mt=1200.0, unit_value_usd=18500.0, status="Optimal"),
            Material(name="Manganese Ore", sku="MN-GUA-078", category_id=cat_ferroso.id, location_id=loc_guatemala.id, quantity_mt=1550.0, unit_value_usd=310.0, status="Low Stock"),
            # Panamá materials
            Material(name="Refined Copper", sku="CU-PAN-442", category_id=cat_no_ferroso.id, location_id=loc_panama.id, quantity_mt=120.5, unit_value_usd=8900.0, status="Low Stock"),
            Material(name="Copper Cathodes", sku="CU-PAN-200", category_id=cat_no_ferroso.id, location_id=loc_panama.id, quantity_mt=8500.0, unit_value_usd=9200.0, status="Optimal"),
            Material(name="Iron Ore 62% Fe", sku="FE-PAN-301", category_id=cat_ferroso.id, location_id=loc_panama.id, quantity_mt=12800.0, unit_value_usd=110.0, status="Optimal"),
            Material(name="Refined Copper Plates", sku="CU-PAN-450", category_id=cat_no_ferroso.id, location_id=loc_panama.id, quantity_mt=3200.0, unit_value_usd=9500.0, status="Optimal"),
            Material(name="Lead Plate", sku="PB-PAN-099", category_id=cat_no_ferroso.id, location_id=loc_panama.id, quantity_mt=4280.0, unit_value_usd=2100.0, status="Optimal"),
            # España materials
            Material(name="Lithium Carbonate", sku="LI-ESP-980", category_id=cat_tierra_rara.id, location_id=loc_espana.id, quantity_mt=1250.0, unit_value_usd=42000.0, status="Optimal"),
            Material(name="Lithium Hydroxide", sku="LI-ESP-420", category_id=cat_tierra_rara.id, location_id=loc_espana.id, quantity_mt=850.0, unit_value_usd=48000.0, status="Optimal"),
            Material(name="Aluminum Bauxite", sku="AL-ESP-150", category_id=cat_no_ferroso.id, location_id=loc_espana.id, quantity_mt=1150.0, unit_value_usd=50.0, status="Low Stock"),
            Material(name="Cobalt Oxide", sku="CO-ESP-066", category_id=cat_tierra_rara.id, location_id=loc_espana.id, quantity_mt=620.0, unit_value_usd=33000.0, status="Optimal"),
            Material(name="Nickel Oxide Sinter", sku="NI-ESP-890", category_id=cat_no_ferroso.id, location_id=loc_espana.id, quantity_mt=14330.0, unit_value_usd=16800.0, status="Optimal"),
        ]
        session.add_all(materials_data)
        await session.flush()
        print("✅ Materials seeded (15 items)")

        # ─── Shipments ────────────────────────────────────────────
        # Get material IDs by SKU for FK references
        mat_by_sku = {m.sku: m for m in materials_data}

        shipments_data = [
            Shipment(
                order_code="ORD-99201-TX",
                material_id=mat_by_sku["LI-ESP-420"].id,
                origin="Antofagasta",
                destination="Shanghai",
                weight_kg=420.0,
                status="en_transito",
                progress_pct=65,
                departure_date=date(2026, 7, 5),
                arrival_date=date(2026, 7, 24),
            ),
            Shipment(
                order_code="ORD-88712-EU",
                material_id=mat_by_sku["CU-PAN-450"].id,
                origin="Rotterdam",
                destination="Munich",
                weight_kg=1200.0,
                status="retrasado",
                progress_pct=88,
                departure_date=date(2026, 7, 1),
                arrival_date=date(2026, 7, 18),
                delay_hours=48,
                delay_reason="Weather Delay - North Sea",
            ),
            Shipment(
                order_code="ORD-77103-AS",
                material_id=mat_by_sku["MN-GUA-078"].id,
                origin="Port Elizabeth",
                destination="Incheon",
                weight_kg=850.0,
                status="en_preparacion",
                progress_pct=5,
                departure_date=date(2026, 7, 26),
                arrival_date=date(2026, 8, 15),
            ),
            Shipment(
                order_code="ORD-66550-LA",
                material_id=mat_by_sku["FE-GUA-001"].id,
                origin="Guatemala City",
                destination="São Paulo",
                weight_kg=3500.0,
                status="en_transito",
                progress_pct=42,
                departure_date=date(2026, 7, 8),
                arrival_date=date(2026, 7, 22),
            ),
            Shipment(
                order_code="ORD-55200-NA",
                material_id=mat_by_sku["CU-PAN-200"].id,
                origin="Panamá City",
                destination="Houston",
                weight_kg=2800.0,
                status="entregado",
                progress_pct=100,
                departure_date=date(2026, 6, 20),
                arrival_date=date(2026, 7, 5),
            ),
            Shipment(
                order_code="ORD-44100-EU",
                material_id=mat_by_sku["CO-ESP-066"].id,
                origin="Valencia",
                destination="Frankfurt",
                weight_kg=320.0,
                status="en_transito",
                progress_pct=78,
                departure_date=date(2026, 7, 10),
                arrival_date=date(2026, 7, 16),
            ),
        ]
        session.add_all(shipments_data)
        await session.flush()
        print("✅ Shipments seeded (6 items)")

        # ─── Export Regions ───────────────────────────────────────
        regions_data = [
            ExportRegion(code="EU", name="Europa Occidental", percentage=38.0, color_class="secondary"),
            ExportRegion(code="AS", name="Asia Pacífico", percentage=31.0, color_class="primary"),
            ExportRegion(code="NA", name="Norteamérica", percentage=22.0, color_class="tertiary"),
            ExportRegion(code="LA", name="Latinoamérica", percentage=9.0, color_class="primary"),
        ]
        session.add_all(regions_data)
        print("✅ Export Regions seeded")

        await session.commit()
        print("\n🎉 Database seeded successfully!")

    await engine.dispose()


if __name__ == "__main__":
    asyncio.run(seed())
