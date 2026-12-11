import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Maximize2, X } from 'lucide-react';
import { memories, finaleVideo } from '../data/memories';

const tapeColors = ['#f6d4df', '#cbdcf4', '#cfe8d6', '#f3e1a9', '#dfd1ef'];

function tiltFor(index) {
  const seed = (index * 37 + 11) % 9;
  return (seed - 4) * 1.05;
}

function HeartSticker({ className = '' }) {
  return <span className={`memory-sticker ${className}`} aria-hidden="true">♡</span>;
}

function MediaFallback({ label = 'A memory lives here' }) {
  return (
    <div className="memory-fallback" role="img" aria-label={label}>
      <span aria-hidden="true">💗</span>
      <small>{label}</small>
    </div>
  );
}

function MemoryCard({ memory, index, onExpand }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [near, setNear] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);
  const tilt = tiltFor(index);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const revealObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        revealObserver.disconnect();
      }
    }, { threshold: 0.12 });
    revealObserver.observe(card);

    if (memory.type === 'video') {
      const lazyObserver = new IntersectionObserver(([entry]) => {
        setNear(entry.isIntersecting);
      }, { rootMargin: '500px 0px', threshold: 0.01 });
      lazyObserver.observe(card);
      return () => {
        revealObserver.disconnect();
        lazyObserver.disconnect();
      };
    }
    return () => revealObserver.disconnect();
  }, [memory.type]);

  useEffect(() => {
    if (memory.type !== 'video' || !videoRef.current) return;
    const video = videoRef.current;
    const playObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.6 && !flipped) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }, { threshold: [0.6] });
    playObserver.observe(video);
    return () => playObserver.disconnect();
  }, [memory.type, near, flipped]);

  const toggleFlip = () => {
    if (memory.type === 'video' && videoRef.current) videoRef.current.pause();
    setFlipped((value) => !value);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleFlip();
    }
  };

  return (
    <div className={`memory-row ${index % 2 === 0 ? 'memory-left' : 'memory-right'}`}>
      {index % 3 === 1 && <span className="between-sticker sticker-star" aria-hidden="true">✦</span>}
      {index % 3 === 2 && <span className="between-sticker sticker-heart" aria-hidden="true">♡</span>}
      <article
        ref={cardRef}
        className={`memory-card-shell ${revealed ? 'is-revealed' : ''} ${flipped ? 'is-flipped' : ''}`}
        style={{ '--card-tilt': `${tilt}deg`, '--reveal-delay': `${(index % 4) * 90}ms`, '--tape': tapeColors[index % tapeColors.length] }}
        tabIndex="0"
        role="button"
        aria-label={`${memory.caption}. Tap to flip the card and read its note.`}
        aria-pressed={flipped}
        onClick={toggleFlip}
        onKeyDown={handleKeyDown}
      >
        <div className="memory-card-inner">
          <div className="memory-card-front">
            <span className="washi-strip" aria-hidden="true" />
            <button
              type="button"
              className="expand-button"
              aria-label={`Expand ${memory.caption}`}
              title="Open full size"
              onClick={(event) => {
                event.stopPropagation();
                if (videoRef.current) videoRef.current.pause();
                onExpand(memory);
              }}
            >
              <Maximize2 size={15} />
            </button>

            <div className="polaroid-media">
              {mediaFailed ? <MediaFallback /> : memory.type === 'photo' ? (
                <img
                  src={memory.src}
                  alt={memory.alt}
                  loading="lazy"
                  decoding="async"
                  width="900"
                  height="1100"
                  onError={() => setMediaFailed(true)}
                />
              ) : (
                <>
                  <video
                    ref={videoRef}
                    src={near ? memory.src : undefined}
                    poster={memory.poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={memory.alt}
                    onError={() => setMediaFailed(true)}
                  />
                  <span className="video-badge" aria-hidden="true">▶</span>
                  <span className="video-live-dot" aria-hidden="true" />
                </>
              )}
            </div>
            <div className="polaroid-caption">{memory.caption}</div>
          </div>

          <div className="memory-card-back">
            <span className="washi-strip tape-back" aria-hidden="true" />
            <HeartSticker className="back-heart" />
            <p>{memory.note}</p>
            <HeartSticker className="back-heart-small" />
          </div>
        </div>
      </article>
    </div>
  );
}

