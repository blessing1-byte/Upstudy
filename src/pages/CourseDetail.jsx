import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Clock, Users, Star, ShoppingCart, Check } from 'lucide-react';
import { courses } from '../data';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { addToCart, cartItems } = useCart();

  const course = courses.find(c => c.id === Number(id));

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Course not found</h2>
          <button
            onClick={() => navigate('/courses')}
            className="text-teal-600 hover:text-teal-700 font-semibold"
          >
            Browse all courses
          </button>
        </div>
      </div>
    );
  }

  const isPurchased = user && user.purchasedCourses && user.purchasedCourses.includes(course.id);
  const isInCart = cartItems && cartItems.includes(course.id);

  const handleBuyClick = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/course/${course.id}` } });
      return;
    }

    if (!isPurchased && !isInCart) {
      addToCart(course.id);
    }

    navigate('/cart');
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/course/${course.id}` } });
      return;
    }

    addToCart(course.id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-block bg-teal-500 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
                {course.category}
              </div>
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-gray-300 mb-6">{course.description}</p>

              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>{course.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5" />
                  <span>{course.lessons} Lessons</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span>4.8</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                {course.price === 0 ? (
                  <span className="text-3xl font-bold text-teal-400">Free</span>
                ) : (
                  <span className="text-3xl font-bold">${course.price}</span>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-xl">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                {isPurchased ? (
                  <button
                    onClick={() => navigate(`/course/${course.id}/learn`)}
                    className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition flex items-center justify-center space-x-2"
                  >
                    <Check className="w-5 h-5" />
                    <span>Go to Course</span>
                  </button>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={handleBuyClick}
                      className="w-full bg-teal-500 text-white py-3 rounded-lg font-semibold hover:bg-teal-600 transition"
                    >
                      {isInCart ? 'Go to Cart' : 'Buy Now'}
                    </button>
                    {!isInCart && (
                      <button
                        onClick={handleAddToCart}
                        className="w-full bg-white border-2 border-teal-500 text-teal-500 py-3 rounded-lg font-semibold hover:bg-teal-50 transition flex items-center justify-center space-x-2"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        <span>Add to Cart</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Course</h2>
              <p className="text-gray-600 leading-relaxed">{course.description}</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Content</h2>
              <div className="space-y-3">
                {course.content.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-semibold text-sm">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                    <Clock className="w-5 h-5 text-gray-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-20">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Course Features</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-teal-500" />
                  <span className="text-gray-700">{course.lessons} Comprehensive Lessons</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-teal-500" />
                  <span className="text-gray-700">Lifetime Access</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-teal-500" />
                  <span className="text-gray-700">Certificate of Completion</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-teal-500" />
                  <span className="text-gray-700">Expert Instructor</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-teal-500" />
                  <span className="text-gray-700">Mobile Friendly</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
