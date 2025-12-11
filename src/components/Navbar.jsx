import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, LogOut, BookOpen, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      {/* Top strip */}
      <div className="bg-gray-900 text-white py-2 px-4 text-sm text-center">
        Your learning journey begins here - now with an exclusive{" "}
        <span className="text-teal-400 font-semibold">
          Hurry, offer ends soon!
        </span>
      </div>

      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">UPSTUDY</span>
            </Link>

            {/* Desktop Menu */}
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

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/my-learning"
                    className="text-gray-600 hover:text-teal-600 hidden sm:flex items-center space-x-1"
                  >
                    <User className="w-5 h-5" />
                    <span className="text-sm">My Learning</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-red-600 hidden sm:flex items-center space-x-1"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="text-sm">Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-600 hover:text-teal-600 hidden sm:flex items-center space-x-1"
                  >
                    <User className="w-5 h-5" />
                    <span className="text-sm">Login</span>
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition text-sm font-medium hidden sm:block"
                  >
                    Signup
                  </Link>
                </>
              )}

              {/* Cart */}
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

              {/* Mobile Hamburger Menu */}
              <button
                className="md:hidden text-gray-700"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-md px-4 pb-4 space-y-4">
            <Link
              to="/"
              className="block text-gray-700 hover:text-teal-600 font-medium"
            >
              Home
            </Link>
            <Link
              to="/courses"
              className="block text-gray-700 hover:text-teal-600 font-medium"
            >
              Courses
            </Link>
            <Link
              to="/blog"
              className="block text-gray-700 hover:text-teal-600 font-medium"
            >
              Blog
            </Link>
            <Link
              to="/contact"
              className="block text-gray-700 hover:text-teal-600 font-medium"
            >
              Contact
            </Link>

            <hr />

            {isAuthenticated ? (
              <>
                <Link
                  to="/my-learning"
                  className="block text-gray-700 hover:text-teal-600"
                >
                  My Learning
                </Link>
                <button
                  onClick={handleLogout}
                  className="block text-left w-full text-gray-700 hover:text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block text-gray-700 hover:text-teal-600"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block bg-teal-500 text-white px-4 py-2 rounded-lg text-center"
                >
                  Signup
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
    </>
  );
}
