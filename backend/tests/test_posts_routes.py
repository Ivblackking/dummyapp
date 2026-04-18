import pytest

from api.models import Post, User
import api.services.dummyjson as dummyjson_service


@pytest.mark.asyncio
async def test_posts_list_and_get(client, db_session):
    db_session.add(User(id=1, first_name="Test", last_name="User", email="test@example.com", age=22))
    db_session.add_all(
        [
            Post(
                id=11,
                user_id=1,
                title="A post",
                body="A body",
                views=10,
                likes=3,
                dislikes=0,
                tags=["a"],
            ),
            Post(
                id=12,
                user_id=1,
                title="B post",
                body="B body",
                views=5,
                likes=1,
                dislikes=0,
                tags=["b"],
            ),
        ]
    )
    await db_session.commit()

    list_response = await client.get("/posts?limit=300&sort_by=id&order=asc")
    assert list_response.status_code == 200
    posts = list_response.json()
    assert len(posts) == 2
    assert posts[0]["id"] == 11

    get_response = await client.get("/posts/12")
    assert get_response.status_code == 200
    assert get_response.json()["title"] == "B post"


@pytest.mark.asyncio
async def test_posts_patch_and_delete(client, db_session):
    db_session.add(User(id=2, first_name="Edit", last_name="User", email="edit@example.com", age=28))
    db_session.add(
        Post(
            id=21,
            user_id=2,
            title="Old title",
            body="Old body",
            views=2,
            likes=0,
            dislikes=0,
            tags=["old"],
        )
    )
    await db_session.commit()

    patch_response = await client.patch("/posts/21", json={"title": "New title"})
    assert patch_response.status_code == 200
    assert patch_response.json()["title"] == "New title"

    delete_response = await client.delete("/posts/21")
    assert delete_response.status_code == 204

    get_response = await client.get("/posts/21")
    assert get_response.status_code == 404


@pytest.mark.asyncio
async def test_posts_import_from_dummyjson(client, db_session, monkeypatch):
    db_session.add(User(id=300, first_name="Owner", last_name="User", email="owner@example.com", age=31))
    await db_session.commit()

    async def _mock_fetch_dummyjson_posts(limit: int = 30, skip: int = 0):
        return [
            {
                "id": 4001,
                "userId": 300,
                "title": "Imported post",
                "body": "Imported body",
                "views": 33,
                "reactions": {"likes": 7, "dislikes": 1},
                "tags": ["imported"],
            }
        ]

    monkeypatch.setattr(dummyjson_service, "fetch_dummyjson_posts", _mock_fetch_dummyjson_posts)

    import_response = await client.post("/posts/import/dummyjson?limit=1&skip=0")
    assert import_response.status_code == 200
    assert import_response.json() == {"received": 1, "created": 1, "skipped": 0}

    get_response = await client.get("/posts/4001")
    assert get_response.status_code == 200
    assert get_response.json()["tags"] == ["imported"]
