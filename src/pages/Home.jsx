import { Link } from "react-router-dom";
import {
  Calculator,
  Lightbulb,
  TestTube,
  BarChart3,
  Code,
  Send,
  Target,
  Cpu,
  Star,
  BookOpen,
  Heart,
  Users,
} from "lucide-react";
import { courses } from "../data";

const categoryIcons = {
  Mathematics: <Calculator className="w-6 h-6" />,
  "Idea Generate": <Lightbulb className="w-6 h-6" />,
  Chemistry: <TestTube className="w-6 h-6" />,
  "Business Analysis": <BarChart3 className="w-6 h-6" />,
  Development: <Code className="w-6 h-6" />,
  "Email Marketing": <Send className="w-6 h-6" />,
  Areaslogy: <Target className="w-6 h-6" />,
  "IT / Technology": <Cpu className="w-6 h-6" />,
};

export default function Home() {
  const popularCourses = courses.slice(0, 8);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side */}
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 text-teal-600 font-medium">
                <Star className="w-4 h-4 fill-current" />
                <span>Learn From 20,000+ Quality Courses</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Best Platform to{" "}
                <span className="text-gray-900">Empower Skills</span>
              </h1>

              <p className="text-gray-600 text-lg">
                <span className="text-teal-600 font-semibold">
                  Start Your Education Journey
                </span>{" "}
                For a Better Future
              </p>

              <Link
                to="/courses"
                className="inline-block bg-teal-500 text-white px-8 py-4 rounded-lg hover:bg-teal-600 transition font-semibold text-lg shadow-lg hover:shadow-xl"
              >
                Start Learning Now
              </Link>
            </div>

            {/* Right side image */}
            <div className="relative">
              <div className="absolute top-10 right-10 w-20 h-20 bg-red-400 rounded-lg transform rotate-12"></div>
              <div className="absolute top-0 right-32 w-16 h-1 bg-yellow-400"></div>

              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=700&fit=crop"
                alt="Student learning"
                className="relative z-10 rounded-2xl shadow-2xl w-full max-w-md ml-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Top Categories
            </h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(categoryIcons).map(([name, icon]) => (
              <Link
                key={name}
                to={`/courses?category=${encodeURIComponent(name)}`}
                className="bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 rounded-xl p-6 text-center transition group"
              >
                <div className="w-12 h-12 mx-auto mb-3 text-purple-600 group-hover:scale-110 transition">
                  {icon}
                </div>
                <h3 className="font-semibold text-gray-900">{name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR COURSES */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">
                Popular Courses
              </h2>
              <div className="w-24 h-1 bg-yellow-400"></div>
            </div>

            <Link
              to="/courses"
              className="text-teal-600 hover:text-teal-700 font-semibold border-2 border-teal-600 px-6 py-2 rounded-lg hover:bg-teal-50 transition"
            >
              View All Courses
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularCourses.map((course) => (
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
                    <span className="text-sm text-gray-600">
                      {course.author}
                    </span>
                  </div>

                  <h3 className="font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-teal-600 transition">
                    {course.title}
                  </h3>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-gray-600 text-sm">
                      <BookOpen className="w-4 h-4" />
                      <span>{course.lessons} Lessons</span>
                    </div>

                    <div>
                      {course.price === 0 ? (
                        <span className="text-teal-600 font-bold">Free</span>
                      ) : (
                        <span className="text-lg font-bold text-gray-900">
                          ${course.price}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