function Lightbox({ item, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.querySelectorAll('video').forEach((video) => video.pause());
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll('button, [href], video, [tabindex]:not([tabindex="-1"])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="memory-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Expanded memory"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox-panel" ref={dialogRef}>
        <button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label="Close lightbox">
          <X size={22} />
        </button>
        {item.type === 'photo' ? (
          <img src={item.src} alt={item.alt} className="lightbox-media" />
        ) : (
          <div className="lightbox-video-wrap">
            <video
              ref={videoRef}
              src={item.src}
              poster={item.poster}
              controls
              muted={false}
              playsInline
              preload="metadata"
              aria-label={item.alt}
              className="lightbox-media"
              onCanPlay={() => videoRef.current?.play().catch(() => {})}
            />
            <span className="sound-hint">tap for sound 🔊</span>
          </div>
        )}
        <p className="lightbox-caption">{item.caption}</p>
      </div>
    </div>
  );
}

function FinaleMemory({ exists }) {
  const [failed, setFailed] = useState(false);

  if (!exists) return null;

  return (
    <div className="finale-wrap finale-photo-wrap">
      {failed ? (
        <MediaFallback label="Our final moment" />
      ) : (
        <img
          src="/memories/collage.png"
          alt="A collage of our favorite moments together"
          loading="lazy"
          decoding="async"
          width="1200"
          height="900"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function ScrapbookSection() {
  const [expanded, setExpanded] = useState(null);
  const [finaleExists, setFinaleExists] = useState(false);
  const closingRef = useRef(null);
  const [closingVisible, setClosingVisible] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(finaleVideo.src, { method: 'HEAD' })
      .then((response) => { if (active) setFinaleExists(response.ok); })
      .catch(() => { if (active) setFinaleExists(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!closingRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setClosingVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(closingRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMakeMore = () => {
    confetti({ particleCount: 90, spread: 85, origin: { y: 0.72 }, colors: ['#ff9bb5', '#d6547d', '#fffaf0', '#cbbcf2', '#bfe3d1'] });
    window.setTimeout(() => confetti({ particleCount: 45, angle: 60, spread: 60, origin: { x: 0.15, y: 0.78 }, colors: ['#ff9bb5', '#fffaf0', '#bfe3d1'] }), 250);
    window.setTimeout(() => confetti({ particleCount: 45, angle: 120, spread: 60, origin: { x: 0.85, y: 0.78 }, colors: ['#d6547d', '#fffaf0', '#cbbcf2'] }), 250);
  };

  return (
    <section className="scrapbook-section" aria-labelledby="scrapbook-intro">
      <div className="scrapbook-dots" aria-hidden="true" />
      <h2 id="scrapbook-intro" className="scrapbook-intro">before you scroll further… remember these? <span>🤍</span></h2>

      <div className="memory-feed">
        {memories.map((memory, index) => (
          <MemoryCard key={`${memory.src}-${index}`} memory={memory} index={index} onExpand={setExpanded} />
        ))}
      </div>

      <div ref={closingRef} className={`scrapbook-closing ${closingVisible ? 'is-visible' : ''}`}>
        <p>I never want to lose moments like these.</p>
        <p>I'm really sorry. <span aria-hidden="true">💗</span></p>
        <button type="button" className="make-more-button" onClick={handleMakeMore}>Can we make more? 🥺</button>
      </div>

      {expanded && <Lightbox item={expanded} onClose={() => setExpanded(null)} />}
    </section>
  );
}
