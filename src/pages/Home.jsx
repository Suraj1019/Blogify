import { useContext, useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { Link } from "react-router";
import { toast } from "react-toastify";
import PlusIcon from "../assets/PlusIcon";
import SearchIcon from "../assets/SearchIcon";
import BlogCard from "../components/BlogCard";
import Loader from "../components/Loader";
import { UserContext } from "../context/UserContext";
import { getPosts } from "../services/posts";

function Home() {
  const { user } = useContext(UserContext);
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setShowLoader(true);
        const data = await getPosts({ search: searchText.trim(), page });
        setPosts((prev) =>
          page === 1 ? data.posts : [...prev, ...data.posts],
        );
        setTotalPages(data.totalPages);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setShowLoader(false);
      }
    };

    const timer = setTimeout(fetchPosts, searchText && page === 1 ? 500 : 0);

    return () => clearTimeout(timer);
  }, [searchText, page]);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-7 pb-24 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-gray-900">All blog posts</h1>
        <div className="relative w-full sm:w-72">
          <SearchIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            aria-label="Search by tag or category"
            placeholder="Search by tag or category"
            value={searchText}
            onChange={(event) => {
              setSearchText(event.target.value);
              setPage(1);
              setTotalPages(0);
            }}
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pr-3 pl-9 text-sm text-gray-900 placeholder:text-gray-400"
          />
        </div>
      </div>

      {!showLoader && posts.length === 0 ? (
        <p className="mt-10 text-center text-sm text-gray-600">
          No posts found
        </p>
      ) : (
        <InfiniteScroll
          key={searchText}
          dataLength={posts.length}
          next={() => setPage(page + 1)}
          hasMore={!showLoader && page < totalPages}
          loader={null}
          style={{ overflow: "visible" }}
        >
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        </InfiniteScroll>
      )}

      {showLoader && page > 1 && (
        <div
          role="status"
          aria-label="Loading more posts"
          className="mx-auto mt-8 size-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"
        />
      )}

      <Link
        to={user ? "/createPost" : "/login"}
        className="fixed right-6 bottom-6 z-10 flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm text-white shadow-lg"
      >
        <PlusIcon className="size-5" />
        New Post
      </Link>

      {showLoader && page === 1 && <Loader />}
    </div>
  );
}

export default Home;
