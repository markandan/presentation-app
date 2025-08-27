import React, { useEffect, useRef } from "react";

const Carousel = ({ carouselItems, selectedItem, onItemClick, onHighlightChange }) => {
  const carouselRef = useRef(null);

  // scroll into view when selected changes
  useEffect(() => {
    if (!carouselRef.current || !selectedItem) return;
    const index = carouselItems.findIndex((item) =>
      item.type === "stage" && selectedItem.type === "stage"
        ? item.name === selectedItem.name
        : item.type === "section" &&
        selectedItem.type === "section" &&
        item.stageName === selectedItem.stageName &&
        item.section.title === selectedItem.section.title
    );

    if (index >= 0) {
      const el = carouselRef.current.children[index];
      if (el) {
        el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }
  }, [selectedItem, carouselItems]);

  // highlight position updater
  useEffect(() => {
    if (!carouselRef.current || !selectedItem) return;

    const updateHighlight = () => {
      const index = carouselItems.findIndex((item) =>
        item.type === "stage" && selectedItem.type === "stage"
          ? item.name === selectedItem.name
          : item.type === "section" &&
          selectedItem.type === "section" &&
          item.stageName === selectedItem.stageName &&
          item.section.title === selectedItem.section.title
      );

      if (index >= 0) {
        const el = carouselRef.current.children[index];
        if (el && carouselRef.current) {
          onHighlightChange({
            left: el.offsetLeft - carouselRef.current.scrollLeft - 25,
            width: el.offsetWidth,
          });
        }
      }
    };

    updateHighlight();
    const scroller = carouselRef.current;
    scroller.addEventListener("scroll", updateHighlight, { passive: true });
    window.addEventListener("resize", updateHighlight);

    return () => {
      scroller.removeEventListener("scroll", updateHighlight);
      window.removeEventListener("resize", updateHighlight);
    };
  }, [selectedItem, carouselItems, onHighlightChange]);

  return (
    <div
      ref={carouselRef}
      className="flex-1 overflow-x-auto scrollbar-hide flex gap-8 items-center px-4 p-2"
      style={{ overflow: 'hidden' }}
    >
      {carouselItems.map((item, idx) => {
        const isStage = item.type === "stage";
        const description = isStage ? item.name : item.section.title;
        const stagenumber = isStage ? item.stagenumber : 0;
        const selected =
          (isStage &&
            selectedItem.type === "stage" &&
            item.name === selectedItem.name) ||
          (!isStage &&
            selectedItem.type === "section" &&
            item.stageName === selectedItem.stageName &&
            item.section.title === selectedItem.section.title);

        return (
          <div
            key={idx}
            onClick={() => onItemClick(item)}
            className={`flex flex-col items-center cursor-pointer transition-transform duration-300 min-w-20 ${selected ? "scale-115" : "scale-100"
              }`}
            style={{ zIndex: 2 }}
          >
            {isStage ? (
              <div className="flex flex-col items-center relative">
                <div className="flex items-center gap-2 items-center">
                  {/* ✅ Slant line aligned to left of text */}
                  <img
                    src="assets/images/slant_line.png"
                    alt="Stage Marker"
                    className="w-4 h-4.75"
                  />
                  <p className="text-sm ">
                    <span style={{ color: "#FF5F00" }}>
                      {description.split(" ")[0]}
                    </span>{" "}
                    <span style={{ color: "#000000" }} title={description}>
                      {description.split(" ").slice(1).join(" ")}
                    </span>
                    <span className="italic block">
                      <span style={{ color: "#FF5F00" }}>
                      Stage
                    </span>{" "}
                    <span style={{ color: "#000000" }}>
                      {stagenumber}
                    </span>
                    </span>
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center rounded-full w-16 h-16">
                  {item.section.icon_url ? (
                    <img
                      src={item.section.icon_url}
                      alt={description}
                      className="w-10 h-10"
                    />
                  ) : (
                    <span className="text-sm text-gray-500">No Icon</span>
                  )}
                </div>
                <p className="text-center text-sm line-clamp-2 italic">
                  <span style={{ color: "#FF5F00" }}>
                    {description.split(" ")[0]}
                  </span>{" "}
                  <span style={{ color: "#000000" }} title={description}>
                    {description.split(" ").slice(1).join(" ")}
                  </span>
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Carousel;
