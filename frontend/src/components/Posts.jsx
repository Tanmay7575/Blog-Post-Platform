import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as apiClient from "../apiClient";
import { useAppContext } from "../context/AuthContext";
import IndividualBlog from "./IndividualBlog";

const Posts = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await apiClient.fetchBlogs();
        setBlogs(res);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    }
    fetchData();
  },[]);

  if (blogs.length === 0) {
    return (
      <div className="min-h-screen bg-white-900 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-gray-700">Create a first Blog...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white-800 text-white-800 px-6 py-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-yellow-600">Latest Blogs</h1>  
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog, index) => (
          <IndividualBlog blog={blog} index={index}/>
        ))}
      </div>
    </div>
  );
};

export default Posts;

