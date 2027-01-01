import Loader from "./Loader";
import PostDetails from "./PostDetails";

function PostPreview({ post, showLoader, onBack, onSave }) {
  return (
    <PostDetails post={post}>
      <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-gray-200 pt-6">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700"
        >
          Back
        </button>
        <div className="flex justify-end gap-4 text-sm">
          <button
            type="button"
            onClick={() => onSave(true)}
            className="cursor-pointer rounded-lg bg-gray-200 px-4 py-2 text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save as draft
          </button>
          <button
            type="button"
            onClick={() => onSave(false)}
            className="cursor-pointer rounded-lg bg-black px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Publish Post
          </button>
        </div>
      </div>
      {showLoader && <Loader />}
    </PostDetails>
  );
}

export default PostPreview;
