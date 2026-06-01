import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="w-60 h-screen bg-slate-800 text-white p-5 shadow-lg flex flex-col">
      <h2 className="text-2xl font-bold mb-8">
        Admin Dashboard
      </h2>

      <div className="flex flex-col gap-5">
        <Link
          to="/"
          className="hover:bg-slate-700 p-2 rounded transition duration-200"
        >
          Dashboard
        </Link>

        <Link
          to="/users"
          className="hover:bg-slate-700 p-2 rounded transition duration-200"
        >
          Users
        </Link>

        <Link
          to="/products"
          className="hover:bg-slate-700 p-2 rounded transition duration-200"
        >
          Products
        </Link>
      </div>

      <button
        onClick={handleLogout}
        className="mt-auto bg-red-500 hover:bg-red-600 p-2 rounded transition duration-200"
      >
        Logout
      </button>
    </div>
  );
}

export default Sidebar;