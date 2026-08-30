import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="text-center bg-white rounded-2xl shadow-lg p-10 max-w-md">

        <h1 className="text-7xl font-bold text-slate-900">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-slate-800 mt-4">
          Page Not Found
        </h2>

        <p className="text-slate-500 mt-3">
          Sorry, the page you are looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-800"
        >
          Go to Home
        </Link>

      </div>
    </div>
  );
}

export default NotFound;
