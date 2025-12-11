import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, User, LogOut, BookOpen } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <div className="bg-gray-900 text-white py-2 px-4 text-sm text-center">
        Your learning journey begins here - now with an exclusive{" "}
        <span className="text-teal-400 font-semibold">
          Hurry, offer ends soon!
        </span>
      </div>
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">UPSTUDY</span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className="text-gray-700 hover:text-teal-600 font-medium"
              >
                Home
              </Link>
              <Link
                to="/courses"
                className="text-gray-700 hover:text-teal-600 font-medium"
              >
                Courses
              </Link>
              <Link
                to="/blog"
                className="text-gray-700 hover:text-teal-600 font-medium"
              >
                Blog
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-teal-600 font-medium"
              >
                Contact
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              {/* <button className="text-gray-600 hover:text-gray-900">
                <Search className="w-5 h-5" />
              </button> */}

              {isAuthenticated ? (
                <>
                  <Link
                    to="/my-learning"
                    className="text-gray-600 hover:text-teal-600 flex items-center space-x-1"
                  >
                    <User className="w-5 h-5" />
                    <span className="hidden sm:inline text-sm">
                      My Learning
                    </span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-red-600 flex items-center space-x-1"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="hidden sm:inline text-sm">Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-600 hover:text-teal-600 flex items-center space-x-1"
                  >
                    <User className="w-5 h-5" />
                    <span className="hidden sm:inline text-sm">Login</span>
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition text-sm font-medium"
                  >
                    Signup
                  </Link>
                </>
              )}

              <Link
                to="/cart"
                className="relative text-gray-600 hover:text-teal-600"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-teal-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
