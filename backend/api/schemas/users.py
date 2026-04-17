from pydantic import BaseModel, EmailStr


class UserBase(BaseModel):
    id: int
    first_name: str
    last_name: str
    email: EmailStr


class UserRead(UserBase):
    age: int


class UserCreate(UserBase):
    age: int | None = None


class UserUpdate(BaseModel):
    first_name: str | None = None
    last_name: str | None = None
    email: EmailStr | None = None
    age: int | None = None
