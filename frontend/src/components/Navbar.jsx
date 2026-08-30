import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 text-white px-6 py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          BlogSpace
        </Link>

        {token ? (
          <div className="flex items-center gap-5">
            <Link to="/" className="hover:text-slate-300">
              Home
            </Link>

            <Link to="/my-blogs" className="hover:text-slate-300">
              My Blogs
            </Link>

            <Link to="/create" className="hover:text-slate-300">
              Create
            </Link>

            <button
              onClick={logout}
              className="bg-white text-slate-900 px-4 py-2 rounded-lg font-medium"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-4">
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;