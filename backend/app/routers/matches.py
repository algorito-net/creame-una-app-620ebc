from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_
from typing import List
from app.database import get_db
from app.models import Cat, Swipe
from app.schemas import CatResponse

router = APIRouter(prefix="/matches", tags=["matches"])


@router.get("/{cat_id}", response_model=List[CatResponse])
async def get_matches(cat_id: int, db: AsyncSession = Depends(get_db)):
    # Verify the cat exists
    cat_result = await db.execute(select(Cat).where(Cat.id == cat_id))
    cat = cat_result.scalar_one_or_none()
    if not cat:
        raise HTTPException(status_code=404, detail="Cat not found")

    # Find all cats that cat_id swiped right on
    liked_by_cat = select(Swipe.swiped_id).where(
        and_(Swipe.swiper_id == cat_id, Swipe.liked == True)
    )

    # Find all cats that swiped right on cat_id
    liked_cat = select(Swipe.swiper_id).where(
        and_(Swipe.swiped_id == cat_id, Swipe.liked == True)
    )

    # Mutual likes: cats that cat_id liked AND that liked cat_id back
    mutual_query = select(Cat).where(
        and_(
            Cat.id.in_(liked_by_cat),
            Cat.id.in_(liked_cat),
        )
    )

    result = await db.execute(mutual_query)
    matched_cats = result.scalars().all()

    return matched_cats