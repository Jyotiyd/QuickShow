import React, { useState } from "react";
import { dummyTrailers } from "../assets/assets";
import ReactPlayer from "react-player";
import BlurCircle from "./BlurCircle";

const TrailerSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0]);
  const [playing, setPlaying] = useState(false);

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden">
      <p className="text-gray-300 font-medium text-lg max-w-[960px] mx-auto">
        Trailer
      </p>

      <div className="relative mt-6 flex justify-center w-full max-w-[960px] mx-auto rounded-lg overflow-hidden">
        <BlurCircle top="-100px" right="-100px" />

        {!playing && (
          <img
            src={currentTrailer.image}
            alt="trailer thumbnail"
            className="w-full h-[540px] object-cover cursor-pointer"
            onClick={() => setPlaying(true)}
          />
        )}

        {playing && (
          <ReactPlayer
            url={currentTrailer.videoUrl}
            controls
            playing
            width="100%"
            height="540px"
          />
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex gap-4 mt-6 justify-center flex-wrap">
        {dummyTrailers.map((trailer, index) => (
          <img
            key={index}
            src={trailer.image}
            alt="trailer thumbnail"
            className={`w-40 h-24 object-cover cursor-pointer rounded-lg ${
              trailer.videoUrl === currentTrailer.videoUrl
                ? "ring-2 ring-red-500"
                : ""
            }`}
            onClick={() => {
              setCurrentTrailer(trailer);
              setPlaying(false); // reset to show thumbnail
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default TrailerSection;
