import React, { useEffect, useRef, useState } from "react";

const lilyImages = [
  "/lilies/1.png",
  "/lilies/2.png",
  "/lilies/3.png",
  "/lilies/4.png",
  "/lilies/5.png",
];
function createGalaxyParticles(count, compact = false) {
  const arms = 8;
  const rings = count / arms;

  return Array.from({ length: count }, (_, index) => {
    const arm = index % arms;
    const ring = Math.floor(index / arms);
    const sourceRing = Math.round((ring * 21) / (rings - 1));
    const sourceIndex = sourceRing * arms + arm;
    const step = sourceRing / 21;
    const wobble = Math.sin(sourceIndex * 17.17) * 11;
    return {
      angle: `${arm * 45 + step * 255 + wobble}deg`,
      delay: `${Math.round(260 + step * 520 + arm * 32)}ms`,
      duration: `${(4.45 + (sourceIndex % 5) * 0.2).toFixed(2)}s`,
      radius: `${step * 50}vmax`,
      size: `${compact ? 18 + (sourceIndex * 7) % 14 : 38 + (sourceIndex * 11) % 34}px`,
      scale: (0.9 + ((sourceIndex * 19) % 45) / 100).toFixed(2),
      opacity: (0.5 + ((sourceIndex * 7) % 35) / 100).toFixed(2),
      spin: `${240 + (sourceIndex % 3) * 120}deg`,
      blur: `${((sourceIndex * 3) % 4) / 10}px`,
      src: lilyImages[(sourceIndex * 3) % lilyImages.length],
    };
  });
}

const desktopGalaxyParticles = createGalaxyParticles(176);
const mobileGalaxyParticles = createGalaxyParticles(128, true);

function ScatteredLily({ src }) {
  return <img className="scattered-lily" src={src} alt="" draggable="false" />;
}

function EmergingLily() {
  return <img className="emerging-lily" src="/lilies/5.png" alt="" draggable="false" />;
}

const sectionLilies = {
  music: ["/lilies/3.png", "/lilies/4.png"],
  letter: ["/lilies/5.png", "/lilies/1.png"],
  scratch: ["/lilies/2.png", "/lilies/3.png"],
};

const vecteezyDecorations = {
  music: [
    { type: "lily", src: "/decorations/vecteezy-white-lily.png" },
    { type: "hearts", src: "/decorations/vecteezy-heart-garland.png" },
  ],
  letter: [
    { type: "sketch", src: "/decorations/vecteezy-lily-sketch.png" },
    { type: "hearts", src: "/decorations/vecteezy-heart-garland.png" },
  ],
  scratch: [
    { type: "hearts", src: "/decorations/vecteezy-heart-garland.png" },
  ],
};

function LilyGarden({ scene }) {
  return (
    <div className={`lily-garden lily-garden--${scene}`} aria-hidden="true">
      {sectionLilies[scene].map((src, index) => (
        <img
          key={`${scene}-${index}`}
          className={`lily-garden__flower lily-garden__flower--${index === 0 ? "one" : "two"}`}
          src={src}
          alt=""
          draggable="false"
        />
      ))}
    </div>
  );
}

function DriftingPetals() {
  return (
    <div className="petal-field" aria-hidden="true">
      <span className="drifting-petal drifting-petal--one" />
      <span className="drifting-petal drifting-petal--two" />
      <span className="drifting-petal drifting-petal--three" />
    </div>
  );
}

function LoveDoodles({ scene }) {
  return (
    <div className={`love-doodles love-doodles--${scene}`} aria-hidden="true">
      {[1, 2].map((trail) => (
        <svg key={trail} className={`love-trail love-trail--${trail}`} viewBox="0 0 220 120">
          <path className="love-trail__dots" d="M8 100 C45 18 82 20 110 58 S158 102 209 23" />
          <path d="M105 48 C101 39 88 39 88 50 C88 59 105 70 105 70 C105 70 122 59 122 50 C122 39 109 39 105 48 Z" />
          <path d="M175 69 C172 64 165 65 165 71 C165 77 175 83 175 83 C175 83 185 77 185 71 C185 65 178 64 175 69 Z" />
          <path d="M30 19 L33 27 L41 30 L33 33 L30 41 L27 33 L19 30 L27 27 Z" />
        </svg>
      ))}
    </div>
  );
}

