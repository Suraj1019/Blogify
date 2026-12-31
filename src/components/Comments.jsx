import { useFormik } from "formik";
import { useContext, useState } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { UserContext } from "../context/UserContext";
import { addComment, addReply, deleteComment } from "../services/posts";
import ConfirmModal from "./ConfirmModal";

const MAX_LENGTH = 1000;

const messageSchema = (label) =>
  Yup.object({
    message: Yup.string()
      .trim()
      .required(`${label} cannot be empty`)
      .min(3)
      .max(MAX_LENGTH, `${label} cannot exceed ${MAX_LENGTH} characters`),
  });

const formatDate = (date) =>
  new Date(date).toLocaleString("en-US", {
    dateStyle: "short",
    timeStyle: "short",
  });

const useMessageForm = (label, onSend) => {
  const formik = useFormik({
    initialValues: { message: "" },
    validationSchema: messageSchema(label),
    onSubmit: async (values, { resetForm }) => {
      const isSent = await onSend(values.message.trim());
      if (isSent) resetForm();
    },
  });

  return {
    formik,
    error: formik.values.message && formik.errors.message,
    disabled:
      !formik.values.message.trim() ||
      Boolean(formik.errors.message) ||
      formik.isSubmitting,
  };
};

function Message({ name, isAuthor, date, message, children }) {
  return (
    <div className="flex gap-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-gray-400 bg-gray-50 text-sm text-gray-800 uppercase">
        {name?.[0]}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-gray-900 capitalize">{name}</span>
          {isAuthor && (
            <span className="text-xs text-indigo-600">(Author)</span>
          )}
          {date && (
            <span className="text-sm text-gray-500">{formatDate(date)}</span>
          )}
        </div>
        <p className="mt-1 break-words whitespace-pre-line text-gray-600">
          {message}
        </p>
        {children}
      </div>
    </div>
  );
}

function ReplyForm({ onReply, onDelete }) {
  const { formik, error, disabled } = useMessageForm("Reply", onReply);

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="mt-2">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <input
          type="text"
          aria-label="Reply"
          placeholder="Reply"
          className="w-56 rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder:text-gray-400"
          {...formik.getFieldProps("message")}
        />
        <button
          type="submit"
          disabled={disabled}
          className="cursor-pointer text-indigo-600 disabled:cursor-not-allowed disabled:text-gray-400"
        >
          Reply
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="ml-3 cursor-pointer text-gray-600"
        >
          Delete Comment
        </button>
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </form>
  );
}

function CommentForm({ onComment }) {
  const { formik, error, disabled } = useMessageForm("Comment", onComment);

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="mt-4">
      <textarea
        rows={4}
        aria-label="Comment"
        placeholder="Write your comment here..."
        className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
        {...formik.getFieldProps("message")}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={disabled}
        className="mt-4 cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        Post Comment
      </button>
    </form>
  );
}

function Comments({ post, onChange }) {
  const { user } = useContext(UserContext);
  const [commentToDelete, setCommentToDelete] = useState(null);

  const postId = post._id;
  const comments = post.comments ?? [];
  const isPostAuthor = Boolean(user) && user.userId === post.authorId;

  const handleComment = async (message) => {
    try {
      const data = await addComment({
        postId,
        message,
        userId: user.userId,
        userName: user.name,
      });
      toast.success(data.message);
      await onChange();
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  const handleReply = async (commentId, message) => {
    try {
      const data = await addReply({ postId, commentId, message });
      toast.success(data.message);
      await onChange();
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  const handleDelete = async () => {
    const commentId = commentToDelete;
    setCommentToDelete(null);
    try {
      await deleteComment({ postId, commentId });
      toast.success("Comment deleted successfully");
      await onChange();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="mt-8 border-t border-gray-200 pt-6">
      <h2 className="text-2xl font-bold text-gray-900">Comments</h2>

      {comments.length > 0 ? (
        <div className="mt-6 space-y-6">
          {comments.map((comment) => (
            <Message
              key={comment.commentId}
              name={comment.userName}
              isAuthor
              date={comment.commentDate}
              message={comment.message}
            >
              {isPostAuthor && (
                <ReplyForm
                  onReply={(message) => handleReply(comment.commentId, message)}
                  onDelete={() => setCommentToDelete(comment.commentId)}
                />
              )}
              {comment.replies?.length > 0 && (
                <div className="mt-4 space-y-4 border-l border-gray-200 pl-4">
                  {comment.replies.map((reply, index) => (
                    <Message
                      key={index}
                      name={post.authorName}
                      isAuthor
                      date={reply.replyDate}
                      message={reply.message}
                    />
                  ))}
                </div>
              )}
            </Message>
          ))}
        </div>
      ) : (
        <p className="mt-6 text-gray-500">
          No comments yet. Be the first to comment!
        </p>
      )}

      <h3 className="mt-10 text-lg font-bold text-gray-900">Add a Comment</h3>
      {user ? (
        <CommentForm onComment={handleComment} />
      ) : (
        <p className="mt-4 text-gray-600">
          <Link to="/login" className="text-indigo-600">
            Log in
          </Link>{" "}
          to join the discussion.
        </p>
      )}

      {commentToDelete && (
        <ConfirmModal
          message="Are you sure you want to delete this comment?"
          confirmText="Delete"
          onConfirm={handleDelete}
          onCancel={() => setCommentToDelete(null)}
        />
      )}
    </section>
  );
}

export default Comments;
