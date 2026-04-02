import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
const Navbar = () => {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    dark ? root.classList.add("dark") : root.classList.remove("dark");
  }, [dark]);
  return (
    <nav className="bg-white/70 dark:bg-gray-900 backdrop-blur-lg shadow-md sticky top-0 z-50">
      {" "}
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
        {" "}
        <h1 className="text-2xl font-bold text-blue-600">
          {" "}
          Punjab Ambitionz{" "}
        </h1>{" "}
        <ul className="hidden md:flex gap-6 font-medium text-gray-700 dark:text-gray-200">
          {" "}
          <Link to="/">Home</Link> <Link to="/blogs">Blogs</Link>{" "}
          <Link to="/newspaper">Newspaper</Link> <Link to="/books">Books</Link>{" "}
          <Link to="/projects">Projects</Link>{" "}
          <Link to="/about">About</Link>{" "}
        </ul>{" "}
        <div className="flex gap-3 items-center">
          {" "}
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
          >
            {" "}
            {dark ? "☀️" : "🌙"}{" "}
          </button>{" "}
          <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg">
            {" "}
            Login{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </nav>
  );
};
export default Navbar;