function VecteezyDecorations({ scene }) {
  return (
    <div className={`vecteezy-decorations vecteezy-decorations--${scene}`} aria-hidden="true">
      {vecteezyDecorations[scene].map(({ type, src }, index) => (
        <img
          key={`${scene}-${type}-${index}`}
          className={`vecteezy-art vecteezy-art--${type}`}
          src={src}
          alt=""
          draggable="false"
        />
      ))}
    </div>
  );
}

function Envelope({ onOpen, opening }) {
  return (
    <button
      className={`envelope-button${opening ? " envelope-button--opening" : ""}`}
      onClick={onOpen}
      aria-label="Open the envelope"
      disabled={opening}
    >
      <img className="envelope-image" src="/envelope.png" alt="" draggable="false" />
    </button>
  );
}

function MusicCard() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState("");
  const [progress, setProgress] = useState(0);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    if (audio.ended) audio.currentTime = 0;
    setPlaybackError("");
    try {
      await audio.play();
    } catch (error) {
      console.error("Could not start song playback.", error);
      setPlaybackError("Unable to play this song.");
    }
  }

  return (
    <section className="music-card" aria-label="A song for you">
      <audio
        ref={audioRef}
        src="/audio/kaung-kin-htae-ka-myit-ta-sin.mp3"
        preload="metadata"
        onPlay={() => {
          setPlaying(true);
          setPlaybackError("");
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          setProgress(audio.duration > 0 ? (audio.currentTime / audio.duration) * 100 : 0);
        }}
        onEnded={() => {
          setPlaying(false);
          setProgress(0);
        }}
        onError={() => {
          setPlaying(false);
          setPlaybackError("This song could not be loaded.");
        }}
      />
      <div className="record-cover" aria-hidden="true">
        <img src="/audio/htoo-eain-thin-cover.jpg" alt="" />
      </div>
      <div className="music-copy">
        <span className="music-title">Kaung Kin Htae Ka Myit Ta Sin</span>
        <span className="music-artist">Htoo Eain Thin</span>
        <span className="music-progress" aria-hidden="true"><i style={{ width: `${progress}%` }} /></span>
      </div>
      <button className="music-play" onClick={togglePlayback} aria-label={playing ? "Pause song" : "Play song"} aria-pressed={playing}>
        {playing ? "Ⅱ" : "▶"}
      </button>
      {playbackError && <span className="music-error" role="status">{playbackError}</span>}
    </section>
  );
}

