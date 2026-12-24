import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getPosts } from "../api/posts";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import { PlusIcon, SearchIcon } from "../components/icons";
import type { Post } from "../types";
import { formatDate, getErrorMessage, titleCase } from "../utils/format";
import { thumbnail } from "../utils/media";
import { useDebouncedValue } from "../utils/useDebouncedValue";

const MAX_TAGS = 2;

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebouncedValue(search);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    getPosts(debouncedSearch.trim())
      .then((data) => !ignore && setPosts(data))
      .catch((err) => !ignore && toast.error(getErrorMessage(err)))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [debouncedSearch]);

  return (
    // Bottom padding keeps the floating "New Post" button from covering the last row.
    <div className="mx-auto w-full max-w-7xl pb-20">
      <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-bold text-gray-900">
          All blog posts
        </h2>
        <div className="relative w-full sm:w-72">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            // 16px on phones stops iOS from zooming in when the field is focused.
            className="input pl-9 text-[16px] sm:text-sm"
            placeholder="Search by tag or category"
            aria-label="Search posts"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {posts.map((post) => (
          <Link
            key={post._id}
            to={`/post/${post._id}`}
            className="group flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition duration-200 hover:shadow-lg hover:ring-indigo-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600 motion-safe:hover:-translate-y-1"
          >
            <div className="aspect-[16/10] overflow-hidden bg-gray-100">
              <img
                src={thumbnail(post.media)}
                alt={post.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col p-3 sm:p-3.5">
              <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-gray-500">
                <span className="truncate">{titleCase(post.authorName)}</span>
                <span className="shrink-0">{formatDate(post.publishDate)}</span>
              </div>
              <h3 className="break-anywhere line-clamp-2 text-base font-semibold leading-snug text-gray-900 group-hover:text-indigo-700">
                {post.title}
              </h3>
              <p className="break-anywhere mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-600">
                {post.content}
              </p>

              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
                {post.tags.slice(0, MAX_TAGS).map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-700"
                  >
                    {tag}
                  </li>
                ))}
                {post.tags.length > MAX_TAGS && (
                  <li className="px-1 py-0.5 text-xs text-gray-500">
                    +{post.tags.length - MAX_TAGS}
                  </li>
                )}
              </ul>
            </div>
          </Link>
        ))}
        {!loading && posts.length === 0 && (
          <div className="col-span-full">
            <EmptyState>No blogs found</EmptyState>
          </div>
        )}
      </div>

      <Link
        to="/newpost"
        aria-label="New post"
        className="fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-full bg-indigo-600 p-3.5 text-sm font-medium text-white shadow-lg transition hover:bg-indigo-700 sm:bottom-6 sm:right-6 sm:px-5 sm:py-3"
      >
        <PlusIcon className="h-5 w-5" />
        <span className="hidden sm:inline">New Post</span>
      </Link>
      <Loader show={loading} />
    </div>
  );
}
