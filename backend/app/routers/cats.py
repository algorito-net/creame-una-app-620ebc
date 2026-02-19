from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
import math

from app.database import get_db
from app.models import Cat
from app.schemas import CatCreate, CatResponse, CatListResponse

router = APIRouter(prefix="/cats", tags=["cats"])


@router.get("", response_model=CatListResponse)
async def list_cats(
    page: int = Query(default=1, ge=1, description="Page number"),
    page_size: int = Query(default=10, ge=1, le=100, description="Items per page"),
    gender: Optional[str] = Query(default=None, description="Filter by gender"),
    breed: Optional[str] = Query(default=None, description="Filter by breed"),
    is_indoor: Optional[bool] = Query(default=None, description="Filter by indoor/outdoor"),
    is_neutered: Optional[bool] = Query(default=None, description="Filter by neutered status"),
    db: AsyncSession = Depends(get_db),
):
    """List all cats with optional filters and pagination."""
    query = select(Cat)
    count_query = select(func.count()).select_from(Cat)

    if gender:
        query = query.where(Cat.gender == gender)
        count_query = count_query.where(Cat.gender == gender)
    if breed:
        query = query.where(Cat.breed.ilike(f"%{breed}%"))
        count_query = count_query.where(Cat.breed.ilike(f"%{breed}%"))
    if is_indoor is not None:
        query = query.where(Cat.is_indoor == is_indoor)
        count_query = count_query.where(Cat.is_indoor == is_indoor)
    if is_neutered is not None:
        query = query.where(Cat.is_neutered == is_neutered)
        count_query = count_query.where(Cat.is_neutered == is_neutered)

    total_result = await db.execute(count_query)
    total = total_result.scalar_one()

    offset = (page - 1) * page_size
    query = query.order_by(Cat.created_at.desc()).offset(offset).limit(page_size)

    result = await db.execute(query)
    cats = result.scalars().all()

    total_pages = math.ceil(total / page_size) if total > 0 else 1

    return CatListResponse(
        cats=cats,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@router.post("", response_model=CatResponse, status_code=201)
async def create_cat(
    cat_data: CatCreate,
    db: AsyncSession = Depends(get_db),
):
    """Create a new cat profile."""
    new_cat = Cat(
        name=cat_data.name,
        breed=cat_data.breed,
        age_years=cat_data.age_years,
        age_months=cat_data.age_months,
        gender=cat_data.gender,
        bio=cat_data.bio,
        photo_url=cat_data.photo_url,
        location=cat_data.location,
        is_indoor=cat_data.is_indoor,
        is_neutered=cat_data.is_neutered,
        personality_tags=cat_data.personality_tags,
        owner_name=cat_data.owner_name,
        owner_email=cat_data.owner_email,
    )

    db.add(new_cat)
    await db.commit()
    await db.refresh(new_cat)

    return new_cat


@router.get("/{cat_id}", response_model=CatResponse)
async def get_cat(
    cat_id: int,
    db: AsyncSession = Depends(get_db),
):
    """Get a single cat profile by ID."""
    result = await db.execute(select(Cat).where(Cat.id == cat_id))
    cat = result.scalar_one_or_none()

    if not cat:
        raise HTTPException(status_code=404, detail=f"Cat with id {cat_id} not found")

    return cat