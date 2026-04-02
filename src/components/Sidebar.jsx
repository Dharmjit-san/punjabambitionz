import { FaHome, FaPen, FaList, FaBars } from "react-icons/fa";
import { useState } from "react";
import { NavLink } from "react-router-dom";
const Sidebar = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      {" "}
      {/* Mobile Toggle Button */}{" "}
      <div className="md:hidden p-4">
        {" "}
        <FaBars size={22} onClick={() => setOpen(!open)} />{" "}
      </div>{" "}
      {/* Sidebar */}{" "}
      <div
        className={` fixed md:static top-0 left-0 h-full w-64 bg-white shadow-lg p-5 z-50 transform ${open ? "translate-x-0" : "-translate-x-full"} transition duration-300 md:translate-x-0 `}
      >
        {" "}
        <h1 className="text-2xl font-bold text-blue-600 mb-10">
          {" "}
          Dashboard{" "}
        </h1>{" "}
        <ul className="space-y-6">
          {" "}
          <li className="hover:text-blue-600 cursor-pointer">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-bold" : ""
              }
            >
              {" "}
              Home{" "}
            </NavLink>
          </li>{" "}
          <li className="hover:text-blue-600 cursor-pointer">
            Write Blog
          </li>{" "}
          <li className="hover:text-blue-600 cursor-pointer">My Blogs</li>{" "}
        </ul>{" "}
      </div>{" "}
    </>
  );
};
export default Sidebar;
