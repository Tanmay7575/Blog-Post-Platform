import { lazy,Suspense } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
const CreatePost=lazy(()=>import("./components/CreatePost"));
const ForgotPassword =lazy(()=>import("./components/ForgotPassword"));
const NotFound =lazy(()=>import("./components/NotFound"));
const Post = lazy(()=> import("./components/Post"));
const ResetPassword = lazy(()=>import("./components/ResetPassword"));
const Home =lazy(()=>import("./Home"));
const Login =lazy(()=>import("./pages/Login"));
const Register= lazy(()=>import("./pages/Register"));

const App = () => {
  
  return (
    <div className="">
        <Navbar />
        <Suspense fallback={<div className="loader"></div>}>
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
      </Suspense>
      <Footer/>
    </div>
  );
};

export default App;
