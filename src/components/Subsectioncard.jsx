import React from 'react';

const SubsectionCard = ({ subsection, parseMarkdown }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow border-1 border-gray-400">
      <h4 className="text-lg font-semibold text-gray-800 mb-2">
        <span style={{ color: "#FF5F00" }}>
          {subsection.title.split(" ")[0]}
        </span>{" "}
        <span style={{ color: "#000000" }}>
          {subsection.title.split(" ").splice(1).join(" ")}
        </span>
      </h4>
      <div
        className="text-gray-600 markdown-content"
        dangerouslySetInnerHTML={{ __html: parseMarkdown(subsection.content) }}
      />
    </div>
  );
};

export default SubsectionCard;