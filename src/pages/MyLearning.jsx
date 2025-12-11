import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Clock, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { courses } from '../data';

export default function MyLearning() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const purchasedCourses = courses.filter(
    (course) => user?.purchasedCourses.includes(course.id)
  );

  if (purchasedCourses.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No courses yet</h2>
          <p className="text-gray-600 mb-6">Start your learning journey by enrolling in a course</p>
          <button
            onClick={() => navigate('/courses')}
            className="bg-teal-500 text-white px-8 py-3 rounded-lg hover:bg-teal-600 transition font-semibold"
          >
            Browse Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Learning</h1>
          <p className="text-gray-600">Continue your learning journey</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">{purchasedCourses.length}</p>
                <p className="text-gray-600">Enrolled Courses</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">
                  {purchasedCourses.reduce((sum, c) => sum + c.lessons, 0)}
                </p>
                <p className="text-gray-600">Total Lessons</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">0</p>
                <p className="text-gray-600">Certificates</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {purchasedCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
            >
              <div className="relative">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    ENROLLED
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-3">
                  <span className="text-sm text-gray-600">{course.category}</span>
                </div>

                <h3 className="font-bold text-gray-900 mb-3 line-clamp-2">
                  {course.title}
                </h3>

                <p className="text-sm text-gray-600 mb-4">by {course.author}</p>

                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Progress</span>
                    <span>0%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-teal-500 h-2 rounded-full" style={{ width: '0%' }}></div>
                  </div>
                </div>

                <Link
                  to={`/course/${course.id}/learn`}
                  className="block w-full bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600 transition text-center font-semibold"
                >
                  Continue Learning
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
