import React from 'react';

const SubsectionCard = ({ subsection, parseMarkdown }) => {
  return (
    <div className="p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow border-1 border-white">
      <h4 className="text-lg text-center font-semibold text-gray-800 mb-2">
        <span style={{ color: "#FF5F00" }}>
          {subsection.title}
        </span>
      </h4>
      <div
        className="text-gray-300 markdown-content"
        dangerouslySetInnerHTML={{ __html: parseMarkdown(subsection.content) }}
      />
    </div>
  );
};

export default SubsectionCard;