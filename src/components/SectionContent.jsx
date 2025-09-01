import React, { useRef, useState } from 'react';
import SubsectionCard from './SubsectionCard.jsx';
import Carousel from './Carousel.jsx';

const SectionContent = ({ selectedItem, loading, parseMarkdown, getCurrentIndex, handlePrev, handleNext, carouselItems, onItemClick }) => {
  const sectionColors = {
    'Pre Show': {
      bgColor: '#FF5F00',
      color: '#000'
    },
    'At Show': {
      bgColor: '#2FD0C0',
      color: '#000'
    },
    'Post Show': {
      bgColor: '#4e06e6',
      color: '#FFF'
    },
  };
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
    <div className="w-[80%] mx-auto bg-white rounded-xl shadow-lg" style={{ background: '#000', color: '#FFF', padding: '20px 40px' }}>
      <div>
        <img src="assets/images/logo.png" width={'64px'} />
      </div>
      <div className='flex' style={{gap: '40px', marginTop: '20px', justifyContent: 'space-between'}}>
        <div className="p-6 w-[35%] rounded-lg mb-6" style ={ !isStage ? {border: '4px solid #FF5F00', alignSelf: 'flex-start', boxShadow: '8px 8px 2px #FF5F00'}: {textAlign: 'center', width: '100%'}}>
          {
            !isStage && (
              <h2 className="text-2xl font-semibold text-center mb-4">
                <span style={{ color: "#FF5F00" }}>
                  {title}
                </span>{" "}
              </h2>
            )
          }

          <div
            className="text-gray-200 markdown-content"
            dangerouslySetInnerHTML={{ __html: parseMarkdown(description || 'No description available.') }}

          />
        </div>
        {
          videoUrl && (
            <div className="mb-6 w-[65%]">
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
      </div>
      <div className="w-full border rounded-xl mt-5 mb-10 bg-white " style={{ borderColor: `${sectionColors[stageName].bgColor}`, boxShadow: `0px 1px 1px ${sectionColors[stageName].bgColor}` }}>
        <div className="flex items-center gap-2 w-full" style={{ position: 'relative' }}>
          {/* highlight circle */}
          <div
            style={{
              position: 'absolute',
              width: '135px',
              height: '135px',
              border: `1px solid ${sectionColors[stageName].bgColor}`,
              borderRadius: '50%',
              top: '-10px',
              left: highlightPos.left - 2,
              background: sectionColors[stageName].bgColor,
              zIndex: 1,
              boxShadow: `0px 4px 4px ${sectionColors[stageName].bgColor}`,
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
            stageColor={sectionColors[stageName]}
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