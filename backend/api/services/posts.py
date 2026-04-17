from sqlalchemy import asc, desc, select
from sqlalchemy.ext.asyncio import AsyncSession

from api.models import Post
from api.schemas.posts import PostCreate, PostUpdate

ALLOWED_POST_SORT_FIELDS = {"id", "title", "reactions", "views"}


async def get_posts(
    db: AsyncSession,
    skip: int = 0,
    limit: int = 20,
    sort_by: str = "id",
    order: str = "asc",
) -> list[Post]:
    sort_field = sort_by if sort_by in ALLOWED_POST_SORT_FIELDS else "id"
    order_column = getattr(Post, sort_field)
    order_clause = desc(order_column) if order.lower() == "desc" else asc(order_column)

    posts_result = await db.execute(
        select(Post).order_by(order_clause).offset(skip).limit(limit)
    )
    return posts_result.scalars().all()


async def get_post_by_id(db: AsyncSession, post_id: int) -> Post | None:
    post_result = await db.execute(select(Post).where(Post.id == post_id))
    return post_result.scalar_one_or_none()


async def create_post(db: AsyncSession, post_data: PostCreate) -> Post:
    payload = post_data.model_dump(exclude_unset=True)
    post = Post(**payload)
    db.add(post)
    await db.commit()
    return post


async def update_post(db: AsyncSession, post: Post, post_data: PostUpdate) -> Post:
    update_data = post_data.model_dump()
    for field, value in update_data.items():
        if value is not None:
            setattr(post, field, value)
    await db.commit()
    await db.refresh(post)
    return post


async def delete_post(db: AsyncSession, post: Post) -> None:
    await db.delete(post)
    await db.commit()
