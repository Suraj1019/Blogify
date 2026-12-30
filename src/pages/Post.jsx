import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import Loader from "../components/Loader";
import { getPostById } from "../services/posts";

const IMAGE_URL = /\.(jpe?g|png|gif|webp|avif|svg)$/i;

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

  if (showLoader) return <Loader />;

  if (!post) {
    return (
      <p className="mt-6 text-center text-sm text-gray-600">Post not found</p>
    );
  }

  const image = post.media?.find((url) => IMAGE_URL.test(url));

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-8">
      <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {image && (
          <img
            src={image}
            alt={post.title}
            className="max-h-96 w-full object-cover"
          />
        )}
        <div className="p-6">
          <div className="flex gap-2 text-sm text-gray-500">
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
          <h1 className="mt-2 text-3xl font-bold break-words text-gray-900">
            {post.title}
          </h1>
          <p className="mt-4 leading-relaxed break-words whitespace-pre-line text-gray-700">
            {post.content}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

export default Post;
