import Navbar from "../../Component/Navbar/Navbar";
import { useNavigate } from "react-router";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Navbar />
      <div className="hero min-h-screen bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-9xl font-bold text-primary">404</h1>
            <p className="py-6 text-2xl font-semibold text-gray-600">
              Oops! The page you're looking for doesn't exist.
            </p>
            <p className="pb-8 text-gray-500">
              It might have been moved, deleted, or perhaps it never existed in
              the first place.
            </p>
            <button
              onClick={() => navigate("/")}
              className="btn btn-primary px-8 rounded-full normal-case"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
