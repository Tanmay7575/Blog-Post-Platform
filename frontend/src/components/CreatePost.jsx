import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AuthContext";
import * as apiClient from "../apiClient";
import CreatePostForm from "../forms/CreatePostForm";

const CreatePost = () => {
  const { isLoggedIn } = useAppContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.title?.trim()) newErrors.title = "Title is required";
    if (!formData.content?.trim()) newErrors.content = "Content is required";
    if (!formData.imageURL?.trim()) newErrors.imageURL = "Image URL is required";
    else if (!/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(formData.imageURL))
      newErrors.imageURL = "Enter a valid image URL ending with jpg, png, gif, webp";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await apiClient.createBlog(formData);
      alert("Post created successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to create post");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-10">
      <div className="bg-white border border-gray-300 rounded-lg shadow-sm p-8 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Create New Post</h1>
         <CreatePostForm  handleChange={handleChange} formData={formData} handleSubmit={handleSubmit} errors={errors}/>
      </div>
    </div>
  );
};

export default CreatePost;