function PhotoCard({ number, src, caption, revealed, onReveal }) {
  const [scratchPath, setScratchPath] = useState("");
  const scratchingRef = useRef(false);
  const lastPointRef = useRef(null);
  const scratchDistanceRef = useRef(0);
  const keyboardPassRef = useRef(0);
  const maskId = `scratch-mask-${number}`;
  const foilId = `scratch-foil-${number}`;
  const textureId = `scratch-texture-${number}`;

  function getScratchMetrics(svg) {
    const matrix = svg.getScreenCTM();
    const scaleX = Math.hypot(matrix.a, matrix.b);
    const scaleY = Math.hypot(matrix.c, matrix.d);
    return {
      bounds: {
        width: svg.viewBox.baseVal.width * scaleX,
        height: svg.viewBox.baseVal.height * scaleY,
      },
      matrix,
      scaleX,
      scaleY,
    };
  }

  function addScratch(segment, distance, bounds) {
    setScratchPath((path) => `${path} ${segment}`);
    scratchDistanceRef.current += distance;
    const brushWidth = Math.max(14, bounds.width * 0.18);
    if (distance > 0 && scratchDistanceRef.current >= (bounds.width * bounds.height * 0.55) / brushWidth) {
      onReveal();
    }
  }

  function scratchAt(event) {
    const svg = event.currentTarget.querySelector("svg");
    const { bounds, matrix, scaleX, scaleY } = getScratchMetrics(svg);
    const svgPoint = svg.createSVGPoint();
    svgPoint.x = event.clientX;
    svgPoint.y = event.clientY;
    const localPoint = svgPoint.matrixTransform(matrix.inverse());
    const point = { x: localPoint.x, y: localPoint.y };
    if (point.x < 0 || point.x > 100 || point.y < 0 || point.y > 120) {
      lastPointRef.current = null;
      return;
    }
    const previous = lastPointRef.current;
    const segment = previous
      ? `L ${point.x.toFixed(1)} ${point.y.toFixed(1)}`
      : `M ${point.x.toFixed(1)} ${point.y.toFixed(1)} L ${point.x.toFixed(1)} ${point.y.toFixed(1)}`;

    if (previous) {
      const dx = (point.x - previous.x) * scaleX;
      const dy = (point.y - previous.y) * scaleY;
      addScratch(segment, Math.hypot(dx, dy), bounds);
    } else {
      addScratch(segment, 0, bounds);
    }
    lastPointRef.current = point;
  }

  function startScratching(event) {
    if (revealed || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    scratchingRef.current = true;
    lastPointRef.current = null;
    scratchAt(event);
  }

  function continueScratching(event) {
    if (scratchingRef.current) scratchAt(event);
  }

  function stopScratching() {
    scratchingRef.current = false;
    lastPointRef.current = null;
  }

  function handleKeyboardScratch(event) {
    if (event.detail !== 0 || revealed) return;
    const svg = event.currentTarget.querySelector(".scratch-coating svg");
    const { bounds } = getScratchMetrics(svg);
    const row = keyboardPassRef.current++;
    const y = 16 + (row % 5) * 20;
    const start = row % 2 === 0 ? 6 : 94;
    const end = row % 2 === 0 ? 94 : 6;
    addScratch(`M ${start} ${y} L ${end} ${y}`, bounds.width * 0.88, bounds);
  }

  return (
    <button
      className={`photo-card photo-card--${number}${revealed ? " photo-card--revealed" : ""}`}
      onClick={handleKeyboardScratch}
      aria-label={revealed ? caption : "Scratch to reveal a hidden photo"}
      aria-pressed={revealed}
    >
      <span className="photo-scene" aria-hidden="true">
        <img className="photo-memory" src={src} alt="" draggable="false" />
      </span>
      <span
        className="scratch-coating"
        onPointerDown={startScratching}
        onPointerMove={continueScratching}
        onPointerUp={stopScratching}
        onPointerCancel={stopScratching}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 120" preserveAspectRatio="none">
          <defs>
            <linearGradient id={foilId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f5f5f5" />
              <stop offset=".48" stopColor="#b9b9ba" />
              <stop offset="1" stopColor="#e4e4e5" />
            </linearGradient>
            <pattern id={textureId} width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r=".45" fill="#fff" opacity=".8" />
              <circle cx="4" cy="4" r=".45" fill="#777" opacity=".45" />
            </pattern>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="120">
              <rect width="100" height="120" fill="white" />
              <path
                d={scratchPath}
                fill="none"
                stroke="black"
                strokeWidth="17"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>
          </defs>
          <g mask={`url(#${maskId})`}>
            <rect width="100" height="120" fill={`url(#${foilId})`} />
            <rect width="100" height="120" fill={`url(#${textureId})`} opacity=".55" />
            <text x="50" y="54" textAnchor="middle" fill="#5f5a60" fontSize="8" fontStyle="italic">
              scratch
            </text>
            <text x="50" y="66" textAnchor="middle" fill="#5f5a60" fontSize="8" fontStyle="italic">
              to reveal
            </text>
          </g>
        </svg>
      </span>
      <span className="photo-caption">{revealed ? caption : "♡"}</span>
    </button>
  );
}

function GiftPage() {
  const storyRef = useRef(null);
  const letterSectionRef = useRef(null);
  const [revealedPhotos, setRevealedPhotos] = useState([false, false, false, false]);

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return undefined;

    const sections = story.querySelectorAll(".story-section");
    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function updateLetterFold() {
      const section = letterSectionRef.current;
      if (!section) return;

      const start = section.getBoundingClientRect().top + window.scrollY;
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / distance));
      const ease = (value) => value * value * (3 - 2 * value);
      const openness = progress < 0.42
        ? ease(progress / 0.42)
        : progress < 0.58
          ? 1
          : 1 - ease((progress - 0.58) / 0.42);

      section.style.setProperty("--letter-fold-angle", `${180 * openness}deg`);
    }

    updateLetterFold();
    window.addEventListener("scroll", updateLetterFold, { passive: true });
    window.addEventListener("resize", updateLetterFold);
    return () => {
      window.removeEventListener("scroll", updateLetterFold);
      window.removeEventListener("resize", updateLetterFold);
    };
  }, []);

  function revealPhoto(index) {
    setRevealedPhotos((current) => current.map((revealed, i) => i === index ? true : revealed));
  }

  return (
    <main ref={storyRef} className="gift-story">
      <section className="story-section music-section">
        <div className="paper-bow paper-bow--left" aria-hidden="true" />
        <div className="paper-bow paper-bow--right" aria-hidden="true" />
        <DriftingPetals />
        <LilyGarden scene="music" />
        <VecteezyDecorations scene="music" />
        <LoveDoodles scene="music" />
        <span className="scene-phrase scene-phrase--music" aria-hidden="true">Your favorite song,<br />playing on repeat,</span>
        <span className="scene-doodle scene-doodle--one" aria-hidden="true">✧</span>
        <span className="scene-doodle scene-doodle--two" aria-hidden="true">♡</span>
        <div className="bouquet-backdrop" aria-hidden="true">
          <img src="/decorations/add2.png" alt="" draggable="false" />
        </div>
        <div className="page-stickers" aria-hidden="true">
          <img className="page-sticker page-sticker--balloons" src="/decorations/add3.png" alt="" draggable="false" />
          <img className="page-sticker page-sticker--music-art" src="/decorations/add4.png" alt="" draggable="false" />
        </div>
        <MusicCard />
        <p className="music-note">Because some melodies never get old, just like the love I have for you.</p>
      </section>

      <section ref={letterSectionRef} className="story-section letter-section">
        <div className="letter-stage">
          <DriftingPetals />
          <LilyGarden scene="letter" />
          <VecteezyDecorations scene="letter" />
          <LoveDoodles scene="letter" />
          <span className="scene-phrase scene-phrase--letter" aria-hidden="true">you are my<br />favorite story</span>
          <img className="letter-kitty" src="/decorations/add1.png" alt="" draggable="false" />
          <span className="scene-doodle scene-doodle--one" aria-hidden="true">✧</span>
          <span className="scene-doodle scene-doodle--two" aria-hidden="true">♡</span>
          <div className="keepsake-globe" aria-hidden="true">
            <span className="globe-latitude globe-latitude--one" />
            <span className="globe-latitude globe-latitude--two" />
            <span className="globe-longitude globe-longitude--one" />
            <span className="globe-longitude globe-longitude--two" />
            <span className="globe-heart">♡</span>
            <span className="globe-label">our little<br />world</span>
          </div>

          <article className="love-letter">
            <span className="letter-bow" aria-hidden="true">
              <i className="letter-bow__loop letter-bow__loop--left" />
              <i className="letter-bow__loop letter-bow__loop--right" />
              <i className="letter-bow__tail letter-bow__tail--left" />
              <i className="letter-bow__tail letter-bow__tail--right" />
              <i className="letter-bow__knot" />
            </span>
            <span className="letter-doodle letter-doodle--heart" aria-hidden="true">♡</span>
            <span className="letter-doodle letter-doodle--sparkle" aria-hidden="true">✧</span>
            <span className="letter-doodle letter-doodle--heart-small" aria-hidden="true">♡</span>
            <span className="letter-doodle letter-doodle--star" aria-hidden="true">✦</span>

            <p className="letter-recipient">To my favorite girl</p>
            <p className="letter-dear">Dear my love,</p>
            <p className="letter-message">
              You are my favorite person, my sweetest thought, and the most beautiful part of my everyday life.
            </p>
            <p className="letter-message">
              Every moment with you becomes a memory I never want to forget. I hope I get to keep loving you,
              making you smile, and writing our little story together for a lifetime.
            </p>
            <p className="letter-signoff">Always yours,<br /><span>The one who loves you endlessly ♡</span></p>
            <span className="letter-postmark">♡</span>
            <span className="letter-fold-cover" aria-hidden="true">
              <img src="/decorations/letter-cover.png" alt="" draggable="false" />
            </span>
          </article>
        </div>
      </section>

      <section className="story-section scratch-section">
        <div className="paper-bow paper-bow--left" aria-hidden="true" />
        <div className="paper-bow paper-bow--right" aria-hidden="true" />
        <DriftingPetals />
        <LilyGarden scene="scratch" />
        <VecteezyDecorations scene="scratch" />
        <LoveDoodles scene="scratch" />
        <span className="scene-phrase scene-phrase--scratch" aria-hidden="true">MY TODAY,<br />MY TOMORROW,<br />MY ALWAYS</span>
        <span className="scene-doodle scene-doodle--one" aria-hidden="true">✧</span>
        <span className="scene-doodle scene-doodle--two" aria-hidden="true">♡</span>
        <div className="photo-stack">
          <PhotoCard
            number="one"
            src="/memories/photo-one.png"
            caption="My favorite girl, in every lifetime."
            revealed={revealedPhotos[0]}
            onReveal={() => revealPhoto(0)}
          />
          <PhotoCard
            number="two"
            src="/memories/photo-two.jpg"
            caption="You make my ordinary days feel magical."
            revealed={revealedPhotos[1]}
            onReveal={() => revealPhoto(1)}
          />
          <PhotoCard
            number="three"
            src="/memories/moe3.jpg"
            caption="If home were a person, it would be you"
            revealed={revealedPhotos[2]}
            onReveal={() => revealPhoto(2)}
          />
          <PhotoCard
            number="four"
            src="/memories/moe4.jpg"
            caption="I don't need a perfect life. I just want a life with you."
            revealed={revealedPhotos[3]}
            onReveal={() => revealPhoto(3)}
          />
        </div>
        <a className="vecteezy-credit" href="https://www.vecteezy.com/" target="_blank" rel="noopener noreferrer">
          Illustrations via Vecteezy.com
        </a>
      </section>
    </main>
  );
}

