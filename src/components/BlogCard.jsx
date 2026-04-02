import React from "react";
import { motion } from "framer-motion";
const BlogCard = () => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-xl shadow-md p-5 overflow-hidden transition duration-300 hover:shadow-2xl hover:scale-105"
    >
      {" "}
      <img
        src="https://unsplash.it/400/250?random"
        alt="blog"
        className="w-full h-52 object-cover hover:scale-110 transition duration-300"
      />{" "}
      <div className="p-5">
        {" "}
        <h2 className="text-xl font-bold mb-2">
          {" "}
          Modern Web Development{" "}
        </h2>{" "}
        <p className="text-gray-600 text-sm mb-3">
          {" "}
          Learn how to build scalable web apps using MERN stack.{" "}
        </p>{" "}
        <button className="text-blue-600 font-semibold hover:underline">
          {" "}
          Read More →{" "}
        </button>{" "}
      </div>{" "}
    </motion.div>
  );
};
export default BlogCard;
