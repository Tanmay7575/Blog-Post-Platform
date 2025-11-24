import { Link } from "react-router-dom";


const IndividualBlog = ({blog,index}) => {
      const truncateText = (text, wordLimit) => {
    const plainText = text.replace(/<[^>]+>/g, ""); // ✅ Remove HTML tags
    const words = plainText.split(" ");
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : plainText;
  };
  return (
     <div
            key={index}
            className="bg-white border border-yellow-300 shadow-sm rounded-lg hover:shadow-md transition p-4 flex flex-col"
          >
            <img
              src={blog.imageURL}
              alt="Blog"
              loading="lazy"
              className="w-full h-48 object-cover rounded-md mb-4"
            />

            <h2 className="text-xl font-semibold text-gray-800">
              {blog.title}
            </h2>

            <p className="text-gray-500 text-xs mb-3">
              By: {blog.userId?.name || "Unknown"}
            </p>

            <p className="text-gray-700 text-sm mb-4 h-20 overflow-hidden">
              {truncateText(blog.content, 20)}
            </p>

            <div className="flex justify-between items-center mt-auto pt-3 border-t border-gray-200">
              <Link
                to={`/post/${blog._id}`}
                className="text-blue-600 hover:underline text-sm font-medium"
              >
                Read More →
              </Link>

              <div className="flex items-center gap-3 text-sm">
                <span className="text-red-500">❤️ {blog.likes || 0}</span>
              </div>
            </div>
          </div>
  )
}

export default IndividualBlog