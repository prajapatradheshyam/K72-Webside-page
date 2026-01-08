import React from "react";
import videoSrc from "../../../public/video.mp4";

const video = () => {
  return (
    <div className="h-full w-full ">
      <video
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        src={videoSrc}></video>
    </div>
  );
};

export default video;
