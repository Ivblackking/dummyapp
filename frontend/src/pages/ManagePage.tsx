import { useEffect, useState } from "react";
import ErrorAlert from "../components/common/ErrorAlert";
import LoadingText from "../components/common/LoadingText";
import SectionCard from "../components/common/SectionCard";
import ManageToolbar from "../components/manage/ManageToolbar";
import PostsTable from "../components/manage/PostsTable";
import UsersTable from "../components/manage/UsersTable";
import {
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

export default function ManagePage() {
  const [tab, setTab] = useState<ManageTab>("users");
  const [order, setOrder] = useState<SortOrder>("asc");
  const [limit, setLimit] = useState(100);
  const [userSortBy, setUserSortBy] = useState<UserSortField>("id");
  const [postSortBy, setPostSortBy] = useState<PostSortField>("id");
  const [users, setUsers] = useState<User[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [editingPostId, setEditingPostId] = useState<number | null>(null);

  const handleLimitChange = (nextLimit: number) => {
    const boundedLimit = Math.min(300, Math.max(1, nextLimit));
    setLimit(boundedLimit);
  };

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const usersData = await getUsers(userSortBy, order, limit);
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
      const postsData = await getPosts(postSortBy, order, limit);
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
  }, [tab, order, userSortBy, postSortBy, limit]);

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
        description="View, sort, edit, and delete users/posts from PostgreSQL through your FastAPI backend."
      />

      <SectionCard className="p-4">
        <ManageToolbar
          tab={tab}
          order={order}
          limit={limit}
          userSortBy={userSortBy}
          postSortBy={postSortBy}
          onTabChange={setTab}
          onOrderChange={setOrder}
          onLimitChange={handleLimitChange}
          onUserSortChange={setUserSortBy}
          onPostSortChange={setPostSortBy}
        />
      </SectionCard>

      {tab === "users" ? (
        <div className="space-y-4">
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
