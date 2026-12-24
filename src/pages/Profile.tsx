import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { deletePost, getPostsByUser } from "../api/posts";
import Badges from "../components/Badges";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import { EditIcon, TrashIcon } from "../components/icons";
import { useAuth } from "../context/AuthContext";
import type { Post } from "../types";
import {
  firstName,
  formatDate,
  getErrorMessage,
  titleCase,
} from "../utils/format";
import { thumbnail } from "../utils/media";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchPosts = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      setPosts(await getPostsByUser(user.userId));
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void fetchPosts();
  }, [fetchPosts]);

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await deletePost(deleteId);
      toast.success("Post deleted.");
      setDeleteId(null);
      await fetchPosts();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const onLogout = () => {
    logout();
    navigate("/home");
  };

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="card mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-baseline gap-2">
          <h2 className="section-title">Logged in as:</h2>
          <p className="break-anywhere text-gray-600">
            {titleCase(firstName(user?.name))} ({user?.email})
          </p>
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-3 [&>*]:flex-1 sm:[&>*]:flex-none">
          <Link to="/analytics" className="btn-accent">
            Analytics
          </Link>
          <button type="button" className="btn-danger" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <section>
        <h2 className="section-title mb-4">My Posts</h2>
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <article
              key={post._id}
              className="relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition-shadow hover:shadow-lg sm:flex-row"
            >
              <Link
                to={`/post/${post._id}`}
                className="aspect-[16/10] shrink-0 sm:aspect-auto sm:w-2/5 lg:w-72"
              >
                {/* Absolute from sm up, so a tall photo can't stretch the card. */}
                <div className="relative h-full w-full sm:min-h-[11rem]">
                  <img
                    src={thumbnail(post.media)}
                    alt={post.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </Link>
              <Link
                to={`/post/${post._id}`}
                className="group flex min-w-0 flex-1 flex-col justify-center p-3 sm:p-5"
              >
                <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-gray-500 sm:pr-40">
                  <span className="truncate">{titleCase(post.authorName)}</span>
                  {post.publishDate && (
                    <span className="shrink-0">
                      {formatDate(post.publishDate)}
                    </span>
                  )}
                </div>
                <h3 className="break-anywhere line-clamp-2 text-base font-semibold text-gray-900 group-hover:text-indigo-700 sm:text-lg">
                  {post.title}
                </h3>
                <p className="break-anywhere mb-3 mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-600 lg:line-clamp-3">
                  {post.content}
                </p>
                <Badges items={post.tags} />
              </Link>
              <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-white/90 p-1 shadow-sm">
                {post.draft && <span className="badge-tag">Drafted</span>}
                <Link
                  to={`/edit/${post._id}`}
                  className="icon-btn text-blue-600"
                  aria-label="Edit post"
                >
                  <EditIcon className="h-5 w-5" />
                </Link>
                <button
                  type="button"
                  className="icon-btn text-red-600"
                  aria-label="Delete post"
                  onClick={() => setDeleteId(post._id)}
                >
                  <TrashIcon className="h-5 w-5" />
                </button>
              </div>
            </article>
          ))}
          {!loading && posts.length === 0 && (
            <EmptyState>No blogs found</EmptyState>
          )}
        </div>
      </section>

      <ConfirmDialog
        open={!!deleteId}
        message="Are you sure you want to delete this post?"
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
      <Loader show={loading || deleting} />
    </div>
  );
}
