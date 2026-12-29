import React from 'react';

export const ProjectVideoPlayer = ({ title, walkthrough, descriptionId, preload = 'none' }) => {
  const { src, poster, width = 1600, height = 1080 } = walkthrough;

  return (
    <video
      className="block h-auto w-full rounded-2xl bg-black"
      src={src}
      poster={poster}
      width={width}
      height={height}
      controls
      preload={preload}
      playsInline
      aria-label={title}
      aria-describedby={descriptionId}
    >
      <a href={src}>Ouvrir la vidéo</a>
    </video>
  );
};
