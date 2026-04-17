from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from api.database import get_db
from api.services.posts import (
    ALLOWED_POST_SORT_FIELDS,
    create_post,
    delete_post,
    get_post_by_id,
    get_posts,
    update_post,
)
from api.services.users import get_user_by_id
from api.schemas.posts import PostCreate, PostRead, PostUpdate
from api.services.dummyjson import import_posts_from_dummyjson


router = APIRouter(prefix="/posts")


@router.get("", response_model=list[PostRead])
async def posts_list(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=20, ge=1, le=100),
    sort_by: str = Query(default="id"),
    order: str = Query(default="asc", pattern="^(asc|desc)$"),
    db: AsyncSession = Depends(get_db),
):
    if sort_by not in ALLOWED_POST_SORT_FIELDS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"sort_by must be one of: {', '.join(sorted(ALLOWED_POST_SORT_FIELDS))}",
        )
    posts = await get_posts(db, skip=skip, limit=limit, sort_by=sort_by, order=order)
    return posts


@router.get("/{post_id}", response_model=PostRead)
async def get_post(post_id: int, db: AsyncSession = Depends(get_db)):
    post = await get_post_by_id(db, post_id)
    if post is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")
    return post


@router.post("", response_model=PostRead, status_code=status.HTTP_201_CREATED)
async def create_post_endpoint(post_data: PostCreate, db: AsyncSession = Depends(get_db)):
    user = await get_user_by_id(db, post_data.user_id)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User does not exist for provided user_id",
        )
    return await create_post(db, post_data)


@router.patch("/{post_id}", response_model=PostRead)
async def update_post_endpoint(
    post_id: int,
    post_data: PostUpdate,
    db: AsyncSession = Depends(get_db),
):
    post = await get_post_by_id(db, post_id)
    if post is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")
    
    return await update_post(db, post, post_data)


@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_post_endpoint(post_id: int, db: AsyncSession = Depends(get_db)):
    post = await get_post_by_id(db, post_id)
    if post is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")
    await delete_post(db, post)


@router.post("/import/dummyjson")
async def import_posts(
    limit: int = Query(default=30, ge=1, le=100),
    skip: int = Query(default=0, ge=0),
    db: AsyncSession = Depends(get_db),
) -> dict[str, int]:
    return await import_posts_from_dummyjson(db, limit=limit, skip=skip)
