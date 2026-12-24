import type { DraftPost } from "../types";
import Badges from "./Badges";
import MediaView from "./MediaView";

/** Title, badges, media and content of a post. Shared by the post and preview pages. */
export default function PostBody({ post }: { post: DraftPost }) {
  return (
    <article className="flex flex-col items-center text-center">
      <h1 className="break-anywhere mb-4 text-[clamp(1.375rem,1rem+1.5vw,2rem)] font-bold leading-tight text-gray-900">
        {post.title}
      </h1>
      <div className="mb-5 flex flex-col items-center gap-2 text-sm [&>div]:justify-center">
        <Badges
          label="Categories:"
          items={post.categories}
          variant="category"
        />
        <Badges label="Tags:" items={post.tags} hash />
      </div>
      {post.media.length > 0 && (
        <div className="mb-5 flex w-full flex-col items-center gap-4">
          {post.media.map((file) => (
            <MediaView
              key={file}
              src={file}
              className="max-h-[60vh] w-full rounded-xl"
            />
          ))}
        </div>
      )}
      <p className="break-anywhere w-full whitespace-pre-line text-left text-base leading-relaxed text-gray-600">
        {post.content}
      </p>
    </article>
  );
}
