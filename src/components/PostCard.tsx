import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Post } from "../types";
import { formatDate, titleCase } from "../utils/format";
import { thumbnail } from "../utils/media";

const MAX_TAGS = 2;

/** Post preview shared by the Home and Profile grids. `actions` sits over the image. */
export default function PostCard({
  post,
  actions,
}: {
  post: Post;
  actions?: ReactNode;
}) {
  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition duration-200 hover:shadow-lg hover:ring-indigo-300 motion-safe:hover:-translate-y-1">
      <Link
        to={`/post/${post._id}`}
        className="flex flex-1 flex-col rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600"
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
            {post.publishDate && (
              <span className="shrink-0">{formatDate(post.publishDate)}</span>
            )}
          </div>
          <h3 className="break-anywhere line-clamp-2 text-base font-semibold leading-snug text-gray-900 group-hover:text-indigo-700">
            {post.title}
          </h3>
          <p className="break-anywhere mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-600">
            {post.content}
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
            {post.tags.slice(0, MAX_TAGS).map((tag, i) => (
              <li
                key={`${tag}-${i}`}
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
      {actions && (
        <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-white/90 p-1 shadow-sm">
          {actions}
        </div>
      )}
    </article>
  );
}