function App() {
  const [phase, setPhase] = useState("sealed");
  const [compactViewport, setCompactViewport] = useState(
    () => window.matchMedia("(max-width: 760px)").matches,
  );
  const galaxyParticles = compactViewport ? mobileGalaxyParticles : desktopGalaxyParticles;

  useEffect(() => {
    lilyImages.forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }, []);

  useEffect(() => {
    const viewportQuery = window.matchMedia("(max-width: 760px)");
    const updateViewport = () => setCompactViewport(viewportQuery.matches);
    viewportQuery.addEventListener("change", updateViewport);
    return () => viewportQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    if (phase !== "bloom") return undefined;
    const timer = window.setTimeout(() => setPhase("gift"), 7000);
    return () => window.clearTimeout(timer);
  }, [phase]);

  function openEnvelope() {
    setPhase(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "gift" : "bloom");
  }

  if (phase === "gift") return <GiftPage />;

  return (
    <main className={`opening-screen${phase === "bloom" ? " opening-screen--bloom" : ""}`}>
      {phase === "bloom" && (
        <div className="galaxy-field" aria-hidden="true">
          {galaxyParticles.map((particle, index) => (
            <span
              key={index}
              className="galaxy-particle"
              style={{
                "--angle": particle.angle,
                "--delay": particle.delay,
                "--duration": particle.duration,
                "--radius": particle.radius,
                "--size": particle.size,
                "--scale": particle.scale,
                "--opacity": particle.opacity,
                "--spin": particle.spin,
                "--blur": particle.blur,
              }}
            >
              <ScatteredLily src={particle.src} />
            </span>
          ))}
        </div>
      )}
      {phase === "bloom" && <EmergingLily />}
      <Envelope onOpen={openEnvelope} opening={phase === "bloom"} />
    </main>
  );
}

export default App;
