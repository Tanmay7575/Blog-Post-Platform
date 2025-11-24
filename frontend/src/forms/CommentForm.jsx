
const CommentForm = ({handleSubmitComment,handleComment,commentData}) => {
  return (
    <form onSubmit={handleSubmitComment} className="mb-8 space-y-4">
              <textarea
                name="comment"
                placeholder="Write a comment..."
                className="w-full px-4 py-2 rounded-lg border border-gray-300"
                value={commentData.comment}
                onChange={handleComment}
                rows={4}
                required
              />
              <input
                type="number"
                min={1}
                max={5}
                value={commentData.rating}
                onChange={handleComment}
                placeholder="Rating (1-5)"
                className="px-4 py-2 rounded-lg border border-gray-300"
                name="rating"
                required
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white"
              >
                Submit
              </button>
            </form>
  )
}

export default CommentForm