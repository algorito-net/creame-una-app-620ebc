from __future__ import annotations

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, HttpUrl, field_validator
import uuid


# ---------------------------------------------------------------------------
# Cat schemas
# ---------------------------------------------------------------------------

class CatBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100, examples=["Michi"])
    breed: Optional[str] = Field(None, max_length=100, examples=["Siamés"])
    age_years: Optional[int] = Field(None, ge=0, le=30, examples=[2])
    age_months: Optional[int] = Field(None, ge=0, le=11, examples=[6])
    gender: str = Field(..., pattern="^(male|female|unknown)$", examples=["female"])
    bio: Optional[str] = Field(None, max_length=500, examples=["Me encanta el sol y las latas de atún 🐟"])
    photo_url: Optional[str] = Field(None, max_length=2048, examples=["https://example.com/michi.jpg"])
    location: Optional[str] = Field(None, max_length=200, examples=["Ciudad de México, MX"])
    is_indoor: bool = Field(default=True)
    is_neutered: bool = Field(default=False)
    personality_tags: list[str] = Field(
        default_factory=list,
        examples=[["juguetón", "cariñoso", "dormilón"]],
    )

    @field_validator("personality_tags")
    @classmethod
    def validate_tags(cls, v: list[str]) -> list[str]:
        if len(v) > 10:
            raise ValueError("No se pueden tener más de 10 etiquetas de personalidad")
        return [tag.strip().lower() for tag in v if tag.strip()]


class CatCreate(CatBase):
    """Schema for creating a new cat profile."""
    owner_name: str = Field(..., min_length=1, max_length=150, examples=["María García"])
    owner_email: str = Field(..., max_length=320, examples=["maria@example.com"])

    @field_validator("owner_email")
    @classmethod
    def validate_email(cls, v: str) -> str:
        v = v.strip().lower()
        if "@" not in v or "." not in v.split("@")[-1]:
            raise ValueError("Correo electrónico inválido")
        return v


class CatUpdate(BaseModel):
    """Schema for partially updating a cat profile."""
    name: Optional[str] = Field(None, min_length=1, max_length=100)
    breed: Optional[str] = Field(None, max_length=100)
    age_years: Optional[int] = Field(None, ge=0, le=30)
    age_months: Optional[int] = Field(None, ge=0, le=11)
    gender: Optional[str] = Field(None, pattern="^(male|female|unknown)$")
    bio: Optional[str] = Field(None, max_length=500)
    photo_url: Optional[str] = Field(None, max_length=2048)
    location: Optional[str] = Field(None, max_length=200)
    is_indoor: Optional[bool] = None
    is_neutered: Optional[bool] = None
    personality_tags: Optional[list[str]] = None

    @field_validator("personality_tags")
    @classmethod
    def validate_tags(cls, v: Optional[list[str]]) -> Optional[list[str]]:
        if v is None:
            return v
        if len(v) > 10:
            raise ValueError("No se pueden tener más de 10 etiquetas de personalidad")
        return [tag.strip().lower() for tag in v if tag.strip()]


class CatResponse(CatBase):
    """Schema returned when reading a cat profile."""
    id: uuid.UUID
    owner_name: str
    owner_email: str
    is_active: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class CatSummary(BaseModel):
    """Lightweight cat summary used inside other responses (e.g. matches)."""
    id: uuid.UUID
    name: str
    breed: Optional[str] = None
    age_years: Optional[int] = None
    age_months: Optional[int] = None
    gender: str
    photo_url: Optional[str] = None
    location: Optional[str] = None
    personality_tags: list[str] = Field(default_factory=list)

    model_config = {"from_attributes": True}


# ---------------------------------------------------------------------------
# Swipe schemas
# ---------------------------------------------------------------------------

class SwipeCreate(BaseModel):
    """Schema for recording a swipe (like / dislike)."""
    swiper_cat_id: uuid.UUID = Field(..., description="ID del gato que hace el swipe")
    swiped_cat_id: uuid.UUID = Field(..., description="ID del gato que recibe el swipe")
    direction: str = Field(
        ...,
        pattern="^(like|dislike|superlike)$",
        description="Dirección del swipe: like, dislike o superlike",
        examples=["like"],
    )

    @field_validator("swiped_cat_id")
    @classmethod
    def swiper_not_self(cls, v: uuid.UUID, info) -> uuid.UUID:
        swiper = info.data.get("swiper_cat_id")
        if swiper is not None and v == swiper:
            raise ValueError("Un gato no puede hacerse swipe a sí mismo 🐱")
        return v


class SwipeResponse(BaseModel):
    """Schema returned after a swipe is recorded."""
    id: uuid.UUID
    swiper_cat_id: uuid.UUID
    swiped_cat_id: uuid.UUID
    direction: str
    created_at: datetime
    is_match: bool = Field(
        default=False,
        description="True si este swipe generó un match",
    )

    model_config = {"from_attributes": True}


# ---------------------------------------------------------------------------
# Match schemas
# ---------------------------------------------------------------------------

class MatchResponse(BaseModel):
    """Schema returned when two cats have matched."""
    id: uuid.UUID
    cat_1: CatSummary
    cat_2: CatSummary
    matched_at: datetime
    is_active: bool = True
    conversation_starter: Optional[str] = Field(
        None,
        description="Mensaje sugerido para iniciar la conversación entre los dueños 🐾",
        examples=["¡Vuestros gatos han conectado! ¿Por qué no los presentamos en persona?"],
    )

    model_config = {"from_attributes": True}


class MatchListResponse(BaseModel):
    """Paginated list of matches."""
    items: list[MatchResponse]
    total: int
    page: int
    page_size: int
    has_next: bool


# ---------------------------------------------------------------------------
# Discovery / feed schemas
# ---------------------------------------------------------------------------

class DiscoverQuery(BaseModel):
    """Query parameters for the cat discovery feed."""
    cat_id: uuid.UUID = Field(..., description="ID del gato que está explorando")
    limit: int = Field(default=10, ge=1, le=50)
    offset: int = Field(default=0, ge=0)
    gender_filter: Optional[str] = Field(None, pattern="^(male|female|unknown)$")
    max_age_years: Optional[int] = Field(None, ge=0, le=30)
    indoor_only: Optional[bool] = None


class DiscoverResponse(BaseModel):
    """Paginated list of cat profiles for the discovery feed."""
    items: list[CatSummary]
    total: int
    has_next: bool


# ---------------------------------------------------------------------------
# Generic API response wrappers
# ---------------------------------------------------------------------------

class APIMessage(BaseModel):
    """Generic message response."""
    message: str
    detail: Optional[str] = None


class APIError(BaseModel):
    """Generic error response."""
    error: str
    detail: Optional[str] = None
    code: Optional[str] = None