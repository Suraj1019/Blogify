import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import Comments from "../components/Comments";
import Loader from "../components/Loader";
import { getPostById } from "../services/posts";

const VIDEO_URL = /\/video\/upload\/|\.(mp4|webm|ogv|ogg|mov|m4v)(\?|#|$)/i;

function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setShowLoader(true);
        setPost(await getPostById(id));
      } catch (error) {
        setPost(null);
        toast.error(error.message);
      } finally {
        setShowLoader(false);
      }
    };

    fetchPost();
  }, [id]);

  const refreshPost = async () => setPost(await getPostById(id));

  if (showLoader) return <Loader />;

  if (!post) {
    return (
      <p className="mt-6 text-center text-sm text-gray-600">Post not found</p>
    );
  }

  const media = post.media ?? [];
  const categories = post.categories ?? [];
  const tags = post.tags ?? [];

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:px-0">
      <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
        <h1 className="text-center text-2xl font-bold break-words text-gray-900 sm:text-3xl sm:leading-10">
          {post.title}
        </h1>

        {categories.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
            <span>Categories:</span>
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full bg-purple-100 px-3 py-1 text-purple-800 capitalize"
              >
                {category}
              </span>
            ))}
          </div>
        )}

        {tags.length > 0 && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-sm">
            <span>Tags:</span>
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-100 px-3 py-1 text-blue-700 capitalize"
              >
                #{tag.replace(/^#/, "")}
              </span>
            ))}
          </div>
        )}

        {media.length > 0 && (
          <div className="mt-5 flex flex-col gap-4">
            {media.map((url) =>
              VIDEO_URL.test(url) ? (
                <video
                  key={url}
                  src={url}
                  controls
                  preload="metadata"
                  className="h-56 w-full rounded-xl object-cover sm:h-82.5"
                />
              ) : (
                <img
                  key={url}
                  src={url}
                  alt={post.title}
                  className="h-56 w-full rounded-xl object-cover sm:h-82.5"
                />
              ),
            )}
          </div>
        )}

        <p className="mt-5 leading-relaxed break-words whitespace-pre-line text-gray-600">
          {post.content}
        </p>

        <div className="mt-6 flex gap-2 text-sm text-gray-500">
          <span className="capitalize">{post.authorName}</span>
          {post.publishDate && (
            <span>
              {new Date(post.publishDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          )}
        </div>

        <Comments post={post} onChange={refreshPost} />
      </article>
    </div>
  );
}

export default Post;
