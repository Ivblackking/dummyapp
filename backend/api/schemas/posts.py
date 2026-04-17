from pydantic import BaseModel


class PostBase(BaseModel):
    user_id: int
    title: str
    body: str
   

class PostRead(PostBase):
    id: int
    views: int
    likes: int
    dislikes: int
    tags: list[str]


class PostCreate(PostBase):
    views: int = 0
    likes: int = 0
    dislikes: int = 0
    tags: list[str] = []


class PostUpdate(BaseModel):
    title: str | None = None
    body: str | None = None
    views: int | None = None
    likes: int | None = None
    dislikes: int | None = None
    tags: list[str] | None = None
