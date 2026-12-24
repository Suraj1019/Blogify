import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getPosts } from "../api/posts";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import PostCard from "../components/PostCard";
import { PlusIcon, SearchIcon } from "../components/icons";
import type { Post } from "../types";
import { getErrorMessage } from "../utils/format";
import { useDebouncedValue } from "../utils/useDebouncedValue";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search);
  // What to fetch. A new object means a new request.
  const [query, setQuery] = useState({ search: "", page: 1 });
  // The last request that finished, and how it went.
  const [done, setDone] = useState<{
    query: typeof query;
    failed: boolean;
  } | null>(null);
  const [totalPages, setTotalPages] = useState(1);

  const loading = done?.query !== query;
  const failed = !loading && !!done?.failed;
  const hasMore = query.page < totalPages;

  // A new search starts again from page 1.
  useEffect(() => {
    const term = debouncedSearch.trim();
    setQuery((q) => (q.search === term ? q : { search: term, page: 1 }));
  }, [debouncedSearch]);

  useEffect(() => {
    let ignore = false;
    getPosts(query.search, query.page)
      .then((data) => {
        if (ignore) return;
        setPosts((old) => {
          if (query.page === 1) return data.posts;
          // Skip repeats, in case a post was published while scrolling.
          const seen = new Set(old.map((p) => p._id));
          return [...old, ...data.posts.filter((p) => !seen.has(p._id))];
        });
        setTotalPages(data.totalPages);
        setDone({ query, failed: false });
      })
      .catch((err) => {
        if (ignore) return;
        if (query.page === 1) setPosts([]);
        toast.error(getErrorMessage(err));
        setDone({ query, failed: true });
      });
    return () => {
      ignore = true;
    };
  }, [query]);

  const loadMore = () => {
    if (!loading && !failed && hasMore)
      setQuery({ ...query, page: query.page + 1 });
  };

  // The package only reacts to scrolling, so on tall screens where the first
  // posts don't fill the window, fetch the next page here.
  useEffect(() => {
    if (document.documentElement.scrollHeight <= window.innerHeight) loadMore();
  }, [done]);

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
            className="input pl-9"
            placeholder="Search by tag or category"
            aria-label="Search posts"
          />
        </div>
      </div>

      <InfiniteScroll
        key={query.search}
        dataLength={posts.length}
        next={loadMore}
        hasMore={hasMore}
        loader={null} // the spinner below is used instead
        endMessage={
          !loading &&
          posts.length > 0 && (
            <p className="mt-4 text-center text-sm text-gray-500">
              You’ve reached the end.
            </p>
          )
        }
        scrollThreshold="200px"
        // Stops the package's wrapper from clipping the card shadows.
        style={{ overflow: "visible" }}
      >
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
          {!loading && !failed && posts.length === 0 && (
            <div className="col-span-full">
              <EmptyState>No blogs found</EmptyState>
            </div>
          )}
        </div>
      </InfiniteScroll>

      {loading && query.page > 1 && (
        <div className="mt-6 flex justify-center" role="status">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
          <span className="sr-only">Loading more posts</span>
        </div>
      )}

      {failed && (
        <div className="mt-4 text-center">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setQuery({ ...query })}
          >
            Try again
          </button>
        </div>
      )}

      <Link
        to="/newpost"
        aria-label="New post"
        className="fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-full bg-indigo-600 p-3.5 text-sm font-medium text-white shadow-lg transition hover:bg-indigo-700 sm:bottom-6 sm:right-6 sm:px-5 sm:py-3"
      >
        <PlusIcon className="h-5 w-5" />
        <span className="hidden sm:inline">New Post</span>
      </Link>
      <Loader show={loading && query.page === 1} />
    </div>
  );
}
