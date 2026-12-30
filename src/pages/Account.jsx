import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router";
import { toast } from "react-toastify";
import PostCard from "../components/PostCard";
import { UserContext } from "../context/UserContext";
import { getPostsByUserId } from "../services/posts";

function Account() {
  const { user, setUser } = useContext(UserContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = user?.userId;

  useEffect(() => {
    if (!userId) return;
    let ignore = false;

    const fetchPosts = async () => {
      try {
        const data = await getPostsByUserId(userId);
        if (!ignore) setPosts(data);
      } catch (error) {
        if (!ignore) toast.error(error.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchPosts();
    return () => {
      ignore = true;
    };
  }, [userId]);

  const handleAnalytics = () => {};

  const handleLogout = () => {
    localStorage.removeItem("userData");
    setUser(null);
  };

  // also sends the user home after logout
  if (!user) return <Navigate to="/" replace />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
          <h1 className="text-2xl font-bold text-gray-900">Logged in as:</h1>
          <span className="break-all text-gray-600">
            {user.name} ({user.email})
          </span>
        </div>
        <div className="flex gap-3 text-sm text-white">
          <button
            type="button"
            onClick={handleAnalytics}
            className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2"
          >
            Analytics
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer rounded-lg bg-red-600 px-4 py-2"
          >
            Logout
          </button>
        </div>
      </section>

      <h2 className="mt-6 mb-4 text-2xl font-bold text-gray-900">My Posts</h2>
      {posts.length > 0 ? (
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-600">
          {loading ? "Loading..." : "No posts yet"}
        </p>
      )}
    </div>
  );
}

export default Account;
