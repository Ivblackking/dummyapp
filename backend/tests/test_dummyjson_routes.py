import pytest

import api.routes.dummyjson as dummyjson_routes


@pytest.mark.asyncio
async def test_get_dummyjson_users_passthrough(client, monkeypatch):
    async def _mock_fetch_users(limit: int = 30, skip: int = 0):
        assert limit == 2
        assert skip == 1
        return [{"id": 1, "firstName": "John"}, {"id": 2, "firstName": "Jane"}]

    monkeypatch.setattr(dummyjson_routes, "fetch_dummyjson_users", _mock_fetch_users)

    response = await client.get("/dummyjson/users?limit=2&skip=1")

    assert response.status_code == 200
    assert response.json() == {
        "users": [{"id": 1, "firstName": "John"}, {"id": 2, "firstName": "Jane"}]
    }


@pytest.mark.asyncio
async def test_get_dummyjson_posts_passthrough(client, monkeypatch):
    async def _mock_fetch_posts(limit: int = 30, skip: int = 0):
        assert limit == 2
        assert skip == 0
        return [{"id": 1, "title": "P1"}, {"id": 2, "title": "P2"}]

    monkeypatch.setattr(dummyjson_routes, "fetch_dummyjson_posts", _mock_fetch_posts)

    response = await client.get("/dummyjson/posts?limit=2&skip=0")

    assert response.status_code == 200
    assert response.json() == {"posts": [{"id": 1, "title": "P1"}, {"id": 2, "title": "P2"}]}


@pytest.mark.asyncio
async def test_dummyjson_users_limit_validation(client):
    response = await client.get("/dummyjson/users?limit=301&skip=0")
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_dummyjson_posts_skip_validation(client):
    response = await client.get("/dummyjson/posts?limit=10&skip=-1")
    assert response.status_code == 422
