import React from 'react'

const UpdateBlog = ({handleUpdate,handleChange,setIsEditing,formData}) => {
  return (
     <form onSubmit={handleUpdate} className="mb-8 space-y-4">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Title"
              className="w-full px-4 py-2 rounded-lg border border-gray-300"
              required
            />
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Content"
              rows={6}
              className="w-full px-4 py-2 rounded-lg border border-gray-300"
              required
            />
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded-lg text-white"
            >
              Cancel
            </button>
          </form>
  )
}

export default UpdateBlog