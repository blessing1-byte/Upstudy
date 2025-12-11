import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Heart, Users } from 'lucide-react';
import { courses } from '../data';

export default function Courses() {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState(categoryFilter || 'All');

  const categories = ['All', ...Array.from(new Set(courses.map(c => c.category)))];

  const filteredCourses = selectedCategory === 'All'
    ? courses
    : courses.filter(c => c.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">All Courses</h1>
          <p className="text-gray-600">Explore our comprehensive course library</p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === category
                  ? 'bg-teal-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCourses.map((course) => (
            <Link
              key={course.id}
              to={`/course/${course.id}`}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
            >
              <div className="relative">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-teal-500 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase">
                    {course.category}
                  </span>
                </div>
                <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-teal-500 hover:text-white transition">
                  <Heart className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="text-sm text-gray-600">{course.author}</span>
                </div>

                <h3 className="font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-teal-600 transition">
                  {course.title}
                </h3>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-gray-600 text-sm">
                    <BookOpen className="w-4 h-4" />
                    <span>{course.lessons} Lessons</span>
                  </div>

                  <div className="text-right">
                    {course.price === 0 ? (
                      <span className="text-teal-600 font-bold">Free</span>
                    ) : (
                      <div className="flex items-baseline space-x-1">
                        <span className="text-lg font-bold text-gray-900">${course.price}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No courses found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
