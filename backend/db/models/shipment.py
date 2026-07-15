from sqlalchemy import Integer, String, Float, ForeignKey, Date, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from db.base import Base
import datetime


class Shipment(Base):
    __tablename__ = "shipments"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    order_code: Mapped[str] = mapped_column(String(50), nullable=False, unique=True)
    material_id: Mapped[int] = mapped_column(Integer, ForeignKey("materials.id"), nullable=False)
    origin: Mapped[str] = mapped_column(String(150), nullable=False)
    destination: Mapped[str] = mapped_column(String(150), nullable=False)
    weight_kg: Mapped[float] = mapped_column(Float, nullable=False)
    status: Mapped[str] = mapped_column(String(50), nullable=False)  # en_transito, retrasado, en_preparacion, entregado
    progress_pct: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    departure_date: Mapped[datetime.date] = mapped_column(Date, nullable=True)
    arrival_date: Mapped[datetime.date] = mapped_column(Date, nullable=True)
    delay_hours: Mapped[int] = mapped_column(Integer, nullable=True, default=0)
    delay_reason: Mapped[str] = mapped_column(Text, nullable=True)

    # Relationships
    material = relationship("Material", back_populates="shipments")

    def __repr__(self) -> str:
        return f"<Shipment(id={self.id}, order_code='{self.order_code}', status='{self.status}')>"
