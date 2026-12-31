import { useNavigate } from "react-router";
import DeleteIcon from "../assets/DeleteIcon";
import EditIcon from "../assets/EditIcon";

import thumbnailPlaceHolder from "../assets/placeholder.jpg";
const IMAGE_URL = /\.(jpe?g|png|gif|webp|avif|svg)$/i;

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

function PostCard({ post, onDelete }) {
  const navigate = useNavigate();

  // media can also contain videos, so pick the first image
  const image = post.media?.find((url) => IMAGE_URL.test(url));

  const handleEdit = (event) => {
    event.stopPropagation();
    navigate(`/editPost/${post._id}`);
  };

  const handleDelete = (event) => {
    event.stopPropagation();
    onDelete(post._id);
  };

  return (
    <article
      onClick={() => navigate(`/post/${post._id}`)}
      className="relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm sm:flex-row"
    >
      <div className="relative h-48 shrink-0 bg-gray-200 sm:h-auto sm:w-72">
        <img
          src={image || thumbnailPlaceHolder}
          alt={post.title}
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1 p-5">
        <div className="flex gap-2 text-xs text-gray-500">
          <span className="capitalize">{post.authorName}</span>
          {post.publishDate && <span>{formatDate(post.publishDate)}</span>}
        </div>
        <h3 className="mt-1.5 text-lg font-bold text-gray-900">{post.title}</h3>
        <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-gray-600">
          {post.content}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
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
      <div className="absolute top-2 right-2 flex items-center p-0.5">
        {post?.draft && (
          <span className="rounded-full bg-blue-100 px-3 py-1 mr-2 text-sm text-blue-700">
            Drafted
          </span>
        )}
        <button
          type="button"
          aria-label="Edit post"
          onClick={handleEdit}
          className="cursor-pointer p-2 text-blue-600"
        >
          <EditIcon className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Delete post"
          onClick={handleDelete}
          className="cursor-pointer p-2 text-red-600"
        >
          <DeleteIcon className="size-5" />
        </button>
      </div>
    </article>
  );
}

export default PostCard;
