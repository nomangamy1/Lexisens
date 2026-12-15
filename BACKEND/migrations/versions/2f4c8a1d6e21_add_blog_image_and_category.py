"""add blog image and category

Revision ID: 2f4c8a1d6e21
Revises: 786e4c00af3b
"""
from alembic import op
import sqlalchemy as sa


revision = "2f4c8a1d6e21"
down_revision = "786e4c00af3b"
branch_labels = None
depends_on = None


def upgrade():
    op.add_column("Blog", sa.Column("category", sa.String(length=255), nullable=False, server_default="General"))
    op.add_column("Blog", sa.Column("image", sa.String(length=500), nullable=True))


def downgrade():
    op.drop_column("Blog", "image")
    op.drop_column("Blog", "category")
