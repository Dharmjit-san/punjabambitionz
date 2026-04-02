import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      {" "}
      <div className="max-w-7xl mx-auto px-5 py-10 grid gap-8 md:grid-cols-3">
        {" "}
        {/* Logo + About */}{" "}
        <div>
          {" "}
          <h1 className="text-2xl font-bold text-white mb-3"> Blogify </h1>{" "}
          <p className="text-sm">
            {" "}
            A modern blogging platform where you can read, write, and share
            ideas with the world.{" "}
          </p>{" "}
        </div>{" "}
        {/* Quick Links */}{" "}
        <div>
          {" "}
          <h2 className="text-lg font-semibold text-white mb-3">
            {" "}
            Quick Links{" "}
          </h2>{" "}
          <ul className="space-y-2 text-sm">
            {" "}
            <li className="hover:text-white cursor-pointer">Home</li>{" "}
            <li className="hover:text-white cursor-pointer">Blogs</li>{" "}
            <li className="hover:text-white cursor-pointer">Dashboard</li>{" "}
          </ul>{" "}
        </div>{" "}
        {/* Social Links */}{" "}
        <div>
          {" "}
          <h2 className="text-lg font-semibold text-white mb-3">
            {" "}
            Follow Us{" "}
          </h2>{" "}
          <div className="flex gap-4 text-xl">
            {" "}
            <FaFacebook className="cursor-pointer hover:text-white" />{" "}
            <FaInstagram className="cursor-pointer hover:text-white" />{" "}
            <FaTwitter className="cursor-pointer hover:text-white" />{" "}
            <FaLinkedin className="cursor-pointer hover:text-white" />{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* Bottom Bar */}{" "}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        {" "}
        © 2026 Blogify. All rights reserved.{" "}
      </div>{" "}
    </footer>
  );
};
export default Footer;
