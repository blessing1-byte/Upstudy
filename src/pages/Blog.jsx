import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function Blog() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <BookOpen className="w-24 h-24 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Blog Coming Soon</h2>
        <p className="text-gray-600 mb-6">We're working on bringing you great content</p>
        <button
          onClick={() => navigate('/')}
          className="bg-teal-500 text-white px-8 py-3 rounded-lg hover:bg-teal-600 transition font-semibold"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
