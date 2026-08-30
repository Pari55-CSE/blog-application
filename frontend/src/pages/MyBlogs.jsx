import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function MyBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/blogs",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to load blogs");
        return;
      }

      // Show only blogs created by the logged-in user
      const myBlogs = data.filter(
        (blog) => blog.author?._id === user?.id
      );

      setBlogs(myBlogs);
    } catch (error) {
      setError("Cannot connect to server");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <p className="text-lg text-slate-600">
          Loading your blogs...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              My Blogs
            </h1>

            <p className="text-slate-500 mt-2">
              Blogs written by you.
            </p>
          </div>

          <Link
            to="/create"
            className="bg-slate-900 text-white px-5 py-3 rounded-lg font-semibold hover:bg-slate-800"
          >
            + Create Blog
          </Link>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {blogs.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-10 text-center">
            <h2 className="text-2xl font-semibold text-slate-800">
              You haven't written any blogs yet.
            </h2>

            <Link
              to="/create"
              className="inline-block mt-5 bg-slate-900 text-white px-5 py-3 rounded-lg"
            >
              Write Your First Blog
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-white rounded-2xl shadow p-6"
              >
                <h2 className="text-xl font-bold text-slate-900">
                  {blog.title}
                </h2>

                <p className="text-slate-600 mt-3 line-clamp-3">
                  {blog.content}
                </p>

                <p className="text-sm text-slate-400 mt-4">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </p>

                <Link
                  to={`/blog/${blog._id}`}
                  className="inline-block mt-5 text-slate-900 font-semibold hover:underline"
                >
                  View Blog →
                </Link>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default MyBlogs;