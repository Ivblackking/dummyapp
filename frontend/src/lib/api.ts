import type {
  ImportResponse,
  Post,
  PostCreatePayload,
  PostUpdatePayload,
  SortOrder,
  User,
  UserCreatePayload,
  UserUpdatePayload
} from "../types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    },
    ...init
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export async function fetchDummyUsers(limit = 10, skip = 0): Promise<{ users: unknown[] }> {
  return request(`/dummyjson/users?limit=${limit}&skip=${skip}`);
}

export async function fetchDummyPosts(limit = 10, skip = 0): Promise<{ posts: unknown[] }> {
  return request(`/dummyjson/posts?limit=${limit}&skip=${skip}`);
}

export async function importUsers(limit = 30, skip = 0): Promise<ImportResponse> {
  return request(`/users/import/dummyjson?limit=${limit}&skip=${skip}`, { method: "POST" });
}

export async function importPosts(limit = 30, skip = 0): Promise<ImportResponse> {
  return request(`/posts/import/dummyjson?limit=${limit}&skip=${skip}`, { method: "POST" });
}

export async function clearDatabase(): Promise<{ users_deleted: number; posts_deleted: number }> {
  return request("/maintenance/clear-db", { method: "DELETE" });
}

export async function getUsers(sortBy: string, order: SortOrder): Promise<User[]> {
  return request(`/users?limit=100&sort_by=${sortBy}&order=${order}`);
}

export async function createUser(payload: UserCreatePayload): Promise<User> {
  return request("/users", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function updateUser(userId: number, payload: UserUpdatePayload): Promise<User> {
  return request(`/users/${userId}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  });
}

export async function deleteUser(userId: number): Promise<void> {
  await request(`/users/${userId}`, { method: "DELETE" });
}

export async function getPosts(sortBy: string, order: SortOrder): Promise<Post[]> {
  return request(`/posts?limit=100&sort_by=${sortBy}&order=${order}`);
}

export async function createPost(payload: PostCreatePayload): Promise<Post> {
  return request("/posts", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function updatePost(postId: number, payload: PostUpdatePayload): Promise<Post> {
  return request(`/posts/${postId}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  });
}

export async function deletePost(postId: number): Promise<void> {
  await request(`/posts/${postId}`, { method: "DELETE" });
}
