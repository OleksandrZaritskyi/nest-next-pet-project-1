import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold mb-4">Welcome to Quiz Builder</h1>
      <p className="text-lg text-gray-600 mb-8">
        Create, share, and take quizzes with ease.
      </p>
      <div className="flex justify-center gap-4">
        <Link
          href="/create"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Create a Quiz
        </Link>
        <Link
          href="/quizzes"
          className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
        >
          Browse Quizzes
        </Link>
      </div>
    </div>
  );
}
