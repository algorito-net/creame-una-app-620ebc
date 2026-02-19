"""Initial schema - cats and swipes tables

Revision ID: 001
Revises: 
Create Date: 2026-02-19 00:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision: str = "001"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # --- cats table ---
    op.create_table(
        "cats",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("name", sa.String(length=100), nullable=False),
        sa.Column("breed", sa.String(length=100), nullable=False),
        sa.Column("age", sa.Integer(), nullable=False),
        sa.Column("bio", sa.Text(), nullable=True),
        sa.Column("photo_url", sa.String(length=500), nullable=True),
        sa.Column(
            "personality_tags",
            postgresql.ARRAY(sa.String()),
            nullable=True,
            server_default="{}",
        ),
        sa.Column("owner_name", sa.String(length=150), nullable=False),
        sa.Column("owner_email", sa.String(length=255), nullable=False),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.PrimaryKeyConstraint("id"),
    )

    # Indexes for cats
    op.create_index(op.f("ix_cats_id"), "cats", ["id"], unique=False)
    op.create_index(op.f("ix_cats_owner_email"), "cats", ["owner_email"], unique=False)

    # --- swipes table ---
    op.create_table(
        "swipes",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("swiper_id", sa.Integer(), nullable=False),
        sa.Column("swiped_id", sa.Integer(), nullable=False),
        sa.Column("liked", sa.Boolean(), nullable=False, server_default=sa.text("false")),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.ForeignKeyConstraint(
            ["swiper_id"],
            ["cats.id"],
            ondelete="CASCADE",
        ),
        sa.ForeignKeyConstraint(
            ["swiped_id"],
            ["cats.id"],
            ondelete="CASCADE",
        ),
        sa.PrimaryKeyConstraint("id"),
        # Prevent a cat from swiping the same cat twice
        sa.UniqueConstraint("swiper_id", "swiped_id", name="uq_swipes_swiper_swiped"),
    )

    # Indexes for swipes
    op.create_index(op.f("ix_swipes_id"), "swipes", ["id"], unique=False)
    op.create_index(op.f("ix_swipes_swiper_id"), "swipes", ["swiper_id"], unique=False)
    op.create_index(op.f("ix_swipes_swiped_id"), "swipes", ["swiped_id"], unique=False)

    # Composite index to quickly find mutual matches
    op.create_index(
        "ix_swipes_swiper_swiped_liked",
        "swipes",
        ["swiper_id", "swiped_id", "liked"],
        unique=False,
    )


def downgrade() -> None:
    op.drop_index("ix_swipes_swiper_swiped_liked", table_name="swipes")
    op.drop_index(op.f("ix_swipes_swiped_id"), table_name="swipes")
    op.drop_index(op.f("ix_swipes_swiper_id"), table_name="swipes")
    op.drop_index(op.f("ix_swipes_id"), table_name="swipes")
    op.drop_table("swipes")

    op.drop_index(op.f("ix_cats_owner_email"), table_name="cats")
    op.drop_index(op.f("ix_cats_id"), table_name="cats")
    op.drop_table("cats")