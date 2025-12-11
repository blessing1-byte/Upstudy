import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Circle, PlayCircle, FileText, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { courses } from '../data';

export default function CourseLearn() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [currentLesson, setCurrentLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);

  const course = courses.find(c => c.id === Number(id));

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Course not found</h2>
          <button
            onClick={() => navigate('/my-learning')}
            className="text-teal-600 hover:text-teal-700 font-semibold"
          >
            Back to My Learning
          </button>
        </div>
      </div>
    );
  }

  const isPurchased = user?.purchasedCourses?.includes(course.id);

  if (!isPurchased) {
    navigate(`/course/${course.id}`);
    return null;
  }

  const toggleLessonComplete = (index) => {
    if (completedLessons.includes(index)) {
      setCompletedLessons(completedLessons.filter(i => i !== index));
    } else {
      setCompletedLessons([...completedLessons, index]);
    }
  };

  const progress = (completedLessons.length / course.content.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gray-900 text-white py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/my-learning')}
              className="text-gray-300 hover:text-white"
            >
              ← Back to My Learning
            </button>
            <h1 className="text-xl font-bold">{course.title}</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm">
              <span className="text-gray-400">Progress:</span>{' '}
              <span className="font-semibold">{Math.round(progress)}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6 p-6">
        <div className="lg:col-span-2">
          <div className="bg-black rounded-xl overflow-hidden mb-6 aspect-video flex items-center justify-center">
            <div className="text-center text-white">
              <PlayCircle className="w-24 h-24 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">
                {course.content[currentLesson]}
              </h3>
              <p className="text-gray-400">
                Lesson {currentLesson + 1} of {course.content.length}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">About This Lesson</h2>
              <button
                onClick={() => toggleLessonComplete(currentLesson)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  completedLessons.includes(currentLesson)
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-teal-500 text-white hover:bg-teal-600'
                }`}
              >
                {completedLessons.includes(currentLesson) ? 'Completed' : 'Mark as Complete'}
              </button>
            </div>

            <p className="text-gray-600 mb-6">
              This lesson covers important concepts in {course.title}. Take notes and practice
              along with the video for the best learning experience.
            </p>

            <div className="border-t pt-6">
              <h3 className="font-bold text-gray-900 mb-4">Resources</h3>
              <div className="space-y-3">
                <button className="flex items-center space-x-3 text-teal-600 hover:text-teal-700">
                  <FileText className="w-5 h-5" />
                  <span>Lesson Notes (PDF)</span>
                </button>
                <button className="flex items-center space-x-3 text-teal-600 hover:text-teal-700">
                  <Download className="w-5 h-5" />
                  <span>Download Resources</span>
                </button>
              </div>
            </div>

            <div className="flex justify-between mt-8 pt-6 border-t">
              <button
                onClick={() => setCurrentLesson(Math.max(0, currentLesson - 1))}
                disabled={currentLesson === 0}
                className={`px-6 py-2 rounded-lg font-semibold ${
                  currentLesson === 0
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Previous Lesson
              </button>
              <button
                onClick={() =>
                  setCurrentLesson(Math.min(course.content.length - 1, currentLesson + 1))
                }
                disabled={currentLesson === course.content.length - 1}
                className={`px-6 py-2 rounded-lg font-semibold ${
                  currentLesson === course.content.length - 1
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-teal-500 text-white hover:bg-teal-600'
                }`}
              >
                Next Lesson
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Course Progress</span>
                <span className="font-semibold">{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-teal-500 h-3 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            <h3 className="font-bold text-gray-900 mb-4">Course Content</h3>

            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {course.content.map((lesson, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentLesson(index)}
                  className={`w-full text-left p-3 rounded-lg transition ${
                    currentLesson === index
                      ? 'bg-teal-50 border-2 border-teal-500'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="mt-1">
                      {completedLessons.includes(index) ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">
                        Lesson {index + 1}
                      </p>
                      <p className="text-xs text-gray-600">{lesson}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
