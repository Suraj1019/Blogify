import { Link } from "react-router";
import thumbnailPlaceHolder from "../assets/placeholder.jpg";

const IMAGE_URL = /\.(jpe?g|png|gif|webp|avif|svg)$/i;
const MAX_TAGS = 3;

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

function BlogCard({ post }) {
  const image = post.media?.find((url) => IMAGE_URL.test(url));
  const tags = post.tags ?? [];

  return (
    <Link
      to={`/post/${post._id}`}
      className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
    >
      <div className="h-46 shrink-0 bg-gray-200">
        <img
          src={image || thumbnailPlaceHolder}
          alt=""
          className="size-full object-cover"
        />
      </div>
      <div className="p-3.5">
        <div className="flex justify-between gap-2 text-xs text-gray-500">
          <span className="truncate capitalize">{post.authorName}</span>
          {post.publishDate && (
            <span className="shrink-0">{formatDate(post.publishDate)}</span>
          )}
        </div>
        <h2 className="mt-2 line-clamp-2 font-bold break-words text-gray-900">
          {post.title}
        </h2>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed break-words text-gray-600">
          {post.content}
        </p>
        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
            {tags.slice(0, MAX_TAGS).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-50 px-2 py-0.5 text-blue-700"
              >
                {tag}
              </span>
            ))}
            {tags.length > MAX_TAGS && (
              <span className="px-1 text-gray-500">
                +{tags.length - MAX_TAGS}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}

export default BlogCard;
