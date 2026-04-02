import React, { useState } from "react";
const Editor = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  return (
    <div className="max-w-3xl mx-auto p-5">
      {" "}
      <input
        type="text"
        placeholder="Blog Title..."
        className="w-full text-4xl font-bold mb-5 outline-none"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />{" "}
      <textarea
        placeholder="Start writing your story..."
        className="w-full h-[400px] outline-none text-lg"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />{" "}
      <button className="mt-5 bg-green-600 text-white px-6 py-2 rounded-lg">
        {" "}
        Publish{" "}
      </button>{" "}
    </div>
  );
};
export default Editor;
