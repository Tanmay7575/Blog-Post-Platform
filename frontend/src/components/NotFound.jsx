import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen  text-white px-4">
      <h1 className="text-6xl text-black font-bold mb-4">404</h1>
      <h2 className="text-2xl text-black font-semibold mb-4">Page Not Found</h2>
      <p className="text-gray-900 mb-6 text-center max-w-md">
        The page you're looking for doesn't exist or may have been moved.
      </p>

      <Link 
        to="/" 
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all duration-300"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;

