import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import PostCard from "../components/PostCard";
import { UserContext } from "../context/UserContext";
import { getPostsByUserId } from "../services/posts";
import Loader from "../components/Loader";

function Account() {
  const { user, setUser } = useContext(UserContext);
  const [posts, setPosts] = useState([]);
  const [showLoader, setShowLoader] = useState(false);
  const navigate = useNavigate();
  const userId = user?.userId;

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setShowLoader(true);
        const data = await getPostsByUserId(userId);
        setPosts(data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setShowLoader(false);
      }
    };

    userId && fetchPosts();
  }, [userId]);

  const handleAnalytics = () => {
    navigate("/account/analytics");
  };

  const handleLogout = () => {
    localStorage.removeItem("userData");
    setUser(null);
    toast.success("Logged Out!");
    navigate("/home");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
          <h1 className="text-2xl font-bold text-gray-900">Logged in as:</h1>
          <span className="break-all text-gray-600">
            <span className="capitalize">{user?.name}</span> ({user?.email})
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
        <p className="text-sm text-gray-600 text-center mt-6">No posts yet</p>
      )}
      {showLoader && <Loader />}
    </div>
  );
}

export default Account;
