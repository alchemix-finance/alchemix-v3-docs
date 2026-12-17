import React, { useState } from "react";
import styles from "./styles.module.css";

/**
 * The video at the top of a step-by-step guide, directly under the title and
 * above the opening text.
 *
 *   <GuideStart videoId="AGpP3SAmKLc" videoTitle="Take A Loan" />
 *
 * It is a still with a play button until it is clicked. The YouTube player
 * (about 1 MB of script) loads only for readers who ask for it.
 *
 * It does not list the steps. The right-hand contents list already does, and
 * stays in view while the reader works down the page.
 */
export default function GuideStart({ videoId, videoTitle }) {
  const [playing, setPlaying] = useState(false);
  const [poster, setPoster] = useState(`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`);
  if (!videoId) return null;

  return (
    <div className={`${styles.start} alxGuideStart`}>
      <div className={styles.frame}>
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={videoTitle || "Video"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button type="button" className={styles.poster} onClick={() => setPlaying(true)} aria-label={`Play video: ${videoTitle || "guide"}`}>
            <img
              src={poster}
              alt=""
              loading="lazy"
              // Older uploads have no full-size still; YouTube answers with a 120px placeholder.
              onLoad={(e) => {
                if (e.currentTarget.naturalWidth <= 120) setPoster(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
              }}
              onError={() => setPoster(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)}
            />
            <span className={styles.play} aria-hidden="true">
              <svg viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="30.5" />
                <path d="M26.5 21.5 L44 32 L26.5 42.5 Z" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
