import { Link, useNavigate } from "react-router-dom";

export default function Header() {

  const nav = useNavigate();

  const logout = () => {
    nav("/");
  };

  return (

    <div className="bg-blue-700 text-white px-8 py-4 flex justify-between items-center shadow-lg">

      <h1 className="text-2xl font-bold">
        Thiran 360AI
      </h1>

      <div className="flex gap-6 items-center">

        <Link to="/dashboard" className="hover:text-yellow-300">
          Home
        </Link>

        <Link to="/product" className="hover:text-yellow-300">
          Products
        </Link>

        <Link to="/about" className="hover:text-yellow-300">
          About
        </Link>

        <Link to="/departments" className="hover:text-yellow-300">
          Department
        </Link>

        <button
          onClick={logout}
          className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>

      </div>

    </div>
  );
}