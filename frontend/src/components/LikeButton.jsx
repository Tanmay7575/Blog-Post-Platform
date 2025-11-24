import { useState } from "react"
import * as apiClient from "../apiClient";
import { FaHeart } from "react-icons/fa";

const LikeButton = ({blogId,initialLikes}) => {
    const [likes,setLikes] = useState(initialLikes);
    const [liked,setLiked]=useState(false);

    const handleLike = async()=>{
        setLiked(!liked);
        setLikes((prev)=> (liked ? prev-1:prev+1));
       const data= await apiClient.handleLike(blogId);
    }
  return (
     <button onClick={handleLike} className="relative">
      <FaHeart
        className={`text-2xl transition-transform duration-300 ${
          liked ? "text-red-500 scale-125" : "text-gray-400"
        }`}
      />
      <span className="ml-2 text-sm">{likes}</span>
    </button>
  )
}

export default LikeButton