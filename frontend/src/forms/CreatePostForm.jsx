
const CreatePostForm = ({handleChange,formData,handleSubmit,errors}) => {
  return (
     <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block mb-1 font-medium text-gray-700">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title || ""}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
          </div>

          <div>
            <label className="block mb-1 font-medium text-gray-700">Content</label>
            <textarea
              name="content"
              value={formData.content || ""}
              onChange={handleChange}
              minLength={120}
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content}</p>}
          </div>

          <div>
            <label className="block mb-1 font-medium text-gray-700">Image URL</label>
            <input
              type="text"
              name="imageURL"
              value={formData.imageURL || ""}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.imageURL && <p className="text-red-500 text-sm mt-1">{errors.imageURL}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-white font-medium transition"
          >
            Create Post
          </button>

        </form>
  )
}

export default CreatePostForm