import { useRef, useState } from "react";

import salonImage1 from "../../assets/salonImages/salonImage1.png";
import salonImage2 from "../../assets/salonImages/salonImage2.png";
import salonImage3 from "../../assets/salonImages/salonImage3.png";
import salonImage4 from "../../assets/salonImages/salonImage4.png";
import salonImage5 from "../../assets/salonImages/salonImage5.png";
import salonImage6 from "../../assets/salonImages/salonImage6.png";
import salonImage7 from "../../assets/salonImages/salonImage7.png";
import salonImage8 from "../../assets/salonImages/salonImage8.png";
import salonImage9 from "../../assets/salonImages/salonImage9.png";
import salonImage10 from "../../assets/salonImages/salonImage10.png";

const images = [
  salonImage1,
  salonImage2,
  salonImage3,
  salonImage4,
  salonImage5,
  salonImage6,
  salonImage7,
  salonImage8,
  salonImage9,
  salonImage10,
];

export default function Carousel() {
  const viewportRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef(0);
  const scrollStart = useRef(0);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    setIsDragging(true);
    dragStartX.current = e.clientX;
    scrollStart.current = viewport.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport || !isDragging) return;

    const distance = e.clientX - dragStartX.current;
    viewport.scrollLeft = scrollStart.current - distance;
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <div
      ref={viewportRef}
      className={`
        flex w-full overflow-x-auto
        scrollbar-hide select-none
        ${isDragging ? "cursor-grabbing" : "cursor-grab"}
      `}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={stopDragging}
      onMouseLeave={stopDragging}
    >
      {images.map((src, index) => (
        <div
          key={src}
          className="
            h-75 md:h-112.5
            min-w-[80%] sm:min-w-[50%] md:min-w-[25%]
            flex-none overflow-hidden
          "
        >
          <img
            src={src}
            alt={`Интерьер салона Monavi ${index + 1}`}
            draggable={false}
            className="h-full w-full object-cover pointer-events-none"
          />
        </div>
      ))}
    </div>
  );
}
