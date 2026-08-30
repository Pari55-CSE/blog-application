import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

      setBlogs(data);
    } catch (error) {
      setError("Cannot connect to server");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        <p className="text-lg text-slate-600">Loading blogs...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              Latest Blogs
            </h1>
            <p className="text-slate-500 mt-2">
              Discover stories and ideas from our community.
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
          <div className="bg-white rounded-2xl p-10 text-center shadow">
            <h2 className="text-2xl font-semibold text-slate-800">
              No blogs yet
            </h2>
            <p className="text-slate-500 mt-2">
              Be the first person to create a blog!
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-white rounded-2xl shadow hover:shadow-lg transition p-6"
              >
                <h2 className="text-xl font-bold text-slate-900 mb-3">
                  {blog.title}
                </h2>

                <p className="text-slate-600 line-clamp-3 mb-5">
                  {blog.content}
                </p>

                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">
                      {blog.author?.name}
                    </p>

                    <p className="text-xs text-slate-400">
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <Link
                    to={`/blog/${blog._id}`}
                    className="text-slate-900 font-semibold hover:underline"
                  >
                    Read →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Home;