from sqlalchemy import Integer, String, Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from db.base import Base


class Material(Base):
    __tablename__ = "materials"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    sku: Mapped[str] = mapped_column(String(50), nullable=False, unique=True)
    category_id: Mapped[int] = mapped_column(Integer, ForeignKey("categories.id"), nullable=False)
    location_id: Mapped[int] = mapped_column(Integer, ForeignKey("locations.id"), nullable=False)
    quantity_mt: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    unit_value_usd: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    status: Mapped[str] = mapped_column(String(50), nullable=False, default="Optimal")  # Optimal, Low Stock, Critical

    # Relationships
    category = relationship("Category", back_populates="materials")
    location = relationship("Location", back_populates="materials")
    shipments = relationship("Shipment", back_populates="material")

    def __repr__(self) -> str:
        return f"<Material(id={self.id}, name='{self.name}', sku='{self.sku}')>"
