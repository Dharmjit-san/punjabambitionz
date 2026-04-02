import React from "react";
const Newspaper = () => {
  return (
    <div className="p-5 bg-gray-100 dark:bg-gray-900 min-h-screen dark:text-white">
      {" "}
      <h1 className="text-3xl font-bold mb-6">📰 Weekly Newspaper</h1>{" "}
      <div className="grid gap-6 md:grid-cols-2">
        {" "}
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow hover:shadow-xl transition"
          >
            {" "}
            <h2 className="text-xl font-bold mb-2">
              {" "}
              Weekly Edition #{item}{" "}
            </h2>{" "}
            <p className="text-gray-500 dark:text-gray-300 mb-3">
              {" "}
              Highlights of this week's knowledge, trends, and updates.{" "}
            </p>{" "}
            <button className="text-blue-600 font-semibold">
              {" "}
              Read Edition →{" "}
            </button>{" "}
          </div>
        ))}{" "}
      </div>{" "}
    </div>
  );
};
export default Newspaper;
