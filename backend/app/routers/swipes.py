from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_
from pydantic import BaseModel
from datetime import datetime, timezone
from typing import Optional

from app.database import get_db
from app.models import Swipe, Match, Cat

router = APIRouter(prefix="/swipes", tags=["swipes"])


class SwipeCreate(BaseModel):
    swiper_cat_id: int
    swiped_cat_id: int
    is_like: bool


class SwipeResponse(BaseModel):
    id: int
    swiper_cat_id: int
    swiped_cat_id: int
    is_like: bool
    created_at: datetime

    class Config:
        from_attributes = True


class MatchResponse(BaseModel):
    id: int
    cat1_id: int
    cat2_id: int
    matched_at: datetime

    class Config:
        from_attributes = True


class SwipeResult(BaseModel):
    swipe: SwipeResponse
    match: Optional[MatchResponse] = None
    is_match: bool = False


@router.post("", response_model=SwipeResult, status_code=status.HTTP_201_CREATED)
async def create_swipe(
    swipe_data: SwipeCreate,
    db: AsyncSession = Depends(get_db),
):
    # Validate that both cats exist
    swiper_result = await db.execute(
        select(Cat).where(Cat.id == swipe_data.swiper_cat_id)
    )
    swiper_cat = swiper_result.scalar_one_or_none()
    if not swiper_cat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Swiper cat with id {swipe_data.swiper_cat_id} not found",
        )

    swiped_result = await db.execute(
        select(Cat).where(Cat.id == swipe_data.swiped_cat_id)
    )
    swiped_cat = swiped_result.scalar_one_or_none()
    if not swiped_cat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Swiped cat with id {swipe_data.swiped_cat_id} not found",
        )

    # Prevent a cat from swiping on itself
    if swipe_data.swiper_cat_id == swipe_data.swiped_cat_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A cat cannot swipe on itself",
        )

    # Check if swipe already exists
    existing_swipe_result = await db.execute(
        select(Swipe).where(
            and_(
                Swipe.swiper_cat_id == swipe_data.swiper_cat_id,
                Swipe.swiped_cat_id == swipe_data.swiped_cat_id,
            )
        )
    )
    existing_swipe = existing_swipe_result.scalar_one_or_none()
    if existing_swipe:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Swipe already recorded between these cats",
        )

    # Create the swipe record
    new_swipe = Swipe(
        swiper_cat_id=swipe_data.swiper_cat_id,
        swiped_cat_id=swipe_data.swiped_cat_id,
        is_like=swipe_data.is_like,
        created_at=datetime.now(timezone.utc),
    )
    db.add(new_swipe)
    await db.flush()  # flush to get the id without committing

    match_record: Optional[Match] = None
    is_match = False

    # Check for mutual like (match) only if this is a like
    if swipe_data.is_like:
        reverse_swipe_result = await db.execute(
            select(Swipe).where(
                and_(
                    Swipe.swiper_cat_id == swipe_data.swiped_cat_id,
                    Swipe.swiped_cat_id == swipe_data.swiper_cat_id,
                    Swipe.is_like == True,
                )
            )
        )
        reverse_swipe = reverse_swipe_result.scalar_one_or_none()

        if reverse_swipe:
            # Check that a match does not already exist
            existing_match_result = await db.execute(
                select(Match).where(
                    (
                        and_(
                            Match.cat1_id == swipe_data.swiper_cat_id,
                            Match.cat2_id == swipe_data.swiped_cat_id,
                        )
                    )
                    | (
                        and_(
                            Match.cat1_id == swipe_data.swiped_cat_id,
                            Match.cat2_id == swipe_data.swiper_cat_id,
                        )
                    )
                )
            )
            existing_match = existing_match_result.scalar_one_or_none()

            if not existing_match:
                match_record = Match(
                    cat1_id=swipe_data.swiper_cat_id,
                    cat2_id=swipe_data.swiped_cat_id,
                    matched_at=datetime.now(timezone.utc),
                )
                db.add(match_record)
                await db.flush()
                is_match = True

    await db.commit()
    await db.refresh(new_swipe)
    if match_record:
        await db.refresh(match_record)

    return SwipeResult(
        swipe=SwipeResponse.model_validate(new_swipe),
        match=MatchResponse.model_validate(match_record) if match_record else None,
        is_match=is_match,
    )