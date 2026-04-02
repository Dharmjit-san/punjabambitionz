import React from "react";
import BlogCard from "../components/BlogCard";
import { motion } from "framer-motion";
import {
  FaBook,
  FaNewspaper,
  FaProjectDiagram,
  FaBlog,
  FaSearch,
} from "react-icons/fa";
const Home = () => {
  return (
    <div className="bg-gray-100 dark:bg-gray-900 dark:text-white min-h-screen">
      {" "}
      {/* 🔍 SEARCH BAR */}{" "}
      <div className="max-w-3xl mx-auto pt-10 px-5">
        {" "}
        <div className="flex items-center bg-white dark:bg-gray-800 rounded-xl shadow px-4 py-3">
          {" "}
          <FaSearch className="text-gray-500 mr-3" />{" "}
          <input
            type="text"
            placeholder="Search articles, books, projects..."
            className="w-full outline-none bg-transparent"
          />{" "}
        </div>{" "}
      </div>{" "}
      {/* HERO */}{" "}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-14 px-5"
      >
        {" "}
        <h1 className="text-4xl md:text-6xl font-extrabold">
          {" "}
          Welcome to{" "}
          <span className="text-blue-600">Punjab Ambitionz</span>{" "}
        </h1>{" "}
        <p className="text-gray-600 dark:text-gray-300 mt-3">
          {" "}
          Blogs • Books • Newspaper • Projects{" "}
        </p>{" "}
      </motion.div>{" "}
      {/* 📚 CATEGORIES WITH ICONS */}{" "}
      <div className="max-w-7xl mx-auto px-5 grid gap-6 md:grid-cols-4">
        {" "}
        {[
          { name: "Blogs", icon: <FaBlog /> },
          { name: "Newspaper", icon: <FaNewspaper /> },
          { name: "Books", icon: <FaBook /> },
          { name: "Projects", icon: <FaProjectDiagram /> },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-xl hover:scale-105 transition text-center"
          >
            {" "}
            <div className="text-3xl text-blue-600 mb-3">
              {" "}
              {item.icon}{" "}
            </div>{" "}
            <h2 className="text-xl font-bold">{item.name}</h2>{" "}
          </div>
        ))}{" "}
      </div>{" "}
      {/* 🔥 TRENDING SECTION */}{" "}
      <div className="max-w-7xl mx-auto px-5 py-12">
        {" "}
        <h2 className="text-2xl font-bold mb-6">🔥 Trending Now</h2>{" "}
        <div className="grid gap-6 md:grid-cols-3">
          {" "}
          <BlogCard /> <BlogCard /> <BlogCard />{" "}
        </div>{" "}
      </div>{" "}
      {/* 📰 FEATURED ARTICLES */}{" "}
      <div className="max-w-7xl mx-auto px-5 py-10">
        {" "}
        <h2 className="text-2xl font-bold mb-6"> Featured Articles </h2>{" "}
        <div className="grid gap-6 md:grid-cols-3">
          {" "}
          <BlogCard /> <BlogCard /> <BlogCard />{" "}
        </div>{" "}
      </div>{" "}
      {/* 📧 NEWSLETTER */}{" "}
      <div className="bg-blue-600 text-white text-center py-14 px-5 mt-10">
        {" "}
        <h2 className="text-3xl font-bold mb-3">
          {" "}
          Subscribe to our Newsletter 📬{" "}
        </h2>{" "}
        <p className="mb-5">
          {" "}
          Get weekly knowledge directly to your inbox{" "}
        </p>{" "}
        <div className="flex flex-col md:flex-row justify-center gap-3 max-w-xl mx-auto">
          {" "}
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-lg text-black w-full"
          />{" "}
          <button className="bg-black text-white px-6 py-3 rounded-lg hover:scale-105 transition">
            {" "}
            Subscribe{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default Home;
