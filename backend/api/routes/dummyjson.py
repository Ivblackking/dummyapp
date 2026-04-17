from typing import Any

from fastapi import APIRouter, Query

from api.services.dummyjson import fetch_dummyjson_posts, fetch_dummyjson_users


router = APIRouter(prefix="/dummyjson")


@router.get("/users")
async def get_dummyjson_users(
    limit: int = Query(default=30, ge=1, le=100),
    skip: int = Query(default=0, ge=0),
) -> dict[str, list[dict[str, Any]]]:
    users = await fetch_dummyjson_users(limit=limit, skip=skip)
    return {"users": users}


@router.get("/posts")
async def get_dummyjson_posts(
    limit: int = Query(default=30, ge=1, le=100),
    skip: int = Query(default=0, ge=0),
) -> dict[str, list[dict[str, Any]]]:
    posts = await fetch_dummyjson_posts(limit=limit, skip=skip)
    return {"posts": posts}
