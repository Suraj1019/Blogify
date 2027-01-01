import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import PostForm from "../components/PostForm";
import PostPreview from "../components/PostPreview";
import { UserContext } from "../context/UserContext";
import { createPost } from "../services/posts";

function CreatePost() {
  const { user } = useContext(UserContext);
  const [post, setPost] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const navigate = useNavigate();

  const handlePreview = (postData) => {
    setPost(postData);
    setShowPreview(true);
    window.scrollTo(0, 0);
  };

  const handleSave = async (draft) => {
    try {
      setShowLoader(true);
      await createPost({
        ...post,
        draft,
        publishDate: new Date().toISOString(),
        authorId: user.userId,
        authorName: user.name,
      });
      toast.success(draft ? "Post saved as draft" : "Post published");
      navigate(draft ? "/account" : "/");
    } catch (error) {
      toast.error(error.message);
      setShowLoader(false);
    }
  };

  if (showPreview) {
    return (
      <PostPreview
        post={{ ...post, authorName: user.name }}
        showLoader={showLoader}
        onBack={() => setShowPreview(false)}
        onSave={handleSave}
      />
    );
  }

  return (
    <PostForm
      heading="Create New Blog Post"
      post={post}
      onSubmit={handlePreview}
    />
  );
}

export default CreatePost;
