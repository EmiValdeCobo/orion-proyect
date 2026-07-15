from sqlalchemy import Integer, String, Float
from sqlalchemy.orm import Mapped, mapped_column
from db.base import Base


class ExportRegion(Base):
    __tablename__ = "export_regions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    code: Mapped[str] = mapped_column(String(10), nullable=False, unique=True)  # EU, AS, NA, etc.
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    percentage: Mapped[float] = mapped_column(Float, nullable=False)
    color_class: Mapped[str] = mapped_column(String(50), nullable=False, default="primary")

    def __repr__(self) -> str:
        return f"<ExportRegion(id={self.id}, code='{self.code}', name='{self.name}')>"
