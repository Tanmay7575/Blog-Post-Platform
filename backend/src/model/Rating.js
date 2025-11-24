import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema({
  comment: {
    type: String,
    require: true,
  },
  rating: {
    type: Number,
    require: true,
    minlength: 1,
    maxlength: 5,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    require: true,
  },
  postId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Post",
    require: true,
  },
});

const Rating = mongoose.model("Rating", ratingSchema);

export default Rating;
