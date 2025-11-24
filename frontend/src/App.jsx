import CreatePost from "./components/CreatePost";
import Footer from "./components/Footer";
import ForgotPassword from "./components/ForgotPassword";
import Navbar from "./components/Navbar";
import NotFound from "./components/NotFound";
import Post from "./components/Post";
import ResetPassword from "./components/ResetPassword";
import { useAppContext } from "./context/AuthContext";
import Home from "./Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Routes, Route } from "react-router-dom";

const App = () => {
  
  return (
    <div>
        <Navbar />
     <Routes >
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register/>}/>
        <Route path="/post/:id" element={<Post/>}/>
        <Route path="/create-post" element={<CreatePost/>}/>
        <Route path="/forgot-password" element={<ForgotPassword/>}/>
        <Route path="/reset-password/:token" element={<ResetPassword/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;
