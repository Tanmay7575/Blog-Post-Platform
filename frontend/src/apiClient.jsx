const backend_url=import.meta.env.VITE_BACKEND_URL;

export const registerUser = async (user) => {
  try {
    const res = await fetch(`${backend_url}/api/register`, {
      method: "POST",
      credentials: "include", 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    if (res.status === 204) return null;
    let data = null;
    try {
      data = await res.json();
    } catch (err) {
      console.warn("Could not parse JSON response", err);
    }

    if (!res.ok) {
    
      throw new Error(data?.message || `Request failed with status ${res.status}`);
    }

    return data; 
  } catch (err) {
    console.error("registerUser error:", err);
    throw err; 
  }
};

export const loginUser=async(user)=>{
     const response = await fetch(`${backend_url}/api/login`,{
      method:"POST",
      credentials:"include"
      ,
      headers:{
        "content-type":"application/json"
      },
      body:JSON.stringify(user)
    })
       if(!response.ok){
        throw new Error("Something went Wrong");
     };
     return response.json();
}

export const fetchBlog=async(id)=>{
     const response= await fetch(`${backend_url}/api/post/${id}`,{
                method:"GET",
            });
     if(!response.ok){
        throw new Error("Something went Wrong");
     };
     const data=await response.json();
    
     return data;
}

export const fetchBlogs=async()=>{
     const response= await fetch(`${backend_url}/api/post/`,{
                method:"GET",
               credentials:"include"
            });
     if(!response.ok){
        throw new Error("Something went Wrong");
     };
    
     return response.json();
}

export const createBlog=async(formData)=>{
     const response = await fetch(`${backend_url}/api/post/createPost`,{
        method:"POST",
        credentials:"include",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(formData)
    });
     if(!response.ok){
        throw new Error("Something went Wrong");
     };
     return response.json();
}

export const updateBlog=async(id,formData)=>{
    const response = await fetch(`${backend_url}/api/post/${id}`,{
        method:"PUT",
        credentials:"include",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(formData)
    });
     if(!response.ok){
        throw new Error("Something went Wrong");
     };
     return response.json();
}

export const deleteBlog=async(id)=>{
      const response = await fetch(`${backend_url}/api/post/${id}`,{
        method:"DELETE",
        credentials:"include"
    });
     if(!response.ok){
        throw new Error("Something went Wrong");
     };
     return response.json();
}


export const validateToken=async()=>{
     const response=await fetch(`${backend_url}/api/validate_token`,{
        method:"GET",
        credentials:"include"
     });

     if(!response.ok){
        throw new Error("Something went Wrong");
     };
     const data=await response.json();
 
     return data;
}

export const logout=async()=>{
    const response=await fetch(`${backend_url}/api/logout`,{
        method:"POST",
        credentials:"include"
    });
    if(!response.ok){
        throw new Error("Something went wrong");
    }
    return response.json();
  }

export const postComment=async(id,data)=>{
     const response = await fetch(`${backend_url}/api/rating/${id}`,{
      method:"POST",
      credentials:"include",
      headers:{
        "content-type":"application/json"
      },
      body:JSON.stringify(data)
     });
     if(!response.ok){
        throw new Error("Something went wrong");
    }
    return response.json();
}

export const forgotPassword=async(email)=>{
  const response=await fetch(`${backend_url}/api/forgot-password`,{
    method:"POST",
    credentials:"include",
    headers:{
      "content-type":"application/json"
        },
        body:JSON.stringify({email}),
  });
   if(!response.ok){
        throw new Error("Something went wrong");
    }
    const data=await response.json();
    return data;
}

export const resetPassword=async(token,password)=>{
  const response = await fetch(`${backend_url}/api/reset-password/${token}`,{
    method:"POST",
    credentials:"include",
    headers:{
      "content-type":"application/json"
    },
    body:JSON.stringify({password}),
  });
   if(!response.ok){
        throw new Error("Something went wrong");
    }
    const data=await response.json();
    return data;
}

export const handleLike=async(blogId)=>{
  const response = await fetch(`${backend_url}/api/post/${blogId}/like`,{
    method:"PUT",
    credentials:"include"
  });
    if(!response.ok){
        alert("Login to like post");
    }
    const data=await response.json();
    console.log(data);
    return data;
}