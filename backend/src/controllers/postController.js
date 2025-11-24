import Post from "../model/Post.js";
import sanitizeHtml from "sanitize-html";

export const createBlog = async (req, res) => {
  try {
    const { title, imageURL, content } = req.body;

    const clearContent = sanitizeHtml(content,{
      allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img","h1","h2","span"]),
      allowedAttributes:{
        "*":["style","class"],
        img:['src','alt'],
      }
    });

    const newPost = await Post.create({
      title,
      imageURL: imageURL || "",
      content:clearContent,
      userId: req.userId,
    });
    await newPost.save();
     res
      .status(200)
      .json({ message: "Post created Successfully", newPost });
  } catch (error) {
    res.status(500).json({ error });
  }
};

export const getBlog = async (req, res) => {
  try {
    const posts = await Post.find().populate("userId", "name");
    if (!posts) {
     res.status(404).json({ message: "posts not found" });
    }
     res.status(200).json(posts);
  } catch (error) {
     res.status(500).json({ error });
  }
};

export const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await Post.findById(id).populate({
      path: "ratings",
      populate: {
        path: "userId",
        select: "name",
      },
    });

    if (!post) {
       res.status(404).json({ message: "Post not found" });
    }
    post.views += 1;
    await post.save();
     res.status(200).json(post);
  } catch (error) {
    console.error(error);
     res.status(500).json({ error: error.message });
  }
};

export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, imageURL } = req.body;
    const blog = await Post.findById(id);
    if (blog.userId.toString() !== req.userId) {
     res.status(403).json({ message: "Access denied" });
    }
    blog.title = req.body.title || blog.title;
    blog.content = req.body.content || blog.content;
    blog.imageURL = req.body.imageURL || blog.imageURL;
    await blog.save();
     res.status(200).json({ message: "Post updated Successfully" });
  } catch (error) {
   res.status(500).json({ error });
  }
};

export const likeBlog = async (req, res) => {
  const userId = req.userId;
  const blog = await Post.findById(req.params.id);
  if (!blog)  res.status(404).json({ message: "Blog not found" });

  if (blog.likesBy.includes(userId)) {
    blog.likes -= 1;
    blog.likesBy.pull(userId);
  } else {
    blog.likes += 1;
    blog.likesBy.push(userId);
  }
  await blog.save();
   res.status(200).json({ likes: blog.likes });
};

export const deleteBlog = async (req, res) => {
  const { id } = req.params;
  const blog = await Post.findById(id);
  if (blog.userId.toString() !== req.userId) {
   res.status(403).json({ message: "Access denied" });
  }
  if (!blog) {
    res.status(404).json({ message: "Post not found" });
  }
  await blog.deleteOne();
   res.status(200).json({ message: "Post Deleted Successfully" });
};
