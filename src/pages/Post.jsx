import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import Comments from "../components/Comments";
import Loader from "../components/Loader";
import PostDetails from "../components/PostDetails";
import { getPostById } from "../services/posts";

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

  return (
    <PostDetails post={post}>
      <Comments post={post} onChange={refreshPost} />
    </PostDetails>
  );
}

export default Post;
