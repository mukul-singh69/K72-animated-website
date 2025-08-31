const VideoComponent = () => {
  return (
    
      <video
        className="h-full w-full object-cover "
        autoPlay
        muted
        loop
        playsInline
        src="/video.mp4"
      />
   
  );
};

export default VideoComponent;
