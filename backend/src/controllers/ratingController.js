import Post from "../model/Post.js";
import Rating from "../model/Rating.js";

export const postRating = async (req, res) => {
  try {
    const { comment, rating } = req.body;
    const { postId } = req.params;
    const newComment = await Rating.create({
      comment,
      rating,
      userId: req.userId,
      postId,
    });
    await newComment.save();
    await Post.findByIdAndUpdate(postId, {
      $push: { ratings: newComment._id },
    });
     res.status(200).json({ message: "comment created.." });
  } catch (error) {
     res.status(500).json({ error: error.message });
  }
};

export const getRatingByPostId = async (req, res) => {
  const { postId } = req.params;
  const comments = await Rating.find({ postId });
  if (!comments) {
     res.status(404).json({ message: "Comment Not Found" });
  }
   res.status(200).json(comments);
};
