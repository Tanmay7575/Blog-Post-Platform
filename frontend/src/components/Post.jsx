import { useEffect, useState, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AuthContext";
import * as apiClient from "../apiClient";
import LikeButton from "./LikeButton";
import BlogRating from "./BlogRating";
import UpdateBlog from "../forms/UpdateBlog";
import CommentForm from "../forms/CommentForm";

const Post = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [Blog, setBlog] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ title: "", content: "" });
  const { user, refetchToken, isLoggedIn } = useAppContext();
  const [commentData, setCommentData] = useState({ comment: "", rating: 5 });

  const userId = user?.userId;
  const userRole = user?.role;

  const fetchBlog = useCallback(async () => {
    try {
      const data = await apiClient.fetchBlog(id);
      setBlog(data);

      setFormData({ title: data.title, content: data.content });
    } catch (err) {
      console.error(err);
    }
  }, [id]);

  useEffect(() => {
    fetchBlog();
  }, []);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await apiClient.deleteBlog(id);
      alert("Post deleted successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Failed to delete post");
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const updated = await apiClient.updateBlog(id, formData);
      setBlog(updated);
      setIsEditing(false);
      refetchToken();
      
      alert("Post updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update post");
    }
  };

  const handleComment = (e) => {
    setCommentData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    try {
      await apiClient.postComment(id, commentData);
      fetchBlog();
      setCommentData({ comment: "", rating: 5 });
    } catch (error) {
      console.error(error);
    }
  };

  if (!Blog) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600 text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-xl p-8 shadow border border-gray-300">
        <img
          src={Blog.imageURL}
          alt="Blog"
          className="w-full h-72 object-cover rounded-lg mb-6 border"
          loading="lazy"
        />

        <LikeButton blogId={Blog._id} initialLikes={Blog.likes} />

        {!isEditing ? (
          <>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {Blog.title}
            </h1>
            <p className="text-gray-700 leading-relaxed text-lg mb-8">
              {Blog.content}
            </p>
          </>
        ) : (
          <UpdateBlog
            handleUpdate={handleUpdate}
            handleChange={handleChange}
            setIsEditing={setIsEditing}
            formData={formData}
          />
        )}

        {(userId === Blog.userId || userRole === "admin") && !isEditing && (
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg text-white"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-white"
            >
              Delete
            </button>
          </div>
        )}

        <div className="mt-10 border-t border-gray-300 pt-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Comments & Ratings
          </h2>

          {isLoggedIn ? (
            <CommentForm
              handleSubmitComment={handleSubmitComment}
              handleComment={handleComment}
              commentData={commentData}
            />
          ) : (
            <h2 className="text-xl font-semibold mb-4 underline text-blue-700">
              <Link to={`/login?redirect=/post/${id}`}>
                Login to add comment
              </Link>
            </h2>
          )}
        </div>
        {Blog.ratings && Blog.ratings.length > 0 ? (
          <div className="space-y-4">
            {Blog.ratings.map((r) => (
              <BlogRating key={r._id} r={r} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No comments yet. Be the first!</p>
        )}

        <Link
          to="/"
          className="mt-6 inline-block bg-gray-800 hover:bg-gray-900 px-4 py-2 rounded-lg text-white"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Post;
