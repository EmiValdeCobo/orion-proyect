"""Initial schema — all tables

Revision ID: 001_initial_schema
Revises: None
Create Date: 2026-07-15
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = "001_initial_schema"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Categories
    op.create_table(
        "categories",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("name", sa.String(100), nullable=False, unique=True),
        sa.Column("type", sa.String(50), nullable=False),
    )

    # Locations
    op.create_table(
        "locations",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("name", sa.String(150), nullable=False),
        sa.Column("country", sa.String(100), nullable=False),
        sa.Column("hub_type", sa.String(150), nullable=False),
        sa.Column("latitude", sa.Float(), nullable=False),
        sa.Column("longitude", sa.Float(), nullable=False),
        sa.Column("max_capacity_mt", sa.Float(), nullable=False, server_default="10000.0"),
        sa.Column("site_manager", sa.String(150), nullable=False),
        sa.Column("manager_avatar_url", sa.String(500), nullable=True),
        sa.Column("icon", sa.String(50), nullable=False, server_default="south_america"),
        sa.Column("status", sa.String(50), nullable=False, server_default="Operational"),
    )

    # Materials
    op.create_table(
        "materials",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("name", sa.String(200), nullable=False),
        sa.Column("sku", sa.String(50), nullable=False, unique=True),
        sa.Column("category_id", sa.Integer(), sa.ForeignKey("categories.id"), nullable=False),
        sa.Column("location_id", sa.Integer(), sa.ForeignKey("locations.id"), nullable=False),
        sa.Column("quantity_mt", sa.Float(), nullable=False, server_default="0.0"),
        sa.Column("unit_value_usd", sa.Float(), nullable=False, server_default="0.0"),
        sa.Column("status", sa.String(50), nullable=False, server_default="Optimal"),
    )

    # Shipments
    op.create_table(
        "shipments",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("order_code", sa.String(50), nullable=False, unique=True),
        sa.Column("material_id", sa.Integer(), sa.ForeignKey("materials.id"), nullable=False),
        sa.Column("origin", sa.String(150), nullable=False),
        sa.Column("destination", sa.String(150), nullable=False),
        sa.Column("weight_kg", sa.Float(), nullable=False),
        sa.Column("status", sa.String(50), nullable=False),
        sa.Column("progress_pct", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("departure_date", sa.Date(), nullable=True),
        sa.Column("arrival_date", sa.Date(), nullable=True),
        sa.Column("delay_hours", sa.Integer(), nullable=True, server_default="0"),
        sa.Column("delay_reason", sa.Text(), nullable=True),
    )

    # Export Regions
    op.create_table(
        "export_regions",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("code", sa.String(10), nullable=False, unique=True),
        sa.Column("name", sa.String(100), nullable=False),
        sa.Column("percentage", sa.Float(), nullable=False),
        sa.Column("color_class", sa.String(50), nullable=False, server_default="primary"),
    )


def downgrade() -> None:
    op.drop_table("export_regions")
    op.drop_table("shipments")
    op.drop_table("materials")
    op.drop_table("locations")
    op.drop_table("categories")
