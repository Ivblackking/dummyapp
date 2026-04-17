from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api import settings
from api.database import init_db

from api.routes.dummyjson import router as dummyjson_router
from api.routes.maintenance import router as maintenance_router
from api.routes.users import router as users_router
from api.routes.posts import router as posts_router


@asynccontextmanager
async def lifespan(_app: FastAPI):
    await init_db()
    yield


app = FastAPI(title=settings.PROJECT_NAME, lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users_router, tags=["Users"])
app.include_router(posts_router, tags=["Posts"])
app.include_router(dummyjson_router, tags=["DummyJSON"])
app.include_router(maintenance_router, tags=["Maintenance"])


@app.get("/", tags=["Root"])
async def root():
    return {"Message": f"This is {settings.PROJECT_NAME}"}
