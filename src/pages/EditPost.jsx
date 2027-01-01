import { useContext, useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import Loader from "../components/Loader";
import PostForm from "../components/PostForm";
import PostPreview from "../components/PostPreview";
import { UserContext } from "../context/UserContext";
import { getPostById, updatePost } from "../services/posts";

function EditPost() {
  const { id } = useParams();
  const { user } = useContext(UserContext);
  const [post, setPost] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showLoader, setshowLoader] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setIsLoading(true);
        setShowPreview(false);
        setPost(await getPostById(id));
      } catch (error) {
        setPost(null);
        toast.error(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handlePreview = (postData) => {
    setPost({ ...post, ...postData });
    setShowPreview(true);
    window.scrollTo(0, 0);
  };

  const handleSave = async (draft) => {
    const { title, content, categories, tags, media, publishDate } = post;

    try {
      setshowLoader(true);
      await updatePost({
        _id: id,
        title,
        content,
        categories,
        tags,
        media,
        draft,
        publishDate: publishDate || new Date().toISOString(),
      });
      toast.success(draft ? "Post saved as draft" : "Post published");
      navigate(draft ? "/account" : `/post/${id}`);
    } catch (error) {
      toast.error(error.message);
      setshowLoader(false);
    }
  };

  if (!user) return <Navigate to="/login" replace />;
  if (isLoading) return <Loader />;

  if (!post || post.authorId !== user.userId) {
    return (
      <p className="mt-6 text-center text-sm text-gray-600">
        {post ? "You can only edit your own posts" : "Post not found"}
      </p>
    );
  }

  if (showPreview) {
    return (
      <PostPreview
        post={post}
        showLoader={showLoader}
        onBack={() => setShowPreview(false)}
        onSave={handleSave}
      />
    );
  }

  return <PostForm heading="Edit Blog" post={post} onSubmit={handlePreview} />;
}

export default EditPost;
