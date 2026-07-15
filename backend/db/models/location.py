from sqlalchemy import Integer, String, Float
from sqlalchemy.orm import Mapped, mapped_column, relationship
from db.base import Base


class Location(Base):
    __tablename__ = "locations"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(150), nullable=False)
    country: Mapped[str] = mapped_column(String(100), nullable=False)
    hub_type: Mapped[str] = mapped_column(String(150), nullable=False)  # e.g., "Hub Regional Centroamérica"
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    max_capacity_mt: Mapped[float] = mapped_column(Float, nullable=False, default=10000.0)
    site_manager: Mapped[str] = mapped_column(String(150), nullable=False)
    manager_avatar_url: Mapped[str] = mapped_column(String(500), nullable=True)
    icon: Mapped[str] = mapped_column(String(50), nullable=False, default="south_america")
    status: Mapped[str] = mapped_column(String(50), nullable=False, default="Operational")

    # Relationships
    materials = relationship("Material", back_populates="location")

    def __repr__(self) -> str:
        return f"<Location(id={self.id}, name='{self.name}', country='{self.country}')>"
