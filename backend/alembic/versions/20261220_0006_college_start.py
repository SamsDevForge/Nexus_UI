"""Optional usual college start time in the profile timezone."""

import sqlalchemy as sa

from alembic import op

revision = "20261220_0006"
down_revision = "20261122_0005"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("profiles", sa.Column("college_start", sa.String(5), nullable=True))


def downgrade() -> None:
    op.drop_column("profiles", "college_start")
