"use client";

import { useState } from 'react';
import styles from './ProductGallery.module.css';

interface ProductGalleryProps {
  name: string;
  image: string;
  video: string | null;
  gallery: string[];
}

export default function ProductGallery({ name, image, video, gallery }: ProductGalleryProps) {
  const [activeMedia, setActiveMedia] = useState<{ type: 'image' | 'video', src: string }>(
    video ? { type: 'video', src: video } : { type: 'image', src: image }
  );

  const allMedia = [];
  if (video) allMedia.push({ type: 'video' as const, src: video, thumbnail: image });
  else allMedia.push({ type: 'image' as const, src: image });

  if (gallery && gallery.length > 0) {
    gallery.forEach(img => {
      if (img !== image) {
        allMedia.push({ type: 'image' as const, src: img });
      }
    });
  }

  return (
    <div className={styles.galleryContainer}>
      <div className={`${styles.mainMedia} solid-panel`}>
        {activeMedia.type === 'video' ? (
          <video 
            src={activeMedia.src} 
            controls 
            autoPlay 
            muted 
            className={styles.mediaElement}
          />
        ) : (
          <img 
            src={activeMedia.src} 
            alt={name} 
            className={styles.mediaElement} 
          />
        )}
      </div>

      {allMedia.length > 1 && (
        <div className={styles.thumbnailStrip}>
          {allMedia.map((media, idx) => (
            <div 
              key={idx} 
              className={`${styles.thumbnailWrapper} ${activeMedia.src === media.src ? styles.activeThumbnail : ''}`}
              onClick={() => setActiveMedia(media)}
            >
              {media.type === 'video' ? (
                <div className={styles.videoThumbnail}>
                  <img src={media.thumbnail || image} alt={`${name} video thumbnail`} />
                  <div className={styles.playIcon}>▶</div>
                </div>
              ) : (
                <img src={media.src} alt={`${name} thumbnail ${idx}`} />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
