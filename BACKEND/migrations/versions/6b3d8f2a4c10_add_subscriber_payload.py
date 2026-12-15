"""add subscriber payload

Revision ID: 6b3d8f2a4c10
Revises: 2f4c8a1d6e21
"""
from alembic import op
import sqlalchemy as sa


revision = "6b3d8f2a4c10"
down_revision = "2f4c8a1d6e21"
branch_labels = None
depends_on = None


def upgrade():
    op.add_column(
        "subscribers",
        sa.Column("subscription_info", sa.JSON(), nullable=True)
    )


def downgrade():
    op.drop_column("subscribers", "subscription_info")
