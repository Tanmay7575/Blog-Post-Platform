const BlogRating = ({ r }) => {
  return (
    <div
      className="bg-white border border-gray-300 rounded-xl p-4 flex flex-col shadow-sm"
    >
      <div className="flex items-center justify-between mb-2">
        
       
        <p className="font-semibold text-gray-800">
          {r.userId?.name || "Anonymous"}
        </p>

        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={i < r.rating ? "text-yellow-500" : "text-gray-300"}
            >
              ★
            </span>
          ))}
        </div>
      </div>

      <p className="text-gray-700">{r.comment}</p>
    </div>
  );
};

export default BlogRating;
