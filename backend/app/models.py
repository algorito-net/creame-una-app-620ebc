from datetime import datetime
from typing import List, Optional
from sqlalchemy import (
    Boolean,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
    func,
)
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class Cat(Base):
    __tablename__ = "cats"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    breed: Mapped[str] = mapped_column(String(100), nullable=False)
    age: Mapped[int] = mapped_column(Integer, nullable=False)
    bio: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    photo_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    personality_tags: Mapped[Optional[List[str]]] = mapped_column(
        ARRAY(String), nullable=True, default=list
    )
    owner_name: Mapped[str] = mapped_column(String(150), nullable=False)
    owner_email: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    # Relationships
    swipes_given: Mapped[List["Swipe"]] = relationship(
        "Swipe",
        foreign_keys="Swipe.swiper_id",
        back_populates="swiper",
        cascade="all, delete-orphan",
    )
    swipes_received: Mapped[List["Swipe"]] = relationship(
        "Swipe",
        foreign_keys="Swipe.swiped_id",
        back_populates="swiped",
        cascade="all, delete-orphan",
    )

    def __repr__(self) -> str:
        return f"<Cat id={self.id} name={self.name!r} breed={self.breed!r}>"


class Swipe(Base):
    __tablename__ = "swipes"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    swiper_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("cats.id", ondelete="CASCADE"), nullable=False, index=True
    )
    swiped_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("cats.id", ondelete="CASCADE"), nullable=False, index=True
    )
    liked: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    # Relationships
    swiper: Mapped["Cat"] = relationship(
        "Cat", foreign_keys=[swiper_id], back_populates="swipes_given"
    )
    swiped: Mapped["Cat"] = relationship(
        "Cat", foreign_keys=[swiped_id], back_populates="swipes_received"
    )

    def __repr__(self) -> str:
        action = "liked" if self.liked else "passed"
        return f"<Swipe id={self.id} swiper={self.swiper_id} {action} swiped={self.swiped_id}>"