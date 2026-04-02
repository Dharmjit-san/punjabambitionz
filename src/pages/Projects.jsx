import React from "react";
const Projects = () => {
  return (
    <div className="p-5 bg-gray-100 dark:bg-gray-900 min-h-screen dark:text-white">
      {" "}
      <h1 className="text-3xl font-bold mb-6">🛠️ Projects Showcase</h1>{" "}
      <div className="grid gap-6 md:grid-cols-3">
        {" "}
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow hover:shadow-xl transition"
          >
            {" "}
            <img
              src="https://source.unsplash.com/300x200/?technology"
              className="rounded-lg mb-3"
            />{" "}
            <h2 className="text-lg font-bold">Project Name</h2>{" "}
            <p className="text-sm text-gray-500 dark:text-gray-300">
              {" "}
              Description of the project and technologies used.{" "}
            </p>{" "}
          </div>
        ))}{" "}
      </div>{" "}
    </div>
  );
};
export default Projects;
