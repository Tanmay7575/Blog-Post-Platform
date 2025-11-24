import { Link } from "react-router-dom"
import Posts from "./components/Posts"
import { useAppContext } from "./context/AuthContext"

const Home = () => {
  const {isLoggedIn} =useAppContext();
  const handleAlert = ()=>{
    alert("Login to create Blog")
  }
  return (
    <>
     <div className="p-5">
    {isLoggedIn ? (
          <Link
            to="/create-post"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-md text-white font-medium transition"
          >
            + Create Post
          </Link>
        ) : (
          <Link onClick={handleAlert}
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 px-10 py-3 rounded-md text-white font-medium transition"
          >
            + Create Post
          </Link>
        )}
        </div>
    <Posts/>
    </>
    
  )
}

export default Home