import pytest

from api.models import Post, User
import api.services.dummyjson as dummyjson_service


@pytest.mark.asyncio
async def test_users_list_and_get(client, db_session):
    db_session.add_all(
        [
            User(id=1, first_name="John", last_name="Doe", email="john@example.com", age=30),
            User(id=2, first_name="Jane", last_name="Smith", email="jane@example.com", age=25),
        ]
    )
    await db_session.commit()

    list_response = await client.get("/users?limit=300&sort_by=id&order=asc")
    assert list_response.status_code == 200
    users = list_response.json()
    assert len(users) == 2
    assert users[0]["id"] == 1
    assert users[1]["id"] == 2

    get_response = await client.get("/users/2")
    assert get_response.status_code == 200
    assert get_response.json()["email"] == "jane@example.com"


@pytest.mark.asyncio
async def test_users_patch_and_delete_cascade_posts(client, db_session):
    user = User(id=10, first_name="Alice", last_name="Brown", email="alice@example.com", age=29)
    post = Post(
        id=101,
        user_id=10,
        title="Alice post",
        body="Body",
        views=3,
        likes=1,
        dislikes=0,
        tags=["tag"],
    )
    db_session.add_all([user, post])
    await db_session.commit()

    patch_response = await client.patch("/users/10", json={"first_name": "Alicia"})
    assert patch_response.status_code == 200
    assert patch_response.json()["first_name"] == "Alicia"

    delete_response = await client.delete("/users/10")
    assert delete_response.status_code == 204

    post_response = await client.get("/posts/101")
    assert post_response.status_code == 404


@pytest.mark.asyncio
async def test_users_import_from_dummyjson(client, monkeypatch):
    async def _mock_fetch_dummyjson_users(limit: int = 30, skip: int = 0):
        return [
            {
                "id": 2001,
                "firstName": "Tom",
                "lastName": "Hardy",
                "email": "tom@example.com",
                "age": 41,
            },
            {
                "id": 2002,
                "firstName": "Eva",
                "lastName": "Green",
                "email": "eva@example.com",
                "age": 39,
            },
        ]

    monkeypatch.setattr(dummyjson_service, "fetch_dummyjson_users", _mock_fetch_dummyjson_users)

    import_response = await client.post("/users/import/dummyjson?limit=2&skip=0")
    assert import_response.status_code == 200
    assert import_response.json() == {"received": 2, "created": 2, "skipped": 0}

    list_response = await client.get("/users?limit=300&sort_by=id&order=asc")
    users = list_response.json()
    assert len(users) == 2
    assert users[0]["id"] == 2001
