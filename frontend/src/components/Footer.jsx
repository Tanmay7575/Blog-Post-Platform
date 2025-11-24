

const Footer = () => {
  return (
       <footer className="bg-yellow-700 text-white text-center p-4 ">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between">
        
        {/* Left: Blog Name */}
        <p className="text-center sm:text-left text-white-500">
          © {new Date().getFullYear()} <span className="text-white font-semibold">Code Blog</span>. All Rights Reserved.
        </p>
        {/* Right: Social Icons */}
        <div className="flex space-x-4 mt-3 sm:mt-0">
          <a href="#" className="hover:text-blue-400 transition-colors">
            <i className="fab fa-linkedin text-lg"></i>
          </a>
          <a href="#" className="hover:text-gray-100 transition-colors">
            <i className="fab fa-github text-lg"></i>
          </a>
          <a href="#" className="hover:text-pink-500 transition-colors">
            <i className="fab fa-instagram text-lg"></i>
          </a>
        </div>
      </div>
    </footer>

  )
}

export default Footer