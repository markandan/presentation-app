import React, { useRef, useState } from 'react';
import SubsectionCard from './SubsectionCard.jsx';
import Carousel from './Carousel.jsx';

const SectionContent = ({ selectedItem, loading, parseMarkdown, getCurrentIndex, handlePrev, handleNext, carouselItems, onItemClick }) => {

  const videoRef = useRef(null);
  const [highlightPos, setHighlightPos] = useState({ left: 0, width: 0 });

  if (loading) {
    return <p className="text-gray-600 text-center mt-8">Loading content...</p>;
  }

  if (!selectedItem) {
    return (
      <div className="max-w-4xl mx-auto mt-8 p-6 bg-white rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 text-center">Welcome</h1>
        <p className="text-gray-600 text-center mt-4">Select a stage or section from the carousel to view details.</p>
      </div>
    );
  }

  const isStage = selectedItem.type === 'stage';
  const title = isStage ? selectedItem.name : selectedItem.section.title;
  const stageName = isStage ? selectedItem.name : selectedItem.stageName;
  const description = isStage ? selectedItem.description : selectedItem.section.description;
  const videoUrl = isStage ? selectedItem.video_url : selectedItem.section.video_url;
  const subsections = isStage ? [] : selectedItem.section.subsections;



  return (
    <div className="w-[80%] mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className='text-center'>
        <img src="assets/images/logo.svg" width={'64px'} style={{ margin: '0 auto' }} />
      </div>
      <div className="w-full border rounded-xl mt-5 mb-5 bg-white " style={{ borderColor: '#4e06e6', boxShadow: '0px 1px 1px #4e06e6' }}>
        <div className="flex items-center gap-2 w-full" style={{ position: 'relative' }}>
          {/* highlight circle */}
          <div
            style={{
              position: 'absolute',
              width: '130px',
              height: '130px',
              border: '1px solid #4e06e6',
              borderRadius: '50%',
              top: '4px',
              left: highlightPos.left,
              background: '#FFF',
              zIndex: 1,
              boxShadow: '0px 4px 4px #4e06e6',
              transition: 'left 0.3s ease, width 0.3s ease',
              pointerEvents: 'none',
            }}
          />
          <button
            onClick={handlePrev}
            className="p-2 rounded-full bg-white hover:bg-gray-100 hover:cursor-pointer disabled:opacity-10 disabled:cursor-not-allowed"
            disabled={getCurrentIndex() === 0}
          >
            <img src="assets/images/chevron_right.svg" alt="Left" className="w-12" style={{ transform: 'rotate(180deg)' }} />
          </button>
          <Carousel
            carouselItems={carouselItems}
            selectedItem={selectedItem}
            onItemClick={onItemClick}
            onHighlightChange={setHighlightPos} // <-- parent gets updated

          />

          <button
            onClick={handleNext}
            className="p-2 rounded-full bg-white hover:bg-gray-100 hover:cursor-pointer disabled:opacity-10 disabled:cursor-not-allowed"
            disabled={getCurrentIndex() === carouselItems.length - 1}
          >
            <img src="assets/images/chevron_right.svg" alt="Right" className="w-12" />
          </button>
        </div>
      </div>
      <h1 className="text-4xl font-bold text-gray-800 text-center mb-4">
        <span style={{ color: "#FF5F00" }}>
          {stageName.split(" ")[0]}
        </span>{" "}
        <span style={{ color: "#000000" }}>
          {stageName.split(" ").splice(1).join(" ")}
        </span>
      </h1>
      {
        !isStage && (
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-4">
            <span style={{ color: "#FF5F00" }}>
              {title.split(" ")[0]}
            </span>{" "}
            <span style={{ color: "#000000" }}>
              {title.split(" ").splice(1).join(" ")}
            </span>
          </h2>
        )
      }
      <div className="p-6 rounded-lg mb-6">
        <div
          className="text-gray-700 markdown-content"
          dangerouslySetInnerHTML={{ __html: parseMarkdown(description || 'No description available.') }}

        />
      </div>
      {
        videoUrl && (
          <div className="flex justify-center mb-6">
            <video
              ref={videoRef}
              key={videoUrl} // Force re-mount on URL change
              controls
              className="w-full max-w-3xl rounded-lg shadow-md"
              style={{ aspectRatio: '16/9' }}
            >
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )
      }
      {
        subsections.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-1 gap-6 mb-6">
            {subsections.map((subsection, idx) => (
              <SubsectionCard key={idx} subsection={subsection} parseMarkdown={parseMarkdown} />
            ))}
          </div>
        )
      }
    </div >
  );
};

export default SectionContent