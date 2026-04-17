import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import ErrorAlert from "../components/common/ErrorAlert";
import LoadingText from "../components/common/LoadingText";
import SectionCard from "../components/common/SectionCard";
import ManageToolbar from "../components/manage/ManageToolbar";
import PostCreateForm from "../components/manage/PostCreateForm";
import PostsTable from "../components/manage/PostsTable";
import UserCreateForm from "../components/manage/UserCreateForm";
import UsersTable from "../components/manage/UsersTable";
import {
  createPost,
  createUser,
  deletePost,
  deleteUser,
  getPosts,
  getUsers,
  updatePost,
  updateUser
} from "../lib/api";
import type {
  ManageTab,
  Post,
  PostSortField,
  SortOrder,
  User,
  UserSortField
} from "../types";

interface UserFormState {
  first_name: string;
  last_name: string;
  email: string;
  age: string;
}

interface PostFormState {
  user_id: string;
  title: string;
  body: string;
  views: string;
  likes: string;
  dislikes: string;
  tags: string;
}

export default function ManagePage() {
  const [tab, setTab] = useState<ManageTab>("users");
  const [order, setOrder] = useState<SortOrder>("asc");
  const [userSortBy, setUserSortBy] = useState<UserSortField>("id");
  const [postSortBy, setPostSortBy] = useState<PostSortField>("id");
  const [users, setUsers] = useState<User[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [editingPostId, setEditingPostId] = useState<number | null>(null);

  const [newUser, setNewUser] = useState<UserFormState>({
    first_name: "",
    last_name: "",
    email: "",
    age: ""
  });
  const [newPost, setNewPost] = useState<PostFormState>({
    user_id: "",
    title: "",
    body: "",
    views: "0",
    likes: "0",
    dislikes: "0",
    tags: ""
  });

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const usersData = await getUsers(userSortBy, order);
      setUsers(usersData);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const postsData = await getPosts(postSortBy, order);
      setPosts(postsData);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tab === "users") {
      void loadUsers();
    } else {
      void loadPosts();
    }
  }, [tab, order, userSortBy, postSortBy]);

  const handleCreateUser = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    try {
      await createUser({
        first_name: newUser.first_name.trim(),
        last_name: newUser.last_name.trim(),
        email: newUser.email.trim(),
        age: newUser.age ? Number(newUser.age) : null
      });
      setNewUser({ first_name: "", last_name: "", email: "", age: "" });
      await loadUsers();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to create user");
    }
  };

  const handleCreatePost = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    try {
      await createPost({
        user_id: Number(newPost.user_id),
        title: newPost.title.trim(),
        body: newPost.body.trim(),
        views: Number(newPost.views),
        likes: Number(newPost.likes),
        dislikes: Number(newPost.dislikes),
        tags: newPost.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
      });
      setNewPost({
        user_id: "",
        title: "",
        body: "",
        views: "0",
        likes: "0",
        dislikes: "0",
        tags: ""
      });
      await loadPosts();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to create post");
    }
  };

  const handleUserFieldChange = (
    userId: number,
    field: "first_name" | "last_name" | "email" | "age",
    value: string
  ) => {
    setUsers((prev) =>
      prev.map((item) => {
        if (item.id !== userId) {
          return item;
        }

        if (field === "age") {
          return { ...item, age: value ? Number(value) : null };
        }

        return { ...item, [field]: value };
      })
    );
  };

  const handleSaveUser = async (user: User) => {
    try {
      await updateUser(user.id, {
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        age: user.age
      });
      setEditingUserId(null);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to update user");
    }
  };

  const handleDeleteUser = async (userId: number) => {
    try {
      await deleteUser(userId);
      await loadUsers();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to delete user");
    }
  };

  const handlePostFieldChange = (postId: number, field: "title" | "body", value: string) => {
    setPosts((prev) =>
      prev.map((item) => {
        if (item.id !== postId) {
          return item;
        }
        return { ...item, [field]: value };
      })
    );
  };

  const handleSavePost = async (post: Post) => {
    try {
      await updatePost(post.id, {
        title: post.title,
        body: post.body
      });
      setEditingPostId(null);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to update post");
    }
  };

  const handleDeletePost = async (postId: number) => {
    try {
      await deletePost(postId);
      await loadPosts();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to delete post");
    }
  };

  return (
    <section className="space-y-6">
      <SectionCard
        title="Manage stored data"
        description="View, sort, edit, delete, and create users/posts from PostgreSQL through your FastAPI backend."
      />

      <SectionCard className="p-4">
        <ManageToolbar
          tab={tab}
          order={order}
          userSortBy={userSortBy}
          postSortBy={postSortBy}
          onTabChange={setTab}
          onOrderChange={setOrder}
          onUserSortChange={setUserSortBy}
          onPostSortChange={setPostSortBy}
        />
      </SectionCard>

      {tab === "users" ? (
        <div className="space-y-4">
          <UserCreateForm values={newUser} onChange={setNewUser} onSubmit={handleCreateUser} />
          <UsersTable
            users={users}
            editingUserId={editingUserId}
            onStartEdit={setEditingUserId}
            onFieldChange={handleUserFieldChange}
            onSave={handleSaveUser}
            onDelete={handleDeleteUser}
          />
        </div>
      ) : (
        <div className="space-y-4">
          <PostCreateForm values={newPost} onChange={setNewPost} onSubmit={handleCreatePost} />
          <PostsTable
            posts={posts}
            editingPostId={editingPostId}
            onStartEdit={setEditingPostId}
            onFieldChange={handlePostFieldChange}
            onSave={handleSavePost}
            onDelete={handleDeletePost}
          />
        </div>
      )}

      <LoadingText isLoading={loading} />
      <ErrorAlert message={error} />
    </section>
  );
}
