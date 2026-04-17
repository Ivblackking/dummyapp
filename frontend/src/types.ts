export type SortOrder = "asc" | "desc";
export type ManageTab = "users" | "posts";
export type UserSortField = "id" | "first_name" | "last_name" | "email";
export type PostSortField = "id" | "title" | "views";

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  age: number | null;
}

export interface UserUpdatePayload {
  first_name?: string;
  last_name?: string;
  email?: string;
  age?: number | null;
}

export interface UserCreatePayload {
  first_name: string;
  last_name: string;
  email: string;
  age?: number | null;
}

export interface Post {
  id: number;
  user_id: number;
  title: string;
  body: string;
  views: number;
  likes: number;
  dislikes: number;
  tags: string[];
}

export interface PostUpdatePayload {
  title?: string;
  body?: string;
  views?: number;
  likes?: number;
  dislikes?: number;
  tags?: string[];
}

export interface PostCreatePayload {
  user_id: number;
  title: string;
  body: string;
  views?: number;
  likes?: number;
  dislikes?: number;
  tags?: string[];
}

export interface ImportResponse {
  received: number;
  created: number;
  skipped: number;
}

export interface ImportPreview {
  usersCount: number;
  postsCount: number;
}
