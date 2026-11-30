import { useEffect, useState, useRef } from "react";
import { IoVolumeHigh } from "react-icons/io5";
import { IoMdVolumeOff } from "react-icons/io";

const VideoPlayer = ({ media }) => {
  const videoTag = useRef();
  const [mute, setMute] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  // handle video play and pause on click
  const handleClick = () => {
    if (isPlaying) {
      videoTag.current.pause();
      setIsPlaying(false);
    } else {
      videoTag.current.play();
      setIsPlaying(true);
    }
  };

  const handleMuteToggle = (event) => {
    event.preventDefault();
    event.stopPropagation();

    const video = videoTag.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;

    if (!nextMuted) {
      video.volume = 1;
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch((error) => {
          console.log("Unable to play video with sound:", error);
        });
      }
    }

    setMute(nextMuted);
  };

  useEffect(() => {
    const video = videoTag.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.6 },
    );

    observer.observe(video);

    return () => {
      observer.unobserve(video);
    };
  }, []);
  return (
    <div className="h-full relative max-w-full rounded-2xl outline-hidden">
      <video
        src={media}
        autoPlay
        loop
        muted={mute}
        ref={videoTag}
        className="h-full cursor-pointer w-full object-cover rounded-2xl"
        onClick={handleClick}
      />
      <button
        type="button"
        aria-label={mute ? "Unmute video" : "Mute video"}
        className="absolute bottom-2.5 right-2.5 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-black/60 cursor-pointer"
        onPointerDown={(event) => event.stopPropagation()}
        onClick={handleMuteToggle}
      >
        {mute ? (
          <IoMdVolumeOff className="text-white w-5 h-5" />
        ) : (
          <IoVolumeHigh className="text-white w-5 h-5" />
        )}
      </button>
    </div>
  );
};

export default VideoPlayer;
