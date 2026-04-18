import pytest_asyncio
from httpx import ASGITransport, AsyncClient
from sqlalchemy import delete
from sqlalchemy.ext.asyncio import AsyncSession

import api.main as main_module
from api.database import async_engine, async_session_maker
from api.models import Post, User


@pytest_asyncio.fixture
async def transport() -> ASGITransport:
    return ASGITransport(app=main_module.app, raise_app_exceptions=True)


@pytest_asyncio.fixture
async def client(transport: ASGITransport, monkeypatch):
    async def _noop_init_db() -> None:
        return None

    monkeypatch.setattr(main_module, "init_db", _noop_init_db)

    async with AsyncClient(transport=transport, base_url="http://test") as async_client:
        yield async_client


@pytest_asyncio.fixture
async def db_session() -> AsyncSession:
    async with async_session_maker() as session:
        yield session


@pytest_asyncio.fixture(autouse=True)
async def cleanup_database():
    await async_engine.dispose()
    async with async_session_maker() as session:
        await session.execute(delete(Post))
        await session.execute(delete(User))
        await session.commit()
    yield
    await async_engine.dispose()
    async with async_session_maker() as session:
        await session.execute(delete(Post))
        await session.execute(delete(User))
        await session.commit()
