from fastapi import APIRouter, Depends
from sqlalchemy import delete
from sqlalchemy.ext.asyncio import AsyncSession

from api.database import get_db
from api.models import Post, User

router = APIRouter(prefix="/maintenance")


@router.delete("/clear-db")
async def clear_db(db: AsyncSession = Depends(get_db)) -> dict[str, int]:
    posts_deleted = await db.execute(delete(Post))
    users_deleted = await db.execute(delete(User))
    await db.commit()
    return {
        "users_deleted": users_deleted.rowcount or 0,
        "posts_deleted": posts_deleted.rowcount or 0,
    }
