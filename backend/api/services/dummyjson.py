from typing import Any

import httpx
from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from api.services.posts import create_post
from api.services.users import create_user, get_user_by_id
from api.schemas.posts import PostCreate
from api.schemas.users import UserCreate
from api.settings import DUMMYJSON_BASE_URL


async def fetch_dummyjson_users(limit: int = 30, skip: int = 0) -> list[dict[str, Any]]:
    url = f"{DUMMYJSON_BASE_URL}/users"
    params = {"limit": limit, "skip": skip}
    async with httpx.AsyncClient() as client:
        response = await client.get(url, params=params)
    if response.status_code != 200:
        raise HTTPException(status_code=502, detail="Failed to fetch users from dummyjson")
    return response.json().get("users", [])


async def fetch_dummyjson_posts(limit: int = 30, skip: int = 0) -> list[dict[str, Any]]:
    url = f"{DUMMYJSON_BASE_URL}/posts"
    params = {"limit": limit, "skip": skip}
    async with httpx.AsyncClient() as client:
        response = await client.get(url, params=params)
    if response.status_code != 200:
        raise HTTPException(status_code=502, detail="Failed to fetch posts from dummyjson")
    return response.json().get("posts", [])


async def import_users_from_dummyjson(
    db: AsyncSession,
    limit: int = 30,
    skip: int = 0,
) -> dict[str, int]:
    users = await fetch_dummyjson_users(limit=limit, skip=skip)
    created = 0
    skipped = 0

    for source_user in users:
        user_data = UserCreate(
            id=source_user.get("id"),
            first_name=source_user.get("firstName", ""),
            last_name=source_user.get("lastName", ""),
            email=source_user.get("email", ""),
            age=source_user.get("age"),
        )
        try:
            await create_user(db, user_data)
            created += 1
        except Exception:
            # Duplicate primary key/email or validation mismatch from external data.
            await db.rollback()
            skipped += 1
    return {"received": len(users), "created": created, "skipped": skipped}


async def import_posts_from_dummyjson(
    db: AsyncSession,
    limit: int = 30,
    skip: int = 0,
) -> dict[str, int]:
    posts = await fetch_dummyjson_posts(limit=limit, skip=skip)
    created = 0
    skipped = 0

    for source_post in posts:
        user_id = int(source_post.get("userId", 0))
        user = await get_user_by_id(db, user_id)
        if user is None:
            skipped += 1
            continue

        post_data = PostCreate(
            id=source_post.get("id"),
            user_id=user_id,
            title=source_post.get("title", ""),
            body=source_post.get("body", ""),
            likes=source_post.get("reactions", {}).get("likes", 0),
            dislikes=source_post.get("reactions", {}).get("dislikes", 0),
            views=source_post.get("views", 0),
            tags=source_post.get("tags"),
        )
        try:
            await create_post(db, post_data)
            created += 1
        except Exception:
            await db.rollback()
            skipped += 1

    return {"received": len(posts), "created": created, "skipped": skipped}
