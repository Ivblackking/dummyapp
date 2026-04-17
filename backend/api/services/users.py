from sqlalchemy import asc, delete, desc, select
from sqlalchemy.ext.asyncio import AsyncSession

from api.models import Post, User
from api.schemas.users import UserCreate, UserUpdate


ALLOWED_USER_SORT_FIELDS = {"id", "first_name", "last_name", "email"}


async def get_users(
    db: AsyncSession,
    skip: int = 0,
    limit: int = 20,
    sort_by: str = "id",
    order: str = "asc",
) -> list[User]:
    sort_field = sort_by if sort_by in ALLOWED_USER_SORT_FIELDS else "id"
    order_column = getattr(User, sort_field)
    order_clause = desc(order_column) if order.lower() == "desc" else asc(order_column)

    users_result = await db.execute(
        select(User).order_by(order_clause).offset(skip).limit(limit)
    )
    return users_result.scalars().all()


async def get_user_by_id(db: AsyncSession, user_id: int) -> User | None:
    user_result = await db.execute(select(User).where(User.id == user_id))
    return user_result.scalar_one_or_none()


async def get_user_by_email(db: AsyncSession, email: str) -> User | None:
    user_result = await db.execute(select(User).where(User.email == email))
    return user_result.scalar_one_or_none()


async def create_user(db: AsyncSession, user_data: UserCreate) -> User:
    payload = user_data.model_dump()
    user = User(**payload)
    db.add(user)
    await db.commit()
    return user


async def update_user(db: AsyncSession, user: User, user_data: UserUpdate) -> User:
    update_data = user_data.model_dump()
    for field, value in update_data.items():
        if value is not None:
            setattr(user, field, value)
    await db.commit()
    await db.refresh(user)
    return user


async def delete_user(db: AsyncSession, user: User) -> None:
    await db.execute(delete(Post).where(Post.user_id == user.id))
    await db.delete(user)
    await db.commit()
