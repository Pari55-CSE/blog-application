import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/blogs/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Blog not found");
        return;
      }

      setBlog(data);
    } catch (error) {
      setError("Cannot connect to server");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmed) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/blogs/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      navigate("/");
    } catch (error) {
      alert("Cannot connect to server");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <p className="text-lg text-slate-600">
          Loading blog...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow text-center">
          <h1 className="text-2xl font-bold text-red-600">
            {error}
          </h1>

          <Link
            to="/"
            className="inline-block mt-5 bg-slate-900 text-white px-5 py-3 rounded-lg"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isOwner =
    user && blog.author?._id === user.id;

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <article className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        <Link
          to="/"
          className="text-slate-500 hover:text-slate-900"
        >
          ← Back to Blogs
        </Link>

        <h1 className="text-4xl font-bold text-slate-900 mt-6">
          {blog.title}
        </h1>

        <div className="mt-4 text-sm text-slate-500">
          <p>
            By{" "}
            <span className="font-semibold text-slate-700">
              {blog.author?.name}
            </span>
          </p>

          <p className="mt-1">
            {new Date(blog.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div className="border-t border-slate-200 my-8" />

        <p className="text-lg text-slate-700 leading-8 whitespace-pre-wrap">
          {blog.content}
        </p>

        {isOwner && (
          <div className="flex gap-4 mt-10 pt-6 border-t border-slate-200">

            <Link
            to={`/edit/${blog._id}`}
            className="bg-slate-900 text-white px-5 py-3 rounded-lg font-semibold hover:bg-slate-800"
            >
            Edit Blog
            </Link>

            <button
              onClick={handleDelete}
              className="bg-red-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-red-700"
            >
              Delete Blog
            </button>

          </div>
        )}

      </article>
    </div>
  );
}

export default BlogDetails;