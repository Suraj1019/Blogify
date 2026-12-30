import { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loader from "../components/Loader";
import PostsChart from "../components/PostsChart";
import { UserContext } from "../context/UserContext";
import { getPostsByUserId } from "../services/posts";

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const pluralize = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

function Analytics() {
  const { user } = useContext(UserContext);
  const [posts, setPosts] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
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

  if (showLoader) return <Loader />;

  if (!posts) {
    return (
      <p className="mt-6 text-center text-sm text-gray-600">
        No analytics available
      </p>
    );
  }

  const publishedPosts = posts.filter((post) => !post.draft);
  const uniqueVisitors = new Set(posts.flatMap((post) => post.visitors)).size;
  const topPost = publishedPosts.toSorted((a, b) => b.views - a.views)[0];

  const stats = [
    {
      label: "Total Views",
      value: posts.reduce((total, post) => total + post.views, 0),
    },
    { label: "Unique Visitors", value: uniqueVisitors },
    { label: "Total Posts", value: posts.length },
    { label: "Published", value: publishedPosts.length },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8">
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Analytics Dashboard
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, value }) => (
            <div key={label} className="rounded-xl border border-gray-200 p-4">
              <p className="text-sm font-semibold text-gray-700">{label}</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
            </div>
          ))}
        </div>

        <section className="mt-6 rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-800">
            Top Performing Blog
          </h2>
          {topPost ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-gray-50 p-4">
              <div className="min-w-0">
                <h3 className="font-semibold break-words text-gray-800">
                  {topPost.title}
                </h3>
                {topPost.publishDate && (
                  <p className="text-sm text-gray-500">
                    Published on {formatDate(topPost.publishDate)}
                  </p>
                )}
              </div>
              <div className="text-sm font-semibold text-gray-700 sm:text-right">
                <p>{pluralize(topPost.views, "view")}</p>
                <p>
                  {pluralize(new Set(topPost.visitors).size, "unique visitor")}
                </p>
              </div>
            </div>
          ) : (
            <p className="mt-4 text-sm text-gray-600">No published posts yet</p>
          )}
        </section>

        {publishedPosts.length > 0 && (
          <section className="mt-8 rounded-xl border border-gray-200 p-6">
            <h2 className="mb-4 text-lg font-bold text-gray-800">
              Views & visitors per post
            </h2>
            <PostsChart posts={publishedPosts} />
          </section>
        )}
      </div>
    </div>
  );
}

export default Analytics;
