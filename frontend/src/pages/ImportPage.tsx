import { useMemo, useState } from "react";
import ErrorAlert from "../components/common/ErrorAlert";
import SectionCard from "../components/common/SectionCard";
import ImportControls from "../components/import/ImportControls";
import ImportResultsSummary from "../components/import/ImportResultsSummary";
import PreviewSummary from "../components/import/PreviewSummary";
import {
  clearDatabase,
  fetchDummyPosts,
  fetchDummyUsers,
  importPosts,
  importUsers
} from "../lib/api";
import type { ImportPreview, ImportResponse } from "../types";

export default function ImportPage() {
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [importingUsers, setImportingUsers] = useState(false);
  const [importingPosts, setImportingPosts] = useState(false);
  const [clearingDb, setClearingDb] = useState(false);
  const [preview, setPreview] = useState<ImportPreview | null>(null);
  const [userImportResult, setUserImportResult] = useState<ImportResponse | null>(null);
  const [postImportResult, setPostImportResult] = useState<ImportResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [limit, setLimit] = useState(30);
  const [skip, setSkip] = useState(0);

  const isBusy = useMemo(
    () => loadingPreview || importingUsers || importingPosts || clearingDb,
    [loadingPreview, importingUsers, importingPosts, clearingDb]
  );

  const handlePreview = async () => {
    setLoadingPreview(true);
    setError(null);
    try {
      const [users, posts] = await Promise.all([fetchDummyUsers(limit, skip), fetchDummyPosts(limit, skip)]);
      setPreview({
        usersCount: users.users.length,
        postsCount: posts.posts.length
      });
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to load preview data");
    } finally {
      setLoadingPreview(false);
    }
  };

  const handleImportUsers = async () => {
    setImportingUsers(true);
    setError(null);
    try {
      const response = await importUsers(limit, skip);
      setUserImportResult(response);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to import users");
    } finally {
      setImportingUsers(false);
    }
  };

  const handleImportPosts = async () => {
    setImportingPosts(true);
    setError(null);
    try {
      const response = await importPosts(limit, skip);
      setPostImportResult(response);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to import posts");
    } finally {
      setImportingPosts(false);
    }
  };

  const handleClearDb = async () => {
    const userConfirmed = window.confirm("Clear all users and posts from database?");
    if (!userConfirmed) {
      return;
    }

    setClearingDb(true);
    setError(null);
    try {
      await clearDatabase();
      setPreview(null);
      setUserImportResult(null);
      setPostImportResult(null);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to clear database");
    } finally {
      setClearingDb(false);
    }
  };

  return (
    <section className="space-y-6">
      <SectionCard
        title="Retrieve and import data from DummyJSON"
        description="Step 1: retrieve a preview from `dummyjson.com`. Step 2: import users first, then posts."
      />

      <SectionCard>
        <ImportControls
          limit={limit}
          skip={skip}
          isBusy={isBusy}
          onLimitChange={setLimit}
          onSkipChange={setSkip}
          onPreview={handlePreview}
          onImportUsers={handleImportUsers}
          onImportPosts={handleImportPosts}
          onClearDb={handleClearDb}
        />
      </SectionCard>

      {preview && (
        <SectionCard>
          <PreviewSummary preview={preview} />
        </SectionCard>
      )}

      {(userImportResult || postImportResult) && (
        <SectionCard>
          <ImportResultsSummary userImportResult={userImportResult} postImportResult={postImportResult} />
        </SectionCard>
      )}

      <ErrorAlert message={error} />
    </section>
  );
}
